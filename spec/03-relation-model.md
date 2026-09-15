# 03 — Relation Model

**Status:** Experimental specification.

The relation model is intentionally conservative. The immediate goal is not to enumerate every possible institutional relation, but to define a small semantic grammar that supports the first vertical slice and can be extended without ambiguity.

## 1. Relation envelope

Every first-class relation SHOULD be addressable and SHOULD support provenance.

```yaml
id: rel_unique_id
type: creates
schema_version: "0.1"
source: obj_1
target: obj_2
scope: optional_scope
status: proposed
created_at: 2026-09-04T12:00:00-06:00
created_by: actor_or_agent_ref
provenance:
  source_ref: source_123
```

## 2. Relation design rules

### R-01 — Direction is semantic

Relation names SHOULD read clearly from `source → target`.

Example:

```text
Agreement creates Commitment
```

### R-02 — Do not overload inverses

If an inverse is useful for querying, it MAY be derived rather than stored independently.

For example, `Commitment created_by Agreement` may be a query inverse of `Agreement creates Commitment` rather than a second canonical fact.

### R-03 — Relations may carry provenance

If an AI infers a relation, provenance SHOULD preserve the source and extraction context.

### R-04 — Consequential relations may require confirmation

A candidate relation such as `Role authorized_by Policy` SHOULD be distinguishable from an institutionally confirmed relation.

### R-05 — Relations may be contested

Challenge may target the relation itself, not only its source or target objects.

### R-06 — Temporal meaning matters

Relations such as role occupancy and authority SHOULD support temporal validity.

## 3. Initial relation families

The following families are candidate semantics for v0.1. Individual relation names remain Experimental unless explicitly marked Specified.

### 3.1 Origin and derivation

```text
derived_from
responds_to
generated_by
```

Purpose: trace how institutional objects emerge from other state or sources.

### 3.2 Coordination

```text
creates
proposes
resolves
commits_to
responsible_for
applies_to
```

Examples:

```text
Agreement creates Commitment
Proposal responds_to Question
Decision resolves Question
Role responsible_for Commitment
```

### 3.3 Role and authority

```text
occupies
performed_through
authorized_by
authority_established_by
delegates_to
```

Examples:

```text
Actor occupies Role
Decision performed_through Role
Role authorized_by Policy
Policy authority_established_by Decision
```

Authority relations SHOULD be scoped and temporal where applicable.

### 3.4 Institutional change

```text
modifies
amends
supersedes
corrects
retracts
```

`supersedes` is preferable when prior state should remain historically intact but cease to be current.

`corrects` SHOULD preserve that the prior record existed while indicating that it contained an error.

### 3.5 Epistemic

```text
asserts
supports
contradicts
evaluates
verifies
challenges
```

The exact distinction between `evaluates` and `verifies` remains Experimental.

Possible pattern:

```text
Evidence supports Claim
Verification evaluates Claim
Challenge challenges Verification
```

A high-confidence AI extraction MUST NOT itself create a `verifies` relation unless an authorized process defines AI verification for that scope.

### 3.6 Accountability and execution

```text
fulfills
blocks
partially_fulfills
executes
```

These semantics require careful epistemic handling. `fulfills` may itself be a claim until accepted through an authorized verification process.

### 3.7 Contribution and capability

```text
contributes_to
performed_through
strengthens
enables
```

These relations are included to preserve architectural compatibility with later Contribution Ledger / Capability Map work, but they are outside the first normative vertical slice.

### 3.8 Recognition and settlement

```text
recognizes
allocates
creates_claim
settles
```

These are placeholders for later module specifications. Their economic semantics MUST NOT be inferred from the relation name alone.

### 3.9 Composition

```text
contains
belongs_to
part_of
```

Composition relations SHOULD be used cautiously. Institutional membership, ownership and semantic containment are different concepts and MUST NOT be collapsed without a specific definition.

## 4. Candidate integrity constraints

The following constraints are proposed for implementation testing:

1. `occupies` SHOULD connect Actor → Role.
2. `performed_through` SHOULD target Role when used for role-mediated action.
3. `supports` and `contradicts` SHOULD originate from Evidence or another epistemically valid source type when used in the evidence model.
4. `supersedes` SHOULD connect semantically compatible versions / replacements.
5. `authorized_by` MUST NOT be inferred solely from technical access or identity.
6. `verifies` SHOULD require an explicit verification mechanism / actor authority once that model is specified.
7. economic relations MUST NOT create rights unless a separate authorized mechanism defines those rights.

These are Experimental and should become schema/test rules only as their endpoint semantics stabilize.

## 5. Authority path illustration

One possible authority chain is:

```text
Decision #81
  performed_through → Treasury Role

Treasury Role
  authorized_by → Treasury Policy

Treasury Policy
  authority_established_by → Decision #22
```

An authority resolver should eventually return this path rather than merely `authorized = true`.

Open questions include:

- how scopes intersect;
- how temporal validity is checked;
- how conflicting authority paths are represented;
- how revocation propagates;
- when absence of a path means denial vs unresolved authority.

These questions belong in the Authority specification rather than being silently decided here.

## 6. Epistemic path illustration

```text
Claim #82
  derived_from → Conversation Segment #17

Evidence #92
  supports → Claim #82

Verification #23
  evaluates → Claim #82

Challenge #11
  challenges → Verification #23
```

This graph may support a Shared Institutional State projection such as:

```text
Claim #82: contested
```

without deleting the evidence, verification or challenge that produced the current status.

## 7. First Agreement Loop relation subset

The first implementation SHOULD try to operate with the smallest useful subset, likely:

```text
derived_from
creates
occupies
responsible_for
performed_through
modifies / supersedes
supports
challenges
```

Additional relations should be added only when a concrete workflow demonstrates that the existing grammar cannot express the needed institutional meaning cleanly.

## 8. Open questions

- Which relation names should become canonical versus module-local?
- Should relation assertions themselves use the Claim/Evidence model?
- Do we need explicit relation validity intervals in Core?
- Should inverse relations be materialized or always derived?
- What relation cardinality constraints belong in schemas versus module logic?
- How should a relation be superseded without deleting history?
