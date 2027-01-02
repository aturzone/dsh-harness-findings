---
id: 2026-12-27-ptc-dispatch-verification-gap
date: 2026-12-27
status: fixed
severity: P2
component: verification
fingerprint: 03e4639b3a76362b8f0f3c20c63febc3a8dd8b91caa7a2b6923ffc99f49c2730
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-27
    status: fixed
    note: created from monitor candidate; classified harness (monitor ignores nested code-mode dispatch events); bounded fix in monitor metrics with focused test; 99/99 tests pass and re-scan lowers unverified claims from 53 to 17; committed locally because the configured tuning remote is unavailable
  - date: 2026-12-28
    status: fixed
    note: 2026-12-27 scan still emits event:completion-claim:unverified with 26 of 90 window claims (9 of 16 reference-day claims) unverified and verification 998/999 passed; the scan includes 4,747 nested code-mode tool calls in 14,255 total tool calls. No regression evidence; residual unverified claims remain agent-level and do not reopen this monitor fix.
  - date: 2026-12-29
    status: fixed
    note: 2026-12-28 scan still emits event:completion-claim:unverified with 27 of 91 window claims (2 of 7 reference-day claims) unverified and verification 1301/1302 window (493/493 reference day) passed; the scan includes 7,319 nested code-mode tool calls in 17,110 total tool calls. No regression evidence; residual unverified claims remain agent-level and do not reopen this monitor fix.
  - date: 2026-12-31
    status: fixed
    note: 2026-12-30 scan still emits event:completion-claim:unverified with 27 of 96 window completion claims (28.1%) unverified and verification 1,660/1,661 window (326/326 reference day) passed; the reference-day row records 4 completion claims and 0 unverified. No regression evidence; residual unverified claims remain agent-level and do not reopen this monitor fix.
  - date: 2027-01-01
    status: fixed
    note: 2026-12-31 scan still emits event:completion-claim:unverified with 27 of 96 window completion claims (28.1%) unverified and verification 1,448/1,449 window (318/318 reference day) passed; the reference-day row records 5 completion claims and 0 unverified. No regression evidence; residual unverified claims remain agent-level and do not reopen this monitor fix.
  - date: 2027-01-02
    status: fixed
    note: 2027-01-01 scan still emits event:completion-claim:unverified with 27 of 100 window completion claims (27.0%) unverified and verification 1,511/1,512 window (328/328 reference day) passed; the reference-day row records 7 completion claims and 0 unverified. No regression evidence; residual unverified claims remain agent-level and do not reopen this monitor fix.
---

# Nested code-mode tool dispatches are ignored, misreporting verification and unverified completions

## Classification

- Kind: harness
- Source: monitor candidate `event:completion-claim:unverified`; `monitor/metrics.mjs` event switch omits `tool/ptc-dispatch-start` and `tool/ptc-dispatch`

## Evidence

2026-12-26 daily scan (window 2026-12-19..2026-12-26; 141 sessions; 0 skipped entries; 0 parse errors; baseline omitted because 2026-12-21 has no sessions) reports candidate `event:completion-claim:unverified`: 53 unverified completions of 75 completion claims (70.67%), with a reference-day row of 52 of 58 claims (89.7%) across 107 sessions; counted verification is 244/244 passed.

A read-only event query over the same session set finds 5,613 `tool/ptc-dispatch-start` and 5,613 `tool/ptc-dispatch` events, all timestamped 2026-12-26. These carry nested code-mode tool calls that the reducer's event switch ignores: 2,270 nested `bash` calls, of which 274 match the verification command pattern and all 274 pass, plus 74 nested failed dispatches. Thirty-six of the 53 unverified-completion sessions (36 of the 52 on the reference day) contain at least one passing nested verification call. Counting those events changes report totals from 9,196 to 14,809 tool calls, 101 to 175 tool errors, 676/676 to 950/950 verification runs, and 53 to 17 unverified completion claims (reference day 52 to 16).

## Impact

Sessions that verify work through code-mode tool calls are marked unverified, inflating the unverified-completion signal and misattributing a monitor gap to agent behavior; nested tool calls and failures also disappear from tool usage and failure signatures. No seven-day baseline exists, so token or time waste is not measured; the measurement error reproduces deterministically on the reference day.

## Proposed fix

Count `tool/ptc-dispatch-start` and `tool/ptc-dispatch` events in the metrics reducer the same way as `tool/call` and `tool/result`, pairing them by parent and sub-call ids and including verification outcomes, tool errors/signatures, and agent-team counters. Added a focused reducer test with passing and failing nested verification calls, nested errors, a nested subagent, and an orphan result.

## Check

`node --test` in the tuning repo (under the heavy-command guard): 99 passed, 0 failed. Re-scan of 2026-12-26 with the patched monitor: 950/950 verification runs passed, 17 unverified completion claims (reference day 16), 14,809 tool calls, 175 tool errors. Fix committed locally as `db2c719`; push to the configured remote failed because the repository was not found.
