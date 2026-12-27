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
