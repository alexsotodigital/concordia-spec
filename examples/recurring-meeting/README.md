# Recurring meeting — complete synthetic walkthrough

**Status: Experimental local example.** All people, statements and permissions
here are fictitious. This demonstrates the model; it is not a field result.

## Local assumptions

The source policy appoints a coordinator to adopt report commitment revisions
within `report_project` during September 2026. Maya reviews transcription as the
Editor; Lee acts as Coordinator. Validity intervals use an inclusive start and
exclusive end. An open challenge marks the current commitment contested without
suspending it. Those are **example policy choices**, not universal Concordia rules.

The input's ordered decision log is stipulated as trusted, manually reviewed
process evidence. The harness checks reference/role/scope/time consistency; it
does not authenticate participants, establish policy legitimacy, verify signatures,
or discover truth from text. Object `status` is the record's capture status, not
the projection's institutional outcome.

## Sequence

| Step | Record and interpretation | Current effect |
| --- | --- | --- |
| Conversation | Maya offers the report; extraction records Friday as `commitment_1` | Candidate only |
| Correction | Maya says Monday; `commitment_2 corrects commitment_1` | Transcription reviewed; not authorized by that review |
| Adoption | `decision_1` records Lee's adoption under `policy_1` | Monday commitment becomes current in this local policy |
| Next cycle | Dependency delay leads to Wednesday proposal `commitment_3` | Monday stays current while Wednesday is proposed |
| Renegotiation | `decision_2` adopts Wednesday and its supersession relation | Wednesday becomes current; Monday remains in history |
| Challenge | `challenge_1` questions the latest interpretation | Current item becomes visibly contested under local policy |
| Evidence/claim | A draft supports a completion claim | Neither evidence nor assertion marks work executed |

The mistaken Friday candidate is retained in `pending`: no separate disposition
was recorded for it. This is intentional attention-required state, not an active
commitment. The correction link explains why it differs from Monday; the harness
does not invent an archival decision. `expected-state.json` records that boundary.

## Files and commands

- [graph.json](graph.json): Core records plus an explicitly local policy/review/process wrapper.
- [expected-state.json](expected-state.json): expected projection under those inputs.
- [projection function](../../reference/agreement_loop.py): bounded offline reference.

From the repository root, after [test setup](../../tests/README.md):

```sh
.venv/bin/python reference/agreement_loop.py
.venv/bin/python -m unittest discover -s tests -v
```

The local wrapper is documented here, not promoted to a fifth Core primitive.
`reviews` identify transcription review; `decisions` identify target, action,
scope, actor/role, policy/source, time and optional predecessor/change relation;
`occupancy_validity` supplies local intervals for occupancy edges; `challenges`
identify their target and source. This is not a generic event-store contract.

## Community snapshot at the last step

**Cambios relevantes:** la fecha vigente del reporte pasó de lunes a miércoles
según el registro de autorización del coordinador. Hay una objeción abierta sobre
la interpretación del último cambio.

**Compromisos vivos:** preparar el reporte para el miércoles; el cambio sigue
vigente pero está cuestionado conforme a la regla del ejemplo.

**Temas a revisar:** aclarar la objeción y cerrar el registro de la extracción
incorrecta del viernes. El borrador no basta para confirmar la entrega.

**Revisión humana:** ¿Esto refleja razonablemente el entendimiento actual?
¿Qué falta, sobra, está mal interpretado o sigue abierto?

No response means no explicit review. This synthetic snapshot is not being sent
to a community and does not establish any real agreement.

## Trace and learning

The reviewer can reconstruct source → candidate → correction → adoption →
renegotiation → adoption → challenge. The next cycle can inspect where the first
extraction went wrong, why the dependency changed, and what remains contested.
That supports learning without claiming that a temporal sequence proves cause.
