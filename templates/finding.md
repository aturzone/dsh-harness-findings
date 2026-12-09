---
id: YYYY-MM-DD-slug
date: YYYY-MM-DD
status: open
severity: P2
component: <tool or harness surface>
fingerprint: <64 lowercase hex characters>
links:
  branch: none
  discussion: none
history:
  - date: YYYY-MM-DD
    status: open
    note: created from monitor candidate
---

# <Short finding title>

## Classification

- Kind: <harness | tool | prompt-structure | environment | agent-behavior>
- Source: <monitor candidate signature, or `path:line` / event query>

## Evidence

<One reproduction command or exact log query, with counts and the scan window. Redact before saving.>

## Impact

<What the problem costs or risks, and for whom. Write "not measured" when there is no baseline.>

## Proposed fix

<One bounded change, or "none yet". Removal first.>

## Check

<Command that must pass before status becomes `fixed`, plus its result once run.>
