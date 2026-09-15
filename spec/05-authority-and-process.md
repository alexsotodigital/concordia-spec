# 05 — Authority, process and what is in force

**Status: Specified principles and interface; community policy supplies decision rules.**

Institutional authority is the recognized capacity to make a particular change
in a particular scope and period under an applicable policy or process. Technical
access, confidence, contribution volume and identity alone cannot establish it.

## Three different kinds of knowledge

- Source records: what was written, observed or signed.
- Interpretation: what people or agents believe those records mean.
- Institutional state: what is in force, for whom, and under what authority.

A new interpretation can prompt a challenge or proposal; it cannot silently
rewrite the third category. A valid signature proves a signing relationship to
bytes under its verification assumptions; it does not by itself prove legitimate
authority, sufficient evidence or a completed decision process.

## Authority query contract

A request identifies the actor, action, target record/revision, scope and relevant
time. The resolver also needs the applicable policy version, role occupancy,
delegation constraints, process evidence and known revocations/challenges.

Return the traversed paths and reasons, not only a boolean:

| Outcome | Meaning |
| --- | --- |
| Supported under the supplied policy | An applicable path and process support this action |
| Not found | No applicable path was found in the records inspected |
| Denied | An applicable explicit prohibition or refusal was established |
| Disputed | Relevant authority or paths are contested/conflicting |
| Unresolved | Missing context or undecided policy prevents a determination |

These are interface meanings, not a new Core status enum. Consumers must retain
unknowns and search limits. `not found` is neither permission nor proof of denial.

## Reference traversal procedure

```text
resolve(request, graph, policy):
  confirm the requested target revision and policy are identifiable
  collect relevant actor-to-role and role-to-policy paths
  traverse delegations with a visited set; retain each edge's provenance
  evaluate action, scope, effective time, expiry and revocation on every path
  check the process instance against the applicable adopted procedure
  collect missing records, inaccessible evidence and conflicting paths
  return paths, explicit denials, disputes, unknowns and policy-based disposition
```

This is an implementation contract, not a universal authority algorithm. The
community defines delegation depth, scope intersection, quorum, veto, emergency
powers and conflict precedence. If those rules are absent, the resolver reports
that limitation. Cycles or search limits are diagnostics, not evidence of denial.

## Process and ratification

Keep the proposed procedure and its ratification distinct. An agent may classify
a situation and recommend a decision protocol. The group adopts it through its
legitimate process; that ratification becomes institutional state. An agent can
then help apply the adopted policy until a valid revision changes it.

A process record should make it possible to reconstruct the procedure version,
participants/capacities, required steps, evidence that they occurred, outcome,
objections and unresolved conditions. A process record claiming completion still
needs verification appropriate to that policy.

## In-force explanation

An implementation should expose an inspectable explanation linking:

`subject revision → decision → authority path → process → evidence/evaluation → challenge path → prior revision → effective period`.

This may be a projection or receipt referencing separate objects. It must not
collapse all those concepts into one monolithic new Core primitive. A receipt's
encoding, cryptographic coverage and signature scheme remain implementation
choices; signed references must identify the exact revisions they cover.

Before treating a change as effective, an implementation checks the adopted
procedure, applicable authority and unresolved conditions. It must not infer
ratification from a draft decision or infer execution from ratification.

## Community configuration

The policy must say who may propose, review, adopt, execute, challenge and resolve;
which actions and scopes those permissions cover; validity and revocation rules;
and the effect of an open challenge. Role rotation preserves past occupancy, so
current roles do not retroactively authorize past actions.

A human reviewer is not automatically an authorized decision-maker. Where the
same person performs both functions, record both capacities and the basis for each.
