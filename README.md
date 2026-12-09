# dsh-harness-findings

Public findings from the DeepSeek Harness self-tuning loop. One Markdown record
per distinct problem, with evidence, severity, status, and links. The sibling
repository [`aturzone/dsh-harness-tuning`](https://github.com/aturzone/dsh-harness-tuning)
produces the monitor report and candidate signatures; this repository records
the decisions.

This is not an issue tracker. Findings stay here until they are fixed, reported
upstream, or explicitly rejected. A quiet day produces no records, not a filler
entry.

## Privacy

Everything here is public. A record must never contain prompts, messages,
workspace or client names, session ids, absolute paths, credentials, or command
output beyond counts. The monitor's redacted report is the only permitted input:
counts, calendar dates, DSH tool names, and allowlisted error codes. When in
doubt, drop the detail or write `not measured`.

## Layout

```text
findings/             One record per problem: YYYY-MM-DD-<slug>.md
templates/finding.md  Record template
scripts/index.mjs     Regenerates INDEX.md from findings/*.md
test/index.test.mjs   Generator tests
INDEX.md              Generated; never edit by hand
```

## Record format

The filename is `findings/YYYY-MM-DD-<slug>.md`. The date is the day the
finding was first recorded; the slug is lowercase words joined by hyphens.
Frontmatter carries:

| Field | Meaning |
| --- | --- |
| `id` | Stable identifier, unique in the repository. |
| `date` | Recording day, `YYYY-MM-DD`. |
| `status` | `open`, `investigating`, `fix-ready`, `fixed`, `reported`, or `wontfix`. |
| `severity` | `P0`, `P1`, `P2`, or `P3`, from the triage rubric. |
| `component` | The single surface the finding names. |
| `fingerprint` | SHA-256 hex of `kind\|component\|signature` from the monitor candidate. |
| `links` | Branch and Discussion links; use `none` when absent. |
| `history` | Append-only list of date, status, and reason. |

All eight fields are required, including the `links` and `history` blocks; the
index checks their presence but does not render them. The filename date must
equal the frontmatter `date`, and the generator rejects a mismatch as well as
duplicate ids and duplicate fingerprints.

The body uses the sections in `templates/finding.md`. `kind` and the
reproduction command live in the body, not the frontmatter, so the index stays
small.

A finding is `fixed` only after its check command passes; until then it stays
`fix-ready` and the failing command is recorded. `reported` means it was raised
upstream or linked from a Discussion. `wontfix` means it was rejected with a
reason in `history`.

## Fingerprints and deduplication

The fingerprint is stable across scans: `kind`, `component`, and `signature`
identify the problem, while counts and dates change the evidence. Before
writing a record, search the existing fingerprints:

```sh
grep -r '^fingerprint:' findings/
```

One problem, one record. An existing `open` or `fix-ready` record gets a history
entry instead of a second file; a `fixed` record is reopened only with evidence
of a regression. The index generator rejects duplicate ids and duplicate
fingerprints.

## Regenerating the index

Node.js 24 or newer, no dependencies:

```sh
node scripts/index.mjs           # write INDEX.md
node scripts/index.mjs --check   # exit 1 when INDEX.md is missing or stale
node --test                      # run the generator tests
```

Pass `--root <dir>` to operate on a different findings repository. The index
sorts rows by date descending and then by id, and contains no timestamps, so a
repeated run on unchanged files produces byte-identical output.

Commit the record and `INDEX.md` together.
