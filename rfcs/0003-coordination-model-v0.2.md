# RFC-0003 — Concordia Coordination Model v0.2

**Estado: aceptado como Coordination Model vigente por Alex Soto el 2026-10-09.**

Decisión: [ADR-0002](../adr/0002-coordination-model-v0.2.md). La adopción semántica
no implica implementación ni validación de sus nuevos contratos.

**Fecha: 2026-10-09.**

**Base:** [Concordia Coordination Model v0.1](../docs/coordination-model-v0.1.md),
Working Draft, distinto de la especificación institucional v0.1 del repositorio.

## 1. Problema y propuesta mínima

El modelo mínimo sabe representar trabajo, compromisos y derechos de decisión,
pero no explicita suficientemente dirección, prioridad declarada, aceptación de
responsabilidad, requisitos de cierre ni el origen epistémico de cada afirmación.
Su loop de aprendizaje existe, pero no tiene un contrato mínimo para sintetizar
inputs heterogéneos sin convertir patrones en reglas.

**Propuesta:** conservar los seis registros de v0.1 y añadir `Objective` y
`Synthesis`. Representar `Milestone` como un uso identificado de Objective,
prioridad y assurance como metadata contextual, y aceptación como relación
histórica. No añadir un primitivo técnico a Object / Relation / Actor / Role.

Son dos niveles distintos: los tipos semánticos del Coordination Model se pueden
representar mediante los contenedores técnicos del repo. Que v0.1 distinga Events
no decide el [RFC-0001](0001-event-state-transition.md) sobre Event como primitiva
técnica. La edición documental pasa a v0.2; `schema_version` y los esquemas siguen en 0.1.

**Regla de admisión:** no crear una primitive a menos que distinguirla cambie lo
que el agente puede comprender o hacer. Que la distinción sea útil no demuestra
que necesite una entidad propia; preferir una propiedad, relación o proyección.

## 2. Arquitectura y conservación de v0.1

| Capa | Contenido | Límite |
| --- | --- | --- |
| Direction | Objective, sus hitos y prioridades declaradas | El agente puede señalar incoherencias; no elegir el propósito del grupo |
| Coordination State | Trabajo, compromisos, decisiones, reglas, responsabilidades, autoridad, dependencias y cierre | Reconstrucción con base y límites, no declaración de verdad absoluta |
| Sensemaking / Learning | Observaciones, síntesis, interpretación humana y propuestas de adaptación | Una interpretación no adopta una regla |
| Agent Behavior | Cadencia, canales, voz, recordatorios y estilo | Fuera del modelo semántico; respeta autoridad y privacidad |

Se conservan los principios de autoridad humana, mínimos semánticos, vocabulario
establecido, independencia del System of Record y excepciones de v0.1 §§1–4.
También permanecen sus contratos de Decision Right, historia, cambios, overrides,
trazabilidad y compatibilidad con sistemas externos (§§6, 10–14).

### Inventario completo del perfil propuesto

| Clasificación | Elementos |
| --- | --- |
| Record / Entity — conservados | Work Item Reference, Commitment, Decision Record, Rule, Role, Evidence Reference |
| Record / Entity — añadidos | Objective; Synthesis, sólo cuando debe poder revisarse o citarse |
| Relation — conservadas | Responsibility Assignment, Decision Right, Dependency |
| Relation — precisadas/añadidas | Actor occupies Role; Work Item / Objective supports Objective; Objective milestone_of Objective; Actor accepts Responsibility Assignment |
| Event — conservados | Commitment Made, Decision Made, Responsibility Assigned, Work Reported Complete, Verified, Amended, Overridden, Resolved |
| Derived State — conservados | Coordination State, Blocked, Overdue, Awaiting Verification, Needs Escalation, Unresolved Dependency |
| Derived State — precisados | Derived Attention, progreso/evaluación de Objective, satisfacción de requisitos de cierre, patrones provisionales |
| Cross-cutting Metadata | Provenance, Actor/capacity, Source, Time; prioridad declarada, completion requirements, origen epistémico y base de aceptación |

`occupies` explicita lo que v0.1 ya expresa mediante Role.holders. Actor sigue
siendo una identidad referenciable, no un nuevo tipo semántico de negocio. Los
nombres de relaciones anteriores son conceptuales, no enums JSON aprobados.

## 3. Los tres filtros, aplicados

