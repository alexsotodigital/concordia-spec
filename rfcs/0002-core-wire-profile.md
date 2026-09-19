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

## Decision review — proposals for the first Agreement Loop

**All recommendations below are proposed, not accepted.** The written basis is
identified separately from each proposed design choice. This RFC does not itself accept a canonical wire contract. The later
[ADR-0001](../adr/0001-snapshot-silence.md) resolves only snapshot silence. The example is synthetic; it
provides a design test, not empirical validation or a source of actual authority.

### Shared case: recurring editorial meeting

A meeting records a proposal to publish a report on Friday. An extraction agent
creates candidate Agreement `agreement_1` and Commitment `commitment_1`. Maya
(`actor_maya`) occupies the Editor role (`role_editor`). Maya corrects the extracted
date to Monday. Later, the institution considers renegotiating it to Wednesday.

For this example only, an explicitly supplied local policy states that an editor
may confirm the transcription, while a project coordinator must authorize changes
to the delivery commitment. This is a test assumption, not a Concordia governance
rule. Who created a record, who confirmed its accuracy, and who authorized the
change can therefore be different actors. Confirmation alone cannot select the
new commitment as effective.

### D1 — Actor and Role reuse the Object envelope

**Written basis:** [Core §2, §5–6](../spec/02-core-data-model.md) and
[invariant I-06](../spec/01-invariants.md).

**Recommendation:** accept Object envelope reuse and the `actor` / `role`
discriminators for the v0.1 profile. Keep subtype taxonomy open inside module
payloads. A role remains a separately addressable record; occupancy belongs in a
Relation rather than an actor permission flag or a required role occupant field.

**Alternative:** independent Actor/Role envelopes, or infer the distinction from
payload fields. Independent envelopes allow specialization but duplicate identity
and provenance contracts; inference makes the distinction unreliable.

**Case and acceptance criterion:** replacing Maya with another editor leaves
`role_editor` identifiable and preserves the earlier occupancy record. An actor
record cannot substitute for a role record. Existing discriminator tests cover
only structural separation. The local example separately checks occupancy
intervals; a general temporal occupancy contract remains open.

**Tradeoff:** lowercase type values become an interoperability commitment. If
accepted, future actor subtypes must not replace the `actor` discriminator without
an explicitly versioned extension strategy.

### D2 — Relation has its own minimal envelope

**Written basis:** [Core §4](../spec/02-core-data-model.md) and
[Relation §1–2](../spec/03-relation-model.md).

**Recommendation:** accept required `id`, `type`, `schema_version`, `source`,
`target`, `status`, `created_at`, and `created_by`. Do not require `content`.
Keep provenance recommended at generic Core level; a workflow can impose a
stronger documented contract on consequential operations. Do not close the
relation vocabulary or enforce experimental endpoint rules in Core schemas.

**Alternative:** make every Relation an Object with mandatory `content`, or store
anonymous edges. Mandatory empty payloads add little to a simple occupancy record;
anonymous edges prevent stable references to a challenged relation.

**Case and acceptance criterion:** `occupancy_1` links `actor_maya` to
`role_editor`; a challenge can reference `occupancy_1` itself. Reversing endpoints
changes the assertion. A graph-level example should detect an inappropriate
occupancy endpoint without pretending that the envelope schema resolves IDs.

**Tradeoff:** two related envelope shapes remain. `created_by` always identifies
the creator of the graph record, never an inferred authorizer or a relation inverse.

### D3 — Preserve provenance and separate review from authority

**Written basis:** [Core §8–9](../spec/02-core-data-model.md), invariants I-01,
I-02, I-04 and I-07, and [AGENTS §4](../AGENTS.md).

**Recommendation:** keep lifecycle `status` separate from evidence of extraction,
review, authorization and execution. For the next local Agreement Loop example,
require inspectable source references for candidate records and separate review
and authorization accounts identifying the target record, responsible actor,
recording time, and supporting source or policy. These are proposed information
requirements, not newly named Core fields or a new Core object taxonomy.

A review account must identify what was confirmed (for example, transcription
accuracy). An authorization account must identify the exact proposed change and
its scope. Absence, explicit denial, dispute and unresolved authority remain
separate outcomes. Execution, if any, needs its own account; authorization does
not prove that execution happened. The concrete serialization should be labeled
local in the example before any proposal to standardize it.

**Alternatives:** one status enum containing every stage, or a boolean
`confirmed`. Both are simpler to serialize but lose the distinction between a
faithful transcription, institutional permission and actual execution. A full
Core review/authorization taxonomy would be premature.

**Case and acceptance criterion:** Maya's correction is attributable to Maya and
the meeting source, while `created_by` may still identify the recording agent.
The corrected commitment does not become effective solely because Maya confirmed
it. A missing coordinator authorization is shown as unresolved; an explicit
refusal is shown as denied. Neither can be upgraded by an AI confidence score.

**Tradeoff:** additional records or metadata increase maintenance cost. Capture
only the evidence needed to reconstruct this decision, not entire private
conversations. Source references may be access-controlled; inaccessible evidence
must not silently count as verified evidence.

