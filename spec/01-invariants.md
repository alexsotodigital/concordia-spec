# 01 — Core Design Invariants

**Status:** Invariant, unless explicitly marked otherwise.

These invariants define the current design constraints of Concordia. They are intentionally more stable than the ontology, module list or technical implementation.

## I-01 — Identity and provenance

Every consequential institutional object or relation MUST be identifiable and SHOULD preserve enough provenance to reconstruct where it came from.

At minimum, provenance should make it possible to distinguish:

- human-authored state;
- agent-proposed state;
- imported state;
- derived state;
- confirmed state.

Provenance is not proof of truth. It is traceability of origin.

## I-02 — Authority has a traceable basis

Consequential institutional authority SHOULD be able to point to the object, relation, policy, delegation or process that establishes it.

If no valid basis can be found, the system MUST distinguish:

- authority not found;
- authority explicitly denied;
- authority disputed;
- authority unresolved.

Absence of a known authority path MUST NOT be silently interpreted as permission.

## I-03 — Institutional change preserves history

Consequential institutional change MUST NOT silently rewrite prior historical state.

If an agreement, policy, commitment, verification or authority arrangement changes, the implementation SHOULD preserve the previous state and represent the change through versioning, supersession, amendment, correction or an equivalent historically legible transition.

The design goal is:

> **adaptation without historical amnesia.**

## I-04 — Claim is distinct from verified state

Storage does not make an assertion true.

The architecture MUST be capable of distinguishing among at least:

- an assertion / extracted statement;
- a claim;
- evidence;
- an evaluation / verification;
- institutional confirmation or acceptance;
- contestation.

The exact public object taxonomy remains partially Experimental, but implementations MUST preserve the epistemic distinction.

## I-05 — Challenge is first-class state

Disagreement is not an invalid graph condition.

The architecture MUST be capable of representing that an object, relation, claim, verification or interpretation is challenged, contested or unresolved.

A shared institutional state MAY contain competing interpretations.

## I-06 — Actor and Role are distinct

An actor is not the same as the institutional capacity through which the actor acts.

The model MUST be capable of representing:

```text
Actor occupies Role
Action performed_through Role
```

where appropriate.

Authority SHOULD attach to institutional roles / scopes rather than to a person's identity when that is how the institution actually delegates authority.

## I-07 — AI capability does not imply authority

An AI agent's ability to observe, infer, recommend or execute an action does not establish institutional permission to do so.

The architecture MUST preserve meaningful separation among:

```text
Observation
Interpretation
Recommendation
Authority
Execution
```

## I-08 — Modules compose through shared state

Modules SHOULD interoperate by reading and writing shared objects, relations and state transitions rather than by privately duplicating canonical institutional state.

For example, a verification module should be able to add a Verification that evaluates a Claim without destructively editing the Claim into a module-specific format.

## I-09 — Significant transitions remain retrospectively legible

A consequential state transition SHOULD preserve enough context that a future reviewer can reconstruct:

- what state existed before;
- what changed;
- who or what proposed the change;
- who or what authorized it;
- what evidence or rationale was available;
- what state resulted.

This invariant supports both institutional memory and experimental learning.

## I-10 — Minimum sufficient legibility

Concordia MUST NOT assume that more captured institutional information is always better.

Implementations SHOULD capture and expose only the state necessary for the relevant coordination, accountability, learning or legitimacy function.

Privacy, ambiguity and legitimate disagreement are design constraints, not data-quality defects.

### Application: selective public verifiability

**Status: Specified design guidance applying I-10, not an additional invariant.**
Public or cryptographically verifiable infrastructure should be used only when
its properties materially improve the institutional process. Apply
[selective verifiability and proportional disclosure](09-infrastructure.md)
without assuming that state must become public or onchain.

## I-11 — Recording does not create economic entitlement

Where contribution and recognition modules are present, the architecture MUST preserve the distinction:

```text
recording
≠ valuation
≠ recognition
≠ economic entitlement
≠ settlement
```

No contribution record creates debt, equity, payout rights or political rights unless a separate authorized institutional mechanism explicitly does so.

## I-12 — Specification status is not validation status

A component can be fully specified and empirically wrong.

Every major semantic or module section SHOULD make clear whether it is:

- Invariant;
- Specified;
- Experimental;
- Open Question.

Specification changes SHOULD eventually reference the evidence or architecture decision that motivated them.
