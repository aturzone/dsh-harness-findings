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

## Impact

A long-running session pollutes "today" with weeks of turns and tokens, hides the true per-day
history, and makes every baseline spike/deficit a false signal. The daily review can report "no
baseline" or a wildly inflated day without any measured change in behavior.

## Proposed fix

Bucket event-derived counters by each event's own timestamp (or at minimum by `turn/start` times)
instead of the file mtime; keep mtime only for discovery pre-filtering/scan window selection.
Add a fixture where one session has events on three days and assert three day rows.

## Check

`node --test` in the tuning repo with a multi-day fixture, then
`monitor/cli.mjs --since <day-7> --reference-day <day>` prints more than one day row and a baseline
for a long-lived session. Result: not yet run.
