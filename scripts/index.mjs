/**
 * Deterministic index generator for the public findings repository.
 *
 * `buildIndex` reads every `findings/YYYY-MM-DD-<slug>.md` file, validates its
 * frontmatter, and renders `INDEX.md` without touching the filesystem.
 * `writeIndex` writes that rendering and can instead verify that the committed
 * index is current. The same findings always produce byte-identical output:
 * rows sort by date descending and then by id, and nothing reads the clock.
 *
 * The index is the deduplication surface for the triage loop: duplicate ids and
 * duplicate fingerprints are rejected, so one problem cannot acquire two
 * records. Field validation is strict because a malformed record would make
 * the public index misleading.
 *
 * @module @aturzone/dsh-harness-findings/scripts/index
 */

import { readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

/** Repository root inferred from this script's location. */
const REPO_ROOT = dirname(dirname(fileURLToPath(import.meta.url)))

/** Status values allowed by the findings lifecycle. */
const STATUSES = ['open', 'investigating', 'fix-ready', 'fixed', 'reported', 'wontfix']

/** Severity values allowed by the severity rubric. */
const SEVERITIES = ['P0', 'P1', 'P2', 'P3']

/** Required scalar frontmatter fields. */
const REQUIRED_FIELDS = ['id', 'date', 'status', 'severity', 'component', 'fingerprint']

/** Required block frontmatter fields; their contents are not rendered. */
const REQUIRED_BLOCKS = ['links', 'history']

/** A finding filename: `YYYY-MM-DD-<slug>.md`. */
const FINDING_FILE = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/

/** A calendar-day key used by `date`. */
const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/

/** A SHA-256 fingerprint rendered as hexadecimal. */
const FINGERPRINT = /^[0-9a-f]{64}$/i

/** A finding id: a filename-safe identifier. */
const ID = /^[A-Za-z0-9][A-Za-z0-9._-]*$/

/** Usage text printed by `--help` and on invalid arguments. */
const USAGE = `Usage: node scripts/index.mjs [--root <dir>] [--check]

Regenerate INDEX.md from findings/*.md.

Options:
  --root <dir>  Findings repository root; defaults to the repository containing this script
  --check       Exit 1 when INDEX.md is missing or stale; write nothing
  --help        Print this usage text
`

/**
 * Raised when `--check` finds a missing or stale `INDEX.md`.
 */
export class StaleIndexError extends Error {
  /**
   * @param {number} count - Number of findings that would be indexed.
   */
  constructor(count) {
    super(`INDEX.md is stale (${countText(count)})`)
    this.name = 'StaleIndexError'
    this.count = count
  }
}

/**
 * Read and validate every finding in a repository.
 *
 * Only `.md` files are considered; other files such as `.gitkeep` are ignored.
 * A `.md` file that does not match the filename convention, lacks a required
 * frontmatter field, carries an unsupported enum value, or duplicates another
 * record's id or fingerprint fails the whole build.
 *
 * @param {object} [options] - Build request.
 * @param {string} [options.root] - Findings repository root; defaults to this script's repository.
 * @returns {Promise<{entries: object[], markdown: string, findingsDir: string, indexPath: string}>} Parsed entries, rendered index, and resolved paths.
 * @throws {Error} When the findings directory is missing or a finding is invalid.
 */
export async function buildIndex({ root = REPO_ROOT } = {}) {
  const findingsDir = join(root, 'findings')
  let names
  try {
    names = await readdir(findingsDir)
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error(`findings directory not found: ${findingsDir}`)
    throw error
  }

  const files = names.filter(name => name.endsWith('.md')).sort()
  const entries = []
  const ids = new Map()
  const fingerprints = new Map()

  for (const file of files) {
    if (!FINDING_FILE.test(file)) {
      throw new Error(`${file}: expected findings/YYYY-MM-DD-<slug>.md`)
    }
    const text = await readFile(join(findingsDir, file), 'utf8')
    const entry = parseFinding(text, file)
    const fileDate = file.slice(0, 10)
    if (fileDate !== entry.date) {
      throw new Error(`${file}: filename date ${fileDate} does not match frontmatter date ${entry.date}`)
    }
    if (ids.has(entry.id)) throw new Error(`${file}: duplicate id ${entry.id} (also in ${ids.get(entry.id)})`)
    if (fingerprints.has(entry.fingerprint)) {
      throw new Error(`${file}: duplicate fingerprint ${entry.fingerprint} (also in ${fingerprints.get(entry.fingerprint)})`)
    }
    ids.set(entry.id, file)
    fingerprints.set(entry.fingerprint, file)
    entries.push(entry)
  }

  entries.sort(compareEntries)
  return {
    entries,
    markdown: renderIndex(entries),
    findingsDir,
    indexPath: join(root, 'INDEX.md'),
  }
}

/**
 * Regenerate `INDEX.md`, or verify that it is current.
 *
 * Writing is skipped when the rendering is unchanged, so an unchanged
 * repository keeps its file. Check mode never writes.
 *
 * @param {object} [options] - Write request.
 * @param {string} [options.root] - Findings repository root; defaults to this script's repository.
 * @param {boolean} [options.check] - Report staleness instead of writing; defaults to false.
 * @returns {Promise<{count: number, changed: boolean, indexPath: string, markdown: string}>} Finding count, whether the file differed, and the rendered index.
 * @throws {StaleIndexError} When `check` is true and `INDEX.md` is missing or stale.
 * @throws {Error} When the findings directory is missing or a finding is invalid.
 */
export async function writeIndex({ root = REPO_ROOT, check = false } = {}) {
  const index = await buildIndex({ root })
  let current = ''
  try {
    current = await readFile(index.indexPath, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const changed = current !== index.markdown
  if (check && changed) throw new StaleIndexError(index.entries.length)
  if (!check && changed) await writeFile(index.indexPath, index.markdown, 'utf8')

  return {
    count: index.entries.length,
    changed,
    indexPath: index.indexPath,
    markdown: index.markdown,
  }
}

/**
 * Parse one finding's frontmatter.
 *
 * The parser accepts a top-level `key: value` YAML subset; the `links` and
 * `history` blocks are required by presence but their contents are skipped
 * because the index does not render them. Values may be quoted, but are always
 * single-line. Unknown top-level keys are tolerated so records can grow without
 * breaking the index.
 *
 * @param {string} text - Finding file content.
 * @param {string} file - File name used in error messages.
 * @returns {{file: string, id: string, date: string, status: string, severity: string, component: string, fingerprint: string}} Validated entry.
 * @throws {Error} When the frontmatter or a field is invalid.
 */
export function parseFinding(text, file) {
  const lines = text.split(/\r?\n/)
  if (lines[0].trim() !== '---') throw new Error(`${file}: missing YAML frontmatter`)
  const end = lines.indexOf('---', 1)
  if (end === -1) throw new Error(`${file}: unterminated YAML frontmatter`)

  const fields = {}
  const seen = new Set()
  for (let index = 1; index < end; index += 1) {
    const line = lines[index]
    if (line.trim() === '' || /^\s/.test(line) || line.trimStart().startsWith('-')) continue
    const match = /^([A-Za-z][A-Za-z0-9_-]*):(?:\s+(.*))?$/.exec(line)
    if (match === null) throw new Error(`${file}: unsupported frontmatter line ${index + 1}`)
    seen.add(match[1])
    const value = unquote((match[2] ?? '').trim())
    if (value !== '') fields[match[1]] = value
  }

  for (const field of REQUIRED_FIELDS) {
    if (fields[field] === undefined) throw new Error(`${file}: missing frontmatter field ${field}`)
  }
  for (const field of REQUIRED_BLOCKS) {
    if (!seen.has(field)) throw new Error(`${file}: missing frontmatter field ${field}`)
  }
  if (!ID.test(fields.id)) throw new Error(`${file}: invalid id ${fields.id}`)
  if (!isCalendarDay(fields.date)) throw new Error(`${file}: invalid date ${fields.date}`)
  if (!STATUSES.includes(fields.status)) throw new Error(`${file}: invalid status ${fields.status}`)
  if (!SEVERITIES.includes(fields.severity)) throw new Error(`${file}: invalid severity ${fields.severity}`)
  if (!FINGERPRINT.test(fields.fingerprint)) throw new Error(`${file}: invalid fingerprint`)

  return {
    file,
    id: fields.id,
    date: fields.date,
    status: fields.status,
    severity: fields.severity,
    component: fields.component,
    fingerprint: fields.fingerprint.toLowerCase(),
  }
}

/**
 * Render entries as `INDEX.md`.
 * @param {object[]} entries - Validated entries, already sorted.
 * @returns {string} Markdown ending with exactly one newline.
 */
export function renderIndex(entries) {
  const lines = [
    '# Findings index',
    '',
    'Generated from `findings/*.md` by `node scripts/index.mjs`. Do not edit by hand.',
    '',
  ]

  if (entries.length === 0) {
    lines.push('No findings recorded.', '')
    return lines.join('\n')
  }

  const counts = STATUSES
    .map(status => [status, entries.filter(entry => entry.status === status).length])
    .filter(([, count]) => count > 0)
    .map(([status, count]) => `${count} ${status}`)
  lines.push(`${countText(entries.length)}: ${counts.join(', ')}.`, '')
  lines.push('| Date | ID | Severity | Status | Component | Fingerprint |')
  lines.push('| --- | --- | --- | --- | --- | --- |')
  for (const entry of entries) {
    lines.push(`| ${entry.date} | [${entry.id}](findings/${entry.file}) | ${entry.severity} | ${entry.status} | ${cell(entry.component)} | \`${entry.fingerprint}\` |`)
  }
  lines.push('')
  return lines.join('\n')
}

/**
 * Order entries by date descending, then id ascending.
 * @param {object} left - First entry.
 * @param {object} right - Second entry.
 * @returns {number} Comparison result.
 */
function compareEntries(left, right) {
  if (left.date !== right.date) return left.date < right.date ? 1 : -1
  if (left.id !== right.id) return left.id < right.id ? -1 : 1
  return 0
}

/**
 * Check whether a key names an existing calendar day.
 * @param {string} value - Candidate day key.
 * @returns {boolean} Whether the key is a real `YYYY-MM-DD` day.
 */
function isCalendarDay(value) {
  if (typeof value !== 'string' || !DAY_KEY.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day
}

/**
 * Strip matching surrounding quotes.
 * @param {string} value - Raw frontmatter value.
 * @returns {string} Unquoted value.
 */
function unquote(value) {
  if (value.length >= 2 && (value[0] === '"' || value[0] === "'") && value.at(-1) === value[0]) {
    return value.slice(1, -1)
  }
  return value
}

/**
 * Escape one Markdown table cell.
 * @param {unknown} value - Cell value.
 * @returns {string} Single-line escaped text.
 */
function cell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll(/\r?\n/g, ' ')
}

/**
 * Format a finding count with a singular or plural noun.
 * @param {number} count - Finding count.
 * @returns {string} `1 finding` or `N findings`.
 */
function countText(count) {
  return `${count} ${count === 1 ? 'finding' : 'findings'}`
}

/**
 * Report invalid command-line input.
 * @param {string} message - One-line description of the offending argument.
 * @returns {number} Exit code 2.
 */
function usage(message) {
  process.stderr.write(`index: ${message}\n\n${USAGE}`)
  return 2
}

/**
 * Run the command-line interface.
 * @param {string[]} argv - Arguments after the script path.
 * @returns {Promise<number>} Exit code.
 */
async function main(argv) {
  let root = REPO_ROOT
  let check = false

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index]
    const separator = argument.startsWith('--') ? argument.indexOf('=') : -1
    const flag = separator === -1 ? argument : argument.slice(0, separator)
    const inline = separator === -1 ? undefined : argument.slice(separator + 1)

    if (flag === '--check') {
      if (inline !== undefined) return usage('--check does not take a value')
      check = true
      continue
    }
    if (flag === '--root') {
      const value = inline ?? argv[index + 1]
      const optionLike = inline === undefined && value !== undefined && value.startsWith('-')
      if (value === undefined || value === '' || optionLike) return usage('--root requires a value')
      root = resolve(value)
      if (inline === undefined) index += 1
      continue
    }
    if (flag === '--help') {
      process.stdout.write(USAGE)
      return 0
    }
    if (argument.startsWith('-')) return usage(`unknown option ${argument}`)
    return usage(`unexpected argument ${argument}`)
  }

  try {
    const result = await writeIndex({ root, check })
    if (check) {
      process.stdout.write(`INDEX.md is up to date (${countText(result.count)}).\n`)
    } else {
      process.stdout.write(`INDEX.md ${result.changed ? 'updated' : 'unchanged'} (${countText(result.count)}).\n`)
    }
    return 0
  } catch (error) {
    if (error instanceof StaleIndexError) {
      process.stderr.write(`INDEX.md is stale (${countText(error.count)}); run "node scripts/index.mjs" to regenerate.\n`)
      return 1
    }
    process.stderr.write(`index: ${error.message}\n`)
    return 1
  }
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2))
}
