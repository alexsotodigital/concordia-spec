# Core schemas — experimental v0.1 profile

**Status: Experimental. Specified ≠ validated.** These Draft 2020-12 schemas
check the structural envelope only. They do not establish truth, confirmation,
authority, valid graph endpoints, historical preservation, or permission to execute.

| Schema | Written basis | Implemented constraint |
| --- | --- | --- |
| Object | `spec/02-core-data-model.md` §2–3 | Required envelope plus object-valued `content` |
| Relation | `spec/02-core-data-model.md` §4; `spec/03-relation-model.md` §1 | Required envelope plus string `source` and `target`; no required `content` |
| Actor | `spec/02-core-data-model.md` §5; invariant I-06 | Object envelope with local discriminator `type: actor` |
| Role | `spec/02-core-data-model.md` §6; invariant I-06 | Object envelope with local discriminator `type: role` |

`common.schema.json` shares the required `id`, `type`, `schema_version`,
`status`, `created_at`, and `created_by` fields. It is a helper, not a fifth primitive.
All identifiers/references are nonempty strings; no UUID, URI, namespace grammar,
or human-readable label is required. IDs and labels are not equated. Stability
and reference resolution require application-level checks.

## Explicit local serialization choices

See [RFC-0002](../rfcs/0002-core-wire-profile.md). These choices make fixtures
executable; they do not change the conceptual specification:

- Actor and Role reuse Object with lowercase discriminators. No subtype taxonomy,
  permissions, occupancy fields, or required labels are introduced.
- Relation uses the illustrated envelope fields as required in this profile.
- `schema_version` is exactly `"0.1"`, matching the written example. This selects
  this profile, not every future schema version. Schema `$id` values are stable
  resolution identifiers, not a promise of HTTP schema hosting.
- `content` is a JSON object, matching the illustrated payload.
- `created_at` is RFC 3339 `date-time`, including timezone; tests explicitly enable
  format checking. A date-only value or an impossible date fails.

## Deliberately open boundaries

Additional properties are allowed, including module extensions. `type` (except
Actor/Role) and `status` have no closed vocabulary. Contested and unresolved state
remain representable; accepting these strings does not define their semantics.

`scope`, `provenance`, and `version` are not required or shape-constrained because
the spec has not settled their contracts. They are illustrated in extended fixtures;
validation does not certify provenance completeness. Nor does this profile assign
meaning to unknown properties. Consumers must not treat acceptance as endorsement.

Only `created_at` has a specified timestamp field in these envelopes. Relation
validity intervals and their bounds remain unresolved rather than becoming new
Core fields. No experimental relation endpoint constraints are enforced (see
`spec/03-relation-model.md` §4). Relation names grant no authority or economic rights.
No Event/StateTransition schema is introduced; see [RFC-0001](../rfcs/0001-event-state-transition.md).

## Validation

Follow [test instructions](../tests/README.md). Downstream validators must register
all five schema documents for offline `$ref` resolution and assert `date-time`
formats. Passing the suite demonstrates envelope conformance only.
