// Fichas P01 a P26 del plan de validacion (Validacion/PLAN.md, protocolo v1.0), recorridas desde el frontend.
// Las llamadas directas al gateway solo preparan precondiciones o verifican; P03 y P15 son por API porque el plan
// las define asi. Cada prueba deja sus evidencias en evidencias/<RUN_ID>/<Pxx>/ y un resultado.json.
const { test, expect } = require('@playwright/test');
const crypto = require('crypto');
const path = require('path');
const { FRONTEND, GATEWAY, PASARELA, BACKEND, ESCRITORIO, MOVIL, TABLET, CUENTAS, NUEVAS, FICHAS } = require('../lib/config');
const { Evidencia } = require('../lib/evidencia');
const { abrir, loginUI, esperarSaludo, tokenDe, olvidar, llamar, esperarCupo } = require('../lib/sesion');
const { oid, idUsuario, stock, esperar, crearPedido, pagarPorApi, correosDe, fechaUTC } = require('../lib/negocio');
const sistema = require('../lib/sistema');

const ana = CUENTAS.ana;
const ESTADOS_PAGADOS = ['PAGADO', 'EN_PREPARACION', 'EN_REPARTO', 'LISTO_RETIRO', 'ENTREGADO'];
const digitos = t => parseInt(String(t).replace(/\D/g, ''), 10);

function prueba(id, fn, { viewport = ESCRITORIO, timeout = 240000 } = {}) {
  test(`${id} ${FICHAS[id].escenario}`, async ({ browser }) => {
    test.setTimeout(timeout);
    const ev = new Evidencia(id, viewport);
    let error = null;
    try {
      await fn({ browser, ev });
    } catch (e) {
      error = e;
    }
    const r = await ev.cerrar(error);
    if (error) throw error;
    expect(ev.fallas(), r.motivo || '').toEqual([]);
  });
}

// Espera la respuesta del gateway que dispara una accion de la pantalla
async function conRespuesta(page, metodo, ruta, accion) {
  const [resp] = await Promise.all([
    page.waitForResponse(r => r.request().method() === metodo && r.url().startsWith(GATEWAY + ruta), { timeout: 20000 }),
    accion()
  ]);
  let cuerpo = null;
  try { cuerpo = await resp.json(); } catch (e) { cuerpo = null; }
  return { status: resp.status(), cuerpo, requestId: resp.headers()['x-request-id'] };
}

const tarjeta = (page, id) => page.locator('#lista-pedidos > div').filter({ has: page.locator(`[data-detalle="${id}"]`) });

