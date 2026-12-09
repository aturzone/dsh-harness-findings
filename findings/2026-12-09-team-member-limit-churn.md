---
id: 2026-12-09-team-member-limit-churn
date: 2026-12-09
status: open
severity: P2
component: spawn_teammate
fingerprint: 8f4c5ff7d8988e4f99b6053d2487cdfa21e51044356e529e2196430aeef4a9f4
links:
  branch: none
  discussion: none
history:
  - date: 2026-12-09
    status: open
    note: created from monitor candidate
---

# Team member limit is hit repeatedly instead of reusing idle teammates

## Classification

- Kind: agent-behavior
- Source: monitor candidate `tool:spawn_teammate:TEAM_MEMBER_LIMIT`

## Evidence

2026-12-09 scan, `deepseek-harness` workspace: 3 failures out of 11 `spawn_teammate` calls
(27.3% error rate), signature `tool:spawn_teammate:TEAM_MEMBER_LIMIT`.

## Impact

Each failed spawn costs a turn and leaves the intended work unassigned; the Lead then re-plans.
Not measured against a baseline (first occurrence recorded).

## Proposed fix

Before spawning, list active teammates and assign to an idle one; check the remaining member
budget first. Add that step to the agent-team operating guidance and to the daily contributor
prompt, then watch the signature for one week.

## Check

Next daily scans show `tool:spawn_teammate:TEAM_MEMBER_LIMIT` count ≤ 1 and no repeated
`TEAM_MEMBER_LIMIT` bursts. Result: pending.
