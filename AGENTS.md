# AGENTS.md — Instructions for AI and Coding Agents

This repository documents a consolidated institutional model for external review,
with experimental implementation profiles. Agents working here must distinguish **engineering precision** from **institutional authority**.

Your job is to make specified semantics precise, testable, internally consistent and implementable. Your job is **not** to invent institutional semantics when the specification is silent.

## 1. Prime directive

> **Do not silently resolve institutional ambiguity.**

When a required behavior is not specified, choose one of the following:

1. flag the ambiguity in the implementation or PR;
2. open or draft an RFC;
3. add a failing/pending test describing the unresolved case;
4. use an explicitly local implementation choice that is not represented as canonical.

Never promote your own inference into Concordia's normative model without an explicit design decision.

## 2. Epistemic status hierarchy

Treat these labels as semantically meaningful:

- **Invariant** — design constraint; implementations SHOULD preserve it.
- **Specified** — canonical enough to implement; may still be empirically unvalidated.
- **Experimental** — implementation hypothesis; SHOULD be instrumented for evaluation and MAY change.
- **Open Question** — unresolved; MUST NOT be silently canonicalized.

A schema being valid does not mean the underlying institutional concept is validated.

> **specified ≠ validated**

## 3. Core invariants agents must preserve

Unless a later ADR explicitly changes them, do not implement behavior that violates these constraints:

1. Relevant institutional state has identity and provenance.
2. Consequential authority can point to a source or be explicitly marked unresolved.
3. Significant institutional change preserves history rather than silently rewriting it.
4. Assertion / claim is distinct from verified institutional state.
5. Challenge and disagreement are representable states, not parser errors.
6. Actor and Role are distinct concepts.
7. AI capability does not imply institutional authority.
8. Modules interoperate through shared objects and relations rather than privately owning another module's state.
9. Significant transitions should remain retrospectively legible.
10. The architecture optimizes for **minimum sufficient legibility**, not maximum capture or transparency.

## 4. Authority boundary

Agents may:

- extract candidate objects and relations;
- validate schemas;
- detect contradictions;
- suggest provenance links;
- compute candidate authority paths;
- propose state transitions;
- prepare reviews;
- generate retrospective summaries.

Agents must not infer that technical capability creates institutional authority.

Keep these stages distinct in code, data contracts and documentation:

```text
Observation
≠ Interpretation
≠ Recommendation
≠ Authority
≠ Execution
```

For consequential transitions, preserve whether the transition is merely proposed, human-confirmed, institutionally authorized, or executed.

## 5. Modeling discipline

### Prefer a small Core

The current Core starts from:

- Object
- Relation
- Actor
- Role

`Event / StateTransition` is an **Open Question** unless a later ADR promotes it.

Do not add a type to Core just because a module needs it. First ask whether it belongs in institutional semantics or a module namespace.

### Prefer relations over destructive mutation

When institutional meaning changes, prefer explicit historical relations such as `supersedes`, `amends`, or a state-transition event over silent replacement of prior state.

### Preserve claims as claims

Do not automatically convert extracted statements such as "milestone completed" into verified facts. The default representation should preserve the distinction among assertion, claim, evidence, verification and institutional acceptance.

### Preserve Actor / Role distinction

When work or authority is exercised through a role, model both:

```text
Actor occupies Role
Action performed_through Role
```

Do not collapse role-based authority into identity-based permission.

## 6. Schema conventions

When implementing JSON Schemas:

- use JSON Schema Draft 2020-12 unless an ADR specifies otherwise;
- use stable string identifiers suitable for cross-system references;
- avoid making experimental fields mandatory unless the specification requires them;
- include examples and counterexamples;
- validate temporal fields explicitly;
- distinguish human-readable labels from stable IDs;
- preserve extension points / namespaces where appropriate;
- include a schema version;
- avoid scores whose semantics are undefined.

Every normative schema change SHOULD include:

- a valid fixture;
- at least one invalid fixture;
- validation tests;
- a documentation update;
- a changelog note when user-visible semantics change.

## 7. Confidence and scoring

Never conflate model confidence with institutional status.

For example:

```text
extraction_confidence = 0.98
```

must not imply:

```text
institutional_status = confirmed
```

Any confidence model MUST declare:

- what is being scored;
- the source of the score;
- whether the score is calibrated;
- the decision, if any, the score is allowed to influence;
- the escalation behavior near thresholds.

