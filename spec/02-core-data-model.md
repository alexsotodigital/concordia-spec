# 02 — Core Data Model

**Status:** Experimental specification.

The Core is intentionally small. It defines how institutional knowledge can exist and relate; semantic modules define what particular institutional objects mean.

## 1. Current Core candidates

```text
Object
Relation
Actor
Role
```

`Event / StateTransition` remains an **Open Question** for v0.1.

The Core MUST NOT grow merely because a module needs an additional semantic type.

## 2. Universal object envelope

Every institutional object SHOULD be representable through an envelope equivalent to:

```yaml
id: obj_unique_id
type: agreement
schema_version: "0.1"
status: active
scope: optional_scope_reference
created_at: 2026-09-04T12:00:00-06:00
created_by: actor_or_agent_reference
provenance:
  source_type: conversation
  source_ref: source_123
version: 1
content: {}
```

### Required v0.1 fields

#### `id`
Stable identifier for the object.

#### `type`
Semantic type. Core does not need to know every possible type.

#### `schema_version`
Schema version used to interpret the object.

#### `status`
Lifecycle / projection status. Exact status vocabularies MAY be type-specific.

#### `created_at`
Timestamp of object creation in the graph, not necessarily the time of the underlying institutional event.

#### `created_by`
Actor or agent responsible for creating the graph record.

#### `content`
Type-specific semantic payload.

### Conditionally required / recommended fields

#### `scope`
Institutional context in which the object is meaningful.

#### `provenance`
Source from which the record was derived. Consequential objects SHOULD include provenance.

#### `version`
Local object version when version semantics apply.

## 3. Object

`Object` is the generic addressable unit of institutional state.

Core does not assert that every node in the underlying database must be a user-visible institutional object. It specifies only the objects that participate in Concordia semantics.

Examples of semantic Object types may eventually include:

```text
Agreement
Commitment
Decision
Claim
Evidence
Verification
Challenge
Contribution
Policy
Protocol
Capability
Recognition
Settlement
```

Their inclusion here is illustrative, not a claim that all are stable primitives.

## 4. Relation

A Relation expresses institutional meaning between a source and a target.

Minimum conceptual shape:

```yaml
id: rel_unique_id
type: creates
schema_version: "0.1"
source: obj_agreement_1
target: obj_commitment_1
created_at: 2026-09-04T12:05:00-06:00
created_by: agent_1
provenance:
  source_ref: source_123
status: proposed
```

Relations are first-class because institutional meaning frequently resides in the relation rather than either endpoint alone.

Relations MAY themselves be challenged, versioned, superseded or scoped.

## 5. Actor

An Actor is an entity capable of participating in institutional processes.

Initial actor categories MAY include:

```text
Person
Group
AI Agent
Software / Smart Contract
Organization
```

The exact subtype taxonomy is Experimental.

Actor identity does not imply authority.

## 6. Role

A Role represents an institutional capacity, function or position through which an Actor may act.

Examples:

```text
Treasury Steward
Editor
Facilitator
Verifier
Security Council Signer
```

A Role SHOULD support temporal occupancy.

Illustrative relations:

```text
Actor occupies Role
Action performed_through Role
Role authorized_by Policy
```

## 7. Scope

Scope constrains where an object, relation or authority applies.

Possible scope dimensions include:

- organization;
- project;
- agreement;
- domain;
- role;
- resource;
- time interval.

v0.1 SHOULD avoid a universal hierarchical scope language until concrete implementation needs expose the minimum required semantics.

## 8. Status

Core SHOULD support enough lifecycle metadata to distinguish at least:

```text
draft / proposed
active / effective
resolved / completed
superseded
archived
```

Epistemic states such as `verified` or `contested` SHOULD NOT automatically be collapsed into generic lifecycle status if they carry different semantics.

## 9. Provenance

Provenance should answer, at minimum:

```text
WHO / WHAT created this record?
WHEN was it recorded?
FROM WHICH SOURCE was it derived?
WAS it extracted, imported, confirmed or derived?
```

For authority-bearing transitions, provenance SHOULD also make it possible to answer:

```text
UNDER WHAT AUTHORITY was this transition accepted?
```

## 10. Versioning

v0.1 assumes that important historical state is preserved.

The exact mechanics remain Experimental, but implementations SHOULD prefer:

```text
new state
  supersedes / amends / corrects
prior state
```

over silent mutation that destroys the prior institutional record.

## 11. Event / StateTransition — Open Question

Retrospective learning may require a first-class representation of transitions:

```text
State A
→ Event / Transition
→ State B
```

Open questions include:

- Is an Event a Core object, a semantic Object subtype or derived history?
- Is every Relation creation itself an event?
- Which transitions require explicit authorization records?
- How should projection state be reconstructed from the event history?

v0.1 implementations MAY use an event store internally, but MUST NOT represent one implementation choice as the canonical semantic answer until an ADR resolves this question.

## 12. Extension model

Modules SHOULD extend the semantic layer without requiring Core changes.

A future namespacing convention may resemble:

```text
concordia:agreement
concordia:commitment
module.social-oracle:validator_assignment
community.example:local_role_type
```

The namespace syntax itself remains Open Question.

## 13. Initial implementation test

The Core is sufficient for the first vertical slice if it can represent, without semantic contradiction:

1. a conversation source;
2. an extracted candidate Agreement;
3. an associated Commitment;
4. a responsible Role;
5. the Actor occupying that Role;
6. human confirmation or correction;
7. a later proposed change to the Commitment;
8. preservation of the original state;
9. the currently active projection.
