// Ayudas de negocio para preparar precondiciones y verificar efectos.
// Las llamadas directas al gateway que hay aqui son preparacion o verificacion, nunca el recorrido probado.
const fs = require('fs');
const path = require('path');
const { PASARELA, ENVIADOS, FRONTEND } = require('./config');
const { llamar } = require('./sesion');
const sistema = require('./sistema');

const oid = id => ({ _id: { $oid: id } });

function idUsuario(email) {
  const u = sistema.consultar('quesoysabor_auth', 'usuarios', { email })[0];
  return u ? (u._id.$oid || String(u._id)) : null;
}

function stock(pid) {
  return sistema.consultar('quesoysabor_inventory', 'productos', { _id: pid })[0].stock;
}

async function esperar(fn, ms = 15000, paso = 500) {
  const fin = Date.now() + ms;
  let v;
  while (Date.now() < fin) {
    v = await fn();
    if (v) return v;
    await new Promise(r => setTimeout(r, paso));
  }
  return v;
}

async function crearPedido(ev, token, items, modalidad = 'RETIRO', extra = {}) {
  const cuerpo = { items, modalidad, ...extra };
  if (modalidad === 'RETIRO' && !cuerpo.local_retiro) cuerpo.local_retiro = 'Local Providencia';
  const r = await llamar(ev, 'preparacion: pedido de la precondicion', 'POST', '/api/orders', { token, cuerpo });
  if (r.status !== 201) throw new Error(`No se pudo crear el pedido de la precondicion: ${r.status} ${r.texto.slice(0, 200)}`);
  ev.ref(r.json.id);
  return r.json;
}

// Paga un pedido como lo haria el navegador en la pasarela, pero sin pantalla (solo para preparar datos)
async function pagarPorApi(ev, token, orderId, estado = 'APROBADO') {
  const p = await llamar(ev, 'preparacion: iniciar el pago', 'POST', '/api/payments', { token, cuerpo: { order_id: orderId } });
  if (p.status !== 201) throw new Error(`No se pudo iniciar el pago: ${p.status} ${p.texto.slice(0, 200)}`);
  ev.ref(p.json.payment_id);
  const volver = FRONTEND + '/pedidos.php';
  const r = await llamar(ev, 'preparacion: confirmar en la pasarela simulada', 'POST', PASARELA + '/confirmar', {
    form: { payment_id: p.json.payment_id, monto: String(p.json.monto), order_id: orderId, volver, estado }
  });
  if (r.status !== 303 || !String(r.headers.location || '').includes('pago=' + estado)) {
    throw new Error(`La pasarela no confirmo el pago de la precondicion: ${r.status} ${r.headers.location || r.texto.slice(0, 200)}`);
  }
  return p.json;
}

// Busca el correo que notifications dejo para un pedido (por su log) y devuelve el .eml
function correosDe(orderId, tipo, desde) {
  const lineas = sistema.logs('qys-notifications', desde)
    .filter(l => l.includes('[CORREO ENVIADO]') && l.includes(`${tipo} pedido ${orderId}`));
  return lineas.map(l => {
    const m = l.match(/message_id ([0-9a-f]{32})/);
    const ruta = m ? path.join(ENVIADOS, m[1] + '.eml') : null;
    return { linea: l, messageId: m && m[1], ruta, existe: !!ruta && fs.existsSync(ruta), contenido: ruta && fs.existsSync(ruta) ? fs.readFileSync(ruta, 'utf8') : null };
  });
}

function fechaUTC(d) { return new Date(d.$date || d).toISOString().slice(0, 10); }

module.exports = { oid, idUsuario, stock, esperar, crearPedido, pagarPorApi, correosDe, fechaUTC };
