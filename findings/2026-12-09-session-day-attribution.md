---
id: 2026-12-09-session-day-attribution
date: 2026-12-09
status: fix-ready
severity: P2
component: monitor
fingerprint: cc9c671ccaf34d387aab191dd719a5b44da795835e968c1f040c25deb614981f
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-09
    status: fix-ready
    note: created from manual evidence during the first self-review
  - date: 2026-12-10
    status: fix-ready
    note: same reference day re-scanned with different totals and again no baseline row; fix scoped and deferred as not bounded (discovery bounds, per-day counting, CLI window tests)
  - date: 2026-12-11
    status: fix-ready
    note: 2026-12-10 scan quantifies the defect; the reference-day row's two session files hold 5,326 timed events over 17 calendar days, but only 505 events and 80 of the 848 tool calls fall on 2026-12-10, and one session spans 2026-11-23 to 2026-12-10 with its whole history attributed to the row. Baseline still absent. No fix attempted: per-event day bucketing is not one bounded component.
  - date: 2026-12-12
    status: fix-ready
    note: 2026-12-11 scan repeats the pattern; the two attributed session files hold 5,257 timed events over 2026-11-23..2026-12-11, but only 394 events, 65 of the 838 tool calls, 0 of the 11 tool errors, 0 of the 26 retries and 0 of the 44 subagent spawns fall on 2026-12-11. 773 of the 838 tool calls (92.2%) belong to earlier days. Baseline still absent: only three of the eight mtime days hold sessions, while event timestamps cover all eight. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-13
    status: fix-ready
    note: 2026-12-12 scan records the same 32 session files; the reference-day row holds 2 sessions and 850 tool calls, but 0 of the 34 failed tool results carry a 2026-12-12 event timestamp (28 fall on 2026-12-09, 3 on 2026-11-28, 2 on 2026-11-23, 1 on 2026-12-01). The 2026-12-11 history row disappeared as the two long-lived sessions' mtime moved to 2026-12-12. Baseline still absent: only three of the eight mtime days hold sessions. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures.
  - date: 2026-12-14
    status: fix-ready
    note: 2026-12-13 scan records 5 reference-day sessions and 935 tool calls, but only 534 of 5,928 events (9.0%), 78 of 935 tool calls (8.3%), 0 of 13 tool errors, 0 of 26 retries and 0 of 44 subagent spawns carry a 2026-12-13 event timestamp; the 13 errors fall on 2026-11-23 (2), 2026-11-28 (3), 2026-12-01 (1), 2026-12-09 (5) and 2026-12-12 (2). Baseline still absent: 4 of the 8 mtime days hold sessions while the five attributed sessions span 20 event days (2026-11-23..2026-12-13). No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-15
    status: fix-ready
    note: 2026-12-14 scan records 37 sessions across 5 mtime days and 2 reference-day sessions with 557 steps, 808 tool calls and 11 tool errors, but only 62 of 5,188 timed events (1.2%) and 2 of 808 tool calls (0.2%) carry a 2026-12-14 event timestamp; 0 of 11 tool errors, 0 of 26 retries and 0 of 44 subagent spawns fall on 2026-12-14. The 11 errors fall on 2026-11-23 (2), 2026-11-28 (3), 2026-12-01 (1) and 2026-12-09 (5). Baseline still absent: 5 of the 8 mtime days hold sessions while the 37 sessions span 21 event days (2026-11-23..2026-12-14). No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-17
    status: fix-ready
    note: 2026-12-16 scan records 42 sessions across 7 mtime days and 4 reference-day sessions with 569 steps, 828 tool calls and 11 tool errors, but only 144 of 5,363 timed events (2.7%) and 17 of 828 tool calls (2.1%) carry a 2026-12-16 event timestamp; 0 of 11 tool errors, 0 of 44 subagent spawns and 10 of 36 retries fall on 2026-12-16. The 11 errors fall on 2026-11-23 (2), 2026-11-28 (3), 2026-12-01 (1) and 2026-12-09 (5). Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-11 is empty) while the 42 sessions span 23 event days (2026-11-23..2026-12-16). No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-19
    status: fix-ready
    note: 2026-12-18 scan records 14 sessions across 7 mtime days and 1 reference-day session with 56 turns, 563 steps, 813 tool calls and 11 tool errors, but only 25 of 7,399 timed events (0.3%), 0 of 813 tool calls, 0 of 11 tool errors, 0 of 60 verification runs, 0 of 44 subagent spawns, 0 of 1 compactions and 5 of 36 retries carry a 2026-12-18 event timestamp. The 11 errors fall on 2026-11-23 (2), 2026-11-28 (3), 2026-12-01 (1) and 2026-12-09 (5). Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-11 is empty) while the 14 sessions span 25 event days (2026-11-23..2026-12-18). No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-20
    status: fix-ready
    note: 2026-12-19 scan records 15 sessions across 7 mtime days and 2 reference-day sessions with 37 steps, 57 tool calls and 0 tool errors, but only 314 of 2,474 timed events (12.7%), 57 of 386 tool calls (14.8%) and 3 of 16 verification runs carry a 2026-12-19 event timestamp; 0 of 3 tool errors and 0 of 10 retries fall on 2026-12-19 (the reference row's 5 retries carry 2026-12-18 timestamps); subagent spawns and compactions are 0 in the window. The 2026-12-18 row from the previous scan (1 session, 56 turns, 563 steps, 813 tool calls, 11 tool errors, 36 retries, 1 compaction, 60 verification runs, 44 subagent spawns) is absent from this scan because that session's mtime moved to 2026-12-20. Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-18 is empty) while the 15 sessions span 10 event days (2026-11-27..2026-12-19). No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-21
    status: fix-ready
    note: 2026-12-20 scan records 24 sessions across 7 mtime days and 11 reference-day sessions with 80 turns, 1238 steps, 1995 tool calls, 25 tool errors, 41 retries, 1 compaction, 143/143 verification runs and 1 unverified claim, but only 6,423 of 11,815 timed events (54.4%), 1,169 of 1,995 tool calls (58.6%), 13 of 25 tool errors, 83 of 143 verification runs and 4 of 48 subagent spawns inside those reference-day sessions carry a 2026-12-20 event timestamp; 0 of 41 retries and 0 of 1 compactions fall on 2026-12-20 (the compaction carries a 2026-12-02 timestamp). Two of the 11 reference-day sessions span multiple event days (3 and 27 days); the 2026-12-18 row is absent from the history although 59 events in the scan carry 2026-12-18 timestamps. Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-18 is empty) while the 24 sessions span 27 event days (2026-11-23..2026-12-20). No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-23
    status: fix-ready
    note: 2026-12-22 scan records 26 sessions across 6 mtime days and 8 reference-day sessions with 75 turns, 973 steps, 1,442 tool calls, 13 tool errors, 56 retries, 1 compaction, 121/121 verification runs and 0 unverified claims, but only 1,779 of 9,158 timed events (19.4%) in those reference-day sessions carry a 2026-12-22 event timestamp; 275 of 1,442 tool calls (19.1%), 0 of 13 tool errors, 18 of 121 verification runs, 0 of 44 subagent spawns, 15 of 56 retries and 0 of 1 compactions fall on 2026-12-22. Across the scan 15,780 timed events span 29 event days (2026-11-23..2026-12-22) and 8 sessions span multiple event days. Baseline still absent: 6 of the 8 mtime days hold sessions (2026-12-18 and 2026-12-21 are empty) while the 26 sessions span 29 event days. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-26
    status: fix-ready
    note: 2026-12-25 scan records 35 sessions across 6 mtime days and 6 reference-day sessions with 79 turns, 921 steps, 1,262 tool calls, 14 tool errors, 67 retries, 1 compaction, 113/113 verification runs and 1 completion claim, but only 304 of 921 steps (33.0%), 387 of 1,262 tool calls (30.7%), 9 of 79 turns, 2 of 14 tool errors, 16 of 67 retries, 47 of 113 verification runs, 0 of 1 compactions and 0 of 44 subagent spawns carry a 2026-12-25 event timestamp; one reference-day session spans 33 event days (2026-11-23..2026-12-25). Across the scan 29,000 timed events span 33 event days and 8 sessions span multiple event days. Baseline still absent: 6 of the 8 mtime days hold sessions (2026-12-18 and 2026-12-21 are empty) while the 35 sessions span 33 event days. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-27
    status: fix-ready
    note: 2026-12-26 scan records 141 sessions across 7 mtime days and 107 reference-day sessions with 216 turns, 5,023 steps, 5,506 tool calls, 84 tool errors, 75 retries, 2 interrupts, 6 compactions, 244/244 verification runs and 52 unverified completion claims, but only 43,199 of 49,519 timed events (87.2%), 4,571 of 5,506 tool calls (83.0%), 72 of 84 tool errors, 18 of 75 retries, 161 of 244 verification runs, 5 of 6 compactions and 5 of 49 subagent spawns carry a 2026-12-26 event timestamp; 1 of 107 reference-day sessions spans multiple event days. Across the scan 72,199 timed events span 34 event days (2026-11-23..2026-12-26) and 8 sessions span multiple event days. Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-21 is empty) while the 141 sessions span 34 event days. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-28
    status: fix-ready
    note: 2026-12-27 scan records 201 sessions across 7 mtime days and 63 reference-day sessions with 147 turns, 2,072 steps, 3,252 tool calls, 45 tool errors, 67 retries, 0 interrupts, 2 compactions, 322/323 verification runs, 16 completion claims and 9 unverified completion claims, but only 10,772 of 19,100 timed events (56.4%), 1,998 of 3,252 tool calls (61.4%), 24 of 45 tool errors, 10 of 67 retries, 191 of 323 verification runs, 0 of 2 compactions and 0 of 49 subagent spawns carry a 2026-12-27 event timestamp; 3 of 63 reference-day sessions span multiple event days. Across the scan 72,430 timed events span 35 event days (2026-11-23..2026-12-27) and 9 sessions span multiple event days. Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-21 is empty) while the 201 sessions span 35 event days. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-29
    status: fix-ready
    note: 2026-12-28 scan records 220 sessions across 7 mtime days and 29 reference-day sessions with 70 turns, 2,367 steps, 5,070 tool calls, 112 tool errors, 10 retries, 0 interrupts, 7 compactions, 493/493 verification runs, 7 completion claims and 2 unverified completion claims, but only 9,194 of 23,603 timed events (39.0%), 1,658 of 5,070 tool calls (32.7%), 40 of 112 tool errors, 0 of 10 retries, 275 of 493 verification runs, 2 of 7 compactions and 0 of 86 subagent spawns carry a 2026-12-28 event timestamp; 1 of 29 reference-day sessions spans multiple event days. Across the scan 82,365 timed events span 35 event days (2026-11-24..2026-12-28) and 8 sessions span multiple event days. Baseline still absent: 7 of the 8 mtime days hold sessions (2026-12-21 is empty) while the 220 sessions span 35 event days. No fix attempted: the fix still spans discovery, metrics, aggregate, report and fixtures, not one bounded component.
  - date: 2026-12-31
    status: fix-ready
    note: 2026-12-30 scan records 12 reference-day sessions with 1,026,975,860 tokens, 64 retries, 574 inbox splices, 6 interrupts and 5 compactions, but an event-day query places only 16 turns, 555 steps, 784 tool calls, 6 retries, 58 inbox splices, 3 interrupts, 0 compactions and 115,505,965 tokens on 2026-12-30; the reference-day sessions' events span 2026-11-23..2026-12-30. The event:llm-retry:spike (64 vs baseline median 10, 6.4x) and event:agent-inbox-spliced:spike (574 vs 102, 5.6x) candidates are artifacts of this attribution defect, with only 6 retries and 58 inbox splices on the event day. No fix attempted: the fix still spans discovery, metrics, report and fixtures, not one bounded component.
  - date: 2027-01-01
    status: fix-ready
    note: 2026-12-31 scan records 13 reference-day sessions with 129 turns, 2,371 steps, 3,004 tool calls, 59 tool errors, 58 retries, 3 interrupts, 5 compactions, 570 inbox splices and 1,024,922,141 tokens, but an event-day query over the same 240 sessions places only 12 turns, 388 steps, 635 tool calls, 20 tool errors, 0 retries, 0 interrupts, 0 compactions, 28 inbox splices and 56,386,257 tokens on 2026-12-31; the reference-day sessions' events span 2026-11-23..2026-12-31 across 38 event days (3,723 of 20,141 timed events on 2026-12-31) and 2 of 13 sessions span multiple event days. The event:llm-retry:spike (58 vs baseline median 10, 5.8x) and event:agent-inbox-spliced:spike (570 vs 34, 16.8x) candidates are artifacts of this attribution defect. No fix attempted: the fix still spans discovery, metrics, report and fixtures, not one bounded component.
  - date: 2027-01-02
    status: fix-ready
    note: 2027-01-01 scan records 12 reference-day sessions with 130 turns, 2,374 steps, 3,014 tool calls, 57 tool errors, 59 retries, 3 interrupts, 5 compactions, 574 inbox splices and 1,028,987,538 tokens, but an event-day query over the same 246 sessions places only 13 turns, 407 steps, 671 tool calls, 18 tool errors, 1 retry, 0 interrupts, 0 compactions, 32 inbox splices and 59,894,066 tokens on 2027-01-01; the reference-day sessions' events span 2026-11-23..2027-01-01 across 39 event days (3,790 of 99,243 timed events on 2027-01-01) and 1 of 12 sessions spans multiple event days. The event:llm-retry:spike (59 vs baseline median 8, 7.375x) and event:agent-inbox-spliced:spike (574 vs 34, 16.88x) candidates are artifacts of this attribution defect. No fix attempted: the fix still spans discovery, metrics, report and fixtures, not one bounded component.