If these are absent, treat the scoring model as Experimental or Open Question.

## 8. Provenance traversal

When implementing provenance or authority traversal:

- return the path, not only a boolean result;
- preserve the evidence / source for every traversed edge where available;
- expose unresolved or conflicting paths;
- include temporal validity in path evaluation;
- do not silently choose among competing legitimate paths;
- distinguish `no valid path found` from `authority denied`.

Algorithms SHOULD be explainable enough that a reviewer can reconstruct why a result was proposed.

## 9. Module interface rule

Every module must document:

```text
Purpose
Reads
Writes
Required objects
Required relations
Allowed state transitions
Authority gates
Human review gates
Failure modes
Outputs / projections
```

Modules SHOULD compose over the shared graph rather than store incompatible shadow copies of canonical institutional state.

## 10. Experiments and evidence

The repository should eventually link specification choices to experimental evidence.

For experiments, preserve:

```text
Problem
Hypothesis
Context
Baseline / comparator
Intervention
Expected outcome
Observed outcome
Evidence
Counterevidence
Evaluation
Learning
Resulting design decision
```

Do not rewrite negative results as success. If evidence contradicts a design hypothesis, surface the contradiction and propose the smallest resulting change.

## 11. RFC rule

Draft an RFC instead of inventing a canonical answer when a change:

- modifies a Core invariant;
- adds or removes a Core concept;
- changes authority-resolution semantics;
- changes the epistemic meaning of Claim / Evidence / Verification;
- creates economic rights or settlement behavior;
- changes historical/versioning guarantees;
- changes cross-module interoperability;
- introduces a new scoring model with consequential effects.

Suggested RFC structure:

```text
Status
Problem
Context
Proposed change
Alternatives
Tradeoffs
Compatibility impact
Security / legitimacy implications
Evidence needed
Decision
```

## 12. ADR rule

Use an ADR after a consequential architecture question is actually decided. ADRs should record why the decision was made, which alternatives were rejected and what evidence informed it.

Never rewrite an accepted ADR to pretend the prior decision was different. Supersede it with a new ADR.

## 13. Coding-agent completion criteria

A task is not complete merely because code compiles.

For spec-related implementation work, completion normally requires:

- implementation matches the current semantic status;
- schemas validate;
- fixtures exist;
- tests cover expected and rejected behavior;
- documentation is updated;
- unresolved institutional decisions are explicitly surfaced;
- no new hidden authority assumptions were introduced.

## 14. Current first vertical slice

Optimize initial work for the Agreement Loop:

```text
Ordinary coordination conversation
→ candidate institutional objects / relations
→ human correction / confirmation
→ authorized state transition
→ Shared Institutional State projection
→ next coordination cycle
```

The documentation now covers the integrated model, including Common Table, MGP,
Kudos, Social Oracle, MMDA and learning. Keep the executable reference slice bounded
unless explicitly asked to extend it. Do not confuse limited implementation scope
with permission to omit already-defined parts of the conceptual model.

## 15. Consolidation and author clarification

The author considers the theoretical model sufficiently developed to document and
seek external feedback. Do not require new pilots before completing that work.
Distinguish conceptual definition, local implementation choices and empirical
results. Ask concrete questions in conversation when a material author decision
is missing; do not turn ordinary community-configurable parameters into blockers.

Snapshot silence means no explicit review (ADR-0001). Preserve this in prompts,
examples and projections. Do not infer agreement or authorization from no response.

## 16. Complexity and selective infrastructure

Before proposing a mechanism, ask:

- Does it introduce a needed institutional capability, or merely a more complicated
  implementation of an existing one?
- Could the same outcome be achieved sufficiently well with a document, database
  field, signed statement or human process?

Complexity must earn its place by providing a property the simpler layer cannot
provide sufficiently well. State the missing property and how the improvement
could be observed. Do not infer that public, verifiable and challengeable are
interchangeable. Apply selective onchain use and proportional disclosure in
[the infrastructure specification](spec/09-infrastructure.md).

A design principle does not authorize a new Transparency primitive, contestability
score, mandatory disclosure taxonomy, universal jury, staking/slashing rule or
onchain challenge contract. Such mechanisms require a concrete case and the
existing RFC discipline. Do not publish evidence or authority chains by default.
