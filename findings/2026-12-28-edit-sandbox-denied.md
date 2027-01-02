---
id: 2026-12-28-edit-sandbox-denied
date: 2026-12-28
status: open
severity: P3
component: edit
fingerprint: aad7eed740895ee8b728d53f321d44adf14202f1f32abca690a33c9d750ac224
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-28
    status: open
    note: created from monitor candidate; 5 nested failures across 5 sessions and two event days; not promoted to P2 because the seven-day baseline is omitted; unmeasured
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 9/318 (2.83%) failures in 8 of 220 sessions; the failures carry 2026-12-26 (2), 2026-12-27 (3) and 2026-12-28 (4) event timestamps, all nested code-mode dispatches. Still P3 and unmeasured.
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 16/353 (4.53%) failures in 15 of 235 sessions; all 16 are nested code-mode dispatches and carry 2026-12-26 (2), 2026-12-27 (3), 2026-12-28 (4), 2026-12-29 (4) and 2026-12-30 (3) event timestamps. Still P3 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 18/317 (5.68%) failures in 17 of 240 sessions; all 18 are nested code-mode dispatches and carry 2026-12-26 (2), 2026-12-27 (3), 2026-12-28 (4), 2026-12-29 (4), 2026-12-30 (3) and 2026-12-31 (2) event timestamps. Still P3 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 22/325 (6.77%) failures in 21 of 246 sessions; all 22 are nested code-mode dispatches and carry 2026-12-26 (2), 2026-12-27 (3), 2026-12-28 (4), 2026-12-29 (4), 2026-12-30 (3), 2026-12-31 (2) and 2027-01-01 (4) event timestamps. Still P3 and unmeasured.
---

# Nested code-mode edit calls hit sandbox denials

## Classification

- Kind: agent-behavior
- Source: monitor candidate `tool:edit:FS_SANDBOX_DENIED`

## Evidence

2026-12-27 daily scan (window 2026-12-20..2026-12-27; 201 sessions; 0 skipped entries; 0 parse errors; baseline omitted because 2026-12-21 has no sessions) emits candidate `tool:edit:FS_SANDBOX_DENIED`: 5 failed results out of 140 `edit` calls (3.57%) across 5 of 201 sessions. All five failures are nested code-mode dispatches; they carry 2026-12-26 (2) and 2026-12-27 (3) event timestamps. Re-running the daily monitor for reference day 2026-12-27 reproduces the candidate with the same fingerprint.

## Impact

Five of 140 `edit` calls (3.57%) across 5 sessions fail with a sandbox denial before any change, each costing the call and a retry or re-plan. No seven-day baseline exists, so the net token and turn cost is `unmeasured`.

## Proposed fix

Measure first: check whether the denied edits target paths outside the workspace scope and why the calls chose them. If the targets are invalid, add a concise path-scope reminder to the edit tool guidance; if valid workspace paths are being denied, fix the sandbox path check and add a focused regression. No fix attempted.

## Check

Next daily scans show `tool:edit:FS_SANDBOX_DENIED` count 0 while `edit` calls remain exercised. Result: pending.
