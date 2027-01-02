---
id: 2026-12-27-other-failure-bucket
date: 2026-12-27
status: open
severity: P3
component: other
fingerprint: 404ca62bcb83437a87bda042a3c99db5015a7f3b58cbf68d2176593477eb2d52
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-27
    status: open
    note: created from monitor candidate; unlisted DSH tool names and error codes fold into other:other; unmeasured
  - date: 2026-12-28
    status: open
    note: 2026-12-27 scan records 47/2,911 (1.61%) failures in 35 of 201 sessions; the failures carry 2026-12-25 (1), 2026-12-26 (36) and 2026-12-27 (10) event timestamps. The 47 are 46 run_code CODE_RUN_FAILED results and 1 timeline_tasks TIMELINE_INVALID_ARGUMENT result; 7 web_fetch failures with unlisted codes (5 WEB_FETCH_CONNECTION_TIMEOUT, 1 WEB_ABORTED, 1 WEB_FETCH_CONNECTION_INTERRUPTED) fold to web_fetch:other and 1 web_search WEB_ABORTED folds to web_search:other. Still P3 and unmeasured.
  - date: 2026-12-29
    status: open
    note: 2026-12-28 scan records 107/4,900 (2.18%) failures in 40 of 220 sessions; the failures carry 2026-12-25 (1), 2026-12-26 (68), 2026-12-27 (22) and 2026-12-28 (16) event timestamps. The 107 are 98 run_code CODE_RUN_FAILED results, 7 failures from an unlisted plugin tool with unlisted codes INVALID_TOOL_OUTPUT (3) and UNKNOWN_TOOL (4), and 2 timeline_tasks TIMELINE_INVALID_ARGUMENT results. Still P3 and unmeasured.
  - date: 2026-12-31
    status: open
    note: 2026-12-30 scan records 129/5,071 (2.54%) other:other failures in 48 of 235 sessions; the 129 are 114 run_code CODE_RUN_FAILED results, 5 timeline_tasks TIMELINE_INVALID_ARGUMENT results, 7 failures from an unlisted plugin tool (INVALID_TOOL_OUTPUT 3, UNKNOWN_TOOL 4) and 3 ABORTED_BEFORE_DISPATCH results from unlisted plugin subagent tools. The same allowlist gap emits 16 other:UNKNOWN (absent error code), 4 other:INVALID_ARGS (unlisted code), 10 mcp:other (unlisted MCP error code, 1 session), 7 web_fetch:other (timeout and abort codes) and 1 web_search:other (WEB_ABORTED). Still P3 and unmeasured.
  - date: 2027-01-01
    status: open
    note: 2026-12-31 scan records 139/5,117 (2.72%) other:other failures in 53 of 240 sessions; the failures carry 2026-12-25 (1), 2026-12-26 (68), 2026-12-27 (22), 2026-12-28 (16), 2026-12-29 (12), 2026-12-30 (10) and 2026-12-31 (10) event timestamps. The 139 are 123 run_code CODE_RUN_FAILED results, 6 timeline_tasks TIMELINE_INVALID_ARGUMENT results, 7 failures from an unlisted plugin tool (UNKNOWN_TOOL 4, INVALID_TOOL_OUTPUT 3) and 3 ABORTED_BEFORE_DISPATCH results from unlisted plugin subagent tools. The same allowlist gap emits 16 other:UNKNOWN (absent error code), 4 other:INVALID_ARGS (unlisted code), 10 mcp:other (2 unlisted MCP tools, 1 session), 7 web_fetch:other (timeout and abort codes) and 1 web_search:other (WEB_ABORTED). Still P3 and unmeasured.
  - date: 2027-01-02
    status: open
    note: 2027-01-01 scan records 147/5,186 (2.83%) other:other failures in 57 of 246 sessions; the failures carry 2026-12-25 (1), 2026-12-26 (68), 2026-12-27 (22), 2026-12-28 (16), 2026-12-29 (12), 2026-12-30 (10), 2026-12-31 (10) and 2027-01-01 (8) event timestamps. The 147 are 131 run_code CODE_RUN_FAILED results, 6 timeline_tasks TIMELINE_INVALID_ARGUMENT results, 7 failures from an unlisted plugin tool (UNKNOWN_TOOL 4, INVALID_TOOL_OUTPUT 3) and 3 ABORTED_BEFORE_DISPATCH results from unlisted plugin subagent tools. The same allowlist gap emits 16 other:UNKNOWN (absent error code), 4 other:INVALID_ARGS (unlisted code), 10 mcp:other (1 session), 7 web_fetch:other (timeout and abort codes) and 1 web_search:other (WEB_ABORTED). Still P3 and unmeasured.
---

# Unlisted DSH tool names and error codes fold into the opaque other:other bucket

## Classification

- Kind: harness
- Source: monitor candidate `tool:other:other`; publishable tool and error-code allowlists in `monitor/report.mjs` and `monitor/error-codes.mjs`

## Evidence

2026-12-26 daily scan (window 2026-12-19..2026-12-26; 141 sessions; 0 skipped entries; 0 parse errors) emits candidate `tool:other:other`: 62 failed results out of 3,401 folded `other` calls (1.82%) across 28 of 141 sessions. One failure occurred on 2026-12-25 and 61 on 2026-12-26 across 27 sessions.

A read-only query of the same sessions shows 61 of the 62 failures are one DSH tool (`run_code`) returning an unlisted DSH error code, and the remaining failure is a `timeline_tasks` invalid-argument error on 2026-12-25. Both tool names and both codes reach the report only as `other:other` because they are absent from the publishable allowlists. The same folding places 3,352 `run_code` calls and other unlisted DSH tool calls inside the 3,401-call `other` denominator.

## Impact

The largest failure bucket on 2026-12-26 is opaque: triage cannot see which tool or error code failed, cannot separate 61 occurrences from 1 unrelated failure, and cannot track the signature across days. No token or time waste is measured; the cost is lost attribution in the public report.

## Proposed fix

Add the observed DSH tool names and error codes to the monitor's allowlists while keeping unknown external names folded to `other`, and add focused tests asserting the new names publish while client-identifying names still fold.

## Check

Next daily scan publishes separate signatures for the `run_code` and `timeline_tasks` failures instead of `other:other`; pending.
