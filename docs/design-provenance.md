# Design provenance and consolidation notes

This is a synthesis of the author's design work, not a transcript dump. Source
conversations include proposals, corrections and superseded framings. Later
explicit corrections take precedence over earlier speculative descriptions.
Private correspondence, employment discussions and personal community records
are not reproduced here.

## Sources used

| Source | Trace identifier | Incorporated material |
| --- | --- | --- |
| Concordia design conversation | `69ced201-768c-83e8-8f30-2161985ed89f` | Core, graph, loops, modules, extraction practice, architectural independence |
| Author's integrated contribution/retribution framing | turn `75be252a-e119-440d-80ef-c8708113d50a` | Common Table, MGP and shared state as one architecture |
| Four-output extraction request | turn `d16de75b-6407-4a35-a6f5-41eb590ac184` | Community snapshot separate from internal learning |
| Explicit Concordia/Colancers independence | turn `8246ade9-aa1b-4812-b1ec-4994a0d30f58` | Independent operation and adapter boundary |
| Mutual Growth Pool conversation | `6a5ec932-fa10-83e8-bf3f-f5c04d2899c9` | Founding contributions, contingent recovery and safeguards |
| Author's MGP clarification | turn `35d66345-8f34-4ed9-be37-60c23a1ed15c` | Pre-liquidity contribution recognition and milestone-triggered retribution |
| Common Capacity conversation | `6a8240c8-e4b8-83e8-8da3-6bf9155e60e1` | Keep that separate mechanism outside Concordia's conceptual core |
| Concorde comparison/design discussion | `6a98778c-212c-83e8-980c-4e5836a755a8` | In-force state, ratification, classification before aggregation, challenge write-back |
| Project reference: Governance & Coordination Tool Prototypes | Synced read-only project source | Earlier Common Table, Kudos, Social Oracle and MMDA descriptions |
| Project reference: MMDA decision protocol skill | Synced `mmda-decision-protocol-SKILL.md` | Prototype domains, mechanisms, guardrails and uncalibrated heuristic |
| Project reference: Deliberative Guardrail v2.1 | Synced read-only project source | Review perspectives, tensions, closure and uncertainty |
| Repository consolidation conversation, 2026-09-15 | Explicit author direction and answer | Document the full model now; snapshot silence decision |

Trace identifiers allow the author to recover design context. External readers
need no access to private conversations to understand the contracts in this repo.
The broader conversations reference attachments not all available in this workspace;
this synthesis uses the retrieved design statements and accessible references,
not invented contents of unavailable attachments.

## Reconciled changes of framing

1. Coordination memory expanded into an integrated model including contribution,
   capability and retribution. Memory remains its continuity layer.
2. Contribution Ledger is the persistent record; Common Table is the interpretive
   practice/interface. Early automatic-equity language is not a Core rule.
3. MGP addresses founding-stage contributions and bounded future recovery, rather
   than merely distributing an existing periodic pool.
4. Ethereum/portable protocols are optional infrastructure, not prerequisites.
5. A limited software slice does not limit the scope of conceptual documentation.
6. Silence/passive acceptance ambiguity was resolved explicitly in ADR-0001.

## Editorial additions

The organized chapter layout, consolidated contracts, synthetic example and its
local data encoding are editorial/engineering work. They are not new empirical
findings. Community-specific example policies are labeled and carry no authority
outside the example. Existing RFC proposals remain proposals unless an explicit
decision supersedes them.

## Selective verifiability clarification — 2026-09-20

Source: the author-supplied design note beginning “Sí. Lo que incorporaría a la
spec no es ‘más blockchain’”, supplied with a request to incorporate it into the
repository. This change captures selective infrastructure, independent visibility /
verification / challenge capabilities, proportional disclosure and the burden of
proof for complexity. These are design rules, not field findings or a decision to
build a new module. No specific chain's guarantees were evaluated.

The note's external-comment reference was not supplied as source evidence and is
not used to establish any claim. Existing Core invariants and authority-resolution
rules remain unchanged; the clarification applies their legibility and challenge
boundaries. Integration-specific mechanisms remain subject to RFC review.
