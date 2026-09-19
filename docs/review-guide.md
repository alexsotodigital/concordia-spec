# Reviewing Concordia v0.1

Concordia connects agreements, contributions, evidence, authority and institutional
memory. This edition presents the developed model for criticism and implementation
feedback. You can review one part without endorsing the whole architecture.

## Choose a reading route

- **Understand the idea:** [overview](../README.md), then the
  [worked meeting](../examples/recurring-meeting/README.md).
- **Review governance:** [authority](../spec/05-authority-and-process.md),
  [challenge](../spec/06-epistemics-and-challenge.md) and
  [agent boundaries](../spec/08-agent-runtime.md).
- **Review contribution and value:** [Common Table](../modules/contribution-and-common-table.md)
  and [MGP](../modules/mutual-growth-pool.md).
- **Review implementation:** [Core schemas](../schemas/README.md),
  [example assumptions](../examples/recurring-meeting/README.md) and
  [tests](../tests/README.md).

The [complete index](../SUMMARY.md) and [status overview](research-status.md)
provide the wider context.

## Five questions we want feedback on

1. Can you distinguish a proposal, a faithful record, an authorized change and an
   executed action? Point to any place where these become confused.
2. Does the history preserve enough context to explain what is current and why?
   Give a correction, dispute or role-change case that would break it.
3. Are community choices clearly separated from Concordia's requirements? Identify
   a supposed universal rule that should instead be contextual, or vice versa.
4. Can contribution be recognized without silently creating payment, ownership or
   political rights? Identify a concrete failure in Common Table or MGP.
5. Is the information burden proportionate to its coordination value? Name a
   required record you would remove, or an essential piece we missed.

## Open technical choices

- [RFC-0001](../rfcs/0001-event-state-transition.md): does a first-class Event add
  something the existing objects and historical relations cannot express?
- [RFC-0002](../rfcs/0002-core-wire-profile.md): which local encodings should become
  shared contracts, and what interoperability case supports your choice?

A community's quorum, recognition weights or economic percentages are configuration
choices. We welcome feedback on whether the model captures those choices well;
we are not seeking one universal value for every institution.

## A useful response can be short

```text
Edition / commit:
Section:
Concrete situation:
What is unclear or fails:
Suggested change and tradeoff:
```

A counterexample is useful even without a proposed fix. Give feedback through an
issue/PR if you have repository access, or send the response to the person who
shared this edition. Use synthetic or anonymized examples rather than private
community records. See [contribution guidelines](../CONTRIBUTING.md).
