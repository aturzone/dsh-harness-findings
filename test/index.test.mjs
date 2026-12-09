import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

import { StaleIndexError, buildIndex, writeIndex } from '../scripts/index.mjs'

const SCRIPT = fileURLToPath(new URL('../scripts/index.mjs', import.meta.url))

/** Deterministic fingerprint for a finding fixture. */
function fingerprintFor(id) {
  return createHash('sha256').update(id).digest('hex')
}

/** Build one finding file body in the documented template format. */
function finding({ id, date, status = 'open', severity = 'P2', component = 'monitor', fingerprint, title = 'A finding' }) {
  const fp = fingerprint ?? fingerprintFor(id)
  return `---
id: ${id}
date: ${date}
status: ${status}
severity: ${severity}
component: ${component}
fingerprint: ${fp}
links:
  branch: none
  discussion: none
history:
  - date: ${date}
    status: ${status}
    note: created
---

# ${title}

## Evidence

\`node --test\` in the fixture repo, 2 failures.
`
}

/** Create a temporary findings repository containing the given files. */
async function fixtureRepo(t, files = {}) {
  const root = await mkdtemp(join(tmpdir(), 'dsh-findings-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  await mkdir(join(root, 'findings'), { recursive: true })
  for (const [name, body] of Object.entries(files)) {
    await writeFile(join(root, 'findings', name), body)
  }
  return root
}

/** Run the index CLI against a fixture root. */
function runCli(args) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' })
}

test('writes an index listing exactly the finding files present', async t => {
  const root = await fixtureRepo(t, {
    '2026-12-09-alpha.md': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }),
    '2026-12-08-beta.md': finding({ id: '2026-12-08-beta', date: '2026-12-08', status: 'fixed' }),
    'notes.txt': 'not a finding',
    '.gitkeep': '',
  })

  const write = runCli(['--root', root])
  assert.equal(write.status, 0, write.stderr)
  assert.match(write.stdout, /INDEX\.md updated \(2 findings\)/)

  const index = await readFile(join(root, 'INDEX.md'), 'utf8')
  assert.match(index, /2 findings: 1 open, 1 fixed\./)
  assert.match(index, /\[2026-12-09-alpha\]\(findings\/2026-12-09-alpha\.md\)/)
  assert.match(index, /\[2026-12-08-beta\]\(findings\/2026-12-08-beta\.md\)/)
  assert.equal(index.includes('notes.txt'), false)
  assert.equal(index.includes('.gitkeep'), false)
  assert.equal(index.trimEnd().split('\n').filter(line => line.includes('](findings/')).length, 2)

  const fresh = runCli(['--root', root, '--check'])
  assert.equal(fresh.status, 0, fresh.stderr)
  assert.match(fresh.stdout, /INDEX\.md is up to date \(2 findings\)/)

  await writeFile(join(root, 'findings', '2026-12-10-gamma.md'), finding({
    id: '2026-12-10-gamma',
    date: '2026-12-10',
    status: 'investigating',
  }))
  const stale = runCli(['--root', root, '--check'])
  assert.equal(stale.status, 1, stale.stderr)
  assert.match(stale.stderr, /INDEX\.md is stale \(3 findings\)/)

  assert.equal(runCli(['--root', root]).status, 0)
  assert.equal(runCli(['--root', root, '--check']).status, 0)
})

test('orders rows by date then id and renders deterministically', async t => {
  const root = await fixtureRepo(t, {
    '2026-12-08-beta.md': finding({ id: '2026-12-08-beta', date: '2026-12-08' }),
    '2026-12-09-gamma.md': finding({ id: '2026-12-09-gamma', date: '2026-12-09' }),
    '2026-12-09-alpha.md': finding({ id: '2026-12-09-alpha', date: '2026-12-09', status: 'fixed' }),
  })

  const first = await buildIndex({ root })
  const second = await buildIndex({ root })
  assert.equal(first.markdown, second.markdown)
  assert.match(first.markdown, /3 findings: 2 open, 1 fixed\./)

  const alpha = first.markdown.indexOf('2026-12-09-alpha')
  const gamma = first.markdown.indexOf('2026-12-09-gamma')
  const beta = first.markdown.indexOf('2026-12-08-beta')
  assert.ok(alpha < gamma, 'same-day findings sort by id')
  assert.ok(gamma < beta, 'newer findings sort first')
})

