# Connect agents around a shared task

A release engineer asks a build agent to check an SDK. The build agent needs an environment name. By the time a second assistant opens the ticket, the engineer has selected a different build. Should the assistant answer the old question?

The transport can reach the service. The task says it is waiting. Only the current ticket can tell the assistant that the target changed.

## Choose a starting point

| I want to… | Start here | Availability |
| --- | --- | --- |
| Connect two peers I control | [Run the native SDK demo](getting-started.md) | Published packages |
| Test without installing an SDK | [Check the recorded handoffs](evaluation.md) | Source, Python standard library |
| Work with another team | [Review a proposed agreement](partnerships.md) | Local preview |
| Switch assistants on a ticket | [Follow W17](handoff.md) | Local preview |
| Find out whether CI ran | [Recover the original job](recovery.md) | Local preview |
| Reach a service behind a private network | [Evaluate private HTTP](private-http-preview.md) | Matching preview builds |

## Where each decision lives

The caller’s host owns identity, credentials and the local work record. The work owner maintains the current goal and approves specific actions. The service decides what it accepts. A separate job system can supply evidence of execution. A release owner decides whether that evidence applies.

Use an existing authorized service route when one is available. A2A carries tasks, MCP can expose a restricted set of actions, and the peer runtime supplies an optional network path. No central AgentAnycast account, public agent directory or shared chat log is required for these examples.

## What the preview assumes

The two assistants use a trusted workspace under the same identity. Both organizations already have a trusted channel. The examples use loopback services and synthetic approvals. They do not establish interoperability between independent production operators. Package installs alone do not include the preview setup.

[Read the implementation roadmap](https://github.com/AgentAnycast/agentanycast/blob/main/docs/development-roadmap.md) or [inspect the test boundaries](evaluation.md).
