# Examples

## Core structural fixtures

`fixtures/{object,relation,actor,role}/{valid,invalid}/` contains standalone
synthetic examples and counterexamples. `minimal.json` uses required fields;
`extensions-and-contestation.json` demonstrates optional metadata without making
its shape canonical. The [manifest](../tests/fixtures.json) records expected error
keywords and paths. References in isolated fixtures need not resolve.

## Complete recurring-meeting walkthrough

The [recurring-meeting example](recurring-meeting/README.md) connects conversation,
extraction, human correction, authorized adoption, later renegotiation, challenge
and a current-state projection. It preserves the originals and explicitly states
its synthetic policy assumptions. Core records are schema-checked; a bounded
harness checks the local projection. This is not a production authority service.
