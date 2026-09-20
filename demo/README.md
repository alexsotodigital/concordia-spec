# Interactive Agreement Loop demo

A private, Spanish-language guided simulation of the existing
[recurring meeting](../examples/recurring-meeting/README.md). All people and actions
are synthetic. This extends the presentation, not the institutional model.

## Open locally

From the repository root, with Python 3.9+:

```sh
python3 demo/build.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory demo
```

Open http://127.0.0.1:8765 in your browser. Stop the server with Ctrl+C.
Alternatively, open `demo/index.html` directly; the walkthrough needs no server,
network, dependencies or account. The two documentation links open the private GitHub repository and require access;
opening them is optional and separate from the offline walkthrough.

## Try it

1. Correct Friday to the existing Monday alternative.
2. Leave it unanswered; observe no review or authorization. Then simulate Maya's
   explicit transcription review.
3. Try adoption by Maya: the local reference rejects the Editor role. Simulate
   Lee's adoption and inspect the resulting authority basis.
4. Propose Wednesday: Monday stays current. Adopt Wednesday, then add the existing
   objection and inspect history and the underlying records.
5. Reset to explore again.

Corrections are predefined choices, not free-form editing or AI extraction.
`build.py` constructs seven subsets of the committed graph and calculates each
projection through `reference.agreement_loop.py`; `data.js` is generated output.
The invalid-role case is calculated during generation. Browser actions choose
precomputed scenarios; clicking a person's name does not authenticate them.
No real decisions, storage, external requests or execution occur. Reload resets.
The guided order is a teaching route, not a new universal review requirement.
Sources and timestamps come from the static example, not the current clock.

## Validation

Run the repository [tests](../tests/README.md). Tests check scenario record validity,
projection parity, review/silence boundaries, replacement behavior and generated
asset freshness. Browser review covers the controls, reset and narrow layout.
For collaboration planning, see the [implementation map](../docs/implementation-map.md).
