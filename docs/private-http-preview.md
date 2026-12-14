# Private HTTP preview

An existing route is enough for [partner agreements](partnerships.md) and [work handoffs](handoff.md). Only evaluate a new transport when necessary.

**Local evaluation build.** Use the native [SDK quick start](/docs/getting-started) to run the published agent demo. The private HTTP workflow below requires a separate build on both peers. The public package version alone cannot identify a compatible build.

## Already have a route to an A2A service?

Start with the existing authorized connection. The standalone local evaluation kit runs on macOS arm64 with Python 3.14. It uses a trusted loopback endpoint and requires no peer nodes. These kits are local build artifacts. The public SDK demo has separate installation instructions.

| Need | Evaluation path | Limit |
|---|---|---|
| Check a service | Run the standalone service check with the service owner's approval | Default check only queries ListTasks. A positive result says nothing about replay safety |
| Switch assistants | Start with a private work record, then reopen it with the same account and fresh credentials | One trusted host, one coordinated writer group and a service retaining verifiable history |
| Check progress offline | Enable the local summary before an online check, then read it with `agentanycast work local` | Historical metadata only. Reauthenticate before acting |
| Reach a private service without a route | Evaluate the paired setup below | Both peers need compatible builds |

If the service is unavailable, restore the original route. For an expired credential, sign in again as the original account. If the task is unavailable or history is incomplete, ask the owner to verify access and retention. Never submit a second job to resolve uncertainty. See the [handoff guide](https://github.com/AgentAnycast/agentanycast/tree/main/examples/12-existing-service) and [service check](https://github.com/AgentAnycast/agentanycast/blob/main/tests/roadmap/service-check.md) in the corresponding preview sources.

## Decide whether to try it

Use this path when an existing A2A or MCP service is on a machine that a caller cannot reach directly. Both owners must agree on the identities, service route and access window. They need either a reachable TCP route or a relay that both sides can reach. If an existing private connection already meets those needs, use it as a baseline.

The preview uses a known peer. A connection grant identifies a machine. The application must still authorize individual users and operations. Other processes on a shared caller machine may reach a loopback listener.

## Check a release without moving the files

1. The release coordinator obtains an approved manifest digest through a trusted channel. The build owner selects one read-only staging directory.
2. The owner runs the release checker and exports only its MCP route. The caller imports that route locally. Both verify the peer IDs before granting access.
3. The owner allows the caller for ten minutes. The caller invokes `verify_release` with no arguments. The owner decides which directory can be read.
4. Compare the returned digest with the approved digest. Require zero missing, extra and changed files. Hold the release if the call fails or the counts disagree. This report relies on the build owner and does not establish software provenance.
5. Revoke the grant and confirm a new request fails. Keep the private keys and local state outside the installation.

## Continue an A2A task

For a service that persists task state, keep the original message ID and local call journal. After reconnecting, query the original service before submitting more work. If the service asks for input, answer within the original authority. If the acknowledgement is unknown, an empty task list alone cannot justify sending the work to another peer.

An optional file workflow lets the caller select a completed artifact, cap its size and verify its SHA-256. The service must support byte ranges and supply the agreed metadata. Configure the file route and credentials independently. A URL received in a task does not authorize a download.

## What has been checked for the paired route

| Area | Evaluation scope |
|---|---|
| Protocols | A2A 1.0 JSON-RPC without streaming and stateless MCP Streamable HTTP |
| Platforms | macOS arm64 with CPython 3.14 and emulated Linux amd64 with CPython 3.12 |
| Access | Explicit peer and path, temporary grants, revocation, separate application credentials |
| Recovery | Local process restarts, relay replacement and file integrity with a cooperating task service |

Tests used a single physical host. Separate NAT networks, independent operators and the time saved in day-to-day work still need field validation. The native SDK demo, HTTP bridge and skill discovery have separate behavior.

## Find the evaluation materials

In a preview checkout of the main AgentAnycast repository, start with `docs/private-http-profile.md` and `examples/10-private-service/README.md`. Check the supplied manifest digest against a trusted copy before installation. The release checker runs from the example directory. If these files are absent, that checkout does not contain this preview.
