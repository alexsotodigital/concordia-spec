# RFC-0001 — Is Event / StateTransition a Core primitive?

## Status
Open Question. Draft for discussion; not accepted. No ADR resolves this question.

## Problem
History must remain legible, but the specification does not choose a canonical
transition representation. Schema work must not silently make that choice.

## Context
`spec/02-core-data-model.md` §10–11 and invariants I-03/I-09 require preserved
history and retrospective context. `AGENTS.md` §5 explicitly limits current Core
to Object, Relation, Actor and Role. An internal event store is permitted but is
not a normative institutional model.

## Proposed change
Request an explicit decision before adding a Core primitive or transition contract.
This draft proposes no new required fields, transition permissions, or replay rule.
Reviewers should decide:

1. Is Event a Core primitive, a semantic Object subtype, or derived history?
2. Is creation of every Relation an event?
3. Which transitions need authorization records, and what establishes acceptance?
4. How are proposed, human-confirmed, authorized, and executed stages preserved?
5. How are corrections, supersession, competing histories, and projections replayed?

## Alternatives
- Core Event/StateTransition: shared transition envelope across modules.
- Semantic Object subtype: use the existing envelope with module-defined content.
- Derived history: implementation logs plus explicit historical relations.

## Tradeoffs
A primitive could improve interoperability while prematurely freezing semantics.
A subtype limits Core growth but needs cross-module agreements. Derived history
reduces stored concepts but may omit authority context or produce divergent replay.

## Compatibility impact
No current schema changes. A later decision may require versioned schemas,
migration fixtures, and an ADR before consumers rely on transition semantics.

## Security / legitimacy implications
A recorded transition is not authorization. AI proposals, human confirmation,
institutional authority, and execution must remain distinguishable. Replay must
not turn an unresolved authority path into permission.

## Evidence needed
Compare all alternatives using a recurring-meeting Agreement Loop with correction,
renegotiation, disputed authority, and historical reconstruction. Evaluate what
context a reviewer can reconstruct and whether independent projections agree.

## Decision
Pending. This PR adds no Event/StateTransition primitive or authority resolver.
