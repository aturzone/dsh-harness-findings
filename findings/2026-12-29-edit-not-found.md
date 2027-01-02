---
id: 2026-12-29-edit-not-found
date: 2026-12-29
status: open
severity: P3
component: edit
fingerprint: b6434548e13f353a086925b6b9b40dea74cc6f0ea53f54817a6e3204f24c2fbe
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-29
    status: open
    note: created from monitor candidate; 7 failures across 4 sessions and three event days; not promoted to P2 because the seven-day baseline is omitted; unmeasured
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 7/353 (1.98%) failures in 4 of 235 sessions; the failures carry 2026-12-26 (3), 2026-12-27 (1) and 2026-12-28 (3) event timestamps, none on 2026-12-30; 3 are nested code-mode dispatches and 4 are top-level calls. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 7/317 (2.21%) failures in 4 of 240 sessions; the failures carry 2026-12-26 (3), 2026-12-27 (1) and 2026-12-28 (3) event timestamps, none on 2026-12-31; 3 are nested code-mode dispatches and 4 are top-level calls. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 7/325 (2.15%) failures in 4 of 246 sessions; the failures carry 2026-12-26 (3), 2026-12-27 (1) and 2026-12-28 (3) event timestamps, none on 2027-01-01; 3 are nested code-mode dispatches and 4 are top-level calls. Count unchanged from the prior scan; still P3 and unmeasured.
---

# Literal edit matches miss current file content

## Classification

- Kind: agent-behavior
- Source: monitor candidate `tool:edit:FS_EDIT_NOT_FOUND`

## Evidence

2026-12-28 daily scan (window 2026-12-21..2026-12-28; 220 sessions; 0 skipped entries; 0 parse errors; baseline omitted because 2026-12-21 has no sessions) emits candidate `tool:edit:FS_EDIT_NOT_FOUND`: 7 failed results out of 318 `edit` calls (2.20%) across 4 of 220 sessions. Event-day query attributes the failures to 2026-12-26 (3), 2026-12-27 (1) and 2026-12-28 (3); three are nested code-mode dispatches and four are top-level calls. Re-running the daily monitor for reference day 2026-12-28 reproduces candidate `tool:edit:FS_EDIT_NOT_FOUND` with the same fingerprint.

## Impact

Seven of 318 `edit` calls (2.20%) across 4 of 220 sessions fail because the literal match is absent, each costing the call and a re-read or rewrite step. No seven-day baseline exists, so the net token and turn cost is `unmeasured`.

## Proposed fix

Measure first: check whether the failures come from stale context (the file changed between read and edit) or an empty/incorrect literal; if stale context is the cause, add a re-read-before-edit reminder to the edit tool guidance, and if a valid literal still fails, add a focused regression to the edit match path. No fix attempted.

## Check

Next daily scans show `tool:edit:FS_EDIT_NOT_FOUND` count 0 while `edit` calls remain exercised. Result: pending.
