# Giving feedback and contributing

For focused questions and a short response template, use the
[external-reader guide](docs/review-guide.md).

Start with [SPEC.md](SPEC.md) for the complete map or the
[worked example](examples/recurring-meeting/README.md) for a concrete route.
The current edition is intended to make the model understandable and criticizable.

Useful feedback identifies:

- the section, object or transition at issue;
- a concrete situation the model handles poorly;
- which assumption, authority boundary or information is missing;
- a proposed alternative and its tradeoffs;
- whether the problem is conceptual, a community-policy choice, or an implementation issue.

Use a GitHub issue or PR where repository access permits. Do not post private
community notes as evidence; use an anonymized example or an agreed access route.

## Changes

Clarifications and corrections should preserve meaning and update relevant links.
Normative schema changes need valid/invalid fixtures and validation tests.
Consequential institutional changes belong in an RFC; accepted architecture
choices get an ADR. Historical ADRs are superseded, not rewritten to hide history.

An unresolved parameter is not a reason to invent a universal governance rule.
Examples may use explicit local policies. A test passing under such a policy does
not prove that policy is legitimate for another community.

## Sharing and licensing

This work is prepared for external review. Repository visibility and a license
remain separate publication decisions. No license is granted by describing a
future open specification, and this revision does not change repository visibility.
The author should choose licensing before a public reuse release.
