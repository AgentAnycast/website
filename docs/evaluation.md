# Evaluate the local preview

Start with the recorded handoffs. This check needs Git and Python 3.14. It reads local files, requires no tokens and makes no requests to an agent.

```sh
git clone https://github.com/AgentAnycast/agentanycast.git
cd agentanycast/tests/roadmap
python3.14 -I cooperation_check.py evidence/intent-handoff.jsonl
python3.14 -I cooperation_check.py --external evidence/external-handoff.jsonl
```

Each report covers 20 cases for each of two service implementations. The checker verifies the expected decision, sends, checks and, for the external variant, job count. A missing row, duplicate case or unexpected extra job fails validation. Passing validates the recorded observations only.

## Run an independent local job

From the same directory, use the Python standard library to start disposable job processes.

```sh
python3.14 -I ../../examples/16-independent-job/exercise.py
```

Inspect the 18 scenarios for late results, ambiguous jobs, revoked access and stale evidence. An ambiguous lookup should preserve uncertainty even when a plausible match exists.

## What changed in the comparison?

In a controlled study of five approaches across two services and five failure modes, the four main approaches reached the same eight rollback recommendations and two unknown outcomes each. The two receipt paths could also match exact accepted inputs in six cases each. A team that already gets that evidence from its own service may have little reason to add another store.

[Compare the runs](https://github.com/AgentAnycast/agentanycast/tree/main/examples/17-decision-study) · [Read the evidence and limitations](https://github.com/AgentAnycast/agentanycast/blob/main/docs/m0-collaboration-baseline.md)

## Before a deployment

The test hosts used synthetic identities, local services and controlled failures. Independent users, separate physical devices, production job systems and public network paths remain unverified. The full client exercise requires matching preview builds. The source checks above work without the private offline archives.
