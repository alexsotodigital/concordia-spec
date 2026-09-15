# RFC-0002 — Unresolved Core serialization contracts

## Status
Open Question. Draft; the executable profile is a local Experimental choice,
not an accepted canonical wire contract.

## Problem
The written specification supplies envelope examples but does not fully define
Actor/Role serialization or contracts for optional metadata. Implementing strict
schemas without identifying these gaps would silently create semantics.

## Context
See `spec/02-core-data-model.md` §2, §4–9, §12 and
`spec/03-relation-model.md` §4, §8. AGENTS allows explicitly local implementation
choices and forbids promoting inference into institutional authority.

## Proposed change
Review the following questions. Until decided, the first profile implements only
required envelope structure and documents the following local choices:

| Question | Current local treatment | Decision needed |
| --- | --- | --- |
| Are Actor/Role specialized Objects? | Reuse envelope with `actor` / `role` discriminators | Canonical representation and subtype extension |
| Which relation fields are mandatory? | Require illustrated fields except recommended provenance/scope | Normative required set, including whether content applies |
| What are IDs and schema versions? | Nonempty string references; exact `0.1` profile selector | ID stability, version negotiation and schema publication |
| What is the content encoding? | JSON object as illustrated | Any other permitted payload representation |
| What metadata is required for consequential records? | Optional provenance/scope/version remain unconstrained | Consequential classification, origin/confirmation vocabulary and authority references |
| How are version and history linked? | No version counter constraints or mutation rules | Identity across revisions, ordering, supersession and history retention |
| How does temporal occupancy work? | Validate created_at only | Validity fields, open bounds, interval ordering, overlap and revocation |
| What is a namespace or lifecycle/epistemic status? | Open strings/extensions | Namespace grammar and separation of lifecycle from epistemic state |
| Which relation constraints are enforceable? | No endpoint/cardinality/authority checks | Stabilized semantic modules and graph-level validation |

## Alternatives
Defer every schema until all contracts are accepted; adopt a closed strict profile;
or publish a clearly bounded open experimental profile (the current approach).

## Tradeoffs
The open profile permits useful structural checks without fabricating institutional
rules, but it accepts metadata that a future contract may reject. It cannot detect
all typos or certify provenance completeness. A closed profile rejects extensions
and risks making an experimental taxonomy mandatory.

## Compatibility impact
Future accepted decisions may narrow validation and require migration. Consumers
must treat this profile as experimental. No ADR or normative spec is changed here.

## Security / legitimacy implications
Shape-valid `authorized_by`, `verifies`, `active`, or local authority metadata does
not establish permission or truth. Reference integrity and legitimacy require
separate application checks. Unknown fields are tolerated, not endorsed.

## Evidence needed
Review minimal and extended fixtures with independent implementers; exercise
Actor/Role occupancy, contested relations, provenance, history and projection in
the recurring-meeting example before choosing normative contracts.

## Decision
Pending. No subtype taxonomy, authority algorithm, interval contract, confidence
score, economic right, or canonical namespace syntax is established by this PR.