// P01 y su repeticion movil en P26
async function compraCompleta({ browser, ev, viewport = ESCRITORIO, movil = false, pre = '' }) {
  const desde = new Date();
  const stockAntes = ev.bd(`${pre}bd_stock_chanco_antes`, 'quesoysabor_inventory', 'productos', { _id: 'chanco-ahumado' })[0].stock;
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/catalogo.php', viewport, movil });
  ev.fase = 'ejecucion';
  const boton = page.locator('[data-add-to-cart][data-id="chanco-ahumado"]');
  await boton.click();
  await boton.click();
  await expect(page.locator('.cart-count').first()).toHaveText('2');
  await ev.captura(page, `${pre}catalogo_2_chanco`, 'Catálogo con 2 Chanco Ahumado en el carro');
  await page.goto(FRONTEND + '/Carrito.php');
  await page.locator('#despacho-info', { hasText: 'Se despacha a' }).waitFor();
  await page.check('#mod-despacho');
  await ev.captura(page, `${pre}carrito_despacho`, 'Carrito con modalidad Despacho antes de pagar');
  const creado = await conRespuesta(page, 'POST', '/api/orders', () => page.click('#btn-pay'));
  const pedido = creado.cuerpo || {};
  ev.ref(pedido.id);
  ev.chequear('POST /api/orders responde 201 con pedido PENDIENTE_PAGO', creado.status === 201 && pedido.estado === 'PENDIENTE_PAGO',
    `${creado.status} ${pedido.estado} (X-Request-Id ${creado.requestId})`);
  ev.chequear('total calculado por el servidor = 8.780', pedido.total === 8780, `total ${pedido.total}`);
  const aviso = page.locator('#checkout-aviso', { hasText: 'Pedido creado' });
  await aviso.waitFor();
  ev.nota(`Carrito: "${await aviso.innerText()}"`);
  await ev.captura(page, `${pre}carrito_pedido_creado`, 'Aviso de pedido creado con el total del servidor');
  await page.waitForURL(PASARELA + '/pagar**', { timeout: 20000 });
  await expect(page.locator('.monto')).toContainText('$8.780');
  await ev.captura(page, `${pre}pasarela`, 'Pasarela simulada con el monto del pedido');
  await page.click('button.aprobar');
  await page.waitForURL(FRONTEND + '/pedidos.php**', { timeout: 20000 });
  const pagoAviso = page.locator('#pago-aviso', { hasText: 'Pago confirmado por el servidor' });
  await pagoAviso.waitFor({ timeout: 20000 });
  ev.nota(`Mis pedidos tras volver: "${await pagoAviso.innerText()}"`);
  const card = tarjeta(page, pedido.id);
  await expect(card).toContainText('Pagado', { timeout: 10000 });
  const textoCard = await card.innerText();
  ev.chequear('Mis pedidos muestra el pedido Pagado con boleta y total $8.780',
    textoCard.includes('Pagado') && textoCard.includes('Boleta folio') && textoCard.includes('$8.780'), textoCard.replace(/\s+/g, ' '));
  await ev.captura(page, `${pre}mis_pedidos_pagado`, 'Mis pedidos con el pedido pagado y su boleta');
  await card.locator(`[data-detalle="${pedido.id}"]`).click();
  await page.locator('#detalle-cuerpo table').waitFor();
  const detalle = await page.locator('#detalle-cuerpo').innerText();
  ev.chequear('detalle (GraphQL) con línea de Chanco Ahumado y datos de inventory', detalle.includes('Chanco Ahumado') && detalle.includes('madurado'),
    detalle.replace(/\s+/g, ' ').slice(0, 300));
  await ev.captura(page, `${pre}detalle_pedido`, 'Detalle del pedido (resumenPedido por GraphQL: orders + inventory)');

  // Persistencia, independiente de la pantalla
  const doc = ev.bd(`${pre}bd_pedido`, 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  const b = doc.boleta || {};
  ev.chequear('BD: pedido PAGADO, total 8780, boleta con folio, neto e IVA', doc.estado === 'PAGADO' && doc.total === 8780 &&
    b.folio && b.neto + b.iva === b.total, `estado ${doc.estado}, total ${doc.total}, boleta ${JSON.stringify(b)}`);
  const pagos = ev.bd(`${pre}bd_pago`, 'quesoysabor_payments', 'pagos', { order_id: pedido.id });
  ev.ref(...pagos.map(p => p._id.$oid));
  ev.chequear('BD: un pago APROBADO por 8780', pagos.length === 1 && pagos[0].estado === 'APROBADO' && pagos[0].monto === 8780,
    JSON.stringify(pagos.map(p => [p.estado, p.monto])));
  const stockDespues = ev.bd(`${pre}bd_stock_chanco_despues`, 'quesoysabor_inventory', 'productos', { _id: 'chanco-ahumado' })[0].stock;
  if (!movil) ev.chequear('BD: stock de chanco-ahumado 35 -> 33', stockAntes === 35 && stockDespues === 33, `${stockAntes} -> ${stockDespues}`);
  else ev.chequear('BD: stock de chanco-ahumado baja exactamente 2', stockAntes - stockDespues === 2, `${stockAntes} -> ${stockDespues}`);
  const bandeja = await esperar(() => {
    const d = sistema.consultar('quesoysabor_notifications', 'bandeja_salida', { order_id: pedido.id, tipo: 'pedido_pagado' });
    return d.length && d.every(x => x.estado === 'ENVIADO') ? d : null;
  }, 20000);
  ev.bd(`${pre}bd_bandeja_salida`, 'quesoysabor_notifications', 'bandeja_salida', { order_id: pedido.id });
  ev.chequear('BD: registro ENVIADO de la boleta en bandeja_salida', !!bandeja, JSON.stringify((bandeja || []).map(x => [x.tipo, x.estado, x.asunto])));
  const correos = await esperar(() => correosDe(pedido.id, 'pedido_pagado', desde).filter(c => c.existe), 10000) || [];
  if (correos[0]) ev.texto(`${pre}correo_boleta`, correos[0].contenido, 'CORREO', `Correo de boleta ${correos[0].messageId}.eml de mensajeria/enviados`, 'eml');
  ev.chequear('correo de boleta en mensajeria/enviados', correos.length === 1 && /Boleta/.test(correos[0].linea), correos.map(c => c.messageId).join(', '));
  return { pedido, verificarLogs: () => {
    for (const c of ['qys-gateway', 'qys-orders', 'qys-inventory', 'qys-payments', 'qys-notifications', 'qys-pasarela']) {
      ev.chequear(`LOG: ${c} registra la operación con el mismo X-Request-Id`, ev.lineasDe(c).length > 0, `${ev.lineasDe(c).length} líneas`);
    }
  } };
}

// P10 y su repeticion movil en P26
async function perfilPersistente({ browser, ev, viewport = ESCRITORIO, movil = false, pre = '', comuna, telefono }) {
  const anaId = idUsuario(ana.email);
  ev.bd(`${pre}bd_perfil_antes`, 'quesoysabor_clients', 'clientes', { _id: anaId });
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/perfil.php', viewport, movil });
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  ev.fase = 'ejecucion';
  await page.fill('#p-comuna', comuna);
  await page.fill('#p-telefono', telefono);
  await ev.captura(page, `${pre}perfil_editado`, `Perfil con comuna ${comuna} y teléfono ${telefono} antes de guardar`);
  const put = await conRespuesta(page, 'PUT', '/api/clients/me', () => page.click('#perfil-form button[type="submit"]'));
  ev.chequear('PUT /api/clients/me responde 200', put.status === 200, `${put.status} (X-Request-Id ${put.requestId})`);
  await page.locator('#perfil-aviso', { hasText: 'Perfil guardado.' }).waitFor();
  await ev.captura(page, `${pre}perfil_guardado`, 'Aviso "Perfil guardado."');
  await page.reload();
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  const tras = { comuna: await page.inputValue('#p-comuna'), telefono: await page.inputValue('#p-telefono') };
  ev.chequear('tras recargar se ven los datos nuevos', tras.comuna === comuna && tras.telefono === telefono, JSON.stringify(tras));
  await ev.captura(page, `${pre}perfil_recargado`, 'Perfil después de recargar la página');
  await page.click('#btn-logout');
  await page.locator('#perfil-aviso', { hasText: 'Inicia sesión' }).waitFor();
  olvidar(ana.email);
  await ev.captura(page, `${pre}sesion_cerrada`, 'Perfil después de cerrar sesión');
  const recarga = page.waitForEvent('load');
  await loginUI(page, ana);
  await recarga;
  await esperarSaludo(page, ana);
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  const nueva = { comuna: await page.inputValue('#p-comuna'), telefono: await page.inputValue('#p-telefono') };
  ev.chequear('en la sesión nueva se ven los datos nuevos', nueva.comuna === comuna && nueva.telefono === telefono, JSON.stringify(nueva));
  await ev.captura(page, `${pre}perfil_sesion_nueva`, 'Perfil en una sesión nueva');
  const doc = ev.bd(`${pre}bd_perfil_despues`, 'quesoysabor_clients', 'clientes', { _id: anaId })[0] || {};
  ev.chequear('BD: clientes coincide con lo mostrado', doc.comuna === comuna && doc.telefono === telefono, `comuna ${doc.comuna}, telefono ${doc.telefono}`);
}

// P12 y su repeticion movil en P26
async function rolSinPermiso({ browser, ev, viewport = ESCRITORIO, movil = false, pre = '' }) {
  const marca = ev.red.length;
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/admin.php', viewport, movil });
  ev.fase = 'ejecucion';
  const aviso = page.locator('#admin-aviso:not(.d-none)');
  await aviso.waitFor();
  const texto = await aviso.innerText();
  ev.nota(`${pre || 'escritorio'}: admin.php muestra "${texto}"`);
  ev.chequear('mensaje de permiso en pantalla', /permiso/i.test(texto), texto);
  ev.chequear('la pestaña Administración no se muestra a un cliente', await page.locator('li[data-rol="admin"]').evaluate(li => li.classList.contains('d-none')));
  await ev.captura(page, `${pre}admin_como_cliente`, 'admin.php abierto a mano con la cuenta de ana (cliente)');
  const llamadas = ev.red.slice(marca).filter(r => r.url.includes('/api/admin/'));
  ev.chequear('todas las llamadas a /api/admin/* responden 403', llamadas.length >= 1 && llamadas.every(r => r.status === 403),
    llamadas.map(r => `${r.metodo} ${r.url.replace(GATEWAY, '')} ${r.status} [${r.x_request_id}]`).join('; '));
  const ids = llamadas.map(r => r.x_request_id);
  // Verificacion de INC03 (desde RUN03): con un 403 la pagina deja solo el titulo y el aviso
  const controles = 'main form:visible, main table:visible, main button:visible, main input:visible';
  ev.chequear('(verificación INC03) admin.php no muestra formularios ni tablas', (await page.locator(controles).count()) === 0,
    `${await page.locator(controles).count()} controles visibles`);
  for (const [pagina, idAviso] of [['despacho', 'despacho-aviso'], ['caja', 'caja-aviso'], ['reportes', 'reporte-aviso']]) {
    await page.goto(`${FRONTEND}/${pagina}.php`);
    const av = page.locator(`#${idAviso}:not(.d-none)`);
    await av.waitFor();
    await page.waitForTimeout(500);
    const n = await page.locator(controles).count();
    ev.chequear(`(verificación INC03) ${pagina}.php con 403 muestra solo el aviso`, n === 0 && /permiso/i.test(await av.innerText()),
      `${n} controles visibles; aviso "${await av.innerText()}"`);
    await ev.captura(page, `${pre}${pagina}_como_cliente`, `${pagina}.php abierto a mano con la cuenta de ana (cliente)`);
  }
  return { verificarLogs: () => {
    const gw = ev.lineasDe('qys-gateway').filter(l => ids.some(i => l.includes(`[${i}]`)) && l.includes('no se enruta'));
    ev.chequear('LOG gateway: "no se enruta" para cada llamada', gw.length === ids.length, `${gw.length} de ${ids.length}`);
    const inv = ev.lineasDe('qys-inventory').filter(l => ids.some(i => l.includes(`[${i}]`)));
    ev.chequear('LOG inventory: ninguna línea de esas solicitudes', inv.length === 0, `${inv.length} líneas`);
  } };
}

prueba('P01', async ({ browser, ev }) => {
  const r = await compraCompleta({ browser, ev });
  ev.guardarLogs();
  r.verificarLogs();
});

prueba('P02', async ({ browser, ev }) => {
  const anaId = idUsuario(ana.email);
  const antes = ev.bd('bd_pedidos_ana_antes', 'quesoysabor_orders', 'pedidos', { user_id: anaId });
  const stockAntes = ev.bd('bd_stock_azul_antes', 'quesoysabor_inventory', 'productos', { _id: 'azul-andino' })[0].stock;
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/catalogo.php' });
  ev.fase = 'ejecucion';
  await page.locator('[data-add-to-cart][data-id="azul-andino"]').click();
  await page.goto(FRONTEND + '/Carrito.php');
  const item = page.locator('.cart-item[data-id="azul-andino"]');
  for (let i = 1; i < 20; i++) await item.locator('[data-action="inc"]').click();
  await expect(item.locator('.qty-control span')).toHaveText('20');
  await page.locator('#despacho-info', { hasText: 'Se despacha a' }).waitFor();
  await ev.captura(page, 'carrito_20_azul', 'Carrito con 20 Azul Andino (stock 3)');
  const r = await conRespuesta(page, 'POST', '/api/orders', () => page.click('#btn-pay'));
  ev.chequear('POST /api/orders responde 409 "Sin stock suficiente"', r.status === 409 && /Sin stock suficiente/.test(r.cuerpo && r.cuerpo.detail),
    `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
  const aviso = page.locator('#checkout-aviso.alert-danger');
  await aviso.waitFor();
  const texto = await aviso.innerText();
  ev.nota(`Carrito muestra: "${texto}"`);
  ev.chequear('mensaje de falta de stock en pantalla con código de seguimiento', /stock/i.test(texto) && texto.includes(r.requestId), texto);
  await ev.captura(page, 'carrito_rechazo_stock', 'Mensaje de stock insuficiente');
  const despues = ev.bd('bd_pedidos_ana_despues', 'quesoysabor_orders', 'pedidos', { user_id: anaId });
  const stockDespues = ev.bd('bd_stock_azul_despues', 'quesoysabor_inventory', 'productos', { _id: 'azul-andino' })[0].stock;
  ev.chequear('BD: sin pedido nuevo', despues.length === antes.length, `${antes.length} -> ${despues.length} pedidos de ana`);
  ev.chequear('BD: stock de azul-andino sin cambio', stockAntes === stockDespues, `${stockAntes} -> ${stockDespues}`);
});

prueba('P03', async ({ browser, ev }) => {
  const token = await tokenDe(ev, ana);
  const stockAntes = ev.bd('bd_stock_chanco_antes', 'quesoysabor_inventory', 'productos', { _id: 'chanco-ahumado' })[0].stock;
  ev.fase = 'ejecucion';
  const clave = 'p03-' + crypto.randomUUID();
  const cuerpo = { items: [{ product_id: 'chanco-ahumado', cantidad: 1 }], modalidad: 'RETIRO', local_retiro: 'Local Providencia' };
  const proposito = 'ejecucion: procedimiento de P03 (por API, como define el plan)';
  const r1 = await llamar(ev, proposito, 'POST', '/api/orders', { token, cuerpo, headers: { 'Idempotency-Key': clave } });
  const r2 = await llamar(ev, proposito, 'POST', '/api/orders', { token, cuerpo, headers: { 'Idempotency-Key': clave } });
  const id1 = r1.json && r1.json.id;
  const id2 = r2.json && r2.json.id;
  ev.ref(id1);
  ev.nota(`Primer envío: ${r1.status}, pedido ${id1} [${r1.requestId}]. Segundo envío con la misma clave: ${r2.status}, pedido ${id2} [${r2.requestId}]`);
  ev.chequear('primer envío 201 y segundo 200 con el mismo id de pedido', r1.status === 201 && r2.status === 200 && id1 && id1 === id2, `${r1.status}/${r2.status}, ${id1} / ${id2}`);
  const docs = ev.bd('bd_pedidos_con_la_clave', 'quesoysabor_orders', 'pedidos', { idempotency_key: clave });
  ev.chequear('BD: un solo pedido con esa Idempotency-Key', docs.length === 1, `${docs.length} pedidos`);
  const stockDespues = ev.bd('bd_stock_chanco_despues', 'quesoysabor_inventory', 'productos', { _id: 'chanco-ahumado' })[0].stock;
  ev.chequear('BD: stock descontado una sola vez (1 unidad)', stockAntes - stockDespues === 1, `${stockAntes} -> ${stockDespues}`);

  // Observacion adicional (no cambia la clasificacion): dos envios simultaneos con otra clave, como un doble clic real
  const clave2 = 'p03b-' + crypto.randomUUID();
  const s0 = stock('chanco-ahumado');
  const [c1, c2] = await Promise.all([1, 2].map(() => llamar(ev, 'observacion adicional: envios simultaneos', 'POST', '/api/orders',
    { token, cuerpo, headers: { 'Idempotency-Key': clave2 } })));
  const docs2 = ev.bd('bd_pedidos_clave_simultanea', 'quesoysabor_orders', 'pedidos', { idempotency_key: clave2 });
  const s1 = stock('chanco-ahumado');
  ev.ref(c1.json && c1.json.id, c2.json && c2.json.id);
  ev.nota(`Observación adicional (fuera del criterio): dos envíos simultáneos con la misma clave respondieron ${c1.status} y ${c2.status}, ` +
    `ids ${c1.json && c1.json.id} / ${c2.json && c2.json.id}; pedidos en la base con esa clave: ${docs2.length}; stock ${s0} -> ${s1}`);
  ev.guardarLogs();
  const lineas = ev.lineasDe('qys-orders').filter(l => l.includes('idempotency_key'));
  ev.chequear('LOG orders: el reintento se resolvió por (user_id, idempotency_key)', lineas.length >= 1, `${lineas.length} líneas`);
});

async function pedidoPendiente(ev) {
  const token = await tokenDe(ev, ana);
  return crearPedido(ev, token, [{ product_id: 'quesillo-fresco', cantidad: 1 }], 'RETIRO');
}

async function abrirPasarelaDesdeMisPedidos(page, ev, id) {
  const boton = page.locator(`[data-pagar="${id}"]`);
  await boton.waitFor();
  await ev.captura(page, 'mis_pedidos_pendiente', 'Mis pedidos con el pedido pendiente de pago');
  await boton.click();
  await page.waitForURL(PASARELA + '/pagar**', { timeout: 20000 });
}

prueba('P04', async ({ browser, ev }) => {
  const pedido = await pedidoPendiente(ev);
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php' });
  ev.fase = 'ejecucion';
  await abrirPasarelaDesdeMisPedidos(page, ev, pedido.id);
  await ev.captura(page, 'pasarela', 'Pasarela simulada antes de rechazar');
  await page.click('button.rechazar');
  await page.waitForURL(FRONTEND + '/pedidos.php**', { timeout: 20000 });
  const aviso = page.locator('#pago-aviso', { hasText: 'rechazó el pago' });
  await aviso.waitFor();
  ev.nota(`Mis pedidos: "${await aviso.innerText()}"`);
  await expect(tarjeta(page, pedido.id)).toContainText('Pendiente de pago');
  await ev.captura(page, 'pago_rechazado', 'Aviso de pago rechazado y pedido aún pendiente');
  ev.chequear('la interfaz informa el rechazo', true, await aviso.innerText());
  const doc = ev.bd('bd_pedido', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: pedido sigue PENDIENTE_PAGO', doc.estado === 'PENDIENTE_PAGO', doc.estado);
  const pagos = ev.bd('bd_pago', 'quesoysabor_payments', 'pagos', { order_id: pedido.id });
  ev.ref(...pagos.map(p => p._id.$oid));
  ev.chequear('BD: pago RECHAZADO', pagos.length === 1 && pagos[0].estado === 'RECHAZADO', JSON.stringify(pagos.map(p => p.estado)));
});

prueba('P05', async ({ browser, ev }) => {
  const desde = new Date();
  const pedido = await pedidoPendiente(ev);
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php' });
  ev.fase = 'ejecucion';
  await abrirPasarelaDesdeMisPedidos(page, ev, pedido.id);
  await page.check('input[name="duplicar"]');
  await ev.captura(page, 'pasarela_duplicar', 'Pasarela con "Enviar el aviso dos veces" marcado');
  await page.click('button.aprobar');
  await page.waitForURL(FRONTEND + '/pedidos.php**', { timeout: 20000 });
  await page.locator('#pago-aviso', { hasText: 'Pago confirmado por el servidor' }).waitFor({ timeout: 20000 });
  await expect(tarjeta(page, pedido.id)).toContainText('Pagado');
  await ev.captura(page, 'pago_confirmado', 'Pago confirmado y pedido pagado');
  const confirmar = ev.red.find(r => r.url === PASARELA + '/confirmar');
  const destino = decodeURIComponent((confirmar && confirmar.location) || '').replace(/\+/g, ' ');
  ev.chequear('la pasarela informa "segundo aviso duplicado" al volver', destino.includes('segundo aviso duplicado'), destino);
  const doc = ev.bd('bd_pedido', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: pedido PAGADO con un folio de boleta', doc.estado === 'PAGADO' && doc.boleta && doc.boleta.folio, JSON.stringify(doc.boleta));
  const pagos = ev.bd('bd_pago', 'quesoysabor_payments', 'pagos', { order_id: pedido.id });
  ev.ref(...pagos.map(p => p._id.$oid));
  ev.chequear('BD: un pago APROBADO', pagos.length === 1 && pagos[0].estado === 'APROBADO', JSON.stringify(pagos.map(p => p.estado)));
  const eventos = pagos[0] ? ev.bd('bd_eventos_pasarela', 'quesoysabor_payments', 'eventos_pasarela', { evento_id: pagos[0].evento_id }) : [];
  ev.chequear('BD: el evento del aviso quedó registrado una sola vez', eventos.length === 1, `${eventos.length} eventos`);
  await new Promise(r => setTimeout(r, 3000));
  const correos = correosDe(pedido.id, 'pedido_pagado', desde);
  ev.chequear('una sola boleta enviada por correo', correos.length === 1, `${correos.length} correos de boleta`);
  ev.guardarLogs();
  const dup = ev.lineasDe('qys-payments').filter(l => /duplicad/i.test(l));
  ev.chequear('LOG payments: el segundo aviso se marca duplicado', dup.length >= 1, dup.join(' | ').slice(0, 300));
  const env = ev.lineasDe('qys-pasarela').filter(l => /envio [12]\/2/.test(l));
  ev.chequear('LOG pasarela: dos envíos del mismo aviso', env.length === 2, `${env.length} envíos`);
});

prueba('P06', async ({ browser, ev }) => {
  const pedido = await pedidoPendiente(ev);
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php' });
  ev.fase = 'ejecucion';
  await abrirPasarelaDesdeMisPedidos(page, ev, pedido.id);
  const url = new URL(page.url());
  const monto = Number(url.searchParams.get('monto'));
  url.searchParams.set('monto', String(monto - 1000));
  ev.nota(`Monto original ${monto}; se abre la pasarela con monto ${monto - 1000}`);
  await page.goto(url.toString());
  await ev.captura(page, 'pasarela_monto_alterado', 'Pasarela abierta con el monto alterado en la URL');
  await page.click('button.aprobar');
  await page.waitForURL(FRONTEND + '/pedidos.php**', { timeout: 20000 });
  const aviso = page.locator('#pago-aviso', { hasText: 'informó un error' });
  await aviso.waitFor();
  ev.nota(`Mis pedidos: "${await aviso.innerText()}"`);
  await expect(tarjeta(page, pedido.id)).toContainText('Pendiente de pago');
  await ev.captura(page, 'pago_error', 'Aviso de error y pedido aún pendiente');
  const confirmar = ev.red.find(r => r.url === PASARELA + '/confirmar');
  ev.chequear('la pasarela vuelve con pago=ERROR', !!confirmar && String(confirmar.location).includes('pago=ERROR'), confirmar && confirmar.location);
  const doc = ev.bd('bd_pedido', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: pedido sigue PENDIENTE_PAGO', doc.estado === 'PENDIENTE_PAGO', doc.estado);
  const pagos = ev.bd('bd_pago', 'quesoysabor_payments', 'pagos', { order_id: pedido.id });
  ev.ref(...pagos.map(p => p._id.$oid));
  ev.chequear('BD: el pago no quedó APROBADO', pagos.every(p => p.estado !== 'APROBADO'), JSON.stringify(pagos.map(p => p.estado)));
  ev.guardarLogs();
  const rech = ev.lineasDe('qys-payments').filter(l => /monto/i.test(l) && /400|no coincide/.test(l));
  ev.chequear('LOG payments: aviso con monto distinto rechazado', rech.length >= 1, rech.join(' | ').slice(0, 300));
});

async function anularPagado({ browser, ev, viewport = ESCRITORIO, movil = false }) {
  const token = await tokenDe(ev, ana);
  const s0 = ev.bd('bd_stock_quesillo_inicial', 'quesoysabor_inventory', 'productos', { _id: 'quesillo-fresco' })[0].stock;
  const pedido = await crearPedido(ev, token, [{ product_id: 'quesillo-fresco', cantidad: 2 }], 'DESPACHO');
  await pagarPorApi(ev, token, pedido.id);
  const pagado = ev.bd('bd_pedido_precondicion', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0];
  if (!pagado || pagado.estado !== 'PAGADO') throw new Error('El pedido de la precondición no quedó PAGADO');
  const s1 = stock('quesillo-fresco');
  ev.nota(`Precondición: pedido ${pedido.id} PAGADO; stock de quesillo-fresco ${s0} -> ${s1} por la reserva`);
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php', viewport, movil });
  ev.fase = 'ejecucion';
  const motivo = 'Me equivoqué de producto (prueba P07)';
  await page.locator(`[data-anular="${pedido.id}"]`).waitFor();
  await ev.captura(page, 'mis_pedidos_pagado', 'Mis pedidos con el pedido pagado y el botón Anular');
  page.once('dialog', d => d.accept(motivo));
  const r = await conRespuesta(page, 'POST', `/api/orders/${pedido.id}/cancel`, () => page.click(`[data-anular="${pedido.id}"]`));
  ev.chequear('POST cancel responde 200', r.status === 200, `${r.status} (X-Request-Id ${r.requestId})`);
  await page.locator('#pedidos-aviso', { hasText: 'anulado' }).waitFor();
  await expect(tarjeta(page, pedido.id)).toContainText('Anulado');
  await ev.captura(page, 'pedido_anulado', 'Pedido anulado en Mis pedidos');
  const doc = ev.bd('bd_pedido', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: ANULADO con motivo y reembolso pendiente', doc.estado === 'ANULADO' && doc.motivo_anulacion === motivo && doc.reembolso_pendiente === true,
    `${doc.estado}, motivo "${doc.motivo_anulacion}", reembolso_pendiente ${doc.reembolso_pendiente}`);
  const s2 = ev.bd('bd_stock_quesillo_final', 'quesoysabor_inventory', 'productos', { _id: 'quesillo-fresco' })[0].stock;
  ev.chequear('BD: stock devuelto a su valor anterior', s2 === s0, `${s0} -> ${s1} -> ${s2}`);
}

prueba('P07', anularPagado);

prueba('P08', async ({ browser, ev }) => {
  const token = await tokenDe(ev, ana);
  const pedido = await crearPedido(ev, token, [{ product_id: 'crema-natural', cantidad: 1 }], 'DESPACHO');
  await pagarPorApi(ev, token, pedido.id);
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php' });
  await page.locator(`[data-anular="${pedido.id}"]`).waitFor();
  await ev.captura(page, 'mis_pedidos_antes', 'Mis pedidos abierto con el pedido pagado (la página no se recarga)');
  // Mientras ana tiene la pagina abierta, despacho empieza a preparar el pedido
  const tDespacho = await tokenDe(ev, CUENTAS.despacho);
  const avance = await llamar(ev, 'preparacion: despacho pasa el pedido a EN_PREPARACION', 'PATCH', `/api/admin/orders/${pedido.id}/estado`,
    { token: tDespacho, cuerpo: { estado: 'EN_PREPARACION' } });
  if (avance.status !== 200) throw new Error('No se pudo dejar el pedido EN_PREPARACION: ' + avance.status);
  const antes = ev.bd('bd_pedido_antes', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0];
  ev.fase = 'ejecucion';
  page.once('dialog', d => d.accept('Quiero anular aunque ya se prepara (P08)'));
  const r = await conRespuesta(page, 'POST', `/api/orders/${pedido.id}/cancel`, () => page.click(`[data-anular="${pedido.id}"]`));
  ev.chequear('POST cancel responde 409', r.status === 409, `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
  const aviso = page.locator('#pedidos-aviso', { hasText: 'No se pudo anular' });
  await aviso.waitFor();
  ev.nota(`Mis pedidos: "${await aviso.innerText()}"`);
  await expect(tarjeta(page, pedido.id)).toContainText('En preparación');
  await ev.captura(page, 'anular_rechazado', 'Mensaje de rechazo y pedido en preparación');
  const doc = ev.bd('bd_pedido_despues', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: pedido sin cambio (EN_PREPARACION, sin motivo)', doc.estado === 'EN_PREPARACION' && !doc.motivo_anulacion &&
    JSON.stringify(doc) === JSON.stringify(antes), `${doc.estado}, motivo ${doc.motivo_anulacion}`);
});

async function avanceDespacho({ browser, ev, viewport = ESCRITORIO, movil = false }) {
  const token = await tokenDe(ev, ana);
  const pedido = await crearPedido(ev, token, [{ product_id: 'mantecoso-anejo', cantidad: 1 }], 'DESPACHO');
  await pagarPorApi(ev, token, pedido.id);
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.despacho, inicio: '/despacho.php', viewport, movil });
  ev.fase = 'ejecucion';
  const boton = page.locator(`[data-avanzar="${pedido.id}"]`);
  await boton.waitFor();
  await ev.captura(page, 'despacho_pagados', 'Cola de pedidos pagados en despacho');
  // La pantalla solo ofrece el siguiente estado; para probar el salto se altera el boton como lo haria un cliente manipulado
  await boton.evaluate(b => { b.dataset.estado = 'ENTREGADO'; b.textContent = 'Avanzar a Entregado (alterado por la prueba)'; });
  ev.nota('Para intentar el salto se cambió en el navegador el destino del botón a ENTREGADO (la pantalla no ofrece saltos).');
  const salto = await conRespuesta(page, 'PATCH', `/api/admin/orders/${pedido.id}/estado`, () => boton.click());
  ev.chequear('el salto PAGADO -> ENTREGADO responde 409', salto.status === 409, `${salto.status} ${JSON.stringify(salto.cuerpo)} (X-Request-Id ${salto.requestId})`);
  await page.locator('#despacho-aviso', { hasText: 'No se pudo cambiar el estado' }).waitFor();
  await ev.captura(page, 'salto_rechazado', 'Mensaje de rechazo del salto de estado');
  const tras = ev.bd('bd_tras_salto', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: tras el salto el pedido sigue PAGADO', tras.estado === 'PAGADO', tras.estado);
  const pasos = [['PAGADO', 'EN_PREPARACION'], ['EN_PREPARACION', 'EN_REPARTO'], ['EN_REPARTO', 'ENTREGADO']];
  for (const [filtro, destino] of pasos) {
    await page.click(`#filtro-estado [data-estado="${filtro}"]`);
    const b = page.locator(`[data-avanzar="${pedido.id}"][data-estado="${destino}"]`);
    await b.waitFor();
    const r = await conRespuesta(page, 'PATCH', `/api/admin/orders/${pedido.id}/estado`, () => b.click());
    ev.chequear(`avance a ${destino} responde 200`, r.status === 200 && r.cuerpo && r.cuerpo.estado === destino, `${r.status} (X-Request-Id ${r.requestId})`);
    await page.locator('#despacho-aviso', { hasText: 'pasó a' }).waitFor();
    await ev.captura(page, `avance_${destino.toLowerCase()}`, `Pedido avanzado a ${destino}`);
    const d = ev.bd(`bd_${destino.toLowerCase()}`, 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
    ev.chequear(`BD: pedido ${destino}`, d.estado === destino, d.estado);
  }
  ev.guardarLogs();
  const rech = ev.lineasDe('qys-orders').filter(l => l.includes('cambio de estado rechazado'));
  ev.chequear('LOG orders: salto rechazado con 409', rech.length === 1, rech.join(' | '));
}

prueba('P09', avanceDespacho);

prueba('P10', async ({ browser, ev }) => {
  await perfilPersistente({ browser, ev, comuna: 'Ñuñoa', telefono: '+56933334444' });
});

prueba('P11', async ({ browser, ev }) => {
  const anaId = idUsuario(ana.email);
  const antes = ev.bd('bd_perfil_antes', 'quesoysabor_clients', 'clientes', { _id: anaId })[0];
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/perfil.php' });
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  ev.fase = 'ejecucion';
  await page.fill('#p-rut', '11111111-2');
  await ev.captura(page, 'rut_invalido', 'Perfil con RUT 11111111-2 antes de guardar');
  const put = await conRespuesta(page, 'PUT', '/api/clients/me', () => page.click('#perfil-form button[type="submit"]'));
  ev.chequear('PUT /api/clients/me responde 422 RUT inválido', put.status === 422 && /RUT invalido/i.test(JSON.stringify(put.cuerpo)),
    `${put.status} ${JSON.stringify(put.cuerpo)} (X-Request-Id ${put.requestId})`);
  const aviso = page.locator('#perfil-aviso.alert-danger');
  await aviso.waitFor();
  ev.nota(`Perfil muestra: "${await aviso.innerText()}"`);
  await ev.captura(page, 'rut_rechazado', 'Mensaje de RUT inválido');
  const despues = ev.bd('bd_perfil_despues', 'quesoysabor_clients', 'clientes', { _id: anaId })[0];
  ev.chequear('BD: perfil sin cambio', JSON.stringify(antes) === JSON.stringify(despues), `rut ${despues && despues.rut}`);
  await page.reload();
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  ev.chequear('al recargar se ve el RUT original', (await page.inputValue('#p-rut')) === antes.rut, await page.inputValue('#p-rut'));
  await ev.captura(page, 'perfil_recargado', 'Perfil recargado con el RUT original');
});

prueba('P12', async ({ browser, ev }) => {
  const r = await rolSinPermiso({ browser, ev });
  ev.guardarLogs();
  r.verificarLogs();
});

prueba('P13', async ({ browser, ev }) => {
  const anaId = idUsuario(ana.email);
  let ajeno = sistema.consultar('quesoysabor_orders', 'pedidos', { user_id: anaId }, { orden: { creado: -1 }, limite: 1 })[0];
  const id = ajeno ? ajeno._id.$oid : (await pedidoPendiente(ev)).id;
  ev.ref(id);
  ev.bd('bd_pedido_de_ana', 'quesoysabor_orders', 'pedidos', oid(id));
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.pedro, inicio: '/pedidos.php' });
  ev.fase = 'ejecucion';
  await page.locator('#pedidos-vacio:not(.d-none), #lista-pedidos > div').first().waitFor();
  await ev.captura(page, 'mis_pedidos_pedro', 'Mis pedidos de pedro: no aparece el pedido de ana');
  ev.nota('pedro pide el pedido de ana desde su sesión del navegador con el cliente del frontend (QYS.api), como lo haría alguien que conoce el id.');
  const rest = await page.evaluate(async id => {
    try { return { ok: true, datos: await QYS.api('/api/orders/' + id) }; } catch (e) { return { ok: false, status: e.status, cuerpo: e.cuerpo, requestId: e.requestId }; }
  }, id);
  ev.chequear('REST GET /api/orders/{id de ana} responde 404 "Pedido no encontrado" sin datos',
    !rest.ok && rest.status === 404 && rest.cuerpo && rest.cuerpo.detail === 'Pedido no encontrado' && Object.keys(rest.cuerpo).length === 1,
    JSON.stringify(rest));
  const gql = await page.evaluate(async id => {
    try {
      const r = await QYS.api('/api/graphql', { method: 'POST', body: { query: 'query($id: ID!) { resumenPedido(id: $id) { id estado total lineas { nombre } } }', variables: { id } } });
      return { ok: true, r, requestId: QYS.ultimoRequestId };
    } catch (e) { return { ok: false, status: e.status, cuerpo: e.cuerpo, requestId: e.requestId }; }
  }, id);
  const cuerpo = gql.ok ? gql.r : gql.cuerpo;
  ev.chequear('GraphQL resumenPedido devuelve null con "Pedido no encontrado"',
    cuerpo && cuerpo.data && cuerpo.data.resumenPedido === null && (cuerpo.errors || []).some(e => e.message === 'Pedido no encontrado'), JSON.stringify(gql));
  const codigos = ((cuerpo && cuerpo.errors) || []).map(e => (e.extensions || {}).code);
  ev.chequear('(verificación INC04) el error GraphQL del pedido ajeno trae extensions.code NOT_FOUND', codigos.length > 0 && codigos.every(c => c === 'NOT_FOUND'), codigos.join(', '));
  ev.guardarLogs();
  const ord = ev.lineasDe('qys-orders').filter(l => [rest.requestId, gql.requestId].some(i => i && l.includes(`[${i}]`)));
  ev.chequear('LOG orders: las dos consultas llegaron a orders y este las negó', ord.length >= 2 && ord.some(l => /404|no encontrado|ajeno/i.test(l)), ord.join(' | ').slice(0, 400));
});