---

# Long-lived sessions are attributed to their last write day

## Classification

- Kind: harness
- Source: manual evidence, `monitor/scan.mjs` mtime filter + `monitor/metrics.mjs` sessionRef

## Evidence

`stat` of the daily contributor session reports `mtime=2026-12-09 09:36`. Its recorded events span
`2026-11-24 09:30` to `2026-12-09 09:36` (first/last event timestamps). The monitor attributes the
whole session to 2026-12-09; running `monitor/cli.mjs --since 2026-12-02 --until 2026-12-09
--reference-day 2026-12-09` reports `sessions: 30 over 1 day(s)` and only a 2026-12-09 row, so the
seven-day baseline is empty for every active day.

The defect reproduces across scans of one reference day. A 2026-12-09 report written earlier in the
day recorded 94 turns and 2,437 tool calls; the full-day scan recorded 79 turns and 1,955 tool calls.
A session whose mtime moved past the window left the day, so the same calendar day produced different
totals without any behavior change. The 2026-12-08 report also prints "No sessions on the reference
day" while its history row is 2026-12-01 (2 sessions): the report day can be empty while the work
exists on another write day.

## Impact

The seven-day baseline is empty in every report, so no review ratio or floor gate can pass, and the
reference day can show zero sessions while work exists. Per-day totals and every candidate count
derived from them change when a session file is written again, so the daily report is not reproducible
and historical comparisons are false signals.

## Proposed fix

Bucket event-derived counters by each event's own `time` (epoch ms), and drop the mtime upper bound
from discovery while keeping the `since` pre-filter, so a session written after the window still
contributes its in-window events. Keep mtime only for discovery. Add a fixture where one session has
events on three days and assert three day rows plus a stable reference-day row after the file mtime
moves.

## Check

`node --test` in the tuning repo with a multi-day fixture, then
`monitor/cli.mjs --since <day-7> --reference-day <day>` prints more than one day row and a baseline
for a long-lived session. Result: not yet run.
