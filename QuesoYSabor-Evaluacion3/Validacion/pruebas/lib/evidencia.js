// Registro de evidencias de una prueba dentro de una ejecucion.
// Cada archivo lleva el id E-RUNxx-Pyy-n al inicio del nombre. Al cerrar se guardan el registro de red
// depurado, el extracto de logs filtrado por los X-Request-Id de la prueba y resultado.json.
const fs = require('fs');
const path = require('path');
const { RUN_ID, EVIDENCIAS, FICHAS, CONTENEDORES, GATEWAY, PASARELA } = require('./config');
const { depurarTexto, depurarValor, depurarCuerpo } = require('./depurar');
const sistema = require('./sistema');

function horaLocal(d = new Date()) {
  const off = -d.getTimezoneOffset();
  const s = off >= 0 ? '+' : '-';
  const p = n => String(Math.floor(Math.abs(n))).padStart(2, '0');
  const local = new Date(d.getTime() + off * 60000).toISOString().slice(0, 19);
  return `${local}${s}${p(off / 60)}:${p(off % 60)}`;
}

class Evidencia {
  constructor(prueba, viewport) {
    this.prueba = prueba;
    this.ficha = FICHAS[prueba];
    this.viewport = viewport;
    this.dir = path.join(EVIDENCIAS, RUN_ID, prueba);
    if (fs.existsSync(path.join(this.dir, 'resultado.json'))) {
      throw new Error(`Ya existe ${prueba} en ${RUN_ID}: use otro RUN_ID para no mezclar resultados`);
    }
    fs.mkdirSync(this.dir, { recursive: true });
    this.n = 0;
    this.items = [];
    this.red = [];           // solicitudes del navegador al gateway y a la pasarela
    this.api = [];           // llamadas directas de la suite (preparacion o verificacion)
    this.pendientes = [];
    this.ids = new Set();    // X-Request-Id vistos en esta prueba
    this.refs = new Set();   // ids de pedido y de pago para enlazar logs
    this.chequeos = [];
    this.notas = [];
    this.contextos = [];
    this.fase = 'preparacion';
    this.inicio = new Date();
  }

  archivo(desc, ext) {
    this.n += 1;
    const id = `E-${RUN_ID}-${this.prueba}-${this.n}`;
    const nombre = `${id}_${desc}.${ext}`;
    return { id, nombre, ruta: path.join(this.dir, nombre) };
  }

  agregar(id, nombre, tipo, descripcion) {
    this.items.push({ id, archivo: `${RUN_ID}/${this.prueba}/${nombre}`, tipo, descripcion });
    return id;
  }

  async captura(page, desc, descripcion) {
    const a = this.archivo(desc, 'png');
    await page.screenshot({ path: a.ruta, fullPage: true });
    return this.agregar(a.id, a.nombre, 'UI', descripcion || desc);
  }

  texto(desc, contenido, tipo, descripcion, ext = 'txt') {
    const a = this.archivo(desc, ext);
    fs.writeFileSync(a.ruta, depurarTexto(contenido), 'utf8');
    return this.agregar(a.id, a.nombre, tipo, descripcion || desc);
  }

  // Consulta a MongoDB guardada como evidencia de persistencia. Devuelve los documentos.
  bd(desc, base, coleccion, filtro = {}, opciones = {}) {
    const docs = sistema.consultar(base, coleccion, filtro, opciones);
    const cab = `Consulta independiente de la pantalla (equivalente a scripts/consultar_bd.ps1, sin password_hash ni token_hash)\n` +
      `Hora: ${horaLocal()}\nBase: ${base}\nColeccion: ${coleccion}\nFiltro: ${JSON.stringify(filtro)}` +
      (opciones.orden ? `\nOrden: ${JSON.stringify(opciones.orden)}` : '') + `\n${docs.length} documentos\n\n`;
    this.texto(desc, cab + JSON.stringify(depurarValor(docs), null, 2), 'BD', `${base}.${coleccion} ${JSON.stringify(filtro)}`);
    return docs;
  }

  bdValor(desc, titulo, valor) {
    this.texto(desc, `Consulta independiente de la pantalla\nHora: ${horaLocal()}\n${titulo}\n\n${JSON.stringify(valor, null, 2)}`, 'BD', titulo);
    return valor;
  }

  // Registra en memoria todas las respuestas del gateway y de la pasarela que vea el contexto del navegador
  vigilar(context, etiqueta = 'navegador') {
    this.contextos.push(context);
    context.on('response', resp => {
      const url = resp.url();
      if (!url.startsWith(GATEWAY) && !url.startsWith(PASARELA)) return;
      const req = resp.request();
      const h = resp.headers();
      const entrada = {
        hora: horaLocal(), sesion: etiqueta, metodo: req.method(), url, status: resp.status(),
        x_request_id: h['x-request-id'] || null,
        solicitud: depurarCuerpo(req.postData()),
        idempotency_key: req.headers()['idempotency-key'] || undefined,
        location: h['location'] ? depurarTexto(h['location']) : undefined
      };
      if (entrada.x_request_id) this.ids.add(entrada.x_request_id);
      this.red.push(entrada);
      const p = resp.text().then(t => { entrada.respuesta = depurarCuerpo(t); }).catch(() => { entrada.respuesta = '(sin cuerpo: redireccion o navegacion)'; });
      this.pendientes.push(p);
    });
  }

  registrarApi(entrada) {
    if (entrada.x_request_id) this.ids.add(entrada.x_request_id);
    this.api.push(entrada);
  }