prueba('P14', async ({ browser, ev }) => {
  const anaId = idUsuario(ana.email);
  const antes = ev.bd('bd_perfil_antes', 'quesoysabor_clients', 'clientes', { _id: anaId })[0];
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/perfil.php' });
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  ev.fase = 'ejecucion';
  await page.fill('#p-telefono', '+56900001111');
  await ev.captura(page, 'perfil_editado', 'Perfil con un teléfono nuevo, todavía sin guardar');
  const token = await page.evaluate(() => localStorage.getItem('qys_token') || sessionStorage.getItem('qys_token'));
  const salida = await llamar(ev, 'ejecucion: revocar la sesion desde fuera de la pagina (logout en otra pestaña)', 'POST', '/api/auth/logout', { token });
  olvidar(ana.email);
  ev.chequear('logout externo del mismo token responde 200', salida.status === 200, `${salida.status} (X-Request-Id ${salida.requestId})`);
  const put = await conRespuesta(page, 'PUT', '/api/clients/me', () => page.click('#perfil-form button[type="submit"]'));
  ev.chequear('PUT /api/clients/me con el token revocado responde 401', put.status === 401, `${put.status} ${JSON.stringify(put.cuerpo)} (X-Request-Id ${put.requestId})`);
  await page.locator('#loginModal').waitFor({ state: 'visible' });
  const error = await page.locator('#login-error').innerText();
  ev.nota(`Modal de login abierto con el aviso: "${error}"`);
  ev.chequear('aviso de sesión expirada en el modal de login', error.includes('Tu sesión expiró'), error);
  ev.chequear('el header vuelve a mostrar Iniciar sesión', await page.locator('#auth-invitado').isVisible());
  await ev.captura(page, 'sesion_expirada', 'Modal de login con el aviso de sesión expirada');
  const despues = ev.bd('bd_perfil_despues', 'quesoysabor_clients', 'clientes', { _id: anaId })[0];
  ev.chequear('BD: perfil sin cambio', JSON.stringify(antes) === JSON.stringify(despues), `telefono ${despues && despues.telefono}`);
});

