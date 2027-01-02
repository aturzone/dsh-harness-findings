---
id: 2026-12-28-web-fetch-redirect-blocked
date: 2026-12-28
status: open
severity: P3
component: web_fetch
fingerprint: 80a4f1ab6bf732bc5754118f38f919912391a1d545513c85afc3d3721c77cd9f
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-28
    status: open
    note: created from monitor candidate; 12 failures across 7 sessions and two event days, mostly nested calls; not promoted to P2 because the seven-day baseline is omitted; unmeasured
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 11/363 (3.03%) failures in 6 of 220 sessions; all 11 failures are nested code-mode dispatches and carry 2026-12-26 event timestamps; the 2026-12-20 failure left the window with its session. Still P3 and unmeasured.
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 11/375 (2.93%) failures in 6 of 235 sessions; all 11 failures are nested code-mode dispatches and carry 2026-12-26 event timestamps only, unchanged from the prior scan. Still P3 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 11/372 (2.96%) failures in 6 of 240 sessions; all 11 failures are nested code-mode dispatches and carry 2026-12-26 event timestamps only, unchanged from the prior scan. Still P3 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 11/371 (2.96%) failures in 6 of 246 sessions; all 11 failures are nested code-mode dispatches and carry 2026-12-26 event timestamps only, unchanged from the prior scan. Still P3 and unmeasured.
---

# web_fetch redirects are blocked in repeated calls

## Classification

- Kind: tool
- Source: monitor candidate `tool:web_fetch:WEB_REDIRECT_BLOCKED`

## Evidence

2026-12-27 daily scan (window 2026-12-20..2026-12-27; 201 sessions; 0 skipped entries; 0 parse errors; baseline omitted because 2026-12-21 has no sessions) emits candidate `tool:web_fetch:WEB_REDIRECT_BLOCKED`: 12 failed results out of 373 `web_fetch` calls (3.22%) across 7 of 201 sessions. Eleven of the 12 failures are nested code-mode dispatches; they carry 2026-12-20 (1) and 2026-12-26 (11) event timestamps. Re-running the daily monitor for reference day 2026-12-27 reproduces the candidate with the same fingerprint.

## Impact

Twelve of 373 `web_fetch` calls (3.22%) across 7 sessions are rejected at a redirect with no fetched content, each costing the call and a retry. No seven-day baseline exists, so the net token and turn cost is `unmeasured`.

## Proposed fix

Measure first: inspect whether the blocked redirects target disallowed destinations and whether the tool could follow safe same-origin redirects or name the redirect restriction in its result. Add a focused tool test for the chosen behavior. No fix attempted.

## Check

Next daily scans show `tool:web_fetch:WEB_REDIRECT_BLOCKED` count 0 while `web_fetch` calls remain exercised. Result: pending.
