---
id: 2026-12-09-stale-path-doc-reads
date: 2026-12-09
status: open
severity: P3
component: read
fingerprint: 65ac9967228fde3efefc565f70fa3be4fa7e767648454546d11a3e27341b0de8
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-09
    status: open
    note: created from monitor candidate
  - date: 2026-12-10
    status: open
    note: full-day re-scan of 2026-12-09 records 12/205; fingerprint normalized to the monitor digest
  - date: 2026-12-11
    status: open
    note: 2026-12-10 scan records 12/208 (5.8%); 2 of the 12 failures carry 2026-11-23 event timestamps, so part of the daily count is older work re-attributed by the day-attribution defect. No new evidence beyond confirmation.
  - date: 2026-12-12
    status: open
    note: 2026-12-11 scan records 12/219 (5.5%); 10 failures carry 2026-12-09 and 2 carry 2026-11-23 event timestamps, none on 2026-12-11. The failure count is unchanged from the previous two scans; still P3 and unmeasured.
  - date: 2026-12-13
    status: open
    note: 2026-12-12 scan records 12/219 (5.5%) again; 10 failures carry 2026-12-09 event timestamps and 2 carry 2026-11-23, none on 2026-12-12. The failure count is unchanged across four scans; still P3 and unmeasured.
  - date: 2026-12-14
    status: open
    note: 2026-12-13 scan records 13/230 (5.7%) across 36 sessions; 10 failures carry 2026-12-09 event timestamps, 2 carry 2026-11-23 and 1 carries 2026-12-12, none on 2026-12-13. The extra failure versus the prior scan is the 2026-12-12 event entering the window as a long-lived session's mtime moved to 2026-12-13, not a new occurrence. Still P3 and unmeasured.
  - date: 2026-12-15
    status: open
    note: 2026-12-14 scan records 13/230 (5.7%) across 37 sessions; 10 failures carry 2026-12-09 event timestamps, 2 carry 2026-11-23 and 1 carries 2026-12-12, none on 2026-12-14. Failure count unchanged from the previous two scans; still P3 and unmeasured.
  - date: 2026-12-17
    status: open
    note: 2026-12-16 scan records 13/242 (5.4%) across 42 sessions; 10 failures carry 2026-12-09 event timestamps, 2 carry 2026-11-23 and 1 carries 2026-12-12, none on 2026-12-16. Failure count unchanged from the previous scan; still P3 and unmeasured.
  - date: 2026-12-19
    status: open
    note: 2026-12-18 scan records 3/50 (6.0%) across 14 sessions; 2 failures carry 2026-11-23 event timestamps and 1 carries 2026-12-12, none on 2026-12-18. The 2026-12-09 failures left the scan window with their sessions; still P3 and unmeasured.
  - date: 2026-12-20
    status: open
    note: 2026-12-19 scan records 1/52 (1.9%) across 15 sessions; the single failure carries a 2026-12-12 event timestamp and none fall on 2026-12-19. The two 2026-11-23 failures seen in the 2026-12-18 scan left the window with their session; still P3 and unmeasured.
  - date: 2026-12-21
    status: open
    note: 2026-12-20 scan records 3/132 (2.3%) across 24 sessions; the failures carry 2026-11-23 (2) and 2026-12-12 (1) event timestamps, none on 2026-12-20. The increase from 1/52 in the prior scan is the sliding window picking up older long-lived sessions; still P3 and unmeasured.
  - date: 2026-12-23
    status: open
    note: 2026-12-22 scan records 2/162 (1.2%) in 1 of 26 sessions; both failures carry 2026-11-23 event timestamps, none on 2026-12-22. The count fell from 3/132 in the prior scan because older long-lived sessions left the window; still P3 and unmeasured.
  - date: 2026-12-26
    status: open
    note: 2026-12-25 scan records 2/209 (1.0%) across 35 sessions in 1 session; both failures carry 2026-11-23 event timestamps, none on 2026-12-25. The count is unchanged from the prior scan (2/162); still P3 and unmeasured.
  - date: 2026-12-27
    status: open
    note: 2026-12-26 scan records 2/293 (0.68%) in 1 of 141 sessions; both failures carry 2026-11-23 event timestamps, none on 2026-12-26. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2026-12-28
    status: open
    note: 2026-12-27 scan records 5/2,322 (0.22%) failures in 4 of 201 sessions; the failures carry 2026-11-23 (2), 2026-12-26 (1) and 2026-12-27 (2) event timestamps. Three failures appear on 2026-12-26 and 2026-12-27 after the prior scan, now visible with nested code-mode dispatch counting; still P3 and unmeasured.
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 4/2,386 (0.17%) failures in 4 of 220 sessions; the failures carry 2026-12-26 (1), 2026-12-27 (2) and 2026-12-28 (1) event timestamps, two nested and two top-level. The 2026-11-23 failures seen in the prior scan left the window with their sessions. Still P3 and unmeasured.
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 6/2,410 (0.25%) failures in 5 of 235 sessions; the failures carry 2026-11-23 (2), 2026-12-26 (1), 2026-12-27 (2) and 2026-12-28 (1) event timestamps, none on 2026-12-30. Two failures appear under the 2026-12-30 mtime row from 2026-11-23 events via the day-attribution defect. Still P3 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 6/2,383 (0.25%) failures in 5 of 240 sessions; the failures carry 2026-11-23 (2), 2026-12-26 (1), 2026-12-27 (2) and 2026-12-28 (1) event timestamps, none on 2026-12-31; 2 are nested and 4 top-level. Count unchanged from the prior scan; still P3 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 6/2,433 (0.25%) failures in 5 of 246 sessions; the failures carry 2026-11-23 (2), 2026-12-26 (1), 2026-12-27 (2) and 2026-12-28 (1) event timestamps, none on 2027-01-01; 2 are nested code-mode dispatches and 4 top-level. Count unchanged from the prior scan; still P3 and unmeasured.
---

# Stale paths in prompts cause avoidable read failures

## Classification

- Kind: environment
- Source: monitor candidate `tool:read:FS_NOT_FOUND`

## Evidence

2026-12-09 scan, 30 sessions: 12 `FS_NOT_FOUND` failures out of 205 `read` calls (5.9%). The
failures came from prompts/notes referencing workspace files that no longer exist (e.g., old
evidence/design paths). An earlier partial scan of the same reference day recorded 4/142; the session
set differs, so that change is not a baseline.

## Impact

Each failed read costs a step; repeated in daily routines it trains the agent to retry rather than
verify paths once. Low individual cost, measurable over a week. No stable baseline: the two scans of
the same reference day covered different session sets.

## Proposed fix

In prompts and notes, reference paths that are verified at run start; when a path-returning note is
stale, delete it rather than leaving a dangling pointer. Check remains: scan signature count.

## Check

`monitor` scan shows `tool:read:FS_NOT_FOUND` ≤ 1 for the workspace over seven days. Result: pending.