prueba('P15', async ({ ev }) => {
  ev.fase = 'ejecucion';
  const r = sistema.ejecutar('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(BACKEND, 'scripts', 'probar_acceso_directo.ps1')]);
  ev.texto('salida_probar_acceso_directo', `> .\\scripts\\probar_acceso_directo.ps1\n${r.salida}`, 'LOG', 'Salida del script de acceso directo a inventory');
  ev.chequear('inventory responde 403 a la llamada sin X-Service-Key', /Respuesta de inventory: 403/.test(r.salida), r.salida.split('\n')[0]);
  const lineas = sistema.logs('qys-inventory', new Date(ev.inicio.getTime() - 1000)).filter(l => /invalida/i.test(l));
  ev.texto('log_inventory_rechazo', lineas.join('\n'), 'LOG', 'Líneas de rechazo en el log de inventory durante la prueba');
  ev.chequear('línea de rechazo en el log de inventory durante la prueba', lineas.length >= 1, lineas.join(' | '));
  ev.nota(r.salida.trim());
});

async function catalogoVisitante({ browser, ev, viewport = ESCRITORIO, movil = false }) {
  const base = ev.bd('bd_productos_activos', 'quesoysabor_inventory', 'productos', { activo: true });
  const { page } = await abrir(browser, ev, { inicio: '/index.php', viewport, movil });
  ev.fase = 'ejecucion';
  const final = p => Math.round(p.precio * (100 - (p.oferta_pct || 0)) / 1000) * 10;
  for (const [pagina, filtro, desc] of [['/catalogo.php', '/api/products', 'catalogo'], ['/Ofertas.php', '/api/products?en_oferta=true', 'ofertas']]) {
    const [resp] = await Promise.all([page.waitForResponse(r => r.url() === GATEWAY + filtro), page.goto(FRONTEND + pagina)]);
    const api = await resp.json();
    await page.locator('#estado-productos').waitFor({ state: 'detached' });
    const cards = await page.locator('.product-card-lg').evaluateAll(els => els.map(el => ({
      nombre: el.querySelector('h4').textContent, precio: el.querySelector('.price-now').textContent, boton: el.querySelector('.btn-add').textContent,
      deshabilitado: el.querySelector('.btn-add').disabled })));
    const esperados = desc === 'catalogo' ? base : base.filter(p => p.oferta_pct > 0);
    await ev.captura(page, desc, `${desc === 'catalogo' ? 'Catálogo' : 'Ofertas'} como visitante`);
    ev.nota(`${pagina}: ${cards.length} tarjetas; API ${api.length} productos [${resp.headers()['x-request-id']}]; base ${esperados.length}`);
    ev.chequear(`${desc}: cantidad igual en pantalla, API y base (${desc === 'catalogo' ? 8 : 4})`,
      cards.length === api.length && api.length === esperados.length && esperados.length === (desc === 'catalogo' ? 8 : 4), `${cards.length}/${api.length}/${esperados.length}`);
    const malos = api.filter(p => {
      const card = cards.find(c => c.nombre === p.nombre);
      const b = esperados.find(x => x._id === p.id);
      return !card || digitos(card.precio) !== p.precio_final || !b || b.nombre !== p.nombre || final(b) !== p.precio_final || p.disponible !== (b.stock > 0);
    });
    ev.chequear(`${desc}: nombres, precio final y disponibilidad coinciden entre pantalla, API y base`, malos.length === 0, malos.map(p => p.id).join(', ') || 'todos coinciden');
    ev.chequear(`${desc}: la respuesta no incluye el stock exacto`, api.every(p => !('stock' in p)), Object.keys(api[0] || {}).join(','));
    if (desc === 'catalogo') {
      const sinStock = base.filter(p => p.stock === 0).map(p => p.nombre);
      const agotados = cards.filter(c => c.boton === 'Agotado' && c.deshabilitado).map(c => c.nombre);
      ev.chequear(`productos con stock 0 aparecen Agotado (${sinStock.join(', ') || 'ninguno con stock 0 en la base'})`,
        JSON.stringify(sinStock.sort()) === JSON.stringify(agotados.sort()), `base sin stock: ${sinStock.join(', ') || '-'}; agotados en pantalla: ${agotados.join(', ') || '-'}`);
    }
  }

  // Desde v1.2: buscador del header, Destacados de Inicio y formulario de Contacto
  const [busq] = await Promise.all([
    page.waitForResponse(r => r.url() === GATEWAY + '/api/products?q=chanco'),
    (async () => {
      await page.fill('.search input[name="q"]', 'chanco');
      await page.press('.search input[name="q"]', 'Enter');
    })()
  ]);
  await page.waitForURL(/catalogo\.php\?q=chanco/);
  await page.locator('#busqueda-aviso').waitFor();
  const encontrados = await page.locator('.product-card-lg h4').allInnerTexts();
  const apiBusq = await busq.json();
  ev.chequear('(v1.2) el buscador pide /api/products?q=chanco y muestra solo Chanco Ahumado',
    JSON.stringify(encontrados) === '["Chanco Ahumado"]' && apiBusq.length === 1, `pantalla ${encontrados.join(', ')}; API ${apiBusq.length} [${busq.headers()['x-request-id']}]`);
  await ev.captura(page, 'busqueda_chanco', 'Resultado de buscar «chanco» desde el header');
  const ofertas = base.filter(p => p.oferta_pct > 0).map(p => p._id);
  const [dest] = await Promise.all([page.waitForResponse(r => r.url() === GATEWAY + '/api/products?en_oferta=true'), page.goto(FRONTEND + '/index.php')]);
  await page.locator('[data-destacado]').first().waitFor();
  const destacados = await page.locator('[data-destacado]').evaluateAll(els => els.map(e => e.getAttribute('data-destacado')));
  const apiDest = (await dest.json()).slice(0, 3).map(p => p.id);
  ev.chequear('(v1.2) Destacados muestra 3 productos en oferta del inventario', destacados.length === 3 &&
    JSON.stringify(destacados) === JSON.stringify(apiDest) && destacados.every(d => ofertas.includes(d)), `pantalla ${destacados.join(', ')}; API ${apiDest.join(', ')}`);
  await ev.captura(page, 'destacados_inicio', 'Destacados de Inicio cargados desde el inventario');
  await page.goto(FRONTEND + '/Contacto.php');
  const explicacion = await page.innerText('#contacto-explicacion');
  await page.fill('[name="email"]', 'visita@correo.cl');
  await page.fill('[name="nombre"]', 'Visita de Prueba');
  await page.fill('[name="mensaje"]', 'Consulta de prueba de la suite');
  const antesContacto = ev.red.length;
  await page.click('#contact-form button[type="submit"]');
  await page.locator('#contacto-mailto').waitFor();
  const mailto = await page.getAttribute('#contacto-mailto', 'href');
  const nota = await page.innerText('#form-note');
  ev.chequear('(v1.2) Contacto arma un correo a contacto@quesoysabor.cl con los datos y aclara que no se envía al servidor',
    mailto.startsWith('mailto:contacto@quesoysabor.cl?') && decodeURIComponent(mailto).includes('Consulta de prueba de la suite') &&
    /no envía nada al servidor/.test(explicacion) && /no lo envía ni lo guarda/.test(nota) && ev.red.length === antesContacto,
    `${mailto.slice(0, 80)}…; solicitudes al gateway: ${ev.red.length - antesContacto}; "${nota}"`);
  await ev.captura(page, 'contacto_mailto', 'Formulario de Contacto después de apretar Escribir el correo');
}

prueba('P16', catalogoVisitante);

prueba('P17', async ({ browser, ev }) => {
  const { camila, noexiste } = NUEVAS;
  const { page } = await abrir(browser, ev, { inicio: '/index.php' });
  ev.fase = 'ejecucion';
  async function registrar(c) {
    await page.locator('#auth-invitado [data-bs-target="#RegisterModal"]').click();
    await page.locator('#RegisterModal').waitFor({ state: 'visible' });
    await page.fill('#reg-email', c.email);
    await page.fill('#reg-nombre', c.nombre);
    await page.fill('#reg-password', c.password);
    await page.fill('#reg-password2', c.password);
    return conRespuesta(page, 'POST', '/api/auth/register', () => page.click('#register-form button[type="submit"]'));
  }
  const r1 = await registrar(camila);
  ev.chequear('registro de camila responde 201 con rol cliente', r1.status === 201 && r1.cuerpo && r1.cuerpo.roles.join() === 'cliente',
    `${r1.status} ${JSON.stringify(r1.cuerpo)} (X-Request-Id ${r1.requestId})`);
  await esperarSaludo(page, camila);
  await ev.captura(page, 'registro_camila', 'Cuenta creada y sesión iniciada como Camila');
  const hash = ev.bdValor('bd_hash_camila', 'quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae)', sistema.formatoHash(camila.email));
  ev.chequear('BD: usuario creado con hash pbkdf2$ y rol cliente', hash && hash.hash_pbkdf2 && hash.roles.join() === 'cliente', JSON.stringify(hash));
  await page.click('#btn-logout');
  await page.locator('#auth-invitado').waitFor({ state: 'visible' });
  olvidar(camila.email);
  const r2 = await registrar(noexiste);
  ev.chequear('registro de noexiste@correo.cl responde 422', r2.status === 422, `${r2.status} ${JSON.stringify(r2.cuerpo)} (X-Request-Id ${r2.requestId})`);
  const err = page.locator('#register-error:not(.d-none)');
  await err.waitFor();
  ev.nota(`Modal de registro muestra: "${await err.innerText()}"`);
  await ev.captura(page, 'registro_rechazado', 'Mensaje de correo inexistente en el registro');
  const nada = ev.bd('bd_noexiste', 'quesoysabor_auth', 'usuarios', { email: noexiste.email });
  ev.chequear('BD: no se creó la cuenta rechazada', nada.length === 0, `${nada.length} documentos`);
});

prueba('P18', async ({ browser, ev }) => {
  const antes = ev.bd('bd_especiado_antes', 'quesoysabor_inventory', 'productos', { _id: 'especiado-hierbas' })[0];
  const { page, context } = await abrir(browser, ev, { cuenta: CUENTAS.admin, inicio: '/admin.php' });
  await page.locator('[data-editar="especiado-hierbas"]').waitFor();
  ev.fase = 'ejecucion';
  await page.click('[data-editar="especiado-hierbas"]');
  await page.fill('#f-stock', '10');
  await ev.captura(page, 'editar_stock', 'Edición de Especiado con stock 10');
  const r = await conRespuesta(page, 'PUT', '/api/admin/products/especiado-hierbas', () => page.click('#producto-form button[type="submit"]'));
  ev.chequear('PUT /api/admin/products/especiado-hierbas responde 200 con stock 10', r.status === 200 && r.cuerpo && r.cuerpo.stock === 10, `${r.status} (X-Request-Id ${r.requestId})`);
  await page.locator('#admin-aviso', { hasText: 'Producto actualizado.' }).waitFor();
  const fila = page.locator('#tabla-productos tr').filter({ hasText: 'especiado-hierbas' });
  await expect(fila).toContainText('Activo');
  ev.chequear('la tabla de administración muestra stock 10', (await fila.locator('td').nth(6).innerText()) === '10', await fila.innerText());
  await ev.captura(page, 'stock_actualizado', 'Tabla de administración con el stock nuevo');
  const visitante = await browser.newContext({ viewport: ESCRITORIO, ignoreHTTPSErrors: true });
  ev.vigilar(visitante, 'visitante');
  const pub = await visitante.newPage();
  await pub.goto(FRONTEND + '/catalogo.php');
  const card = pub.locator('.product-card-lg').filter({ hasText: 'Especiado a las Hierbas' });
  await card.waitFor();
  const boton = card.locator('.btn-add');
  ev.chequear('el catálogo público lo muestra disponible', (await boton.innerText()) === 'Agregar al carro' && await boton.isEnabled(), await boton.innerText());
  await ev.captura(pub, 'catalogo_disponible', 'Catálogo público con Especiado disponible');
  const despues = ev.bd('bd_especiado_despues', 'quesoysabor_inventory', 'productos', { _id: 'especiado-hierbas' })[0];
  ev.chequear('BD: stock 10', antes.stock === 0 && despues.stock === 10, `${antes.stock} -> ${despues.stock}`);
});

prueba('P19', async ({ browser, ev }) => {
  const nuevo = NUEVAS.despacho2;
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.admin, inicio: '/admin.php' });
  await page.locator('#tabla-usuarios tr').first().waitFor();
  ev.fase = 'ejecucion';
  await page.fill('#u-email', nuevo.email);
  await page.fill('#u-nombre', nuevo.nombre);
  await page.fill('#u-password', nuevo.password);
  await page.selectOption('#u-rol', 'despacho');
  const r = await conRespuesta(page, 'POST', '/api/admin/users', () => page.click('#usuario-form button[type="submit"]'));
  ev.chequear('POST /api/admin/users responde 201 con rol despacho', r.status === 201 && r.cuerpo && r.cuerpo.roles.join() === 'despacho', `${r.status} (X-Request-Id ${r.requestId})`);
  const userId = r.cuerpo && r.cuerpo.user_id;
  await page.locator('#usuario-aviso', { hasText: 'creada' }).waitFor();
  await ev.captura(page, 'usuario_creado', 'Cuenta de despacho creada por el admin');
  const s2 = await abrir(browser, ev, { cuenta: nuevo, inicio: '/despacho.php', etiqueta: nuevo.email });
  await s2.page.locator('#despacho-vacio:not(.d-none), #lista-despacho > div').first().waitFor();
  const cola = ev.red.filter(x => x.sesion === nuevo.email && x.url.includes('/api/admin/orders'));
  ev.chequear('el usuario nuevo entra con su rol y ve la cola de despacho (200)', cola.length >= 1 && cola.every(x => x.status === 200) &&
    await s2.page.locator('li[data-rol="despacho admin"]').isVisible(), cola.map(x => `${x.status} [${x.x_request_id}]`).join(', '));
  await ev.captura(s2.page, 'despacho_nuevo_entra', 'Sesión del usuario nuevo en Despacho');
  ev.bdValor('bd_sesiones_antes', `Sesiones vigentes del usuario ${userId} en quesoysabor_auth.sesiones (sin token_hash)`, { sesiones: sistema.sesionesDe(userId) });
  page.once('dialog', d => d.accept());
  const del = await conRespuesta(page, 'DELETE', `/api/admin/users/${userId}`, () => page.click(`[data-desactivar="${userId}"]`));
  ev.chequear('DELETE /api/admin/users/{id} responde 200', del.status === 200, `${del.status} (X-Request-Id ${del.requestId})`);
  await page.locator('#usuario-aviso', { hasText: 'desactivada' }).waitFor();
  await ev.captura(page, 'usuario_desactivado', 'Cuenta desactivada en administración');
  const u = ev.bd('bd_usuario', 'quesoysabor_auth', 'usuarios', { email: nuevo.email })[0] || {};
  const ses = ev.bdValor('bd_sesiones_despues', `Sesiones vigentes del usuario ${userId} después de desactivarlo`, { sesiones: sistema.sesionesDe(userId) });
  ev.chequear('BD: usuario inactivo y sin sesiones', u.activo === false && ses.sesiones === 0, `activo ${u.activo}, sesiones ${ses.sesiones}`);
  const me = await conRespuesta(s2.page, 'GET', '/api/auth/me', () => s2.page.reload());
  ev.chequear('el token del usuario desactivado deja de servir (401)', me.status === 401, `${me.status} (X-Request-Id ${me.requestId})`);
  await s2.page.locator('#loginModal').waitFor({ state: 'visible' });
  await ev.captura(s2.page, 'token_revocado', 'La sesión del usuario desactivado expira y se pide entrar de nuevo');
  olvidar(nuevo.email);
  const login = await conRespuesta(s2.page, 'POST', '/api/auth/login', () => loginUI(s2.page, nuevo));
  ev.chequear('el login del usuario desactivado responde 403', login.status === 403, `${login.status} ${JSON.stringify(login.cuerpo)} (X-Request-Id ${login.requestId})`);
  const err = s2.page.locator('#login-error:not(.d-none)');
  await expect(err).not.toContainText('Tu sesión expiró');
  ev.nota(`Login rechazado: "${await err.innerText()}"`);
  await ev.captura(s2.page, 'login_rechazado', 'Login rechazado del usuario desactivado');
});

