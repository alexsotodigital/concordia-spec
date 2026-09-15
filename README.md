# Concordia Institutional State Specification

**Version:** v0.1 (starter draft)  
**Status:** Experimental  
**Canonical implementation hypothesis:** not yet validated

Concordia explores whether AI can make **living institutional state** cheap enough to maintain: a provenance-aware graph connecting what an institution intended, what it agreed, who acted under what authority, what happened, what evidence exists, and how the institution changed as a result.

This repository is intended to become the canonical, versioned source for the **Concordia Institutional State Specification**. It is not a claim that the architecture has been validated. The distinction used throughout the repository is:

> **specified ≠ validated**

A technically competent person or AI agent should eventually be able to implement a minimal, behaviorally compatible Concordia Agreement Loop from the public specification without relying on private explanations.

## Current v0.1 scope

The first vertical slice intentionally covers only what is necessary to specify and test the initial Agreement Loop:

1. Institutional Drift and the Institutional Loop
2. Core design invariants
3. Core data model
4. Relation model
5. Actor / Role distinction
6. Authority provenance foundations
7. Claim / Evidence / Verification distinction
8. Event and versioning foundations
9. AI-assisted extraction with human authorization
10. One end-to-end recurring-meeting example

The following remain outside the normative v0.1 core until separately specified and tested:

- MMDA
- generalized Social Oracle networks
- Contribution Ledger beyond the minimum shared semantics
- Capability Map
- Common Table
- Kudos
- Mutual Growth Pool
- generalized settlement
- cross-community reputation
- broad autonomous-agent execution
- protocol standardization / Colancers integration

## Epistemic status vocabulary

Every substantial section should declare one of these statuses:

| Status | Meaning |
| --- | --- |
| **Invariant** | A foundational design constraint currently treated as stable enough to design around. |
| **Specified** | Defined precisely enough to implement, but not necessarily validated in practice. |
| **Experimental** | An implementation hypothesis currently being tested. |
| **Open Question** | Deliberately unresolved. Implementations must not silently invent a canonical answer. |

## Repository map

```text
concordia-spec/
├── README.md
├── AGENTS.md
├── CHANGELOG.md
├── spec/
│   ├── 00-overview.md
│   ├── 01-invariants.md
│   ├── 02-core-data-model.md
│   └── 03-relation-model.md
├── schemas/
├── examples/
├── rfcs/
├── adr/
└── tests/
```

## Architectural distinction

Concordia currently separates four layers:

```text
Institutional Loop
    describes how the institution changes

Institutional Graph
    preserves objects, relations, provenance, authority and history

Shared Institutional State
    projects the minimum state required for continued coordination

Surfaces / Modules
    provide opinionated workflows over the graph
```

The current working Institutional Loop is:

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

Institutional memory is not another step in the loop. It is the **continuity layer** that lets the steps remain intelligible across time.

## Initial experimental question

The first implementation should be designed to test:

> **Can an AI-assisted workflow turn ordinary coordination conversations into a small, human-validated institutional graph that is accurate and useful enough to improve continuity, without requiring participants to understand the underlying ontology?**

Primary dimensions to measure include:

- fidelity;
- human correction burden;
- downstream continuity utility;
- ontology invisibility;
- maintenance overhead;
- retrospective usefulness.

A central failure condition is:

> If maintaining structured institutional state consistently requires as much or more human effort than reconstructing the relevant context manually, the graph approach should not remain the primary coordination interface.

## Governance of this specification

The specification is expected to evolve through:

- explicit versioning;
- Architecture Decision Records (ADRs) for accepted design decisions;
- RFCs for unresolved or consequential proposals;
- experiments that can modify or deprecate previously specified semantics;
- changelog entries linking specification changes to evidence where available.

No component should be promoted from **Experimental** to a stable status merely because it is elegant or implementable.

## License

**TBD before public release.** Do not add a license without an explicit project decision.

## First verifiable Core slice

Experimental JSON Schemas and positive/negative fixtures now cover Object,
Relation, Actor and Role. See [schema boundaries](schemas/README.md),
[test setup and command](tests/README.md), and [unresolved RFCs](rfcs/README.md).
Validation checks record structure and timestamps; it does not establish
institutional authority or implement the complete Agreement Loop.
