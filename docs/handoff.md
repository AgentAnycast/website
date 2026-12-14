# Pick up the same work in another assistant

The first assistant has closed. The next assistant has no chat history. Both run under the same user on one trusted host. The build service is still asking which environment to use for build X.

## Read the work before acting

Open ticket W17 through the host. Look up its original delegation by stable reference. Matching titles or recent timestamps cannot establish which task belongs to W17.

| Fact | Revision 1 | Revision 2 |
| --- | --- | --- |
| Decision | Should we roll back the SDK? | Same |
| Target | Build X | Build Y |
| Remote question | Environment for X? | Environment for X? |
| Local approval | Answer “isolated” for X | No approval for Y |
| Next action | May answer once | Preserve X and ask about Y |

[Read the actual CLI and MCP walkthrough](https://github.com/AgentAnycast/agentanycast/blob/main/tests/roadmap/evidence/intent-reopen.txt). It previews both states without submitting a reply.

## Build the host boundary

1. Give the host a private directory per delegation. Keep service addresses, trust roots, credentials and approval records outside model control.
2. Reauthenticate as the original account. Resolve the latest ticket and remote question. Show the purpose, acceptance conditions, current target and approver.
3. Enable only the tools granted to this assistant. Recheck the exact outgoing text, question revision, remaining budget and current permit immediately before reserving the action.
4. If another assistant already reserved it, refresh the original operation. If the authority is unavailable, keep the record read-only. A cached copy can describe the past.
5. If the user withdraws approval, stop local work and report any remote activity separately.

The preview refreshes on open. It does not require a background agent. A host that cannot control every writer or cannot obtain current authority should expose reads only.

[Operator guide](https://github.com/AgentAnycast/agentanycast/blob/main/tests/roadmap/continuity-guide.md) · [What to do when a reply goes missing](recovery.md)