prueba('P20', async ({ browser, ev }) => {
  const marta = NUEVAS.marta;
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.admin, inicio: '/admin.php' });
  await page.locator('#cliente-form').waitFor();
  ev.fase = 'ejecucion';
  const datos = { email: marta.email, password: marta.password, nombre: marta.nombre, rut: '12345678-5', telefono: '+56977778888',
    direccion: 'Calle de Prueba 123', comuna: 'Santiago', provincia: 'Santiago', region: 'Metropolitana de Santiago', fecha_nacimiento: '1990-05-05' };
  for (const [k, v] of Object.entries(datos)) await page.fill(`#c-${k}`, v);
  await page.selectOption('#c-sexo', 'F');
  await ev.captura(page, 'formulario_cliente', 'Formulario de registro de cliente en el local');
  const r = await conRespuesta(page, 'POST', '/api/admin/clients', () => page.click('#cliente-form button[type="submit"]'));
  ev.chequear('POST /api/admin/clients responde 201', r.status === 201, `${r.status} (X-Request-Id ${r.requestId})`);
  await page.locator('#cliente-aviso', { hasText: 'registrado' }).waitFor();
  const fila = page.locator('#tabla-clientes tr').filter({ hasText: marta.email });
  await fila.waitFor();
  const rutVisto = await fila.locator('td').nth(2).innerText();
  ev.chequear('aparece en la lista con el RUT enmascarado', rutVisto !== datos.rut && !rutVisto.includes('12345678') && /\*/.test(rutVisto), rutVisto);
  await ev.captura(page, 'cliente_en_lista', 'Lista de clientes con el RUT enmascarado');
  const cli = ev.bd('bd_cliente', 'quesoysabor_clients', 'clientes', { email: marta.email })[0] || {};
  const usr = ev.bdValor('bd_usuario', 'quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo)', sistema.formatoHash(marta.email));
  ev.chequear('BD: perfil y usuario cliente creados', cli.rut === datos.rut && cli.comuna === 'Santiago' && usr && usr.roles.join() === 'cliente' && usr.hash_pbkdf2,
    `rut ${cli.rut}, roles ${usr && usr.roles}`);
  const s2 = await abrir(browser, ev, { cuenta: marta, inicio: '/index.php', etiqueta: marta.email });
  ev.chequear('el cliente registrado en el local inicia sesión', await s2.page.locator('#saludo').innerText() === `Hola, ${marta.nombre}`);
  await ev.captura(s2.page, 'cliente_inicia_sesion', 'Sesión iniciada con la cuenta creada en el local');
});

prueba('P21', async ({ browser, ev }) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const conBoleta = sistema.consultar('quesoysabor_orders', 'pedidos', { boleta: { $ne: null } }, { orden: { pagado: 1 } })
    .filter(d => fechaUTC(d.pagado) === hoy);
  let venta = conBoleta.find(d => d.estado !== 'ANULADO');
  if (!venta) {
    const token = await tokenDe(ev, ana);
    const p = await crearPedido(ev, token, [{ product_id: 'chanco-ahumado', cantidad: 2 }], 'DESPACHO');
    await pagarPorApi(ev, token, p.id);
    venta = sistema.consultar('quesoysabor_orders', 'pedidos', oid(p.id))[0];
    ev.nota('No había una venta pagada hoy: se preparó una por API');
  }
  const id = venta._id.$oid;
  ev.ref(id);
  const delDia = ev.bd('bd_pedidos_con_boleta', 'quesoysabor_orders', 'pedidos', { boleta: { $ne: null } }, { orden: { pagado: 1 } })
    .filter(d => fechaUTC(d.pagado) === hoy && d.estado !== 'ANULADO');
  const esperado = { cantidad: delDia.length, total: delDia.reduce((s, d) => s + d.total, 0) };
  ev.nota(`Base: ${esperado.cantidad} ventas válidas hoy (UTC ${hoy}) por $${esperado.total}; venta de referencia ${id} folio ${venta.boleta.folio}`);
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.cajero, inicio: '/caja.php' });
  ev.fase = 'ejecucion';
  await page.locator('#caja-resumen:not(.d-none)').waitFor();
  const fila = page.locator('#tabla-caja tr').filter({ has: page.locator(`[data-boleta="${id}"]`) });
  await fila.waitFor();
  const ui = { cantidad: digitos(await page.innerText('#c-cantidad')), total: digitos(await page.innerText('#c-total')) };
  ev.chequear('la caja lista la venta con su folio', (await fila.innerText()).includes(String(venta.boleta.folio)), (await fila.innerText()).replace(/\s+/g, ' '));
  ev.chequear('cantidad y total recaudado iguales a la base', ui.cantidad === esperado.cantidad && ui.total === esperado.total, `pantalla ${JSON.stringify(ui)}, base ${JSON.stringify(esperado)}`);
  await ev.captura(page, 'caja_del_dia', 'Caja del día vista por el cajero');
  const antes = sistema.consultar('quesoysabor_notifications', 'bandeja_salida', { order_id: id, tipo: 'pedido_pagado' }).length;
  const r = await conRespuesta(page, 'POST', `/api/admin/orders/${id}/boleta`, () => fila.locator(`[data-boleta="${id}"]`).click());
  ev.chequear('POST reenviar boleta responde 200', r.status === 200 && r.cuerpo && r.cuerpo.reenviada, `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
  await page.locator('#caja-aviso', { hasText: 'reenviada' }).waitFor();
  await ev.captura(page, 'boleta_reenviada', 'Aviso de boleta reenviada');
  const nuevos = await esperar(() => {
    const d = sistema.consultar('quesoysabor_notifications', 'bandeja_salida', { order_id: id, tipo: 'pedido_pagado' });
    return d.length > antes && d.every(x => x.estado === 'ENVIADO') ? d : null;
  }, 20000);
  ev.bd('bd_bandeja_salida', 'quesoysabor_notifications', 'bandeja_salida', { order_id: id, tipo: 'pedido_pagado' });
  ev.chequear('BD: un registro ENVIADO más en bandeja_salida', !!nuevos && nuevos.length === antes + 1, `${antes} -> ${nuevos ? nuevos.length : '?'}`);
  const correos = correosDe(id, 'pedido_pagado', ev.inicio).filter(c => c.existe);
  if (correos[0]) ev.texto('correo_reenviado', correos[0].contenido, 'CORREO', `Correo reenviado ${correos[0].messageId}.eml`, 'eml');
  ev.chequear('nuevo correo .eml en mensajeria/enviados', correos.length === 1, correos.map(c => c.messageId).join(', '));
});

prueba('P22', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.dueno, inicio: '/reportes.php' });
  ev.fase = 'ejecucion';
  await expect(page.locator('#r-pedidos')).not.toHaveText('-', { timeout: 15000 });
  await page.locator('#tabla-stock tr').first().waitFor();
  const desde = await page.inputValue('#r-desde');
  const hasta = await page.inputValue('#r-hasta');
  const pagados = ev.bd('bd_pedidos_pagados', 'quesoysabor_orders', 'pedidos', { estado: { $in: ESTADOS_PAGADOS } })
    .filter(d => { const f = fechaUTC(d.pagado || d.creado); return f >= desde && f <= hasta; });
  const esperado = { pedidos: pagados.length, total: pagados.reduce((s, d) => s + d.total, 0) };
  const ui = { pedidos: digitos(await page.innerText('#r-pedidos')), total: digitos(await page.innerText('#r-total')) };
  ev.chequear(`totales del período ${desde} a ${hasta} iguales a los pedidos pagados de la base`, ui.pedidos === esperado.pedidos && ui.total === esperado.total,
    `pantalla ${JSON.stringify(ui)}, base ${JSON.stringify(esperado)}`);
  const umbral = Number(await page.inputValue('#umbral'));
  const bajo = ev.bd('bd_bajo_stock', 'quesoysabor_inventory', 'productos', { stock: { $lte: umbral } }).map(p => p._id).sort();
  const filas = (await page.locator('#tabla-stock tr td:first-child').allInnerTexts()).sort();
  ev.chequear(`panel de bajo stock (límite ${umbral}) igual a la base`, JSON.stringify(filas) === JSON.stringify(bajo), `pantalla ${filas.join(',')}; base ${bajo.join(',')}`);
  await ev.captura(page, 'reportes_periodo', 'Reportes del período y panel de bajo stock');
  await page.fill('#r-desde', '2026-12-31');
  await page.fill('#r-hasta', '2026-11-01');
  // Desde RUN03 (INC01) la pantalla manda el rango y muestra el 400 de analytics
  const r400 = await conRespuesta(page, 'GET', '/api/analytics/ventas', () => page.click('#reporte-form button[type="submit"]'));
  const aviso = page.locator('#reporte-aviso:not(.d-none)');
  await aviso.waitFor();
  const texto = await aviso.innerText();
  ev.nota(`Con desde 2026-12-31 y hasta 2026-11-01 la pantalla llamó a /api/analytics/ventas (${r400.status}) y muestra: "${texto}"`);
  ev.chequear('la pantalla envía el rango y el backend responde 400', r400.status === 400, `${r400.status} ${JSON.stringify(r400.cuerpo)} (X-Request-Id ${r400.requestId})`);
  ev.chequear('(verificación INC01) el error 400 del backend se ve en pantalla con su código de seguimiento',
    texto.includes('La fecha desde es mayor que hasta') && texto.includes(`Código de seguimiento: ${r400.requestId}`), texto);
  await ev.captura(page, 'reportes_rango_invalido', 'Error 400 del backend visible con desde mayor que hasta');
});

prueba('P23', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php' });
  ev.fase = 'ejecucion';
  await page.locator('#lista-pedidos > div').first().waitFor();
  const lista = ev.red.find(x => x.url === GATEWAY + '/api/graphql' && x.status === 200);
  ev.chequear('Mis pedidos carga los datos permitidos (misPedidos sin errores)', !!lista && !/"errors"/.test(lista.respuesta || ''), lista && `[${lista.x_request_id}]`);
  await ev.captura(page, 'mis_pedidos_graphql', 'Mis pedidos cargado por GraphQL');
  const consultar = q => page.evaluate(async q => {
    try { const r = await QYS.api('/api/graphql', { method: 'POST', body: { query: q } }); return { status: 200, cuerpo: r, requestId: QYS.ultimoRequestId }; } catch (e) { return { status: e.status, cuerpo: e.cuerpo, requestId: e.requestId }; }
  }, q);
  ev.nota('Las dos consultas se envían desde la sesión de ana en el navegador con el cliente del frontend (QYS.api).');
  const profunda = await consultar('{ misPedidos(limite: 1) { lineas { producto { nombre { a { b { c } } } } } } }');
  const errP = ((profunda.cuerpo || {}).errors || []).map(e => e.message);
  ev.chequear('consulta más profunda que el límite rechazada con error', errP.some(m => /demasiado profunda/.test(m)) && !(profunda.cuerpo || {}).data,
    `${profunda.status}: ${errP.join(' | ')} (X-Request-Id ${profunda.requestId})`);
  const stockQ = await consultar('{ misPedidos(limite: 3) { id lineas { nombre producto { nombre stock } } } }');
  const errS = ((stockQ.cuerpo || {}).errors || []).map(e => e.message);
  const lineas = (((stockQ.cuerpo || {}).data || {}).misPedidos || []).flatMap(p => p.lineas);
  ev.chequear('el campo stock se rechaza para un cliente', errS.some(m => /No autorizado para ver el stock/.test(m)) && lineas.every(l => !l.producto || l.producto.stock === null),
    `${stockQ.status}: ${errS.join(' | ')} (X-Request-Id ${stockQ.requestId})`);
  ev.chequear('los datos permitidos de la misma consulta sí llegan', lineas.length > 0 && lineas.every(l => l.nombre && l.producto && l.producto.nombre), `${lineas.length} líneas con nombre`);
  const codS = ((stockQ.cuerpo || {}).errors || []).map(e => (e.extensions || {}).code);
  ev.chequear('(verificación INC04) el rechazo del campo stock trae extensions.code FORBIDDEN', codS.length > 0 && codS.every(c => c === 'FORBIDDEN'), codS.join(', '));
  ev.guardarLogs();
  const g = ev.lineasDe('qys-graphql').filter(l => [profunda.requestId, stockQ.requestId].some(i => l.includes(`[${i}]`)));
  ev.chequear('LOG graphql registra las dos consultas', g.length >= 2, `${g.length} líneas`);
});

async function estadoInventory(ev, proposito) {
  const r = await llamar(ev, proposito, 'GET', '/health');
  return r.json && r.json.servicios ? r.json.servicios.inventory : 'SIN RESPUESTA';
}

prueba('P24', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/index.php' });
  ev.fase = 'ejecucion';
  let detenido = false;
  try {
    sistema.docker('stop', 'qys-inventory');
    detenido = true;
    const caido = await esperar(async () => (await estadoInventory(ev, 'verificacion: el gateway ve inventory caido')) !== 'OK', 30000, 1000);
    ev.nota(`docker stop qys-inventory; health del gateway para inventory: ${caido ? 'no OK' : 'seguía OK'}`);
    await page.goto(FRONTEND + '/catalogo.php');
    const est = page.locator('#estado-productos', { hasText: 'No se pudo cargar el inventario' });
    await est.waitFor({ timeout: 20000 });
    const texto = await est.innerText();
    ev.nota(`Catálogo con inventory detenido: "${texto}"`);
    ev.chequear('Catálogo: mensaje comprensible de inventario no disponible, sin productos falsos',
      texto.includes('Código de seguimiento') && (await page.locator('.product-card-lg').count()) === 0, texto);
    await ev.captura(page, 'catalogo_inventory_caido', 'Catálogo con inventory detenido');
    const gql = await conRespuesta(page, 'POST', '/api/graphql', () => page.goto(FRONTEND + '/pedidos.php'));
    const aviso = page.locator('#pedidos-aviso:not(.d-none)');
    await aviso.waitFor({ timeout: 20000 });
    const ta = await aviso.innerText();
    ev.nota(`Mis pedidos con inventory detenido: "${ta}"`);
    ev.chequear('Mis pedidos avisa que hay datos incompletos', ta.includes('Datos incompletos'), ta);
    const dentro = ((ta.match(/\(([^)]*)\)/) || [])[1] || '').split('; ').filter(Boolean);
    ev.chequear('(verificación INC02) cada mensaje distinto aparece una sola vez en el aviso', dentro.length > 0 && new Set(dentro).size === dentro.length, dentro.join(' | '));
    const codG = (((gql.cuerpo || {}).errors) || []).map(e => (e.extensions || {}).code);
    ev.chequear('(verificación INC04) los errores de inventory caído traen extensions.code SERVICE_UNAVAILABLE', codG.length > 0 && codG.every(c => c === 'SERVICE_UNAVAILABLE'),
      `${codG.length} errores: ${[...new Set(codG)].join(', ')} (X-Request-Id ${gql.requestId})`);
    await ev.captura(page, 'pedidos_inventory_caido', 'Mis pedidos con aviso de datos incompletos');
  } finally {
    if (detenido) sistema.docker('start', 'qys-inventory');
  }
  const ok = await esperar(async () => (await estadoInventory(ev, 'verificacion: el gateway ve inventory de vuelta')) === 'OK', 90000, 2000);
  ev.chequear('tras docker start el gateway ve inventory OK', ok, String(ok));
  await page.goto(FRONTEND + '/catalogo.php');
  await page.locator('#estado-productos').waitFor({ state: 'detached', timeout: 20000 });
  const n = await page.locator('.product-card-lg').count();
  ev.chequear('Catálogo vuelve a mostrar los 8 productos sin reiniciar el frontend', n === 8, `${n} tarjetas`);
  await ev.captura(page, 'catalogo_recuperado', 'Catálogo después de levantar inventory');
  await page.goto(FRONTEND + '/pedidos.php');
  await page.locator('#lista-pedidos > div').first().waitFor();
  await page.waitForTimeout(500);
  ev.chequear('Mis pedidos sin aviso de datos incompletos', !(await page.locator('#pedidos-aviso').isVisible()), await page.locator('#pedidos-aviso').innerText());
  await ev.captura(page, 'pedidos_recuperado', 'Mis pedidos después de levantar inventory');
  ev.guardarLogs();
  const gw = ev.lineasDe('qys-gateway').filter(l => /inventory|5\d\d/.test(l) && /503|502|no disponible|error/i.test(l));
  ev.chequear('LOG gateway o graphql registran la falla de inventory', gw.length + ev.lineasDe('qys-graphql').filter(l => /no disponible/.test(l)).length >= 1,
    gw.slice(0, 3).join(' | '));
}, { timeout: 300000 });

prueba('P25', async ({ browser, ev }) => {
  let pagados = sistema.consultar('quesoysabor_orders', 'pedidos', { estado: 'PAGADO' });
  if (!pagados.length) {
    const token = await tokenDe(ev, ana);
    const p = await crearPedido(ev, token, [{ product_id: 'reserva-cabra', cantidad: 1 }], 'DESPACHO');
    await pagarPorApi(ev, token, p.id);
  }
  const base = ev.bd('bd_pagados_orden_llegada', 'quesoysabor_orders', 'pedidos', { estado: 'PAGADO' }, { orden: { creado: 1 } }).map(d => d._id.$oid);
  ev.ref(...base);
  const { page, context } = await abrir(browser, ev, { cuenta: CUENTAS.despacho, inicio: '/despacho.php' });
  ev.fase = 'ejecucion';
  await page.locator('#lista-despacho > div').first().waitFor();
  await ev.captura(page, 'despacho_pagados', 'Despacho con el filtro Pagados');
  const [popup] = await Promise.all([context.waitForEvent('page'), page.click('#btn-imprimir')]);
  await popup.waitForURL(/^blob:/, { timeout: 20000 });
  await popup.waitForLoadState();
  const html = await popup.content();
  ev.texto('documento_ordenes', html, 'UI', 'Documento HTML de órdenes de despacho tal como lo abrió el navegador', 'html');
  await ev.captura(popup, 'ordenes_imprimir', 'Ventana de órdenes para imprimir');
  const ids = [...html.matchAll(/\d+\. Pedido ([0-9a-f]{24})/g)].map(m => m[1]);
  ev.nota(`Documento: ${ids.length} pedidos en el orden ${ids.map(i => i.slice(-6)).join(', ')}`);
  ev.chequear('el documento lista los pedidos PAGADO en orden de llegada (igual que la base ordenada por creado)', JSON.stringify(ids) === JSON.stringify(base),
    `documento ${ids.map(i => i.slice(-6)).join(',')}; base ${base.map(i => i.slice(-6)).join(',')}`);
});

prueba('P26', async ({ browser, ev }) => {
  ev.nota('Viewport móvil 390x844 emulado en Chromium (isMobile, hasTouch); no equivale a un dispositivo físico.');
  const compra = await compraCompleta({ browser, ev, viewport: MOVIL, movil: true, pre: 'P01m_' });
  await perfilPersistente({ browser, ev, viewport: MOVIL, movil: true, pre: 'P10m_', comuna: 'Providencia', telefono: '+56955556666' });
  const rol = await rolSinPermiso({ browser, ev, viewport: MOVIL, movil: true, pre: 'P12m_' });
  ev.guardarLogs();
  compra.verificarLogs();
  rol.verificarLogs();
}, { viewport: MOVIL, timeout: 360000 });

// Fichas del protocolo v1.1 (P27 a P33)

async function estadoDe(ev, servicio, proposito) {
  const r = await llamar(ev, proposito, 'GET', '/health');
  return r.json && r.json.servicios ? r.json.servicios[servicio] : 'SIN RESPUESTA';
}

// Detiene (o pausa) un contenedor, corre `mientras` y siempre lo devuelve a su estado; espera que el gateway lo vea OK
async function conServicioCaido(ev, servicio, { pausar = false } = {}, mientras) {
  const contenedor = `qys-${servicio}`;
  sistema.docker(pausar ? 'pause' : 'stop', contenedor);
  ev.nota(`docker ${pausar ? 'pause' : 'stop'} ${contenedor}`);
  try {
    if (!pausar) {
      const caido = await esperar(async () => (await estadoDe(ev, servicio, `verificacion: el gateway ve ${servicio} caido`)) !== 'OK', 30000, 1000);
      ev.chequear(`el gateway ve ${servicio} caído antes de usar la pantalla`, !!caido);
    }
    await mientras();
  } finally {
    sistema.docker(pausar ? 'unpause' : 'start', contenedor);
    ev.nota(`docker ${pausar ? 'unpause' : 'start'} ${contenedor}`);
  }
  const ok = await esperar(async () => (await estadoDe(ev, servicio, `verificacion: el gateway ve ${servicio} de vuelta`)) === 'OK', 90000, 2000);
  ev.chequear(`tras volver a levantarlo el gateway ve ${servicio} OK`, !!ok, String(ok));
}

prueba('P27', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { inicio: '/index.php' });
  ev.fase = 'ejecucion';
  const intentos = [['correo existente con contraseña equivocada', ana.email, 'Equivocada123', 'ana_clave_incorrecta'],
    ['correo que no existe', 'nadie@quesoysabor.cl', 'Equivocada123', 'correo_inexistente']];
  const textos = [];
  for (const [desc, email, clave, archivo] of intentos) {
    await esperarCupo(email);
    if (!(await page.locator('#loginModal').isVisible())) await page.locator('#auth-invitado [data-bs-target="#loginModal"]').click();
    await page.locator('#loginModal').waitFor({ state: 'visible' });
    await page.fill('#login-email', email);
    await page.fill('#login-password', clave);
    const r = await conRespuesta(page, 'POST', '/api/auth/login', () => page.click('#login-form button[type="submit"]'));
    const err = page.locator('#login-error:not(.d-none)');
    await err.waitFor();
    const texto = await err.innerText();
    textos.push({ texto: texto.replace(/ Código de seguimiento: \w+/, ''), cuerpo: JSON.stringify(r.cuerpo) });
    ev.chequear(`${desc}: 401 "Credenciales incorrectas"`, r.status === 401 && r.cuerpo && r.cuerpo.detail === 'Credenciales incorrectas',
      `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
    ev.nota(`${desc}: el modal muestra "${texto}"`);
    ev.chequear(`${desc}: el header sigue sin sesión`, await page.locator('#auth-invitado').isVisible() &&
      !(await page.evaluate(() => localStorage.getItem('qys_token') || sessionStorage.getItem('qys_token'))));
    await ev.captura(page, archivo, `Login rechazado: ${desc}`);
  }
  ev.chequear('el mensaje y la respuesta son idénticos en los dos casos (no revela si el correo existe)',
    textos[0].texto === textos[1].texto && textos[0].cuerpo === textos[1].cuerpo, JSON.stringify(textos));
  ev.guardarLogs();
  const auth = ev.lineasDe('qys-auth').filter(l => /credenciales incorrectas -> 401/.test(l));
  ev.chequear('LOG auth: dos autenticaciones fallidas con el correo enmascarado', auth.length === 2 && !auth.some(l => l.includes(ana.email)), auth.join(' | '));
});

