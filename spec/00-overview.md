# 00 — Overview

**Status:** Specified at conceptual level; implementation remains Experimental.

## 1. Problem: Institutional Drift

Concordia starts from a simple observation: institutions often retain their artifacts while losing the relationships that make those artifacts intelligible.

An agreement may live in meeting notes. Its commitment may live in a task manager. A renegotiation may live in chat. Authority may be described in a governance document. Evidence may live elsewhere. Months later, participants may still possess every artifact while lacking a reliable answer to what is currently active and why.

Concordia calls this broader pattern **Institutional Drift**:

> The gradual divergence between what an institution says, what it does, who is authorized to act, what actually sustains it, and how it changes over time.

The specification does not assume Institutional Drift is the universal cause of organizational failure. Resource scarcity, conflicting interests, poor execution, incentive problems, capacity gaps and power asymmetries can independently produce failure.

The narrower hypothesis is that maintaining continuity across consequential institutional changes can reduce one important source of coordination loss.

## 2. Institutional Loop

The current high-level functional model is:

```text
Shared Intent
  → Coordination
  → Contribution
  → Verification
  → Recognition / Distribution
  → Learning
  → Adaptation
  ↺
```

The stages are not intended as a mandatory workflow. They identify recurring institutional capabilities whose relationships may need to survive over time.

### Coordination

Transforms intent into agreements, roles, authority, decisions and commitments.

### Contribution

Represents work, resources, relationships, infrastructure, knowledge, care and capability formation that sustain institutional purpose.

### Verification

Represents how claims about performance, fulfillment or contribution are supported, evaluated, contested or left unresolved.

### Recognition / Distribution

Represents consequences that may follow from accepted performance or contribution. Recording a contribution does not automatically imply valuation, recognition, economic entitlement or settlement.

### Learning

Represents what the institution learns from the difference between intention and observed reality.

### Adaptation

Represents consequential changes to agreements, roles, authority, policies, verification processes, contribution models or other institutional structures.

## 3. Institutional Graph

The Institutional Graph is the proposed continuity substrate.

Its role is to preserve consequential institutional objects and the relations among them so that participants can reconstruct not only what the current state is, but why it exists.

A mature implementation should be able to answer questions such as:

- What is currently agreed?
- What changed and when?
- Who acted?
- Through which role or institutional capacity?
- Under what authority?
- What claim was made?
- What evidence supports or contradicts it?
- What remains contested?
- Which prior state was superseded rather than silently overwritten?

A simplified illustrative path might be:

```text
Agreement
  → creates → Commitment
  → performed_through → Role
  → produces → Contribution
  → supports → Claim
  → evaluated_by → Verification
  → informs → Recognition / Settlement
  → generates → Learning
  → modifies → Agreement / Policy / Role
```

This path is illustrative, not yet a normative relation chain.

## 4. Shared Institutional State

The Institutional Graph may contain considerably more information than participants need to coordinate in the present.

Concordia therefore distinguishes the graph from **Shared Institutional State**.

Shared Institutional State is a provisional projection of the graph containing the minimum information participants need to continue coordinating. It may include:

- active agreements;
- active commitments;
- current authority;
- unresolved blockers;
- contested claims;
- recent consequential changes;
- items requiring attention.

Shared state is not presumed to be a complete or singular account of organizational reality.

The design target is:

> **minimum sufficient legibility, not maximum transparency.**

## 5. Why AI matters

Structured institutional systems historically impose a formalization cost on participants. Someone must classify decisions, maintain roles, update records, link evidence and learn the schema.

Concordia's initial technological hypothesis is that language models may reduce this interface cost by proposing institutional structure from ordinary coordination interactions.

The initial experimental question is:

> Can an AI-assisted workflow turn ordinary coordination conversations into a small, human-validated institutional graph that is accurate and useful enough to improve continuity, without requiring participants to understand the underlying ontology?

AI therefore initially functions as a structure-proposing interface rather than a sovereign authority.

## 6. Experimental Loop

Concordia should also make institutional experiments retrospectively legible.

A future experiment representation may include:

```text
Problem
→ Hypothesis
→ Intervention
→ Observation
→ Evidence
→ Evaluation
→ Learning
→ Adaptation
```

The purpose is not to require all institutions to use the same governance architecture. The purpose is to support **interoperable learning**: comparable accounts of what was tried, under what conditions, what happened and what remains uncertain.

## 7. Non-goals for v0.1

v0.1 does not attempt to:

- define a universal governance model;
- decide what is morally legitimate;
- manufacture consensus;
- treat AI inference as institutional authority;
- fully model organizational reality;
- record every interaction;
- put all institutional state onchain;
- create global reputation;
- automatically convert contribution into payment or equity;
- provide a generalized dispute court;
- standardize Concordia Core as an external protocol;
- prove that graph-based institutional coordination is superior.

The goal is narrower: specify enough of the architecture to implement and test the first Agreement Loop.
