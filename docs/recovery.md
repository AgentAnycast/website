# Recover a job after a lost reply

A service can accept a request and then lose the response. A new request could start a second job. Keep the original operation ID and ask three different questions.

## Did the service accept this exact input?

Query the original task under fresh authorization. Match the caller, grant, task, context and exact input. When service history is too short, a matching [optional receipt](https://github.com/AgentAnycast/agentanycast/blob/main/docs/delegation-profile.md) can establish what the owner recorded. If the evidence conflicts, stop and ask the owner.

## Did the job run?

| Job lookup | Safe next step |
| --- | --- |
| One matching job | Read the recorded job and verify its business reference |
| Temporarily absent | Wait for visibility and query the same reference |
| Multiple candidates or missing read access | Keep the outcome unknown and escalate to the owner |
| Accepted request with no execution record | Report acceptance separately from execution |

Do not create a new operation ID to clear an unknown outcome. The local journal and external CI system commit independently.

## Does the result answer the current question?

Match the build digest, environment, result reference, allowed use and expiration against the latest ticket. A passing check against yesterday’s build cannot approve today’s build. If an environment is missing, identify the gap and request approval before widening scope.

The exercise records a recommendation for the release owner. It never deploys or rolls back software.

[Inspect the independent job example](https://github.com/AgentAnycast/agentanycast/tree/main/examples/16-independent-job) · [Compare recovery approaches](evaluation.md)
