# Agree on a limited capability

A release team wants two comparisons. The service owner can offer one. Before sending the build identifiers, work out whether the available evidence can answer the original question.

## Establish who is involved

1. Verify the owner, tenant, caller account, capability and trust root through a channel both sides already trust. Treat an invitation as a reference only.
2. Ask what inputs can leave the caller, what outputs may come back, how many checks are available, when access ends and who can revoke it.
3. Compare the offer against the request. If several partners qualify, ask the operator to choose. If none qualifies, stop.

## Inspect the trade-off

| Existing baseline | New approval | Result in the local exercise |
| --- | --- | --- |
| Wrong snapshot | Irrelevant | Decline, no job |
| Correct snapshot | Missing | Wait, no job |
| Correct snapshot | Current | Run one job and return evidence |

The team may accept a smaller offer only if the approved baseline covers the omitted check. An agreement can be reused for another ticket. Each job needs a new authorization.

[Inspect the three runs](https://github.com/AgentAnycast/agentanycast/blob/main/tests/roadmap/evidence/agreement.jsonl) · [Configure the two roles](https://github.com/AgentAnycast/agentanycast/tree/main/examples/15-partnership)

## End the relationship

Pause locally to block new work, then check outstanding operations with the owner. Revoke service access separately. A new invitation gets a new reference. Keep the previous journal through the retention period so a restored copy cannot silently resume.

Use your existing approval system if it already handles these steps. The optional partner CLI models them locally. It does not establish trust in a stranger.

Next, [carry the approved intent into a handoff](handoff.md).
