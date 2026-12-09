---
id: 2026-12-09-stale-path-doc-reads
date: 2026-12-09
status: open
severity: P3
component: read
fingerprint: eaad85a82ddba02a4a70cdce1628972a0076b1a1e12e11b449188c1396195044
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-09
    status: open
    note: created from monitor candidate
---

# Stale paths in prompts cause avoidable read failures

## Classification

- Kind: environment
- Source: monitor candidate `tool:read:FS_NOT_FOUND`

## Evidence

2026-12-09 scan, `deepseek-harness` workspace: 4 `FS_NOT_FOUND` failures out of 142 `read` calls
(2.8%). The failures came from prompts/notes referencing workspace files that no longer exist
(e.g., old evidence/design paths).

## Impact

Each failed read costs a step; repeated in daily routines it trains the agent to retry rather than
verify paths once. Low individual cost, measurable over a week.

## Proposed fix

In prompts and notes, reference paths that are verified at run start; when a path-returning note
is stale, delete it rather than leaving a dangling pointer. Check remains: scan signature count.

## Check

`monitor` scan shows `tool:read:FS_NOT_FOUND` ≤ 1 for the workspace over seven days. Result: pending.
