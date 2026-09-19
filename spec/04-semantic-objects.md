# 04 — Institutional semantic objects

**Status: Specified conceptual definitions; payload encodings are Experimental.**

These are semantic Object types, not additional Core primitives. Each uses the
Core envelope; `content` carries its module-specific information. The table below
specifies the information an implementation must preserve when relevant, not a
new universally mandatory JSON field set. Missing information remains explicit;
it is not filled with an invented owner, date, authority or consensus.

| Concept | Meaning and information to preserve | Typical relationships |
| --- | --- | --- |
| Signal | An observation that may matter for coordination, with source and context | `derived_from` source |
| Tension / Issue | A gap, concern or problem requiring attention, including whose interpretation it is | `responds_to` signal |
| Question | Something that requires clarification or a decision | proposal `responds_to` question |
| Proposal | A possible change, with target, rationale and proposer | `proposes` change |
| Decision | A recorded outcome of a decision process, with process and authority basis | `resolves` question; `performed_through` role |
| Agreement | Shared understanding among parties about intentions, responsibilities or terms | `creates` commitment |
| Commitment | An undertaking with an identifiable responsible actor/capacity, intended outcome and applicable conditions | role `responsible_for` commitment |
| Policy | A rule adopted for a stated scope, with source of authority and revision history | role `authorized_by` policy |
| Protocol | A described procedure for making or carrying out a decision | referenced by process records |
| Contribution | Work, resources, care, relationships, knowledge or demand that helps sustain a purpose | `contributes_to` purpose; `performed_through` role |
| Capability | An ability the institution can mobilize, including dependencies and gaps | contribution `strengthens` capability |
| Claim | An attributable assertion to evaluate; not established merely by recording it | `derived_from` source |
| Evidence | Material relevant to assessing a claim, with origin and access context | `supports` or `contradicts` claim |
| Verification | An evaluation of a claim against stated criteria by an eligible reviewer/process | `evaluates` claim |
| Challenge | A contestation of a record, interpretation, process or authority basis | `challenges` its target |
| Resolution | A documented disposition of a question or challenge under an applicable process | `resolves` target |
| Recognition | An acknowledgment of a contribution under a stated practice | `recognizes` contribution |
| Allocation Proposal | A proposed distribution, with budget/source and rationale | proposal awaiting authorization |
| Contingent Claim | A bounded potential economic consequence under an adopted mechanism | references accepted contribution and policy |
| Settlement | A recorded economic execution or discharge, with execution evidence | `settles` eligible claim |
| Learning | An interpretation of experience, evidence and implications for future practice | `informs` a proposed adaptation, as a local relation |

## Objects, states and actions are different

A Proposal does not become an Agreement simply by changing its `type`. Preserve
the proposal, the decision and the agreement when those distinct acts matter.
Similarly, a Claim does not become Evidence when accepted. A lifecycle label
summarizes a record's condition; it does not replace the process that produced it.

The longer operational vocabulary is:

`Shared State → Signal → Issue → Proposal → Decision → Agreement → Work → Verification → Settlement → Learning → Updated Shared State`.

It is a map of possible activities, not a mandatory sequence. Many agreements
have no financial settlement. A blocker can lead to renegotiation rather than
failure. Accountability includes early disclosure, adaptation and responsible
renegotiation, not just completion or punishment.

## Agreement and Commitment

Agreement is the human-facing container; Commitment is a practical unit of
accountability. An agreement can involve multiple parties and commitments. A
commitment should preserve the intended result, responsible role where relevant,
actor occupying it, due/review conditions if agreed, dependencies, evidence
expectations and links to later changes. Do not invent missing deadlines.

Agreement review should distinguish a correction of what was recorded from a
renegotiation of what the parties intend. A recommendation to renegotiate does not
establish that the parties accepted the new terms.

## Roles and technical identities

Proposer, contributor, validator, mediator, funder, witness and steward are useful
capacities, not mandatory offices or universal permissions. One actor may occupy
several roles, subject to a community's conflict-of-interest rules. A wallet,
account, proxy or signature is a technical identity; it is not automatically a
person, membership, role occupancy or authorization.

## Extension discipline

A module may add local semantic types and relations. It should explain their
meaning, direction, lifecycle and dependencies. The experimental relation families
in [03](03-relation-model.md) are not a promise of a closed universal ontology.
Where a relationship has not stabilized, label it local instead of assigning it
canonical authority by naming it.