async function anularPendiente({ browser, ev, viewport = ESCRITORIO, movil = false }) {
  const token = await tokenDe(ev, ana);
  const s0 = ev.bd('bd_stock_crema_inicial', 'quesoysabor_inventory', 'productos', { _id: 'crema-natural' })[0].stock;
  const pedido = await crearPedido(ev, token, [{ product_id: 'crema-natural', cantidad: 2 }], 'RETIRO');
  const pend = ev.bd('bd_pedido_precondicion', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0];
  if (!pend || pend.estado !== 'PENDIENTE_PAGO') throw new Error('El pedido de la precondición no quedó PENDIENTE_PAGO');
  const s1 = stock('crema-natural');
  ev.nota(`Precondición: pedido ${pedido.id} PENDIENTE_PAGO; stock de crema-natural ${s0} -> ${s1} por la reserva`);
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/pedidos.php', viewport, movil });
  ev.fase = 'ejecucion';
  const motivo = 'Ya no lo voy a retirar (prueba P28)';
  await page.locator(`[data-anular="${pedido.id}"]`).waitFor();
  await ev.captura(page, 'mis_pedidos_pendiente', 'Mis pedidos con el pedido pendiente y el botón Anular');
  page.once('dialog', d => d.accept(motivo));
  const r = await conRespuesta(page, 'POST', `/api/orders/${pedido.id}/cancel`, () => page.click(`[data-anular="${pedido.id}"]`));
  ev.chequear('POST cancel responde 200 con el pedido ANULADO', r.status === 200 && r.cuerpo && r.cuerpo.estado === 'ANULADO', `${r.status} (X-Request-Id ${r.requestId})`);
  await page.locator('#pedidos-aviso', { hasText: 'anulado' }).waitFor();
  await expect(tarjeta(page, pedido.id)).toContainText('Anulado');
  await ev.captura(page, 'pedido_anulado', 'Pedido pendiente anulado en Mis pedidos');
  const doc = ev.bd('bd_pedido', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: ANULADO con motivo y sin reembolso pendiente', doc.estado === 'ANULADO' && doc.motivo_anulacion === motivo && !doc.reembolso_pendiente,
    `${doc.estado}, motivo "${doc.motivo_anulacion}", reembolso_pendiente ${doc.reembolso_pendiente}`);
  const s2 = ev.bd('bd_stock_crema_final', 'quesoysabor_inventory', 'productos', { _id: 'crema-natural' })[0].stock;
  ev.chequear('BD: stock devuelto al valor anterior al pedido', s2 === s0, `${s0} -> ${s1} -> ${s2}`);
}

prueba('P28', anularPendiente);

async function colaDespacho({ browser, ev, viewport = ESCRITORIO, movil = false }) {
  const pagados = sistema.consultar('quesoysabor_orders', 'pedidos', { estado: 'PAGADO' });
  if (pagados.length < 3) {
    const token = await tokenDe(ev, ana);
    for (let i = pagados.length; i < 3; i++) {
      const p = await crearPedido(ev, token, [{ product_id: 'mantecoso-anejo', cantidad: 1 }], 'RETIRO');
      await pagarPorApi(ev, token, p.id);
      await new Promise(r => setTimeout(r, 1100));
    }
    ev.nota(`Había ${pagados.length} pedidos PAGADO; se prepararon ${3 - pagados.length} por API`);
  }
  const base = ev.bd('bd_pagados_orden_llegada', 'quesoysabor_orders', 'pedidos', { estado: 'PAGADO' }, { orden: { creado: 1 } })
    .map(d => ({ id: d._id.$oid, creado: d.creado.$date || d.creado }));
  ev.ref(...base.map(b => b.id));
  const marca = ev.red.length;
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.despacho, inicio: '/despacho.php', viewport, movil });
  ev.fase = 'ejecucion';
  await page.locator('#lista-despacho > div').first().waitFor();
  const enPantalla = await page.locator('#lista-despacho [title]').evaluateAll(els => els.map(e => e.getAttribute('title')));
  ev.nota(`Cola en pantalla: ${enPantalla.map(i => i.slice(-6)).join(', ')}; base por creado: ${base.map(b => `${b.id.slice(-6)} (${b.creado})`).join(', ')}`);
  ev.chequear('la cola muestra al menos tres pedidos pagados', enPantalla.length >= 3, `${enPantalla.length} tarjetas`);
  ev.chequear('la cola en pantalla va del más antiguo al más nuevo, igual que la base', JSON.stringify(enPantalla) === JSON.stringify(base.map(b => b.id)),
    `pantalla ${enPantalla.map(i => i.slice(-6)).join(',')}; base ${base.map(b => b.id.slice(-6)).join(',')}`);
  const cola = ev.red.slice(marca).find(x => x.url.includes('/api/admin/orders?estado=PAGADO'));
  ev.chequear('GET /api/admin/orders?estado=PAGADO responde 200', cola && cola.status === 200, cola && `[${cola.x_request_id}]`);
  await ev.captura(page, 'cola_despacho', 'Cola de despacho con el filtro Pagados');
}

