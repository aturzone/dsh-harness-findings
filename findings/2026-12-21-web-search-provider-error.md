---
id: 2026-12-21-web-search-provider-error
date: 2026-12-21
status: open
severity: P2
component: web_search
fingerprint: 43dd4bfee586d207fb75c5e042f8be2bdd1d564e9f72b1c51370d389d9218fff
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-21
    status: open
    note: created from monitor candidate; unmeasured
  - date: 2026-12-23
    status: open
    note: 2026-12-22 scan records 6/6 (100%) failures in 4 of 26 sessions; all six failures carry 2026-12-19 (1) and 2026-12-20 (5) event timestamps, none on 2026-12-22. Count is unchanged from the 2026-12-20 scan; still unmeasured because the baseline is omitted (2026-12-18 and 2026-12-21 have no sessions).
  - date: 2026-12-26
    status: open
    note: 2026-12-25 scan records 7/7 (100%) failures in 5 of 35 sessions; the failures carry 2026-12-19 (1), 2026-12-20 (5) and 2026-12-24 (1) event timestamps, none on 2026-12-25. The count rose from 6 to 7 with a newly observed 2026-12-24 failure, after the 2026-12-22 scan window; still unmeasured because the baseline is omitted (2026-12-18 and 2026-12-21 have no sessions).
  - date: 2026-12-27
    status: open
    note: 2026-12-26 scan records 12/12 (100%) failures in 9 of 141 sessions; the failures carry 2026-12-19 (1), 2026-12-20 (5), 2026-12-24 (1) and 2026-12-26 (5) event timestamps. Five new failures appear on 2026-12-26 after the prior scan (7/7); still unmeasured because the baseline is omitted (2026-12-21 has no sessions).
  - date: 2026-12-28
    status: open
    note: 2026-12-27 scan records 32/33 (97.0%) WEB_PROVIDER_ERROR failures in 27 of 201 sessions; the failures carry 2026-12-19 (1), 2026-12-20 (5), 2026-12-24 (1) and 2026-12-26 (25) event timestamps, none on 2026-12-27. Twenty additional failures on 2026-12-26 appear after nested code-mode dispatch counting; still unmeasured because the baseline is omitted (2026-12-21 has no sessions).
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 27/28 (96.4%) WEB_PROVIDER_ERROR failures in 24 of 220 sessions plus 1 WEB_ABORTED failure; the provider failures carry 2026-12-24 (1), 2026-12-26 (25) and 2026-12-28 (1) event timestamps. The count fell from 32 to 27 because the 2026-12-19 (1) and 2026-12-20 (5) failures left the window, and the 2026-12-28 failure is new; still unmeasured because the baseline is omitted (2026-12-21 has no sessions).
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 32/33 (97.0%) WEB_PROVIDER_ERROR failures in 26 of 235 sessions plus 1 web_search:other WEB_ABORTED failure; the provider failures carry 2026-12-19 (1), 2026-12-24 (1), 2026-12-26 (26), 2026-12-28 (2) and 2026-12-29 (2) event timestamps, none on 2026-12-30. Still unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 32/33 (97.0%) WEB_PROVIDER_ERROR failures in 26 of 240 sessions plus 1 web_search:other WEB_ABORTED failure; the provider failures carry 2026-12-19 (1), 2026-12-24 (1), 2026-12-26 (26), 2026-12-28 (2) and 2026-12-29 (2) event timestamps, none on 2026-12-31. Still unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 31/32 (96.9%) WEB_PROVIDER_ERROR failures in 25 of 246 sessions plus 1 web_search:other WEB_ABORTED failure; the provider failures carry 2026-12-19 (1), 2026-12-26 (26), 2026-12-28 (2) and 2026-12-29 (2) event timestamps, none on 2027-01-01. The 2026-12-24 failure left the window. Still unmeasured.
---

# Every web_search call fails with a provider error

## Classification

- Kind: tool
- Source: monitor candidate `tool:web_search:WEB_PROVIDER_ERROR`

## Evidence

2026-12-20 scan, 24 sessions over the 2026-12-13..2026-12-20 window: 6 `WEB_PROVIDER_ERROR`
failures out of 6 `web_search` calls (100%), appearing in 4 sessions on the 2026-12-19 (1) and
2026-12-20 (5) event days. Re-running the daily monitor for the same reference day reproduces
signature `tool:web_search:WEB_PROVIDER_ERROR` with count 6 and calls 6.

## Impact

Every search attempt in the window fails, costing a tool step and a retry turn for each attempt; no
successful `web_search` call was observed. No baseline exists (the report omits it because one
prior day has no sessions), so the cost is not measured.

## Proposed fix

Verify the web search provider configuration and credential for the profile, since a missing,
revoked, or unreachable provider surfaces as `WEB_PROVIDER_ERROR`; if configuration is valid,
surface the provider failure cause in the tool result. Removal or config change first, no new
dependency.

## Check

The next daily monitor scan over its seven-day window shows `tool:web_search:WEB_PROVIDER_ERROR`
count 0 with at least one successful `web_search` call. Result: pending.
