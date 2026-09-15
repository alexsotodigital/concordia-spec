# Module interfaces

Modules are practices and workflows over shared objects and relations. They do
not privately own competing copies of another module's canonical state.

Every module states Purpose, Reads, Writes, Required objects, Required relations,
Allowed state transitions, Authority gates, Human review gates, Failure modes and
Outputs/projections. Conceptual interfaces do not claim a deployed implementation.

| Capability | Contract |
| --- | --- |
| Coordination and shared state | [Agreement Loop](agreement-loop.md) |
| Contribution and capability | [Ledger, Capability Map and Common Table](contribution-and-common-table.md) |
| Verification and challenge | [Social Oracle](social-oracle.md) |
| Founding contribution/retribution | [Mutual Growth Pool](mutual-growth-pool.md) |
| Emergent recognition | [Kudos](kudos.md) |
| Decision routing and deliberation | [MMDA and guardrail](mmda.md) |
| Learning and adaptation | [Learning](learning.md) |

The model is modular at the institutional level: a community can use Agreement
Loop without MGP, or a contribution review without onchain settlement. Adding a
module does not automatically authorize it to change rights or community policy.
