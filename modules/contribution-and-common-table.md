# Contribution Ledger, Capability Map and Common Table

**Status: Specified conceptual interface; implementations remain Experimental.**

## Purpose

Make visible what sustains collective capacity and support a community practice of interpreting that contribution.

## Reads

Agreements, roles and occupancy, contribution records, evidence, evaluations, capability needs and prior recognition.

## Writes

Contribution records and corrections; capability observations/gaps; reviews, objections and recognition/allocation proposals.

## Required objects

Contribution, Actor, Role, Evidence, Capability, Review/Verification and Recognition Proposal as module semantic types.

## Required relations

Contribution `performed_through` Role, `contributes_to` purpose and `strengthens` capability; evidence `supports` a claim. New module relations must be described locally.

## Allowed state transitions

Reported contribution → evaluated contribution → reviewed interpretation → proposed recognition. No automatic economic transition follows.

## Authority gates

Community policy defines eligibility, evidence sufficiency, reviewers, recognition and any distribution. The ledger does not create entitlement.

## Human review gates

Contributors can correct attribution; affected people can challenge interpretations and disclose conflicts of interest.

## Failure modes

Invisible care work excluded, self-promotion dominating, quantity mistaken for value, duplicate credit, fixed founding privilege or automatic equity creation.

## Outputs / projections

Longitudinal contribution history; capability map with dependencies/gaps; reviewable recognition proposals and reasons.

## Three distinct functions

**Contribution Ledger** is the persistent record. **Capability Map** interprets
what abilities and dependencies exist. **Common Table** is the community practice
and interface that reviews those records and their implications.

The model evolved from a contribution log toward an economic and operational map
of collective capacity. The typical chain is:

`Role → Activity → Contribution → Capability change`.

Preserve the actor occupying the role at the relevant time. Direct personal
contributions remain representable; not every contribution requires inventing a
role. Money, knowledge, infrastructure, relationships, care and demand can matter
alongside deliverables. A capability taxonomy is chosen for the community.

## Common Table practice

Prepare the relevant period and purpose; review contributions and evidence;
identify missing/invisible work and capability dependencies; discuss recognition;
record objections and conflicts of interest; submit a proposal to the applicable
authorization process; preserve the resulting decision and open questions.

No universal score converts hours, care or relationships into one price. Some
dimensions should remain qualitative. The record, evaluation, interpretation,
recognition and economic consequence are separate stages. Early prototype language
about automatic ownership recalibration is not a Core guarantee.

## Capability Map interface

The map reads evaluated contributions, role occupancy and contextual assessments.
It writes attributable capability observations, gaps and dependency hypotheses;
its required objects are Capability, Contribution, Role and Evidence. Relationships
link supporting contributions to the capability they are said to strengthen.

An observation may be proposed, reviewed, challenged or revised. Human review is
needed before using an inferred gap or concentration to restructure roles. The
applicable authority must approve any such restructuring. Missing evidence,
reductive scoring and conflating one contributor with a durable collective
capability are failure modes. Outputs are contextual maps and open questions,
not universal reputation or automatic permissions.
