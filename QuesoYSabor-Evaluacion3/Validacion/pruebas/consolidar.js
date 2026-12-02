// Junta los resultado.json de cada ejecucion y genera:
//   Validacion/resultados.json        resumen por ejecucion y prueba (para calcular indicadores)
//   Validacion/evidencias/INDICE.md   indice de todas las evidencias con id y ruta
//   Validacion/evidencias/<RUN>/tabla.md  tabla de la ejecucion para EJECUCIONES.md
// Uso: node consolidar.js
const fs = require('fs');
const path = require('path');
const { RAIZ, EVIDENCIAS } = require('./lib/config');

const runs = fs.readdirSync(EVIDENCIAS).filter(d => /^RUN\d+$/.test(d)).sort();
const salida = { generado: new Date().toISOString(), ejecuciones: [] };
let indice = '# Índice de evidencias\n\nGenerado por `Validacion/pruebas/consolidar.js` a partir de los `resultado.json` de cada prueba. ' +
  'Las rutas son relativas a `Validacion/evidencias/`. Tipos: UI (captura o documento visto en el navegador), RED (solicitudes y respuestas depuradas), ' +
  'LOG (logs de contenedores filtrados por X-Request-Id), BD (consulta a MongoDB independiente de la pantalla), CORREO (archivo .eml).\n';
const celda = t => String(t == null ? '' : t).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

for (const run of runs) {
  const dir = path.join(EVIDENCIAS, run);
  const contexto = fs.existsSync(path.join(dir, 'contexto.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'contexto.json'), 'utf8')) : null;
  const pruebas = fs.readdirSync(dir).filter(d => /^P\d+$/.test(d)).sort()
    .map(p => JSON.parse(fs.readFileSync(path.join(dir, p, 'resultado.json'), 'utf8')));
  const conteo = pruebas.reduce((c, r) => ({ ...c, [r.estado]: (c[r.estado] || 0) + 1 }), {});
  salida.ejecuciones.push({
    run, version: contexto && contexto.invocaciones[0].version, inicio: contexto && contexto.invocaciones[0].inicio,
    // P27 a P33 existen desde el protocolo v1.1 y P34 a P40 desde el v1.2
    protocolo: (n => n > 33 ? 'v1.2' : n > 26 ? 'v1.1' : 'v1.0')(Math.max(...pruebas.map(r => Number(r.prueba.slice(1))))), conteo,
    chequeos_verificacion_incidencias: pruebas.flatMap(r => r.chequeos.filter(c => /verificación INC/.test(c.nombre)).map(c => ({ prueba: r.prueba, nombre: c.nombre, ok: c.ok }))),
    pruebas: pruebas.map(r => ({ id: r.prueba, flujo: r.flujo, ca: r.ca, viewport: r.viewport, estado: r.estado, motivo: r.motivo,
      chequeos: r.chequeos.length, chequeos_fallidos: r.chequeos.filter(c => !c.ok).map(c => c.nombre),
      evidencias: r.evidencias.map(e => e.id), x_request_id: r.vinculacion.x_request_id, referencias: r.vinculacion.referencias }))
  });

  indice += `\n## ${run}\n\n| Evidencia | Tipo | Descripción | Ruta |\n|---|---|---|---|\n`;
  let tabla = `| Prueba | Escenario | Esperado | Observado | Estado | Evidencias | Vinculación |\n|---|---|---|---|---|---|---|\n`;
  for (const r of pruebas) {
    const orden = [...r.evidencias].sort((a, b) => Number(a.id.split('-').pop()) - Number(b.id.split('-').pop()));
    for (const e of orden) indice += `| ${e.id} | ${e.tipo} | ${celda(e.descripcion)} | [${e.archivo}](${e.archivo.split('/').map(encodeURIComponent).join('/')}) |\n`;
    const observado = r.chequeos.map(c => `${c.ok ? 'Sí' : 'NO'}: ${c.nombre} (${c.detalle.replace(/\s*\(X-Request-Id [0-9a-f]{12}\)/g, '').slice(0, 90)})`).join('; ');
    const ids = orden.map(e => e.id.split('-').pop());
    const rango = ids.length ? `E-${run}-${r.prueba}-1 a -${ids.length}` : '';
    // Los X-Request-Id que se citan son los de las solicitudes que decidieron cada chequeo
    const clave = [...new Set(r.chequeos.flatMap(c => [...c.detalle.matchAll(/(?:X-Request-Id |\[)([0-9a-f]{12})\]?/g)].map(m => m[1])))];
    const vinc = [...(r.vinculacion.referencias || []).slice(0, 2).map(x => `id ${x}`), ...clave.slice(0, 5).map(x => `rid ${x}`)].join(', ');
    tabla += `| ${r.prueba} | ${celda(r.escenario)} | ${celda(r.esperado)} | ${celda(observado)}${r.motivo ? ' ' + celda(r.motivo) : ''} | ${r.estado} | ${rango} | ${celda(vinc)} |\n`;
  }
  fs.writeFileSync(path.join(dir, 'tabla.md'), tabla, 'utf8');
  console.log(run, JSON.stringify(conteo));
}

// Evidencias fuera de la suite (por ejemplo CARGA01, la prueba de carga opcional)
for (const otra of fs.readdirSync(EVIDENCIAS).filter(d => /^[A-Z]+\d+$/.test(d) && !/^RUN/.test(d)).sort()) {
  indice += `\n## ${otra} (fuera de la suite Playwright)\n\n| Evidencia | Ruta |\n|---|---|\n`;
  for (const f of fs.readdirSync(path.join(EVIDENCIAS, otra)).sort()) indice += `| ${f.split('_')[0]} | [${otra}/${f}](${otra}/${encodeURIComponent(f)}) |\n`;
}

fs.writeFileSync(path.join(RAIZ, 'Validacion', 'resultados.json'), JSON.stringify(salida, null, 2), 'utf8');
fs.writeFileSync(path.join(EVIDENCIAS, 'INDICE.md'), indice, 'utf8');
