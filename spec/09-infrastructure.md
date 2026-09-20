# 09 — Infrastructure, portability and privacy

**Status: Specified architectural boundaries; integrations are optional designs.**

Concordia can run with ordinary offchain storage and exported records. A property
graph, relational tables, document store or event store is acceptable if it
preserves identity, references, authority context and historical changes.
No specific database, chain or agent vendor defines the model.

## Layer responsibilities

| Layer | Responsibility |
| --- | --- |
| Community | Purpose, legitimacy, policy, roles, recognition and authorized distribution |
| Concordia | Contextual interpretation, practices, workflows, graph and projections |
| Optional portable protocols | Shared objects and interfaces that should survive a specific application |
| Optional execution infrastructure | Custody, execution, settlement and verifiable records under its own guarantees |

Concordia and Colancers must remain independently useful, sustainable and
operable. Integration is through adapters; neither project's governance, funding
or roadmap is a prerequisite for the other. Common Capacity is a separate
exploration, not Concordia's mandatory economic engine. External shared-agent
frameworks can consume a bounded institutional-state interface without adopting
all Concordia modules.

## Export and access

An export should include records, stable references, revisions, source locators,
applicable policies and schema/profile identifiers needed to interpret the data.
Rich source content can remain separately access-controlled. An export should
identify unavailable references rather than fabricating their content.

The operator should not unilaterally control user assets, exportability or the
ability to move to another interface. Portability of bytes alone is insufficient
if another implementation cannot interpret their institutional meaning.

## Selective public verifiability

Concordia is an institutional graph that may selectively use public, cryptographic
or onchain infrastructure when it materially improves accountability,
verifiability, execution, portability or exit. Institutional state is not assumed
to be public or onchain.

**Status: Specified design principle, applying minimum sufficient legibility;
not an additional Core primitive or an empirically validated integration.**

Public infrastructure SHOULD be justified by the property it adds to a particular
institutional process. Persistence, independent auditability, credible commitment,
execution guarantees and portability are possible reasons, not automatic benefits
of choosing a chain. Each integration should state its assumptions and limits.

### Public, verifiable and challengeable are independent properties

- **Public:** an audience can inspect the disclosed state.
- **Verifiable:** a stated claim about that state can be independently checked
  against identified evidence or a proof, within declared limits.
- **Challengeable:** an inconsistency can enter a recognized institutional review
  path with the possibility of correction or supersession.

Public ≠ Verifiable ≠ Challengeable. These are descriptive capabilities, not a
mandatory sequence of disclosure levels or a new status vocabulary. Private or
restricted records can also be verifiable and challengeable by eligible parties.
A public record is not necessarily true, legitimate or open to institutional review.
See the [challenge path](06-epistemics-and-challenge.md).

### Optional capabilities around the graph

| Capability | Examples | Boundary |
| --- | --- | --- |
| Social/contextual state | Interpretation, agreements, evidence, challenges, learning | Can operate with ordinary storage and human processes |
| Public verifiability | Published records, attestations, provenance anchors | Adds only the properties the disclosure or proof actually supports |
| Hard execution | Custody, permissions, settlement, smart-contract execution | Executes under its own guarantees; does not create institutional legitimacy |

These capabilities are not a required deployment ladder. An organization may use
only contextual state, add selective verification, or connect execution for a
particular process. Publishing state does not require moving its execution onchain.

## Onchain boundary

Signatures, attestations, hashes, execution receipts or settlement records may
benefit from verifiable infrastructure. Rich conversations, care-related context
and private evidence should not be indiscriminately published. A hash does not
prove a statement true or a decision legitimate. No blockchain, token, rollup or
cross-chain stack is required for the reference example.

**Onchain-by-default is an anti-pattern.** Before adding an integration, document:

1. What property is needed: visibility, independent verification, tamper-evident
   history, credible commitment, custody, settlement, portable authority or exit?
2. Can a document, ordinary database, signed statement, published log or human
   process provide that property sufficiently well for this case?
3. If yes, use the simpler approach. If no, evaluate onchain infrastructure and
   explain the missing guarantee, assumptions, costs and observable improvement.

For example, a published changelog with a recognized review route may suffice for
public accountability. If independently checkable anchoring is required, compare
that additional guarantee explicitly; anchoring alone cannot provide a review body
or authorize a correction. Any claim about a specific integration needs its own
case evidence rather than being inferred from this design principle.

Preserve the distinction between person, actor, role, account, wallet and any
chain-specific alias. An adapter must explain what its proof establishes and
what still depends on the community's authority process.

## Privacy and minimum sufficient legibility

Capture the context needed for coordination, accountability and learning. Give
sensitive evidence an explicit audience and access route. A correction or redaction
policy should preserve a legible record of institutional change without treating
unlimited retention or public disclosure as a universal good.

### Proportional disclosure

Publish only institutional state whose public verifiability creates more
accountability than exposure. The publishing process SHOULD identify the intended
audience, accountability benefit, necessary provenance and exposure risks, and
choose the minimum sufficient disclosure. This is a contextual judgment, not a
universal score. When the benefit does not justify exposure, keep the state
restricted or use a less revealing representation.

Publicly verifiable consequential state SHOULD specify a challenge path. Supporting
provenance can use an explicit restricted access route rather than exposing private
conversations or evidence. If access limits prevent meaningful verification or
challenge, state that limitation; a public hash is not a substitute for access to
the evidence needed to assess the underlying claim.

Operational security, retention periods, identity proofing, storage consistency
and production access controls remain implementation responsibilities. They must
be specified for a deployment; this conceptual specification does not pretend to
ship those services.
