# 07 — History, provenance and shared state

**Status: Specified historical guarantees; storage and transition encoding are Experimental.**

Preserve enough context to explain what existed before, what changed, who proposed
and authorized it, which evidence/process applied, and what resulted. The goal is
adaptation without historical amnesia. It does not require capturing every utterance.

## Different changes

| Change | What it means | What history must retain |
| --- | --- | --- |
| Creation | A record enters the graph | Creator, time and source |
| Correction | A prior record misrepresented something | Original and correction basis |
| Amendment | An agreed part changes | Prior terms and authorized difference |
| Supersession | A replacement becomes current | Replacement, predecessor and effective basis |
| Retraction / revocation | A claim is withdrawn or authority/effect removed | What was withdrawn, by whom and why |
| Resolution | An issue receives a disposition | Issue, process, outcome and residual disagreement |
| Archival | A record leaves the active view | Retrievable history and reason |

A proposed replacement is not effective merely because it is newer. `version` is
not a legitimacy score. Storage timestamps and the time an institutional change
takes effect may differ. An export must preserve that distinction where it matters.

## Provenance traversal

Start from the selected revision and traverse source, derivation, correction,
review and authority references relevant to the question. Return the path and
source for each edge. Track visited records to avoid loops, retain inaccessible
or missing references as explicit gaps, and state any traversal depth limit.
Do not interpret inaccessible evidence as nonexistent evidence or evidence of truth.

The same trace supports learning: a reviewer can investigate whether an error
arose in extraction, authority, procedure, evidence, verification or projection.
A trace supports an investigation; sequence alone does not prove causation.

## Shared Institutional State

Shared state is a provisional, sufficiently accurate view of what participants
need to continue coordinating. It is not a complete or singular account of reality.
A useful projection shows active agreements/commitments, proposed changes,
blockers, contested claims, recent changes and items requiring attention.

Every consequential current-state claim should link back to the supporting
history. The projection can be recomputed, while the underlying record history
remains inspectable. Different audiences may see different authorized views;
privacy constraints do not make an absent item false.

## Minimum projection procedure

1. Select scope, audience and as-of time.
2. Read relevant records and adopted policies.
3. Distinguish proposals, accepted changes and executed actions.
4. Apply historical relationships only when their effect is established.
5. Surface challenges, conflicting replacements and missing authority.
6. Return state with supporting references and unresolved items.

No global latest-write-wins rule determines institutional legitimacy. Competing
interpretations may coexist. A local projection must declare how its policy
handles concurrent changes rather than silently picking one.

## Event question

The need to represent transitions is settled at the conceptual level. Whether
Event/StateTransition is a Core primitive, an Object subtype or derived history
remains [RFC-0001](../rfcs/0001-event-state-transition.md). Relational storage,
append-only records and event stores can each preserve these guarantees.
The worked example uses immutable revision IDs and explicit change relations as
an experimental encoding, not a claim that the architectural question is closed.
