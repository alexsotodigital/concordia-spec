# Social Oracle — contextual verification

**Status: Specified conceptual interface; implementations remain Experimental.**

## Purpose

Provide bounded human/contextual evaluation of claims about offchain work and milestones.

## Reads

Claim, agreement/milestone, submitted evidence, verification criteria, reviewer eligibility and conflicts.

## Writes

Review requests, evaluator assignments, evaluations, challenges and resolutions.

## Required objects

Claim, Evidence, Verification, Actor/Role, Challenge and Resolution.

## Required relations

Evidence `supports`/`contradicts` Claim; Verification `evaluates` Claim; Challenge `challenges` a record.

## Allowed state transitions

Submitted → under review → evaluated, inconclusive, partial or contested → resolved under policy. Payment eligibility and execution remain separate.

## Authority gates

Policy determines reviewer authority, independence, criteria, appeals and which consequences an accepted verdict can enable.

## Human review gates

Contextual evaluation and contested outcomes; an agent can prepare evidence but cannot grant itself verification authority.

## Failure modes

Self-report treated as proof, conflicted reviewers, missing criteria, confidence replacing evidence, or verification silently releasing funds.

## Outputs / projections

An attributable evaluation with criteria, evidence, limits, challenge route and downstream policy references.

## Proportional verification

The first form is a structured review process, not a permissionless oracle
network. Reviewer counts, quorum, sortition, compensation, bonds and appeal windows
are community choices rather than mandatory Core mechanisms. A technical proof
and a contextual judgment establish different things.

An implementation may return release/hold/partial as a domain-specific
recommendation, but an authorized settlement process must decide and record the
actual consequence. The public specification does not certify a review as
infallible or legally dispositive.

## Challenge and resolution interface

The challenge workflow reads the target revision, grounds, evidence and governing
procedure; writes a Challenge and subsequent response/resolution; and uses
`challenges` and `resolves` links. Submission, acknowledgment, review and resolution
are separately representable. Policy defines standing, suspension and appeals.
Human judgment handles contested meaning and relational issues. Silent dismissal,
erased history and undisclosed conflicts are failure modes. Outputs include the
updated contested-state view and a traceable disposition. See
[epistemics](../spec/06-epistemics-and-challenge.md).
