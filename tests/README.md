# Core structural tests

Requires Python 3.9+; run from the repository root:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m unittest discover -s tests -v
```

Installation needs access to the Python package index. Test execution is offline:
all schema references resolve from a local registry. Direct validation dependencies
are pinned in `requirements-dev.txt`; this is not a complete transitive lockfile.

The suite checks Draft 2020-12 schema correctness, fixture inventory completeness,
valid and invalid cases for each primitive, all required fields, nonempty string
IDs, version selection, Actor/Role separation, payload types, calendar validity,
timezone presence, open vocabularies, and extension preservation.
`fixtures.json` records the expected keyword and instance path for each negative
case, so rejection for an unrelated reason does not satisfy that case.

## Coverage boundary

These are schema conformance tests, not an institutional runtime or end-to-end
Agreement Loop. They do not resolve references, establish authority, infer
verification, implement occupancy intervals, replay history, or compute projections.
These require the decisions listed in RFC-0001 and RFC-0002. No passing test asserts
that a schema-valid record is institutionally accepted. The recurring-meeting
workflow remains future work, as described in `examples/README.md`.