  ref(...valores) { valores.filter(Boolean).forEach(v => this.refs.add(String(v))); }

  chequear(nombre, ok, detalle = '') {
    this.chequeos.push({ nombre, ok: !!ok, detalle: depurarTexto(String(detalle)) });
    return !!ok;
  }

  nota(texto) { this.notas.push(depurarTexto(texto)); }

  fallas() { return this.chequeos.filter(c => !c.ok).map(c => `${c.nombre}: ${c.detalle}`); }

  // Extrae de los logs de todos los contenedores las lineas de esta prueba.
  // Se parte de los X-Request-Id y de los ids de pedido o pago; se agregan los id que aparecen en esas
  // lineas (la pasarela anota el X-Request-Id que le devolvio el gateway al enviar el aviso).
  guardarLogs() {
    const todas = {};
    for (const c of CONTENEDORES) {
      try { todas[c] = sistema.logs(c, new Date(this.inicio.getTime() - 2000)); } catch (e) { todas[c] = [`(no se pudo leer: ${e.message})`]; }
    }
    const buscar = new Set([...this.ids, ...this.refs]);
    const idEnLinea = /^\[(?:[a-z-]+\]\[)?([0-9a-f]{12})\]/;
    for (let vuelta = 0; vuelta < 3; vuelta++) {
      const antes = buscar.size;
      for (const lineas of Object.values(todas)) {
        for (const l of lineas) {
          if (![...buscar].some(b => l.includes(b))) continue;
          const m = l.match(idEnLinea);
          if (m) buscar.add(m[1]);
          const g = l.match(/X-Request-Id del gateway ([0-9a-f]{12})/);
          if (g) buscar.add(g[1]);
        }
      }
      if (buscar.size === antes) break;
    }
    const ids = [...buscar].filter(b => /^[0-9a-f]{12}$/.test(b));
    let salida = `Extracto de logs de la prueba ${this.prueba} (${RUN_ID})\nDesde: ${horaLocal(this.inicio)}\n` +
      `Filtro: lineas que contienen [id] de alguno de estos identificadores de solicitud: ${ids.join(', ') || '(ninguno)'}\n` +
      `Referencias de negocio usadas para encontrar ids: ${[...this.refs].join(', ') || '(ninguna)'}\n`;
    const porContenedor = {};
    for (const [c, lineas] of Object.entries(todas)) {
      const sel = lineas.filter(l => ids.some(i => l.includes(`[${i}]`)) || [...this.refs].some(r => l.includes(r)));
      porContenedor[c] = sel.length;
      salida += `\n--- ${c} (${sel.length} lineas) ---\n` + sel.join('\n') + '\n';
    }
    this.lineasPorContenedor = porContenedor;
    this.logsTexto = salida;
    this.idsLogs = ids;
    return this.texto('logs', salida, 'LOG', 'Logs de los contenedores filtrados por X-Request-Id de la prueba');
  }

  lineasDe(contenedor) {
    const bloque = (this.logsTexto || '').split(`--- ${contenedor} (`)[1] || '';
    return bloque.split('\n--- ')[0].split('\n').slice(1).filter(Boolean);
  }

  async guardarRed() {
    await Promise.allSettled(this.pendientes);
    if (this.red.length) {
      this.texto('red_navegador', JSON.stringify(this.red, null, 2), 'RED',
        'Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas)', 'json');
    }
    if (this.api.length) {
      this.texto('api_suite', JSON.stringify(this.api, null, 2), 'RED',
        'Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas)', 'json');
    }
  }

  async cerrar(error, testInfo) {
    if (error) {
      for (const ctx of this.contextos) {
        for (const page of ctx.pages()) {
          try { await this.captura(page, 'estado_al_fallar', 'Estado de la pantalla cuando la prueba se detuvo'); } catch (e) { /* pagina cerrada */ }
        }
      }
    }
    await this.guardarRed();
    try { if (!this.logsTexto || error) this.guardarLogs(); } catch (e) { this.nota('No se pudieron extraer logs: ' + e.message); }
    for (const ctx of this.contextos) { try { await ctx.close(); } catch (e) { /* ya cerrado */ } }

    let estado = 'aprobada';
    let motivo = null;
    if (error && this.fase === 'preparacion') {
      estado = 'bloqueada';
      motivo = 'No se pudo establecer la precondición: ' + error.message;
    } else if (error) {
      estado = 'fallida';
      motivo = 'La prueba se detuvo: ' + error.message;
    } else if (this.fallas().length) {
      estado = 'fallida';
      motivo = this.fallas().join(' | ');
    }
    const resultado = {
      run: RUN_ID, prueba: this.prueba, flujo: this.ficha.flujo, ca: this.ficha.ca, escenario: this.ficha.escenario,
      viewport: this.viewport ? `${this.viewport.width}x${this.viewport.height}` : null,
      inicio: horaLocal(this.inicio), fin: horaLocal(), esperado: this.ficha.esperado,
      observado: this.notas, chequeos: this.chequeos, estado, motivo: motivo && depurarTexto(motivo),
      evidencias: this.items,
      vinculacion: { x_request_id: this.idsLogs || [...this.ids], referencias: [...this.refs] },
      lineas_log_por_contenedor: this.lineasPorContenedor || {}
    };
    fs.writeFileSync(path.join(this.dir, 'resultado.json'), JSON.stringify(depurarValor(resultado), null, 2), 'utf8');
    return resultado;
  }
}

module.exports = { Evidencia, horaLocal };
