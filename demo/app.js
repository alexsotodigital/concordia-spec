'use strict';
const steps = [
  ['candidate','Una interpretación por revisar','Maya ofrece publicar el reporte. La extracción registra «viernes 18».','Este es un candidato extraído del ejemplo, todavía sin revisión ni autorización.'],
  ['corrected','La corrección conserva el original','Maya: «Dije lunes 21».','Se incorpora la alternativa del lunes. El viernes permanece en la historia; corregir una fecha no autoriza un compromiso.'],
  ['reviewed','Una revisión explícita','Maya confirma que «lunes 21» refleja su corrección.','Esta confirmación se refiere a la transcripción. Prueba quién puede adoptar la revisión bajo la política local.'],
  ['adopted','El lunes queda vigente','Lee adopta el compromiso del lunes como coordinador.','La decisión apunta a una persona, un rol, una política y una fuente. El cálculo comprueba su consistencia en el ejemplo.'],
  ['proposed','Una nueva propuesta','Maya propone miércoles 23 por una dependencia retrasada. Hay un borrador y una afirmación de finalización.','El lunes sigue vigente mientras el miércoles es una propuesta. El borrador y la afirmación no prueban ejecución.'],
  ['replaced','El miércoles reemplaza al lunes','Lee acepta el miércoles bajo la misma política local.','La autorización activa el reemplazo. El lunes sigue disponible en la historia.'],
  ['challenged','Un acuerdo vigente y cuestionado','Maya cuestiona la interpretación del último cambio.','La política del ejemplo conserva el efecto y hace visible la objeción. Resolverla requiere un proceso que esta demo no implementa.']
];
let index = 0;
const $ = id => document.getElementById(id);
const names = {commitment_1:'Viernes 18 de septiembre',commitment_2:'Lunes 21 de septiembre',commitment_3:'Miércoles 23 de septiembre'};
function button(label, fn, quiet = false) {
  const b = document.createElement('button'); b.textContent = label;
  if (quiet) b.className = 'secondary'; b.onclick = fn; $('actions').append(b);
}
function advance() { index++; render(); $('step-title').focus(); }
function render() {
  const [key,title,quote,explanation] = steps[index];
  const {projection:p,graph:g} = window.DEMO_DATA[key];
  $('step-count').textContent = `Paso ${index+1} de ${steps.length}`;
  $('step-title').textContent = title; $('conversation').textContent = quote;
  $('explanation').textContent = explanation; $('notice').textContent = '';
  $('current').textContent = p.current.length ? names[p.current[0]] : 'Todavía no hay un compromiso vigente';
  $('current').className = p.contested.length ? 'state contested' : 'state';
  if (p.contested.length) { const badge=document.createElement('small');badge.textContent='Objeción abierta · conserva su efecto';$('current').append(badge); }
  $('review').textContent = g.reviews.length ? 'Explícita · lunes · Maya' : 'Sin revisión explícita';
  $('pending').textContent = `Pendiente de disposición: ${p.pending.map(id=>names[id]).join('; ') || 'ninguno'}.`;
  $('authority').textContent = p.accepted_decisions.length ? 'Fuente de decisión → Lee → rol Coordinador → policy_1 → proyecto de reporte → adopción. Ocupación y política válidas en la fecha de cada decisión.' : 'Aún no hay una decisión de adopción. La capacidad de editar no otorga autoridad.';
  $('history').replaceChildren();
  for(let i=0;i<=index;i++) {const li=document.createElement('li');li.textContent=steps[i][1]+' — '+steps[i][2];$('history').append(li);}
  $('records').textContent=JSON.stringify({projection:p,reviews:g.reviews,decisions:g.decisions,challenges:g.challenges,relations:g.relations,policy:g.policy,occupancy_validity:g.occupancy_validity},null,2);
  $('actions').replaceChildren();
  if(index===0) button('Corregir: Maya dijo lunes',advance);
  if(index===1) {
    button('Simular revisión explícita de Maya',advance);
    button('Dejar sin respuesta',()=>{$('notice').textContent='Sin respuesta: no se añade revisión ni autorización. Puedes continuar cuando simules una revisión explícita.';},true);
  }
  if(index===2) {
    button('Simular adopción por Lee',advance);
    button('Probar adopción por Maya',()=>{$('notice').textContent='El cálculo rechaza esta adopción: el rol Editor no es el rol autorizador de esta política. El estado permanece sin acuerdo vigente.';},true);
  }
  if(index===3) button('Proponer cambio a miércoles',advance);
  if(index===4) button('Simular adopción del miércoles por Lee',advance);
  if(index===5) button('Registrar la objeción del ejemplo',advance);
  if(index===6) button('Volver a explorar',()=>{index=0;render();});
}
$('reset').onclick=()=>{index=0;render();};render();