test('writes an empty index when no finding files exist', async t => {
  const root = await fixtureRepo(t, { '.gitkeep': '' })

  const written = await writeIndex({ root })
  assert.equal(written.count, 0)
  assert.equal(written.changed, true)
  const index = await readFile(join(root, 'INDEX.md'), 'utf8')
  assert.match(index, /No findings recorded\./)
  assert.equal(index.includes('| Date |'), false)

  const again = await writeIndex({ root })
  assert.equal(again.changed, false)
  assert.equal((await writeIndex({ root, check: true })).changed, false)
})

test('requires every documented frontmatter field', async t => {
  const cases = {
    'missing frontmatter': '# No frontmatter\n',
    'missing fingerprint': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }).replace(/^fingerprint: .*\n/m, ''),
    'invalid status': finding({ id: '2026-12-09-alpha', date: '2026-12-09', status: 'done' }),
    'invalid severity': finding({ id: '2026-12-09-alpha', date: '2026-12-09', severity: 'high' }),
    'invalid date': finding({ id: '2026-12-09-alpha', date: '2026-02-31' }),
    'invalid fingerprint': finding({ id: '2026-12-09-alpha', date: '2026-12-09', fingerprint: 'not-a-fingerprint' }),
    'invalid filename': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }),
    'missing links': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }).replace(/links:\n(?:  [^\n]*\n?)+/, ''),
    'missing history': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }).replace(/history:\n(?:  [^\n]*\n?)+/, ''),
    'mismatched filename date': finding({ id: '2026-12-09-alpha', date: '2026-12-10' }),
  }

  for (const [label, body] of Object.entries(cases)) {
    await t.test(label, async subtest => {
      const name = label === 'invalid filename' ? 'alpha.md' : '2026-12-09-alpha.md'
      const root = await fixtureRepo(subtest, { [name]: body })
      const result = runCli(['--root', root])
      assert.equal(result.status, 1, result.stderr)
      assert.match(result.stderr, /index: .*(2026-12-09-alpha|alpha)\.md/)
    })
  }
})

test('rejects duplicate fingerprints and duplicate ids', async t => {
  await t.test('duplicate fingerprint', async subtest => {
    const root = await fixtureRepo(subtest, {
      '2026-12-09-alpha.md': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }),
      '2026-12-10-beta.md': finding({
        id: '2026-12-10-beta',
        date: '2026-12-10',
        fingerprint: fingerprintFor('2026-12-09-alpha'),
      }),
    })
    const result = runCli(['--root', root])
    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stderr, /duplicate fingerprint/)
  })

  await t.test('duplicate id', async subtest => {
    const root = await fixtureRepo(subtest, {
      '2026-12-09-alpha.md': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }),
      '2026-12-10-beta.md': finding({ id: '2026-12-09-alpha', date: '2026-12-10' }),
    })
    const result = runCli(['--root', root])
    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stderr, /duplicate id/)
  })
})

test('fails check mode when the index is missing or stale', async t => {
  const root = await fixtureRepo(t, {
    '2026-12-09-alpha.md': finding({ id: '2026-12-09-alpha', date: '2026-12-09' }),
  })

  await assert.rejects(
    writeIndex({ root, check: true }),
    error => error instanceof StaleIndexError && /stale/.test(error.message),
  )
  const result = runCli(['--root', root, '--check'])
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /INDEX\.md is stale \(1 finding\)/)
})

test('reports usage errors with exit code 2', async t => {
  const root = await fixtureRepo(t, {})
  const unknown = runCli(['--root', root, '--wat'])
  assert.equal(unknown.status, 2)
  assert.match(unknown.stderr, /unknown option --wat/)

  const missing = runCli(['--root'])
  assert.equal(missing.status, 2)
  assert.match(missing.stderr, /--root requires a value/)

  const optionAsValue = runCli(['--root', '--check'])
  assert.equal(optionAsValue.status, 2)
  assert.match(optionAsValue.stderr, /--root requires a value/)

  const help = runCli(['--help'])
  assert.equal(help.status, 0)
  assert.match(help.stdout, /Usage: node scripts\/index\.mjs/)
})