prueba('P29', colaDespacho);

prueba('P30', async ({ browser, ev }) => {
  const antes = ev.bd('bd_quesillo_antes', 'quesoysabor_inventory', 'productos', { _id: 'quesillo-fresco' })[0];
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.admin, inicio: '/admin.php' });
  await page.locator('[data-editar="quesillo-fresco"]').waitFor();
  ev.fase = 'ejecucion';
  await page.click('[data-editar="quesillo-fresco"]');
  await page.fill('#f-precio', '4190');
  await ev.captura(page, 'editar_precio', 'Edición de Quesillo Fresco con precio 4.190');
  const r = await conRespuesta(page, 'PUT', '/api/admin/products/quesillo-fresco', () => page.click('#producto-form button[type="submit"]'));
  ev.chequear('PUT /api/admin/products/quesillo-fresco responde 200 con precio 4190', r.status === 200 && r.cuerpo && r.cuerpo.precio === 4190, `${r.status} (X-Request-Id ${r.requestId})`);
  await page.locator('#admin-aviso', { hasText: 'Producto actualizado.' }).waitFor();
  const fila = page.locator('#tabla-productos tr').filter({ hasText: 'quesillo-fresco' });
  ev.chequear('la tabla de administración muestra el precio nuevo', (await fila.locator('td').nth(3).innerText()) === '$4.190', await fila.innerText());
  await ev.captura(page, 'precio_actualizado', 'Tabla de administración con el precio nuevo');
  const visitante = await browser.newContext({ viewport: ESCRITORIO, ignoreHTTPSErrors: true });
  ev.vigilar(visitante, 'visitante');
  const pub = await visitante.newPage();
  await pub.goto(FRONTEND + '/catalogo.php');
  const card = pub.locator('.product-card-lg').filter({ hasText: 'Quesillo Fresco' });
  await card.waitFor();
  const precio = await card.locator('.price-now').innerText();
  ev.chequear('el catálogo público muestra $4.190', precio === '$4.190', precio);
  await ev.captura(pub, 'catalogo_precio_nuevo', 'Catálogo público con el precio nuevo');
  const despues = ev.bd('bd_quesillo_despues', 'quesoysabor_inventory', 'productos', { _id: 'quesillo-fresco' })[0];
  ev.chequear('BD: precio 3990 -> 4190', antes.precio === 3990 && despues.precio === 4190, `${antes.precio} -> ${despues.precio}`);
});

prueba('P31', async ({ browser, ev }) => {
  const anaId = idUsuario(ana.email);
  const antes = sistema.consultar('quesoysabor_orders', 'pedidos', { user_id: anaId }).length;
  const s0 = ev.bd('bd_stock_reserva_antes', 'quesoysabor_inventory', 'productos', { _id: 'reserva-cabra' })[0].stock;
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/catalogo.php' });
  await page.locator('[data-add-to-cart][data-id="reserva-cabra"]').click();
  await page.goto(FRONTEND + '/Carrito.php');
  await page.locator('#mod-retiro').check();
  await page.locator('#btn-pay:not([disabled])').waitFor();
  ev.fase = 'ejecucion';
  await conServicioCaido(ev, 'orders', {}, async () => {
    const r = await conRespuesta(page, 'POST', '/api/orders', () => page.click('#btn-pay'));
    const aviso = page.locator('#checkout-aviso.alert-danger');
    await aviso.waitFor();
    const texto = await aviso.innerText();
    ev.nota(`Carrito con orders detenido: ${r.status}, "${texto}"`);
    ev.chequear('POST /api/orders con orders detenido responde 5xx', r.status >= 500, `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
    ev.chequear('mensaje comprensible con código de seguimiento', /no está disponible/.test(texto) && texto.includes(`Código de seguimiento: ${r.requestId}`), texto);
    await ev.captura(page, 'carrito_orders_caido', 'Carrito con orders detenido');
    const mid = sistema.consultar('quesoysabor_orders', 'pedidos', { user_id: anaId }).length;
    ev.chequear('BD: sin pedido nuevo mientras orders está detenido', mid === antes, `${antes} -> ${mid}`);
    ev.chequear('BD: stock sin descuento mientras orders está detenido', stock('reserva-cabra') === s0, `${s0} -> ${stock('reserva-cabra')}`);
    ev.bd('bd_stock_reserva_con_orders_caido', 'quesoysabor_inventory', 'productos', { _id: 'reserva-cabra' });
  });
  await page.locator('#btn-pay:not([disabled])').waitFor();
  const creado = await conRespuesta(page, 'POST', '/api/orders', () => page.click('#btn-pay'));
  const pedido = creado.cuerpo || {};
  ev.ref(pedido.id);
  ev.chequear('tras levantar orders el mismo carrito crea el pedido (201)', creado.status === 201, `${creado.status} (X-Request-Id ${creado.requestId})`);
  await page.waitForURL(PASARELA + '/pagar**', { timeout: 20000 });
  await page.click('button.aprobar');
  await page.waitForURL(FRONTEND + '/pedidos.php**', { timeout: 20000 });
  await page.locator('#pago-aviso', { hasText: 'Pago confirmado por el servidor' }).waitFor({ timeout: 20000 });
  await ev.captura(page, 'compra_recuperada', 'Compra terminada después de levantar orders');
  const doc = ev.bd('bd_pedido', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  ev.chequear('BD: pedido PAGADO', doc.estado === 'PAGADO', doc.estado);
  const despues = sistema.consultar('quesoysabor_orders', 'pedidos', { user_id: anaId }).length;
  ev.chequear('BD: un solo pedido nuevo en toda la prueba', despues === antes + 1, `${antes} -> ${despues}`);
  const s2 = ev.bd('bd_stock_reserva_despues', 'quesoysabor_inventory', 'productos', { _id: 'reserva-cabra' })[0].stock;
  ev.chequear('BD: el stock bajó una sola vez', s2 === s0 - 1, `${s0} -> ${s2}`);
  ev.guardarLogs();
  const gw = ev.lineasDe('qys-gateway').filter(l => /orders no disponible|-> 50\d/.test(l));
  ev.chequear('LOG gateway: la llamada con orders detenido terminó en 5xx', gw.length >= 1, gw.slice(0, 2).join(' | '));
}, { timeout: 300000 });

prueba('P32', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { cuenta: ana, inicio: '/index.php' });
  ev.fase = 'ejecucion';
  await conServicioCaido(ev, 'graphql', {}, async () => {
    const r = await conRespuesta(page, 'POST', '/api/graphql', () => page.goto(FRONTEND + '/pedidos.php'));
    const aviso = page.locator('#pedidos-aviso.alert-danger');
    await aviso.waitFor({ timeout: 20000 });
    const texto = await aviso.innerText();
    ev.nota(`Mis pedidos con GraphQL detenido: ${r.status}, "${texto}"`);
    ev.chequear('POST /api/graphql con GraphQL detenido responde 5xx', r.status >= 500, `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
    ev.chequear('mensaje comprensible con código de seguimiento y sin pedidos', /No se pudieron cargar tus pedidos/.test(texto) &&
      texto.includes(`Código de seguimiento: ${r.requestId}`) && (await page.locator('#lista-pedidos > div').count()) === 0, texto);
    await ev.captura(page, 'pedidos_graphql_caido', 'Mis pedidos con GraphQL detenido');
  });
  await page.reload();
  await page.locator('#lista-pedidos > div').first().waitFor({ timeout: 20000 });
  await page.waitForTimeout(500);
  const n = await page.locator('#lista-pedidos > div').count();
  ev.chequear('tras levantar GraphQL la lista vuelve sin avisos', n > 0 && !(await page.locator('#pedidos-aviso').isVisible()), `${n} pedidos`);
  await ev.captura(page, 'pedidos_recuperado', 'Mis pedidos después de levantar GraphQL');
  ev.guardarLogs();
}, { timeout: 300000 });

prueba('P33', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { inicio: '/index.php' });
  ev.fase = 'ejecucion';
  let ms = null;
  await conServicioCaido(ev, 'inventory', { pausar: true }, async () => {
    const t0 = Date.now();
    const [resp] = await Promise.all([
      page.waitForResponse(r => r.url() === GATEWAY + '/api/products', { timeout: 60000 }),
      page.goto(FRONTEND + '/catalogo.php')
    ]);
    ms = Date.now() - t0;
    const est = page.locator('#estado-productos', { hasText: 'No se pudo cargar el inventario' });
    await est.waitFor({ timeout: 20000 });
    const texto = await est.innerText();
    ev.nota(`Con inventory en pausa el gateway respondió ${resp.status()} después de ${ms} ms; la pantalla muestra "${texto}"`);
    ev.chequear('el gateway corta por tiempo y responde 5xx', resp.status() >= 500 && ms >= 5000, `${resp.status()} en ${ms} ms (X-Request-Id ${resp.headers()['x-request-id']})`);
    ev.chequear('la interfaz informa que el inventario no está disponible, sin productos falsos',
      texto.includes('Código de seguimiento') && (await page.locator('.product-card-lg').count()) === 0, texto);
    await ev.captura(page, 'catalogo_inventory_en_pausa', 'Catálogo con inventory en pausa (respuesta demorada)');
  });
  await page.reload();
  await page.locator('#estado-productos').waitFor({ state: 'detached', timeout: 20000 });
  const n = await page.locator('.product-card-lg').count();
  ev.chequear('tras reanudar el catálogo vuelve a mostrar los 8 productos', n === 8, `${n} tarjetas`);
  await ev.captura(page, 'catalogo_recuperado', 'Catálogo después de reanudar inventory');
  ev.guardarLogs();
  const gw = ev.lineasDe('qys-gateway').filter(l => /GET \/api\/products -> 5\d\d/.test(l));
  ev.chequear('LOG gateway: la solicitud demorada terminó en 5xx con su duración', gw.length >= 1, gw.join(' | '));
  ev.nota(`Tiempo de corte observado: ${ms} ms (el gateway usa un timeout de 10 s para las llamadas a los servicios).`);
}, { timeout: 300000 });

// Fichas del protocolo v1.2 (P34 a P40)

prueba('P34', async ({ browser, ev }) => {
  const { page } = await abrir(browser, ev, { cuenta: CUENTAS.dueno, inicio: '/index.php' });
  ev.fase = 'ejecucion';
  await conServicioCaido(ev, 'analytics', {}, async () => {
    const [ventas, panel] = await Promise.all([
      page.waitForResponse(r => r.url().startsWith(GATEWAY + '/api/analytics/ventas'), { timeout: 20000 }),
      page.waitForResponse(r => r.url() === GATEWAY + '/api/graphql', { timeout: 20000 }),
      page.goto(FRONTEND + '/reportes.php')
    ]);
    const aviso = page.locator('#reporte-aviso.alert-danger');
    await aviso.waitFor({ timeout: 20000 });
    const texto = await aviso.innerText();
    const avisoPanel = page.locator('#panel-aviso:not(.d-none)');
    await avisoPanel.waitFor({ timeout: 20000 });
    const textoPanel = await avisoPanel.innerText();
    const cuerpoPanel = await panel.json();
    ev.nota(`Reportes con analytics detenido: "${texto}"; panel: "${textoPanel}"`);
    ev.chequear('GET /api/analytics/ventas con analytics detenido responde 5xx', ventas.status() >= 500, `${ventas.status()} (X-Request-Id ${ventas.headers()['x-request-id']})`);
    ev.chequear('Reportes muestra un mensaje comprensible con código de seguimiento, sin totales', /no disponible/.test(texto) &&
      texto.includes('Código de seguimiento') && (await page.innerText('#r-pedidos')) === '-', `${texto}; pedidos en pantalla "${await page.innerText('#r-pedidos')}"`);
    const filasStock = await page.locator('#tabla-stock tr td:first-child').count();
    ev.chequear('el panel GraphQL avisa datos incompletos, el histórico no disponible y el bajo stock sí llega',
      textoPanel.includes('Datos incompletos') && (await page.innerText('#panel-ventas')).includes('no disponible') && filasStock >= 1,
      `"${textoPanel}"; histórico "${await page.innerText('#panel-ventas')}"; ${filasStock} filas de bajo stock`);
    const codigos = (cuerpoPanel.errors || []).map(e => (e.extensions || {}).code);
    ev.chequear('el error parcial de GraphQL trae extensions.code SERVICE_UNAVAILABLE', codigos.length > 0 && codigos.every(c => c === 'SERVICE_UNAVAILABLE'),
      `${codigos.join(', ')} (X-Request-Id ${panel.headers()['x-request-id']})`);
    await ev.captura(page, 'reportes_analytics_caido', 'Reportes con analytics detenido');
  });
  await page.reload();
  await expect(page.locator('#r-pedidos')).not.toHaveText('-', { timeout: 20000 });
  await page.locator('#panel-ventas', { hasText: 'Histórico:' }).waitFor({ timeout: 20000 });
  ev.chequear('tras levantar analytics, totales y panel sin avisos', !(await page.locator('#reporte-aviso').isVisible()) && !(await page.locator('#panel-aviso').isVisible()),
    `pedidos ${await page.innerText('#r-pedidos')}, ${await page.innerText('#panel-ventas')}`);
  await ev.captura(page, 'reportes_recuperado', 'Reportes después de levantar analytics');
  ev.guardarLogs();
}, { timeout: 300000 });

prueba('P35', async ({ ev }) => {
  ev.fase = 'ejecucion';
  const intentos = [['qys-payments', 'pasarela', 200], ['qys-orders', 'pasarela', 403], ['qys-inventory', 'pasarela', 403],
    ['qys-payments', 'payments', 200], ['qys-orders', 'orders', 200], ['qys-inventory', 'inventory', 200]];
  const resultados = intentos.map(([contenedor, ruta, esperado]) => ({ contenedor, ruta: `secret/quesoysabor/${ruta}`, esperado, codigo: sistema.codigoLecturaVault(contenedor, ruta) }));
  ev.texto('lecturas_vault', 'Lecturas de Vault con el token propio de cada contenedor (/run/qys/token). Solo se registran el código HTTP y la ruta; ' +
    'el valor del secreto no sale del contenedor.\n\n' + JSON.stringify(resultados, null, 2), 'LOG', 'Códigos HTTP de lecturas de Vault por contenedor', 'json');
  for (const r of resultados) {
    ev.chequear(`${r.contenedor} lee ${r.ruta}: ${r.esperado}`, r.codigo === r.esperado, `código ${r.codigo}`);
  }
  const arranque = sistema.ejecutar('docker', ['logs', 'qys-gateway']).salida.split(/\r?\n/).filter(l => l.includes('[secret-manager]'));
  ev.texto('log_gateway_secret_manager', arranque.join('\n'), 'LOG', 'Líneas [secret-manager] del arranque del gateway');
  ev.chequear('el gateway registra al partir la lectura de sus claves desde Vault, sin valores', arranque.length >= 1 &&
    arranque.every(l => !/[0-9a-f]{32,}/i.test(l)), arranque.join(' | '));
});

