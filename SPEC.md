# Concordia Institutional State Specification

## Reading guide — v0.2

The current minimal semantic model is [Coordination Model v0.2](rfcs/0003-coordination-model-v0.2.md),
adopted in [ADR-0002](adr/0002-coordination-model-v0.2.md). The chapters below
preserve the broader institutional architecture; they are not an expanded list
of mandatory Coordination Core primitives. Implementation remains on profile 0.1.

See [historical v0.1 edition notes](docs/v0.1.md) for scope and release state, or use the
[external-reader guide](docs/review-guide.md) for a focused review.

Concordia maintains the relationship between what a group intends, agrees,
contributes, verifies, recognizes and learns. It combines a small shared graph
with contextual practices and human authority. Memory provides continuity across
these activities; it is not the entire product.

This edition consolidates the theoretical model developed so far. The author
considers that model sufficiently developed to invite external criticism and
implementation. Empirical performance and operational effectiveness are separate
questions; the repository does not claim completed field validation.

## Architecture

```mermaid
flowchart TD
    I[Shared intent] --> C[Coordination]
    C --> W[Contribution]
    W --> V[Verification]
    V --> R[Recognition and distribution]
    R --> L[Learning]
    L --> A[Adaptation]
    A --> I
    C <--> G[Institutional graph and history]
    W <--> G
    V <--> G
    R <--> G
    L <--> G
    A <--> G
    G --> S[Shared institutional state]
    S --> C
    P[Community policies and authority] --> C
    P --> V
    P --> R
```

The loop describes institutional activity. The graph preserves its relationships.
Shared state projects what people need now. Modules provide practices and
interfaces over the same graph. A community chooses policies; Concordia does not
supply one universal constitution.

## Read in this order

1. [Overview](spec/00-overview.md) and [invariants](spec/01-invariants.md).
2. [Core data](spec/02-core-data-model.md), [relations](spec/03-relation-model.md),
   and [semantic objects](spec/04-semantic-objects.md).
3. [Authority and process](spec/05-authority-and-process.md).
4. [Claims, evidence and challenge](spec/06-epistemics-and-challenge.md).
5. [History, provenance and projection](spec/07-history-and-projections.md).
6. [Agent runtime and review](spec/08-agent-runtime.md).
7. [Module interfaces](modules/README.md), [Agreement Loop](modules/agreement-loop.md),
   [contribution and Common Table](modules/contribution-and-common-table.md),
   [Social Oracle](modules/social-oracle.md), [MGP](modules/mutual-growth-pool.md),
   [Kudos](modules/kudos.md), [MMDA and deliberative review](modules/mmda.md),
   and [learning](modules/learning.md).
8. [Infrastructure, portability and privacy](spec/09-infrastructure.md).
9. [Worked recurring meeting](examples/recurring-meeting/README.md).
10. [Research status and open decisions](docs/research-status.md),
    [design provenance](docs/design-provenance.md), and [feedback guide](CONTRIBUTING.md).

## What is executable

[Core schemas](schemas/README.md) validate record envelopes. The
[reference example](examples/recurring-meeting/README.md) illustrates the complete
coordination sequence with synthetic records and a bounded projection function.
Neither is a deployed multi-user application, an authority service, or a payment
system. [Tests](tests/README.md) state exactly what is checked.

## How to interpret requirements

**Invariant** marks a design constraint; **Specified** marks a described contract;
**Specified** can describe a conceptual rule or interface without supplying a
complete machine-readable contract; each section states its level.
**Experimental** marks a concrete implementation choice open to revision;
**Open Question** marks a genuinely unsettled decision. These labels describe
specific sections, not whether the whole project is worth presenting.

A community-configurable parameter is not a missing Concordia theory. For example,
who can approve a budget belongs to community policy; preserving the approver,
policy, scope and time belongs to the Concordia model. Unknown numeric values do
not justify inventing default political or economic rights.

The normative Core remains Object, Relation, Actor and Role. Event/StateTransition
representation is still open, while the need to preserve significant transitions
is already established. The RFCs track that distinction without blocking the
publication of the wider model.