### D4 — Address significant revisions separately

**Written basis:** [Core §10](../spec/02-core-data-model.md), invariants I-03/I-09,
and [Relation §3.4](../spec/03-relation-model.md).

**Recommendation:** trial immutable record IDs for significant revisions in the
local example. A corrected record gets a new ID, with a separately identifiable
`corrects` relation to the prior record. A negotiated replacement gets a new ID
with a proposed `supersedes` relation. Retain prior records and relation records.
Do not derive effectiveness from the newest timestamp, highest `version`, or the
mere existence of a replacement relation.

**Alternative:** a stable entity ID plus a required revision key, or event replay.
Stable identity simplifies entity queries but requires references to disambiguate
revisions. Event replay could make transitions explicit but would pre-empt
[RFC-0001](0001-event-state-transition.md) if made canonical now.

**Case and acceptance criterion:** `commitment_2 corrects commitment_1` preserves
the extracted Friday date and the corrected Monday date. A later
`commitment_3 supersedes commitment_2` remains proposed until the supplied local
authority process accepts it. Two competing replacement proposals stay visible;
the projection must expose the conflict instead of selecting the latest one.

**Tradeoff:** the trial distinguishes record identity from the continuity of a
commitment without standardizing an additional entity ID. Cross-revision grouping
and concurrent-change resolution remain open. Ordinary storage metadata need not
be frozen by this proposal; its scope is significant institutional record content.
The worked example now illustrates this choice. Canonical acceptance still
requires a separate decision; an example alone does not settle interoperability.

### Supporting choices and deliberate deferrals

| Topic | Recommendation for this review | Concrete reason / next check |
| --- | --- | --- |
| Identifier syntax | Retain nonempty strings and separate labels; defer global grammar | Renaming Editor must not change a reference; collision handling needs an import example |
| Schema selector | Retain exact `0.1` for this experimental profile | Unsupported versions already fail; publication and migration policy still need a decision |
| Content | Retain JSON objects for the current profile | Commitment payload can carry a proposed date without defining canonical Agreement/Commitment fields |
| Scope | Use explicit local references in the example; defer intersection rules | Coordinator authority in one project must not authorize another project's change |
| Temporal occupancy | Supply explicit local validity evidence before evaluating authority | A former coordinator must not authorize a later change merely because an old occupancy edge exists |
| Namespaces | Keep extensions open; defer canonical grammar | The local example must not require Core to recognize every module type |
| Status vocabulary | Keep Core open; define the example's projection mapping explicitly | A contested record can remain visible without being silently treated as accepted |
| Relation integrity | Retain the named local graph checks in the worked example | Actor-to-Role occupancy can be tested without canonizing all endpoint/cardinality rules |
| Event/StateTransition | Keep RFC-0001 open | Compare reconstruction from the worked example before choosing a primitive |

## Verification criteria

Evaluate the separately labeled experimental recurring-meeting example against
these observable cases. The following are **review criteria, not claims of general implementation**.
The later [worked example](../examples/recurring-meeting/README.md) exercises a
bounded subset; its tests and limitations are documented separately:

| Case | Expected observable result under the proposed local profile |
| --- | --- |
| Extraction | Candidate Agreement and Commitment link to their conversation source; no automatic activation |
| Human correction | Original extracted content and correcting actor/source remain reconstructable |
| Role continuity | A new occupant does not erase the previous actor's occupancy or the role identity |
| Confirmation without authorization | Accurate transcription is recorded; effectiveness remains unresolved |
| Authorized replacement | Projection explains the applicable local policy, scope, actor and replacement path |
| Denied or disputed replacement | Denial and dispute remain distinguishable; no automatic replacement |
| Missing/out-of-scope/expired authority | No activation; show why a valid applicable path was not established |
| Concurrent proposals | Both remain inspectable; no latest-write-wins institutional rule |
| History query | Friday extraction, Monday correction and Wednesday proposal can each be reconstructed |
| Execution | Authorization alone does not report the work as executed or completed |

## Review disposition

Recommended for a bounded v0.1 serialization decision: D1 and D2, plus the existing
string IDs, object-valued content and exact experimental profile selector.
Recommended for a local worked experiment before canonical adoption: D3 and D4.
Temporal validity, scope evaluation and projection behavior must be explicit local
assumptions in that experiment. They are not solved by this review.

Every item is still pending. Once decisions are actually accepted, record their
scope and rationale in an ADR, then update the normative text and affected schemas,
fixtures, migration notes and tests together. Acceptance of one item does not
imply acceptance of the others or promotion of Event/StateTransition.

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
Pending. No universal subtype taxonomy, authority algorithm, interval contract, confidence
score, economic right, or canonical namespace syntax is accepted by this RFC.

## Consolidation update — 2026-09-15

The author requested complete documentation of the already-developed model before
external feedback. See [SPEC.md](../SPEC.md). This RFC now tracks standardization
of the local wire profile, not permission to document the conceptual model.
Community policy parameters remain configurable rather than universally unresolved.
The recurring-meeting example provides concrete local choices without closing
Event/StateTransition membership or all interoperability questions.
