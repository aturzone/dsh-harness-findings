---
id: 2026-12-26-apply-patch-hunk-mismatch
date: 2026-12-26
status: open
severity: P3
component: apply_patch
fingerprint: 9ce541b525aca8b9ba1b26c4fecfa51f307c9bffc6da9ac2d599bd2aa9adfd5f
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-26
    status: open
    note: created from monitor candidate; not promoted to P2 because the seven-day baseline is omitted; unmeasured
  - date: 2026-12-27
    status: open
    note: 2026-12-26 scan records 5/98 (5.1%) failures in 4 of 141 sessions; the failures carry 2026-12-20 (3), 2026-12-24 (1) and 2026-12-25 (1) event timestamps, none on 2026-12-26. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2026-12-28
    status: open
    note: 2026-12-27 scan records 5/112 (4.5%) failures in 4 of 201 sessions; the failures carry 2026-12-20 (3), 2026-12-24 (1) and 2026-12-25 (1) event timestamps, none on 2026-12-27. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 6/102 (5.88%) failures in 6 of 220 sessions; the failures carry 2026-12-20 (1), 2026-12-24 (1), 2026-12-25 (1), 2026-12-26 (1) and 2026-12-28 (2) event timestamps, including 2 nested code-mode dispatches. Count rose from 5 to 6 while older failures left the window; still P3 and unmeasured.
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 6/130 (4.62%) failures in 6 of 235 sessions; the failures carry 2026-12-24 (1), 2026-12-25 (1), 2026-12-26 (1), 2026-12-28 (2) and 2026-12-30 (1) event timestamps. The 2026-12-20 failure left the window and one failure appears on 2026-12-30; still P3 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 6/143 (4.20%) failures in 6 of 240 sessions; the failures carry 2026-12-24 (1), 2026-12-25 (1), 2026-12-26 (1), 2026-12-28 (2) and 2026-12-30 (1) event timestamps, none on 2026-12-31; 2 are nested and 4 top-level. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 5/146 (3.42%) failures in 5 of 246 sessions; the failures carry 2026-12-25 (1), 2026-12-26 (1), 2026-12-28 (2) and 2026-12-30 (1) event timestamps, none on 2027-01-01; 2 are nested code-mode dispatches and 3 top-level. The 2026-12-24 failure left the window, lowering the count from 6 to 5; still P3 and unmeasured.
---

# Patch hunks mismatch current file content

## Classification

- Kind: agent-behavior
- Source: monitor candidate `tool:apply_patch:FS_PATCH_MISMATCH`

## Evidence

2026-12-25 daily monitor scan (candidate window 2026-12-19 to 2026-12-25; 35 sessions in
6 active day rows; 0 skipped entries, 0 parse errors): signature
`tool:apply_patch:FS_PATCH_MISMATCH` records 5 failures out of 73
`apply_patch` calls (6.85%) in 4 sessions. A local event-day query attributes all five to
event days 2026-12-20 (3), 2026-12-24 (1), and 2026-12-25 (1). Re-running the daily
monitor for reference day 2026-12-25 reproduces candidate
`tool:apply_patch:FS_PATCH_MISMATCH` with the same fingerprint. The prior 2026-12-22 scan
recorded 4 failures in 49 calls.

## Impact

Five of 73 `apply_patch` calls (6.85%) across 4 of 35 sessions are rejected before any
change; each rejection costs the call plus a re-read or re-apply step. No seven-day
baseline exists (the report omits it because not every prior day holds sessions), so the
net token and turn cost is `unmeasured`.

## Proposed fix

Measure first: inspect the five failures' preflight hunk stage and whether the target
changed between the agent's read and the patch. If stale context, add a
re-read-before-patch reminder to the tool guidance; if a valid context still fails
matching, add a focused regression to the patch preflight tests. No fix attempted.

## Check

Next daily scans show `tool:apply_patch:FS_PATCH_MISMATCH` count 0 while `apply_patch`
calls remain exercised. Result: pending.
