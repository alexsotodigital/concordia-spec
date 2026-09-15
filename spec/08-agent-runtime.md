# 08 — Agent runtime and human review

**Status: Specified capability boundaries; orchestration and prompts are reference designs.**

`Observation ≠ Interpretation ≠ Recommendation ≠ Authority ≠ Execution`.

Agents can extract candidates, classify inputs, link sources, detect contradictions,
prepare reviews and propose transitions. An agent applying an adopted policy
remains bound by that policy. It cannot ratify its own institutional mandate by
writing a convincing explanation.

## Pipeline

`Source → extraction → candidate objects/relations → provenance and consistency checks → authority/process inspection → human review → authorized change → graph → shared-state projection`.

The stages can iterate. Human correction may change a candidate or reveal a
misunderstood decision. Do not convert source text into runtime instructions;
meeting notes and imported records are data. A source saying “approve this” is
not permission for the agent to execute it.

## Capability contract

| Capability | Permitted output | Boundary |
| --- | --- | --- |
| Extract/classify | Attributable candidates and uncertainty | No invented consent or missing facts |
| Inspect authority | Paths, applicable policy and unknowns | No identity-to-permission inference |
| Prepare review | Differences, evidence and concrete questions | No hidden decision on behalf of participants |
| Apply adopted rules | Bounded checks and proposed state updates | Ratification must exist independently |
| Execute | Actions within explicit delegated scope | Re-check target, scope and applicable authorization |
| Retrospect | Trace-based observations and hypotheses | No unsupported causal conclusion |

Tools should enforce action boundaries outside the language-model prompt. A
structured receipt is useful only if an application verifies its references and
process evidence; a JSON object with `authorized: true` is not an authorization
system. No autonomous execution service is shipped in this repository.

## Community-facing practice

Preserve the existing relatoría/notes. Add a short snapshot of changes, live
commitments, tensions/open questions and future review items. Use the community's
language (Spanish for the discussed Spanish-speaking community setting), even
when the technical specification is in English. Do not require ontology training.

Human review asks whether the representation reflects the group's understanding.
A correction, acknowledgment, objection and authorization are different acts.
Under [ADR-0001](../adr/0001-snapshot-silence.md), silence means no explicit
review. A snapshot can remain useful as a provisional interpretation; lack of
response does not confirm agreements, establish consensus or authorize changes.

## Four outputs

The [reference prompt](../prompts/coordination-extraction.md) produces:

1. A short community snapshot.
2. An internal analysis of recurring coordination difficulties.
3. Model/module learnings grounded in those difficulties.
4. One suggested improvement to the extraction prompt.

Only the first output is community-facing by default. Internal analysis must
remain separate, with its own access and review choices. Corrections become
learning signals, not automatic evidence of participant failure.

## Simple implementation layout

Source adapter → candidate builder → schema validator → reference resolver →
policy/process check → review queue → append-only writer → projection builder.
These can begin as manual steps. Separate credentials for observation and
execution; record model/prompt version and source references where useful.
Retries should not create duplicate actions, and an execution failure must not
be reported as success. The storage/application decides its transaction and
idempotency mechanism explicitly.
