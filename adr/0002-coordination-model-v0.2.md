# ADR-0002 — Adopt Coordination Model v0.2

## Status
Accepted by Alex Soto on 2026-10-09.

## Context
The standalone Coordination Model v0.1 is narrower than the repository's broader
institutional architecture. RFC-0003 addresses direction, declared priority,
responsibility acceptance, completion requirements, epistemic origin and synthesis
while preserving that minimal scope.

## Decision
Adopt [RFC-0003](../rfcs/0003-coordination-model-v0.2.md) as the current
Concordia Coordination Model v0.2. VERSION identifies documentation edition 0.2.
Preserve the original v0.1 draft as a historical reference.

## Alternatives and consequences
Keeping RFC-0003 as a proposal was superseded by the author's explicit adoption.
A new primitive for every distinction was rejected in favor of relations,
metadata and derived state, with Objective and persistable Synthesis as additions.
The RFC's remaining questions and acceptance cases are implementation work, not
proof that its semantics have been empirically validated. Existing schemas retain
schema_version 0.1; the demo and tests do not implement the new contracts.
Event as a technical primitive and canonical wire conventions remain open in
RFC-0001/0002. Broader economic modules remain outside the minimal Coordination Core.

## Decision evidence
The author instructed: “autorizo integrarlo a main y dejar esa como la versión
actualizada”. This records Alex's authorization; it does not assert the external
implementation collaborator's approval.
