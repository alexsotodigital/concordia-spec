# Agreement Loop

**Status: Specified conceptual interface; implementations remain Experimental.**

## Purpose

Maintain agreements and commitments as circumstances change, with attributable review and a usable current-state view.

## Reads

Conversation/notes, prior agreements, roles, adopted policy, evidence and outstanding challenges.

## Writes

Candidate agreements/commitments, change proposals, review records, accepted changes and projection references.

## Required objects

Agreement, Commitment, Actor, Role; source and process records as appropriate.

## Required relations

`derived_from`, `creates`, `responsible_for`, `occupies`, and `corrects`/`supersedes` when needed. These retain the relation-model status.

## Allowed state transitions

Candidate → reviewed representation → accepted under policy → effective; changes can be proposed, corrected, rejected or superseded without erasing history. Execution and fulfillment are separate.

## Authority gates

The community defines adoption/amendment authority and the applicable process. A reviewer checking transcription is not automatically an authorizer.

## Human review gates

Review ambiguous commitments, changes of meaning, unresolved authority and objections. Routine snapshots can remain provisional.

## Failure modes

Invented consensus, lost deadlines, silent replacement, inferred owners, unavailable sources, or treating silence as approval.

## Outputs / projections

Current commitments, proposed changes, open tensions, review items and a trace explaining why each consequential item is current.

## The recurring practice

1. Start with an existing conversation or relatoría; preserve it.
2. Extract only coordination-relevant changes and live commitments.
3. Attach source references and mark uncertainty.
4. Ask participants what is missing, mistaken or unresolved.
5. Record corrections and, where required, separate authorization.
6. Update shared state and bring open items into the next cycle.

Blockers and renegotiation are part of accountability. The goal is to preserve the
relationship between intention and reality, not to penalize every changed plan.
See the [worked example](../examples/recurring-meeting/README.md).
