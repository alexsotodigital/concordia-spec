# MMDA and Deliberative Review

**Status: Specified conceptual interface; implementations remain Experimental.**

## Purpose

Choose a context-appropriate decision process and surface meaningful tensions before action.

## Reads

Decision type/trigger, impact, reversibility, urgency, structural consequences, authority context and recurring difficulties.

## Writes

A protocol recommendation, safeguards, rationale, assumptions and review questions; a separate ratification record if the community adopts it.

## Required objects

Question/Issue, Proposal, Policy/Protocol, Decision and applicable Actor/Role.

## Required relations

Proposal responds to a question; adoption links the decision to its policy and authority basis.

## Allowed state transitions

Context assessed → process recommended → accepted or revised through legitimate ratification → process applied.

## Authority gates

Recommendation cannot establish its own authority. Community adoption controls whether a default becomes binding.

## Human review gates

Structural change, unclear authority, needs/constraints/objections and materially uncertain inputs.

## Failure modes

Token voting used indiscriminately, urgency removing safeguards, uncalibrated scores mistaken for legitimacy, or simulated AI roles mistaken for community consent.

## Outputs / projections

One clear process recommendation with bounded safeguards and uncertainty; deliberative review gives tensions and a concrete next step.

## Existing prototype, preserved as a reference

The design sources include an MMDA recommender prototype, summarized here; this
repository does not ship a runnable MMDA engine. Its reference mapping is:

| Decision domain | Prototype default |
| --- | --- |
| Constitutional | Consent |
| Strategic direction | Reputation-weighted voting |
| Resource allocation | Reputation-weighted voting |
| Coordination/synchronization | Role authority |
| Executive/operational | Role authority |
| Oversight/audit | Committee-based decision with independence safeguards |

These are editable **prototype recommendations**, not mandated community rules.
The available repertoire also includes token-weighted, conviction, quadratic,
delegated, ranked-choice and pairwise voting, plus lottery/verifiable random
selection. Overrides depend on context: discrete option selection, rotation,
participation scale, continuing allocation or domain expertise.

Structural changes require stronger legitimacy and review. Urgency does not erase
safeguards. Capital exposure alone is not legitimacy outside narrowly economic
contexts. Recommendations should explain relevant safeguards without overwhelming
the user.

## Existing confidence heuristic

The prototype starts at 100 and subtracts 15 for unknown token distribution when
capital-sensitive rules matter; 10 for unknown identity reliability when relevant;
10 for an unclear contributor set when relevant; 10 each for inconsistent inputs
and unclear domain; and 15 each for high risk without safeguards and likely
capital dominance. It labels 80–100 high, 60–79 medium, below 60 low, and seeks
missing context below 45 when possible.

This is an **uncalibrated recommendation heuristic**, not a probability of
correctness, evidence quality or legitimate authority. Its permitted influence is
to communicate uncertainty and seek clarification, never to authorize a change.
Do not generalize it into a Core scoring system or an automatic voting weight.

## Deliberative Guardrail interface

The guardrail reads a proposed action and its context; writes a review of purpose,
clarity, evidence, care, learning, alternatives, dependencies, memory and coherence.
It needs a Proposal/Issue and source context; its local links point to the reviewed
proposal. No new Core relation or institutional office is required.

Its internal perspectives report OK, tension or uncertainty; the outward result
can recommend proceeding, integrating tension or blocking a proposed action. This
is advisory review, not institutional ratification. Human review and the adopted
authority process still govern consequential action.

Outputs identify the case, recommendation, degree of closure, one or two relevant
tensions, uncertainties, a key question and a next step. Failure modes include
false coherence, overexplaining, ignoring relational harm and presenting simulated
perspectives as actual affected participants. Passing means no critical issue was
detected by that review, not that the decision is correct.