prueba('P36', async ({ browser, ev }) => {
  const antes = sistema.consultar('quesoysabor_orders', 'pedidos', {}).length;
  const s0 = ev.bd('bd_stock_mantecoso_antes', 'quesoysabor_inventory', 'productos', { _id: 'mantecoso-anejo' })[0].stock;
  const { page } = await abrir(browser, ev, { inicio: '/catalogo.php' });
  ev.fase = 'ejecucion';
  await page.locator('[data-add-to-cart][data-id="mantecoso-anejo"]').click();
  await page.goto(FRONTEND + '/Carrito.php');
  const login = page.locator('#checkout-login:not(.d-none)');
  await login.waitFor();
  ev.chequear('el carrito de un visitante no muestra Pagar sino un botón para iniciar sesión',
    !(await page.locator('#btn-pay').isVisible()) && (await login.locator('button').innerText()) === 'Iniciar sesión', await login.innerText());
  await ev.captura(page, 'carrito_sin_sesion', 'Carrito de un visitante con un producto');
  ev.nota('Se envía POST /api/orders sin token desde la página del visitante con el cliente del frontend (QYS.api).');
  const r = await page.evaluate(async () => {
    try { await QYS.api('/api/orders', { method: 'POST', body: { items: [{ product_id: 'mantecoso-anejo', cantidad: 1 }], modalidad: 'RETIRO', local_retiro: 'Local Providencia' } }); return { status: 200 }; } catch (e) { return { status: e.status, cuerpo: e.cuerpo, requestId: e.requestId }; }
  });
  ev.chequear('POST /api/orders sin token responde 401', r.status === 401, JSON.stringify(r));
  const despues = sistema.consultar('quesoysabor_orders', 'pedidos', {}).length;
  const s1 = ev.bd('bd_stock_mantecoso_despues', 'quesoysabor_inventory', 'productos', { _id: 'mantecoso-anejo' })[0].stock;
  ev.bdValor('bd_cantidad_pedidos', 'Cantidad de documentos en quesoysabor_orders.pedidos antes y después', { antes, despues });
  ev.chequear('BD: no se creó pedido ni cambió el stock', despues === antes && s1 === s0, `pedidos ${antes} -> ${despues}; stock ${s0} -> ${s1}`);
  ev.guardarLogs();
  const gw = ev.lineasDe('qys-gateway').filter(l => r.requestId && l.includes(`[${r.requestId}]`) && /sin token Bearer -> 401/.test(l));
  ev.chequear('LOG gateway: rechazo sin token antes de llegar a orders', gw.length === 1 && ev.lineasDe('qys-orders').every(l => !l.includes(`[${r.requestId}]`)), gw.join(' | '));
});

prueba('P37', async ({ browser, ev }) => {
  const luis = NUEVAS.luis;
  const { page } = await abrir(browser, ev, { inicio: '/index.php' });
  ev.fase = 'ejecucion';
  await esperarCupo(luis.email);
  await page.locator('#auth-invitado [data-bs-target="#RegisterModal"]').click();
  await page.locator('#RegisterModal').waitFor({ state: 'visible' });
  await page.fill('#reg-email', luis.email);
  await page.fill('#reg-nombre', luis.nombre);
  await page.fill('#reg-password', luis.password);
  await page.fill('#reg-password2', luis.password);
  const reg = await conRespuesta(page, 'POST', '/api/auth/register', () => page.click('#register-form button[type="submit"]'));
  ev.chequear('cuenta nueva creada (201)', reg.status === 201, `${reg.status} (X-Request-Id ${reg.requestId})`);
  await esperarSaludo(page, luis);
  await page.goto(FRONTEND + '/pedidos.php');
  const vacio = page.locator('#pedidos-vacio:not(.d-none)');
  await vacio.waitFor();
  const idLuis = idUsuario(luis.email);
  const suyos = ev.bd('bd_pedidos_luis', 'quesoysabor_orders', 'pedidos', { user_id: idLuis });
  ev.chequear('Mis pedidos de un cliente nuevo muestra el estado vacío', (await page.locator('#lista-pedidos > div').count()) === 0 && suyos.length === 0,
    `"${(await vacio.innerText()).replace(/\s+/g, ' ')}"; pedidos en la base ${suyos.length}`);
  await ev.captura(page, 'mis_pedidos_vacio', 'Mis pedidos de un cliente recién registrado');

  const listos = ev.bd('bd_pedidos_listo_retiro', 'quesoysabor_orders', 'pedidos', { estado: 'LISTO_RETIRO' });
  const d = await abrir(browser, ev, { cuenta: CUENTAS.despacho, inicio: '/despacho.php' });
  await d.page.locator('#lista-despacho > div, #despacho-vacio:not(.d-none)').first().waitFor();
  const cola = await conRespuesta(d.page, 'GET', '/api/admin/orders?estado=LISTO_RETIRO', () => d.page.click('#filtro-estado [data-estado="LISTO_RETIRO"]'));
  const vacioD = d.page.locator('#despacho-vacio:not(.d-none)');
  await vacioD.waitFor();
  ev.chequear('Despacho con un estado sin pedidos muestra "No hay pedidos en este estado."', listos.length === 0 && cola.status === 200 &&
    (await vacioD.innerText()) === 'No hay pedidos en este estado.' && (await d.page.locator('#lista-despacho > div').count()) === 0,
    `${cola.status}, ${(cola.cuerpo || []).length} pedidos (X-Request-Id ${cola.requestId}); base ${listos.length}`);
  await ev.captura(d.page, 'despacho_vacio', 'Despacho con el filtro Listos para retiro, sin pedidos');

  const r = await abrir(browser, ev, { cuenta: CUENTAS.dueno, inicio: '/reportes.php' });
  await expect(r.page.locator('#r-pedidos')).not.toHaveText('-', { timeout: 15000 });
  await r.page.fill('#r-desde', '2026-01-01');
  await r.page.fill('#r-hasta', '2026-01-31');
  const resp = await conRespuesta(r.page, 'GET', '/api/analytics/ventas?desde=2026-01-01', () => r.page.click('#reporte-form button[type="submit"]'));
  await expect(r.page.locator('#r-pedidos')).toHaveText('0');
  const enero = ev.bd('bd_pagados_enero', 'quesoysabor_orders', 'pedidos', { estado: { $in: ESTADOS_PAGADOS } })
    .filter(x => fechaUTC(x.pagado || x.creado).startsWith('2026-01'));
  const dias = await r.page.innerText('#tabla-dias');
  ev.chequear('Reportes de un período sin ventas muestra ceros y "Sin ventas en el rango."', resp.status === 200 && enero.length === 0 &&
    (await r.page.innerText('#r-total')) === '$0' && dias.includes('Sin ventas en el rango.'),
    `${resp.status} ${JSON.stringify(resp.cuerpo).slice(0, 120)}; base ${enero.length}`);
  await ev.captura(r.page, 'reportes_sin_ventas', 'Reportes de enero de 2026, sin ventas');
});

prueba('P38', async ({ browser, ev }) => {
  const pedro = CUENTAS.pedro;
  const idPedro = idUsuario(pedro.email);
  const antes = ev.bd('bd_pedidos_pedro_antes', 'quesoysabor_orders', 'pedidos', { user_id: idPedro }).length;
  const s0 = ev.bd('bd_stock_manchego_antes', 'quesoysabor_inventory', 'productos', { _id: 'manchego-reserva' })[0].stock;
  ev.bd('bd_perfil_pedro_antes', 'quesoysabor_clients', 'clientes', { _id: idPedro });
  const { page } = await abrir(browser, ev, { cuenta: pedro, inicio: '/catalogo.php' });
  ev.fase = 'ejecucion';
  await page.locator('[data-add-to-cart][data-id="manchego-reserva"]').click();
  await page.goto(FRONTEND + '/Carrito.php');
  await page.locator('#despacho-info', { hasText: 'falta tu dirección' }).waitFor();
  await page.check('#mod-despacho');
  async function pagarDespacho(desc, mensaje) {
    const r = await conRespuesta(page, 'POST', '/api/orders', () => page.click('#btn-pay'));
    const aviso = page.locator('#checkout-aviso.alert-danger');
    await aviso.waitFor();
    const texto = await aviso.innerText();
    const enlace = aviso.locator('a[href="perfil.php"]');
    ev.nota(`${desc}: ${r.status}, "${texto}"`);
    ev.chequear(`${desc}: 400 "${mensaje}"`, r.status === 400 && r.cuerpo && r.cuerpo.detail.startsWith(mensaje), `${r.status} ${JSON.stringify(r.cuerpo)} (X-Request-Id ${r.requestId})`);
    ev.chequear(`${desc}: mensaje en pantalla con código de seguimiento y enlace al perfil`, texto.includes(`Código de seguimiento: ${r.requestId}`) &&
      (await enlace.count()) === 1, texto);
    return enlace;
  }
  const enlace = await pagarDespacho('sin perfil', 'Complete su direccion y comuna');
  await ev.captura(page, 'despacho_sin_perfil', 'Despacho rechazado: perfil sin dirección');
  await enlace.click();
  await page.waitForURL(/perfil\.php/);
  await page.locator('#perfil-form:not(.d-none)').waitFor();
  const perfil = { nombre: 'Pedro Soto', telefono: '+56944445555', direccion: 'Av. Pajaritos 1000', comuna: 'Maipú', provincia: 'Santiago', region: 'Metropolitana de Santiago' };
  for (const [k, v] of Object.entries(perfil)) await page.fill(`#p-${k}`, v);
  const put = await conRespuesta(page, 'PUT', '/api/clients/me', () => page.click('#perfil-form button[type="submit"]'));
  ev.chequear('el perfil con comuna Maipú se guarda (200)', put.status === 200, `${put.status} (X-Request-Id ${put.requestId})`);
  await page.locator('#perfil-aviso', { hasText: 'Perfil guardado.' }).waitFor();
  await ev.captura(page, 'perfil_maipu', 'Perfil de pedro con comuna Maipú');
  await page.goto(FRONTEND + '/Carrito.php');
  await page.locator('#despacho-info', { hasText: 'Maipú' }).waitFor();
  await page.check('#mod-despacho');
  await pagarDespacho('comuna Maipú', 'La comuna esta fuera del radio de despacho');
  await ev.captura(page, 'despacho_fuera_radio', 'Despacho rechazado: comuna fuera del radio');
  const medio = sistema.consultar('quesoysabor_orders', 'pedidos', { user_id: idPedro }).length;
  ev.chequear('BD: los dos rechazos no crearon pedidos ni descontaron stock', medio === antes && stock('manchego-reserva') === s0,
    `pedidos ${antes} -> ${medio}; stock ${s0} -> ${stock('manchego-reserva')}`);
  ev.bd('bd_stock_manchego_tras_rechazos', 'quesoysabor_inventory', 'productos', { _id: 'manchego-reserva' });
  await page.check('#mod-retiro');
  await page.locator('#btn-pay:not([disabled])').waitFor();
  const creado = await conRespuesta(page, 'POST', '/api/orders', () => page.click('#btn-pay'));
  const pedido = creado.cuerpo || {};
  ev.ref(pedido.id);
  ev.chequear('con Retiro el pedido se crea (201)', creado.status === 201 && pedido.modalidad === 'RETIRO', `${creado.status} (X-Request-Id ${creado.requestId})`);
  await page.waitForURL(PASARELA + '/pagar**', { timeout: 20000 });
  await page.click('button.aprobar');
  await page.waitForURL(FRONTEND + '/pedidos.php**', { timeout: 20000 });
  await page.locator('#pago-aviso', { hasText: 'Pago confirmado por el servidor' }).waitFor({ timeout: 20000 });
  await ev.captura(page, 'retiro_pagado', 'Pedido con Retiro pagado');
  const doc = ev.bd('bd_pedido_retiro', 'quesoysabor_orders', 'pedidos', oid(pedido.id))[0] || {};
  const s2 = ev.bd('bd_stock_manchego_despues', 'quesoysabor_inventory', 'productos', { _id: 'manchego-reserva' })[0].stock;
  ev.chequear('BD: pedido RETIRO PAGADO y stock descontado una vez', doc.estado === 'PAGADO' && doc.modalidad === 'RETIRO' && s2 === s0 - 1,
    `${doc.estado} ${doc.modalidad}; stock ${s0} -> ${s2}`);
  ev.bd('bd_perfil_pedro_despues', 'quesoysabor_clients', 'clientes', { _id: idPedro });
  ev.guardarLogs();
  const ord = ev.lineasDe('qys-orders').filter(l => /Complete su direccion|fuera del radio|-> 400/i.test(l));
  ev.nota(`Líneas de orders sobre los rechazos: ${ord.length}`);
}, { timeout: 300000 });

prueba('P39', async ({ browser, ev }) => {
  ev.nota('Viewport móvil 390x844 emulado en Chromium (isMobile, hasTouch); no equivale a un dispositivo físico.');
  await anularPagado({ browser, ev, viewport: MOVIL, movil: true });
  await anularPendiente({ browser, ev, viewport: MOVIL, movil: true });
  await avanceDespacho({ browser, ev, viewport: MOVIL, movil: true });
  await colaDespacho({ browser, ev, viewport: MOVIL, movil: true });
  ev.guardarLogs();
}, { viewport: MOVIL, timeout: 360000 });

prueba('P40', async ({ browser, ev }) => {
  ev.nota('Viewport tablet 768x1024 emulado en Chromium (isMobile, hasTouch); no equivale a un dispositivo físico.');
  await catalogoVisitante({ browser, ev, viewport: TABLET, movil: true });
  const compra = await compraCompleta({ browser, ev, viewport: TABLET, movil: true, pre: 'P01t_' });
  ev.guardarLogs();
  compra.verificarLogs();
}, { viewport: TABLET, timeout: 360000 });
