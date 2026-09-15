# Changelog

All notable specification changes should be recorded here.

## [0.1.0-starter] — 2026-09-04

### Added

- repository purpose and v0.1 scope;
- epistemic status vocabulary;
- initial Institutional Drift / Institutional Loop framing;
- initial Core design invariants;
- experimental Core data model;
- experimental relation model;
- coding-agent governance in `AGENTS.md`;
- explicit distinction between specified and validated semantics.

### Open questions

- whether Event / StateTransition belongs in Core;
- final semantic object taxonomy;
- canonical relation vocabulary;
- authority-resolution algorithm;
- confidence model;
- event/versioning implementation;
- exact Agreement Loop schemas and fixtures.

## [Unreleased]

### Added

- Experimental Draft 2020-12 structural profiles for Object, Relation, Actor and Role.
- Positive and negative fixtures, offline schema resolution, explicit timestamp
  format assertions, and a runnable Python validation suite.
- Documentation of the validation boundary and local serialization choices.
- Draft RFC-0001 for Event/StateTransition and RFC-0002 for unresolved Core wire contracts.

### Unresolved

- No Core primitive, institutional authority rule, canonical namespace, or accepted
  ADR is introduced. Agreement Loop execution and graph integrity remain outside
  this structural slice.

### RFC review

- Expanded RFC-0002 with proposed decisions, alternatives, tradeoffs and a synthetic
  recurring-meeting case. Acceptance criteria are planned checks, not implemented
  behavior. All recommendations remain pending; schemas and normative text are unchanged.

### Consolidated model for external review — 2026-09-15

- Added the specification reading guide, semantic object definitions, authority
  and process contract, epistemic/challenge model, history/projection rules, agent
  runtime, infrastructure boundaries and source provenance.
- Documented the integrated module architecture: Agreement Loop, Contribution
  Ledger, Capability Map, Common Table, Social Oracle, MGP, Kudos, MMDA,
  Deliberative Review and Learning.
- Preserved the founding-stage MGP definition and explicit community parameters;
  did not invent universal economic rates or deploy financial mechanisms.
- Added a four-output extraction prompt and accepted ADR-0001: silence is no
  explicit review and cannot confirm agreements or authorize changes.
- Added a synthetic recurring-meeting graph, expected projection, local reference
  harness and 13 behavioral/conformance checks (78 tests total).
- Updated agent guidance to distinguish full conceptual documentation from bounded
  software scope. No new pilot is required to present the model for feedback.
