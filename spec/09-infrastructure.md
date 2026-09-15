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

## Onchain boundary

Signatures, attestations, hashes, execution receipts or settlement records may
benefit from verifiable infrastructure. Rich conversations, care-related context
and private evidence should not be indiscriminately published. A hash does not
prove a statement true or a decision legitimate. No blockchain, token, rollup or
cross-chain stack is required for the reference example.

Preserve the distinction between person, actor, role, account, wallet and any
chain-specific alias. An adapter must explain what its proof establishes and
what still depends on the community's authority process.

## Privacy and minimum sufficient legibility

Capture the context needed for coordination, accountability and learning. Give
sensitive evidence an explicit audience and access route. A correction or redaction
policy should preserve a legible record of institutional change without treating
unlimited retention or public disclosure as a universal good.

Operational security, retention periods, identity proofing, storage consistency
and production access controls remain implementation responsibilities. They must
be specified for a deployment; this conceptual specification does not pretend to
ship those services.
