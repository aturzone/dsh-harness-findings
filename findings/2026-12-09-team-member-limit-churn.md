---
id: 2026-12-09-team-member-limit-churn
date: 2026-12-09
status: open
severity: P2
component: spawn_teammate
fingerprint: c7c1eedf899da58e767bc699ac20a3e10a6bdba16fd82e066dbae108a4488749
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-09
    status: open
    note: created from monitor candidate
  - date: 2026-12-10
    status: open
    note: full-day re-scan of 2026-12-09 confirms 3/11; unmeasured; fingerprint normalized to the monitor digest
  - date: 2026-12-11
    status: open
    note: 2026-12-10 scan records 3/11 again; all three events carry 2026-11-28 timestamps, so this is re-attribution of the same failures, not a new occurrence. Still unmeasured.
  - date: 2026-12-12
    status: open
    note: 2026-12-11 scan records 3/11 again; all three events carry 2026-11-28 timestamps and none fall on 2026-12-11. Still unmeasured; no new occurrence.
  - date: 2026-12-13
    status: open
    note: 2026-12-12 scan records 3/11 again; all three events carry 2026-11-28 timestamps and none fall on 2026-12-12. Still unmeasured; no new occurrence.
  - date: 2026-12-14
    status: open
    note: 2026-12-13 scan records 3/11 again; all three failures carry 2026-11-28 event timestamps and none fall on 2026-12-13. Still unmeasured; no new occurrence.
  - date: 2026-12-15
    status: open
    note: 2026-12-14 scan records 3/11 again; all three failures carry 2026-11-28 event timestamps and none fall on 2026-12-14. Still unmeasured; no new occurrence.
  - date: 2026-12-17
    status: open
    note: 2026-12-16 scan records 3/11 again; all three failures carry 2026-11-28 event timestamps and none fall on 2026-12-16. Still unmeasured; no new occurrence.
  - date: 2026-12-19
    status: open
    note: 2026-12-18 scan records 3/11 again; all three failures carry 2026-11-28 event timestamps and none fall on 2026-12-18. Still unmeasured; no new occurrence.
  - date: 2026-12-20
    status: open
    note: 2026-12-19 scan records 0 spawn_teammate calls and no TEAM_MEMBER_LIMIT failure; the 3 failures in the 2026-12-18 scan carried 2026-11-28 event timestamps and left the window with their session. Absence is a scan-window change, not evidence of behavior change; still P2 and unmeasured.
  - date: 2026-12-21
    status: open
    note: 2026-12-20 scan records 3/11 (27.3%) across 24 sessions; all three failures carry 2026-11-28 event timestamps in one session and none fall on 2026-12-20. The failures reappeared with a long-lived session's window entry after being absent from the 2026-12-19 scan; presence is a scan-window change, not a new occurrence. Still P2 and unmeasured.
  - date: 2026-12-23
    status: open
    note: 2026-12-22 scan records 3/11 (27.3%) in 1 of 26 sessions; all three failures carry 2026-11-28 event timestamps, none on 2026-12-22. Unchanged from the prior scan; still P2 and unmeasured.
  - date: 2026-12-26
    status: open
    note: 2026-12-25 scan records 3/11 (27.3%) across 35 sessions in 1 session; all three failures carry 2026-11-28 event timestamps, none on 2026-12-25. Unchanged from the prior scan; still P2 and unmeasured.
  - date: 2026-12-27
    status: open
    note: 2026-12-26 scan records 3/11 (27.3%) in 1 of 141 sessions; all three failures carry 2026-11-28 event timestamps, none on 2026-12-26. Unchanged from the prior scan; still P2 and unmeasured.
  - date: 2026-12-28
    status: open
    note: 2026-12-27 scan records 3/11 (27.3%) failures in 1 of 201 sessions; all three failures carry 2026-11-28 event timestamps, none on 2026-12-27. Unchanged from the prior scan; still P2 and unmeasured.
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 0 spawn_teammate calls and no TEAM_MEMBER_LIMIT failure; the 3 failures in the prior scans carried 2026-11-28 event timestamps and left the window with their session. Absence is a scan-window change, not evidence of behavior change; still P2 and unmeasured.
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 3/11 (27.3%) TEAM_MEMBER_LIMIT failures in 1 of 235 sessions, appearing in the 2026-12-30 mtime row; an event-day query attributes all three to 2026-11-28, none to 2026-12-30, so the reappearance is the day-attribution defect plus a long-lived session's mtime move, not a new occurrence. Still P2 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 3/11 (27.3%) TEAM_MEMBER_LIMIT failures in 1 of 240 sessions; all three carry 2026-11-28 event timestamps, none on 2026-12-31, so this is the same re-attributed occurrences, not a new event. Still P2 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 3/11 (27.3%) TEAM_MEMBER_LIMIT failures in 1 of 246 sessions; all three carry 2026-11-28 event timestamps, none on 2027-01-01, so this is the same re-attributed occurrences, not a new event. Still P2 and unmeasured.
---

# Team member limit is hit repeatedly instead of reusing idle teammates

## Classification

- Kind: agent-behavior
- Source: monitor candidate `tool:spawn_teammate:TEAM_MEMBER_LIMIT`

## Evidence

2026-12-09 scan, 30 sessions: 3 failures out of 11 `spawn_teammate` calls (27.3% error rate),
signature `tool:spawn_teammate:TEAM_MEMBER_LIMIT`. The full-day re-scan records the same 3/11.

## Impact

Each failed spawn costs a turn and leaves the intended work unassigned; the Lead then re-plans.
Not measured against a baseline (first occurrence recorded); `unmeasured`.

## Proposed fix

Before spawning, list active teammates and assign to an idle one; check the remaining member
budget first. Add that step to the agent-team operating guidance and to the daily contributor
prompt, then watch the signature for one week.

## Check

Next daily scans show `tool:spawn_teammate:TEAM_MEMBER_LIMIT` count ≤ 1 and no repeated
`TEAM_MEMBER_LIMIT` bursts. Result: pending.
