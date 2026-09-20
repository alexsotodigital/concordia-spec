# 06 — Claims, evidence, verification and challenge

**Status: Specified conceptual model; domain-specific evaluation rules are configurable.**

An assertion is something said. A Claim makes an attributable proposition
available for evaluation. Evidence is material that bears on it. Verification is
an evaluation using criteria and an eligible evaluator/process. Institutional
acceptance is a consequential disposition under a policy. None substitutes for
all the others.

## Evaluation contract

Preserve the claim revision, evidence considered, criteria, evaluator and capacity,
process, outcome, rationale and limits. Inconclusive and partial results are valid
outcomes. Contradictory evidence remains inspectable; it is not removed to make a
single conclusion appear certain. Evidence availability and evidence sufficiency
are different questions.

For a milestone, the workflow compares the agreed deliverable with submitted
evidence, records any limitation and submits the result to the authorized process.
It does not treat a self-report as verified fulfillment or a positive review as
payment execution. A community may authorize agents for bounded verification;
capability alone does not supply that authorization.

## Challenge changes recorded state

A challenge targets an exact object, relation, revision, interpretation or process.
Preserve the challenger, grounds, available evidence and the route for response.
The system records the challenge and updates the relevant projection; it must not
leave the challenge as a disconnected comment that future consumers never see.

The target's historical record remains. Whether the challenge suspends effect,
blocks new execution, or opens review while preserving effect comes from the
adopted policy. Concordia does not impose automatic invalidation or automatic
continuation for every institution. When that policy is missing, report the
unresolved effect and avoid asserting that the challenge was cleared.

Resolution records the disposition, responding authority, procedure and reasons,
including any correction or replacement. Resolving a challenge does not delete it.
A new objection can remain possible under the applicable appeal process.

## Public contestability

Public contestability is a design property, not a separate module. Meaningful
challenge requires a connected path:

```text
inspectable state → provenance → grounds for challenge → challenge submission
→ recognized review path → possible correction / supersession
```

Consequential public state SHOULD expose sufficient provenance to support meaningful
challenge where the institution permits it. Publicly verifiable consequential state
SHOULD specify how inconsistencies can be reported, who may submit a challenge,
which process reviews it, and how its disposition reaches the recorded state.
Eligibility to submit or decide a challenge comes from the applicable policy;
public access alone grants neither. An absent or restricted review path should be
visible as a limitation, not described as full public contestability.

Public or cryptographic infrastructure can support inspectability, provenance and
checking some grounds for challenge. It does not by itself provide a submission
process, legitimate reviewer or authorized correction. Those remain institutional
responsibilities. Existing rules for challenge effects and resolution above apply;
no universal jury, suspension rule or settlement mechanism is introduced here.

Provenance disclosure remains subject to
[proportional disclosure](09-infrastructure.md). Neither public visibility nor a
cryptographic proof requires all supporting evidence to be public.

## Classify before aggregating

| Input | Treatment |
| --- | --- |
| Preference | Can enter the community's chosen preference-aggregation process |
| Need | Preserve context; explore how it can be met |
| Constraint | Surface its scope and basis; route contextual judgment to a human |
| Objection | Preserve the alleged harm or incompatibility and route it to review |
| Authority claim | Check the applicable source and scope |
| Evidence | Link it to the claim it bears on |

A numerical preference and a stated need are not interchangeable ballots.
Classification itself is revisable. An agent should not dismiss an objection by
misclassifying it as a minority preference. Human escalation is part of the model,
not an exceptional parser failure.

## Confidence

Concordia has no universal confidence score. Distinguish extraction uncertainty,
interpretive uncertainty, evidence quality and institutional status. A confidence
number needs a defined subject, method, calibration status, permitted use and
escalation behavior. High confidence cannot authorize, verify or settle a claim.
The [MMDA prototype](../modules/mmda.md) contains an explicitly uncalibrated
recommendation heuristic; it does not measure institutional legitimacy.
