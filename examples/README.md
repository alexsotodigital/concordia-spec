# Reference Examples

The first complete example will model a recurring meeting that produces an Agreement and Commitment followed by a later renegotiation while preserving provenance and history.

## First Core fixtures

`fixtures/{object,relation,actor,role}/{valid,invalid}/` contains standalone
structural examples and counterexamples. `minimal.json` uses only required fields;
`extensions-and-contestation.json` demonstrates optional provenance, scope, version,
and local metadata without imposing those shapes on Core.

These are synthetic records. Referenced IDs need not resolve inside these isolated
fixtures. Actor/Role discriminators and extension fields follow the explicitly
local profile in [schemas](../schemas/README.md), not a newly accepted ontology.
The negative-case expectations live in [the test manifest](../tests/fixtures.json).

A complete authorized Agreement Loop is not implemented by this slice. In
particular, accepting `status` or a relation name does not authorize a transition.
