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

## Worked example checks

`test_agreement_loop.py` adds 13 checks for the synthetic
[recurring-meeting example](../examples/recurring-meeting/README.md): Core record
conformance, expected projection, retained history, review/status/silence not
granting authority, pending or denied replacements, scope and occupancy validity,
missing sources, competing replacements, challenge visibility and lack of
execution inference. Run the projection with:

```sh
.venv/bin/python reference/agreement_loop.py
```

## Coverage boundary

Core fixtures validate envelopes, not institutional legitimacy. The additional
harness uses stipulated trusted process records and a single explicit local policy;
it checks their consistency but does not authenticate them. It is not a general
authority resolver, natural-language extractor, event store or execution service.
No passing test proves a policy legitimate or an institution effective.

## Interactive demo checks

`test_demo.py` adds six checks for the generated guided scenarios, including
Core conformance and parity with the existing final projection. After changing
example inputs, run `python3 demo/build.py` before the test suite.
