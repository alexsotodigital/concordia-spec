# Concordia Institutional State Specification

**Edition:** v0.2 — current Coordination Model

Start with the [adopted Coordination Model v0.2](rfcs/0003-coordination-model-v0.2.md)
and its [adoption decision](adr/0002-coordination-model-v0.2.md). The broader
institutional specification remains reference context; its modules are not all
part of the minimal Coordination Core. Core schemas and the demo still implement
the experimental 0.1 profile, not the new v0.2 contracts.

**Conceptual status:** sufficiently developed for external discussion and implementation feedback

**Implementation status:** experimental Core schemas and a bounded reference example

Concordia is an AI-assisted institutional coordination system built on a living
graph of institutional state. It connects what a group intends, agrees,
contributes, verifies, recognizes and learns, while preserving who acted through
which capacity and under what authority.

It brings together four capabilities:

1. **Coordination and shared state:** agreements, commitments, roles and decisions.
2. **Contribution and capability:** the Contribution Ledger, Capability Map and Common Table.
3. **Verification and retribution:** Social Oracle, Kudos and Mutual Growth Pool.
4. **Learning and adaptation:** historical reconstruction, review and changes to practice.

Memory is the continuity layer across this model. A community remains responsible
for its legitimate policies and decisions; AI helps interpret, propose and apply
bounded rules without manufacturing authority.

## Start here

- [Interactive private demo](demo/README.md)
- [Implementation map](docs/implementation-map.md)

- [v0.1 edition notes](docs/v0.1.md)
- [Brief guide for external readers](docs/review-guide.md)

- [Complete specification and reading order](SPEC.md)
- [Concrete recurring-meeting example](examples/recurring-meeting/README.md)
- [Module contracts](modules/README.md)
- [Reference extraction prompt](prompts/coordination-extraction.md)
- [Schemas and their boundaries](schemas/README.md)
- [Test setup](tests/README.md)
- [Status, open decisions and evidence](docs/research-status.md)
- [Design provenance](docs/design-provenance.md)
- [How to give feedback](CONTRIBUTING.md)

## Why it exists

Institutional drift occurs when the relationships between intention, agreement,
action, authority and evidence become difficult to reconstruct. Documents can
survive while their institutional meaning is lost. Concordia's design response
is to preserve those relationships as addressable records and project the minimum
state participants need to continue coordinating.

The model is intended for existing teams, cooperatives, communities and distributed
initiatives. Participants should be able to work through familiar conversations
and a simple shared snapshot without learning the underlying ontology.

## What is included

Conceptual definitions, the small Core, relation families, authority/process
contracts, epistemic distinctions, history/projection rules, agent boundaries,
module interfaces, extraction practice, optional infrastructure boundaries, Core
JSON Schemas, fixtures and a synthetic executable example.

The repository documents the broader model even where software implementation
remains limited. It does not ship a production platform, autonomous authority
resolver, payment system, token or universal governance constitution.

## Run the checks

Requires Python 3.9 or later:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m unittest discover -s tests -v
.venv/bin/python reference/agreement_loop.py
```

Tests cover structural conformance and the explicitly local example policy.
They are not evidence of real-world institutional effectiveness.

## Status vocabulary

| Label | Meaning |
| --- | --- |
| Invariant | Foundational design constraint |
| Specified | Described contract or conceptual rule |
| Experimental | Concrete implementation choice subject to revision |
| Open Question | A deliberately unresolved design decision |

The theoretical model can be ready for feedback while implementation choices and
empirical questions remain open. **Specified is not the same as empirically
validated.** Community-specific parameters are identified as policy choices.

## Evolution and publication

GitHub is the versioned source; a future reading interface can project these same
files. See [CHANGELOG](CHANGELOG.md), [RFCs](rfcs/README.md), [ADRs](adr/README.md)
and [agent instructions](AGENTS.md). An RFC is not an accepted decision merely
because it appears in the repository.

**License:** not yet selected. Choose explicitly before a public reuse release.
This edition does not change repository visibility or publish a separate site.