| Distinción | Necesidad operacional | Comportamiento diferente | Término y representación elegida |
| --- | --- | --- | --- |
| Dirección | Trabajo terminado no implica resultado logrado | Consultar propósito, explicar contribución y revisar resultado | Objective: Record / Entity |
| Prioridad humana | Urgencia inferida no equivale a decisión del grupo | Mantener prioridad vigente y proponer revisión sin sustituirla | Declared Priority: metadata; atención: Derived State |
| Estado intermedio | Lista de tareas no describe una condición significativa | Preguntar por condiciones del hito, no sólo tareas cerradas | Milestone: Objective con relación milestone_of |
| Aceptación de responsabilidad | Asignación y ocupación no prueban aceptación | Pedir confirmación o citar su base; no inventar promesa | accepts: Relation con provenance y revisiones |
| Requisito de cierre | Reportar no siempre exige tercero; adjuntar evidencia no verifica | Elegir el paso de revisión exigido por la Rule aplicable | Completion requirements: metadata; resultado derivado |
| Origen epistémico | Observar un mensaje no es observar su contenido en el mundo | Atribuir declaración, explicitar inferencia y pedir revisión | Metadata por afirmación, dentro de Provenance |
| Síntesis | Un patrón necesita trazabilidad y puede ser disputado | Mostrar inputs, contraejemplos y lectura humana sin cambiar reglas | Synthesis: record revisable; patrón inicialmente derivado |

## 4. Direction: Objective y Milestone

Elegir **Objective** para un resultado intencional evaluable. `Intent` puede nombrar
una intención todavía exploratoria; `Goal` sirve para una aspiración amplia. No
crear tres entidades sin un comportamiento distinto demostrado. OMG BMM distingue
Goal de Objective y asocia el segundo con objetivos medibles y temporales; aquí
usamos una adaptación ligera, no afirmamos conformidad BMM. No inventar métricas
ni plazos para completar un registro. [OMG BMM 1.3](https://www.omg.org/spec/BMM/1.3/PDF).

Información mínima: identidad/revisión, resultado deseado, grupo/alcance, fuente,
quién lo declaró y estado de adopción. Conservar criterios de logro y horizonte
cuando estén acordados; si faltan, mostrarlos como no definidos. Un Objective
incompleto permite preguntar y orientar, pero no certificar logro ni calcular
una supuesta distancia al objetivo.

`supports(work, objective)` declara una contribución esperada, no causalidad
probada. Si la propone el agente, conserva su carácter inferido. Ausencia de un
vínculo no demuestra que el trabajo sea inútil. Una contradicción entre prioridades
y dirección genera una pregunta, nunca repriorización automática.

**Milestone**: condición significativa intermedia identificable, modelada como
Objective vinculado mediante `milestone_of`. Ejemplo: «material correcto disponible
para instalar». Las tareas de compra y transporte pueden contribuir, pero cerrarlas
no prueba que la condición se haya alcanzado. El hito planeado es un registro; su
logro reportado o verificado es un acontecimiento distinto. PMI usa milestone para
puntos/eventos significativos y distingue estos de actividades con duración;
nuestro registro describe la condición prevista, no añade otra primitiva Event.
[PMI: Milestone planning](https://www.pmi.org/learning/library/milestone-different-planning-approach-7635).

Si un hito sólo duplica una tarea y no habilita revisión independiente, basta con
Work Item Reference. Initiative / Workstream queda como agrupación del sistema
externo hasta demostrar una necesidad adicional.

## 5. Priority: declaración frente a atención

Representar la prioridad declarada en el objetivo o trabajo al que se aplica:
valor u orden local, conjunto de comparación, alcance, periodo de vigencia,
declarante, fuente y base de adopción si se presenta como prioridad del grupo.
Una preferencia individual no se transforma en prioridad colectiva. No imponer
una escala universal ni un máximo de prioridades.

Una decisión de prioridad puede referenciar un Decision Record existente. Cambiarla
preserva la declaración anterior mediante Amended; no necesita entidad Priority.
Ordenaciones contradictorias o fuera de periodo permanecen visibles como tales.

Derived Attention conserva la razón (riesgo, bloqueo, fecha), sus inputs y su
carácter de recomendación. Puede advertir sobre algo no prioritario sin modificar
lo declarado. La política de notificación pertenece a Agent Behavior.

## 6. Responsibility Assignment, aceptación y Commitment

Mantener cuatro preguntas separadas:

1. ¿Qué responsabilidad está asignada al Role o Actor?
2. ¿Quién ocupa ese Role, en qué alcance y fechas?
3. ¿Qué responsabilidad, revisión y condiciones aceptó esa persona?
4. ¿Qué acción o resultado prometió explícitamente?

`Actor accepts Responsibility Assignment` conserva actor, responsabilidad/revisión,
alcance, condiciones, fecha, fuente y base. Puede apuntar a responsabilidades
continuas aun sin Work Item. Aceptar un rol sólo cubre las responsabilidades
identificadas por esa aceptación; cambios posteriores no heredan consentimiento
sin una base documentada. Retiro o cambio preserva historia y condiciones de efecto.

**Aceptación implícita:** sólo reconocimiento bajo una Rule explícita y conducta
positiva identificable que satisfaga esa Rule. Guardar la conducta, regla y quién
reconoce la aceptación. Una interpretación del agente queda propuesta. Silencio,
mera asignación o aparecer como titular no prueban aceptación. Si falta la base,
mostrar «aceptación no establecida»; no «rechazó». La obligación institucional puede
existir sin que el sistema haya establecido aceptación personal: mostrar ambas.

Commitment se conserva como undertaking explícito; si se expresa mediante un rol,
identificar a la persona que lo asumió y la capacidad en que actuó. La sucesión del
rol no transfiere automáticamente una promesa personal. La aceptación de deberes
generales tampoco fabrica un Commitment para cada tarea asignada.

No usar `Acceptance` sin calificador: aceptar responsabilidad es distinto de que
un cliente acepte una entrega (§9 v0.1). Este último caso sigue fuera del mínimo.
No añadir un noveno tipo de Event: registrar la creación/cambio de accepts en la
historia existente (Amended con target y before/after). La relación es el estado
reconstruible; el cambio histórico explica cuándo ocurrió.

**Pendiente de encoding:** una relación que referencia Responsibility Assignment
(otra relación) requiere referencia por identidad/revisión o reificación. El
harness del repo sólo admite endpoints Object. No fingir compatibilidad ejecutable:
resolver ese detalle en el perfil de implementación, ligado a RFC-0002, antes de
conectar el bot. No duplicar responsabilidad en una entidad sólo para ocultarlo.

## 7. Completion requirements, no escala universal de assurance

Los cuatro ejemplos propuestos mezclan dos ejes: material que sustenta una
conclusión e independencia del evaluador. Una autoatestación puede tener evidencia;
un tercero puede evaluar con evidencia insuficiente. ISO distingue actividades
por primera, segunda y tercera parte, no una escala general para cualquier tarea.
[ISO: Attestations of conformity](https://committee.iso.org/attestations-of-conformity.html).

Proponer metadata `completion_requirements` definida por Rule/contexto, con:
criterios, evidencia requerida (puede ser ninguna), quién puede evaluar y si se
exige independencia, y qué disposición autoriza el cierre. Referenciar versión
de la Rule; una modificación no reescribe el criterio histórico aplicado.

Separar **requisito** de **evidencia recibida**, **evaluación efectuada** y
**disposición de cierre**. Mantener Reported Complete ≠ Verified ≠ ejecución.

- Una Rule puede permitir cerrar una tarea rutinaria con autoatestación explícita.
  Mostrar «cierre permitido por autoatestación», sin inventar verificación externa.
- Si requiere fotos, recibirlas sólo satisface el requisito de aportarlas, no
  demuestra automáticamente lo que muestran.
- Si exige revisión de un rol o tercero, Verified requiere criterios, evaluación
  y autoridad correspondiente. La mera etiqueta «externo» no basta.
- Si falta la Rule, devolver «requisitos de cierre no definidos» y pedir aclaración;
  no exigir un tercero por defecto ni declarar cierre autorizado.

Awaiting Verification sólo corresponde cuando la revisión está requerida y aún
pendiente. Una Rule contradictoria o sin evaluador identificable produce estado
no resuelto. Verificación técnica no sustituye aceptación comercial del cliente.

## 8. Provenance y origen epistémico

Metadata por afirmación relevante, no una etiqueta única para todo el documento:

- **Declared:** quién dijo qué, fuente y momento. No implica verdad del contenido.
- **Observed:** observador/sensor, objeto observado, método y límites. Ver un mensaje
  sólo observa el mensaje; no prueba ejecución de la tarea descrita.
- **Inferred:** conclusión atribuida, referencias a inputs, paso de interpretación,
  autor/agente y fecha. Conservar alternativas o incertidumbre si son relevantes.

Estas etiquetas describen el origen, no son niveles de certeza ni sustituyen
proposed/adopted/contested. Una decisión adoptada puede incorporar una estimación;
sigue siendo una estimación. Inferencias compuestas necesitan varias fuentes y
pueden mezclar observaciones con declaraciones sin borrar sus diferencias.

Reutilizar derivación, atribución y generación de W3C PROV como referencia. PROV
aporta trazabilidad; no garantiza verdad, aceptación o autoridad. Las tres etiquetas
anteriores son una convención propuesta del perfil, no vocabulario normativo PROV.
[W3C PROV-O](https://www.w3.org/TR/prov-o/).

Confidence es opcional y nunca habilita una transición institucional. Incluirla
sólo si se sabe qué estima, cómo se obtuvo y su calibración; de otro modo preferir
incertidumbre explicada. Corregir una inferencia conserva la anterior y permite
recalcular proyecciones dependientes.

## 9. Sensemaking / Learning

`Observation → Pattern / Synthesis → Human Sensemaking → Decision / Adaptation`.

Observation reutiliza Evidence Reference y metadata de origen: audio de un cliente,
reporte de un proveedor o medición operativa, con acceso y contexto. No recuperar
Signal como categoría genérica ni tratar opiniones como observación directa.

Pattern es Derived State inicialmente. **Synthesis** merece identidad cuando una
persona debe revisarla, compararla o citarla al decidir. Conserva inputs/revisiones,
periodo/cobertura, observaciones, inferencias, patrón propuesto, contraevidencia,
autoría y estado de revisión humana. Una síntesis descartable puede permanecer
como salida derivada; no es obligatorio persistir cada resumen.

Human Sensemaking registra lecturas humanas atribuibles sobre esa síntesis,
incluidos desacuerdos. No crea otra entidad genérica. Una posterior decisión usa
Decision Record y sus Decision Rights; cambiar Rule utiliza Amended autorizado.
Revisar una síntesis no adopta por sí mismo una adaptación.

El agente puede proponer «varios retrasos parecen compartir un problema de compra»;
no convertirlo en «Compras causa los retrasos», inferir motivación o cambiar la
regla de proveedores. Una colección sesgada de mensajes no representa toda la
operación. No deducir causalidad de recurrencia.

## 10. Casos de aceptación para el prototipo externo de coordinación

Son especificaciones de pruebas futuras, no resultados observados. Los ejemplos
adaptan el caso de instalación de v0.1 y el contraste recibido; no describen un
sistema desplegado.

| Caso | Resultado observable requerido |
| --- | --- |
| Objetivo de instalación funcional; tareas de compra cerradas | No declarar objetivo logrado sin evaluar su criterio |
| Hito de material disponible; transporte completado pero panel equivocado | Mantener hito no alcanzado/no demostrado y explicar qué falta |
| Prioridad humana A; dependencia urgente B | Mostrar A y recomendar atención a B sin reordenar la prioridad humana |
| Ana ocupa Procurement; aceptación sin registrar | Enrutar consulta por responsabilidad estructural; no afirmar promesa personal |
| Ana acepta deberes versión 1; se añade deber versión 2 | Mostrar alcance anterior y nueva aceptación no establecida |
| Conducta positiva bajo Rule de aceptación; después silencio | Citar la conducta y Rule; no usar el silencio como fundamento |
| Ana propone proveedor +18%; permiso hasta +10% | Mantener Needs Escalation de v0.1; no aprobar compra |
| Ana informa cierre rutinario; Rule permite autoatestación | Cierre según Rule, con fuente; no etiquetar verificación independiente |
| Instalación exige fotos y revisión; sólo llegan fotos | Mantener revisión pendiente |
| Agente lee «ya quedó» de Juan | Declaración ambigua; no observación directa ni Verified |
| Síntesis de tres retrasos, con un contraejemplo | Mostrar fuentes y límites; permitir desacuerdo; no crear Rule |
| Rol cambia tras un compromiso; fuentes inaccesibles | Mantener promisor/historia y advertir límites de reconstrucción |

Construir primero fixtures de estos casos y el contrato de salida: estado,
fuentes, requisitos pendientes, autoridad y acción propuesta. Probar cada par que
sólo difiere en una distinción (asignado/aceptado, reportado/verificado). Si el
agente no cambia correctamente su respuesta, la representación aún no sirve.
No se necesita implementar scheduling, voz o conectores para estas pruebas.

## 11. Alternativas rechazadas o diferidas

- Intent + Goal + Objective como tres tipos: duplicación sin caso demostrado.
- Milestone como nueva entidad independiente: usar Objective identificado; separar
  sólo si sus criterios/ciclo resultan incompatibles al probarlo.
- Priority y Attention como primitivas: declaración contextual y proyección bastan.
- AssuranceLevel 1–4: no existe aquí una ordenación uniforme justificable.
- Acceptance genérica: confunde deberes, promesas y aceptación de entregables.
- Signal, Observation, Pattern y Learning como cuatro entidades nuevas: reutilizar
  Evidence Reference, Synthesis y proyecciones.
- Initiative / Workstream, Summit y Checkpoint: conservar agrupación externa y
  vocabulario Objective/Milestone hasta demostrar diferencias operacionales.
- Cadence, stand-ups y rituales, scheduler, persona/voz, confrontación/coaching,
  resistencia/psicología inferida, motivación, Slack/WhatsApp, BrainProbe: runtime,
  captura o comportamiento; no primitives del Coordination Core.
- Contribution, Recognition, Value Distribution, anticaptura y economía: fuera de
  este perfil mínimo. No borrar sus módulos del repositorio amplio ni hacerlos
  dependencias para el prototipo externo de coordinación. Privacidad y autoridad
  siguen siendo restricciones.

## 12. Preguntas por probar y tradeoffs

1. ¿Milestone como Objective basta para condiciones intermedias sin confundir
   resultado parcial con resultado final? Probar uno compartido por dos objetivos.
2. ¿Qué conductas, si alguna, reconocen ustedes como aceptación bajo una Rule?
   Mientras falte acuerdo, el bot no puede resolver aceptación implícita.
3. ¿Quién adopta objetivos y prioridades del grupo y cómo se resuelven conflictos?
   No inventar un derecho por ser autor del mensaje.
4. ¿Qué trabajos admiten cierre por autoatestación y cuáles exigen evaluación?
   Probar cambio de requisito y evidencia contradictoria después del cierre.
5. ¿Qué síntesis necesita identidad y cuál es un resumen efímero? El coste de
   registro debe justificarse por revisión/reutilización real.
6. ¿Cómo referenciar revisión de una relación en el backend del colaborador
   externo? Resolver antes de afirmar interoperabilidad; no se ha inspeccionado
   su implementación.

La representación pequeña reduce tipos, pero traslada precisión a metadata y
referencias. Campos libres mal definidos pueden ser tan ambiguos como una
ontología grande. El siguiente paso es un contrato experimental con fixtures,
no promover todos los nombres a esquemas definitivos.

## 13. Compatibilidad, legitimidad y decisión

Todo lo conservado de v0.1 sigue disponible; esta propuesta precisa sus vacíos.
Los §§5, 6, 7, 8 y 9 anteriores sustituyen únicamente las partes afectadas sobre
dirección/prioridad, aceptación, cierre, provenance y aprendizaje. El documento
base se conserva sin modificaciones para facilitar la comparación.

No se propone que presión conductual, confianza numérica o adopción de herramientas
reemplacen autoridad o aceptación. No se exige divulgar evidencias restringidas.
Los mecanismos económicos y el Event técnico continúan fuera de esta decisión.

**Decisión:** perfil semántico adoptado como versión vigente mediante ADR-0002.
Los casos y preguntas de implementación siguen pendientes. La implementación
actual no verifica estos contratos nuevos y sus pruebas existentes no los validan.

## 14. Fuentes y límites de la revisión

- Documento base descargado: `Concordia Coordination Model v0.1.md`, conservado
  sin cambios; SHA-256 `02e3133bebe6632282fbccfffb3888cbfceb8f68b81cf3700549083928f2c656`.
- Conversación privada de feedback de implementación, consultada el 2026-10-09,
  y adjuntos: contraste entre Concordia y un prototipo externo de coordinación
  (2026-09-21, incluida adenda del 7 de octubre) y feedback sobre Concordia v0.1
  (2026-10-07). Estas son etiquetas descriptivas de las fuentes privadas.
  El último se declara borrador asistido pendiente de decisión del colaborador
  externo; sus afirmaciones no son un acuerdo conjunto ni evidencia de validación
  de campo.
- Repo base: `c5bb329`, con PR #1–#3 integradas. Sus módulos más amplios no son
  equivalentes al Coordination Model mínimo. La propuesta no los elimina.
- Fuentes terminológicas primarias enlazadas en §§4, 7 y 8. Son referencias para
  decisiones de modelado, no certificación de cumplimiento de esos estándares.

No se revisó código del prototipo externo de coordinación ni se atribuyen
compromisos de implementación al colaborador externo. Tampoco se reproducen
journals, transcripciones personales o inferencias sobre la relación entre
colaboradores.
