// Sesiones de las cuentas de prueba. El gateway permite 5 logins por minuto por correo e IP,
// asi que los tokens se reutilizan entre pruebas (solo en memoria) y los logins del mismo correo se espacian.
const { request } = require('@playwright/test');
const { FRONTEND, GATEWAY, ESCRITORIO } = require('./config');
const { registrarSecreto, depurarCuerpo } = require('./depurar');
const { horaLocal } = require('./evidencia');

const tokens = {};   // email -> { token, desde }
const logins = {};   // email -> [instantes de login]
const VIGENCIA_MS = 20 * 60 * 1000;  // las sesiones duran 30 minutos; se renuevan antes

async function esperarCupo(email) {
  const ahora = Date.now();
  const v = (logins[email] || []).filter(t => ahora - t < 61000);
  logins[email] = v;
  if (v.length >= 4) {
    const espera = 61000 - (ahora - v[0]);
    await new Promise(r => setTimeout(r, espera));
  }
  logins[email].push(Date.now());
}

function tokenVigente(email) {
  const t = tokens[email];
  return t && Date.now() - t.desde < VIGENCIA_MS ? t.token : null;
}

function guardarToken(email, token) {
  registrarSecreto(token);
  tokens[email] = { token, desde: Date.now() };
}

function olvidar(email) { delete tokens[email]; }

// Cliente HTTP de la suite para preparar datos o verificar. Cada llamada queda en ev.api (depurada).
async function clienteApi() {
  return request.newContext({ ignoreHTTPSErrors: true });
}

async function llamar(ev, proposito, metodo, url, { token, cuerpo, headers, form } = {}) {
  const ctx = await clienteApi();
  try {
    const h = { ...(headers || {}) };
    if (token) h.Authorization = `Bearer ${token}`;
    const r = await ctx.fetch(url.startsWith('http') ? url : GATEWAY + url, {
      method: metodo, headers: h, data: cuerpo, form, maxRedirects: 0
    });
    const texto = await r.text();
    let json = null;
    try { json = JSON.parse(texto); } catch (e) { json = null; }
    const rid = r.headers()['x-request-id'] || null;
    if (ev) {
      ev.registrarApi({
        hora: horaLocal(), proposito, metodo, url: url.startsWith('http') ? url : GATEWAY + url, status: r.status(),
        x_request_id: rid, solicitud: cuerpo ? depurarCuerpo(JSON.stringify(cuerpo)) : (form ? depurarCuerpo(JSON.stringify(form)) : undefined),
        idempotency_key: h['Idempotency-Key'], location: r.headers()['location'], respuesta: depurarCuerpo(texto)
      });
    }
    return { status: r.status(), json, texto, requestId: rid, headers: r.headers() };
  } finally {
    await ctx.dispose();
  }
}

async function tokenDe(ev, cuenta) {
  const vigente = tokenVigente(cuenta.email);
  if (vigente) return vigente;
  await esperarCupo(cuenta.email);
  const r = await llamar(ev, 'preparacion: sesion para llamadas de la suite', 'POST', '/api/auth/login',
    { cuerpo: { email: cuenta.email, password: cuenta.password } });
  if (r.status !== 200) throw new Error(`Login de ${cuenta.email} por API respondio ${r.status}: ${r.texto.slice(0, 200)}`);
  guardarToken(cuenta.email, r.json.access_token);
  return r.json.access_token;
}

// Login desde el modal del header, como lo haria la persona. Marca "Recordarme" para que el token quede
// en localStorage y se pueda reutilizar en las pruebas siguientes.
async function loginUI(page, cuenta) {
  await esperarCupo(cuenta.email);
  // Si la pagina ya abrio el modal (sesion expirada) se usa ese mismo
  if (!(await page.locator('#loginModal').isVisible())) await page.locator('#auth-invitado [data-bs-target="#loginModal"]').click();
  await page.locator('#loginModal').waitFor({ state: 'visible' });
  await page.fill('#login-email', cuenta.email);
  await page.fill('#login-password', cuenta.password);
  await page.check('#recordarme');
  await page.locator('#login-form button[type="submit"]').click();
}

async function esperarSaludo(page, cuenta) {
  await page.locator('#saludo', { hasText: `Hola, ${cuenta.nombre}` }).waitFor({ state: 'visible', timeout: 15000 });
  const token = await page.evaluate(() => localStorage.getItem('qys_token') || sessionStorage.getItem('qys_token'));
  if (token) guardarToken(cuenta.email, token);
}

// Abre un contexto de navegador con la sesion de la cuenta iniciada (reutilizando el token si sigue vigente)
// y deja la pagina en `inicio`. Si no hay cuenta, abre como visitante.
async function abrir(browser, ev, { cuenta = null, inicio = '/index.php', viewport = ESCRITORIO, movil = false, etiqueta } = {}) {
  const opciones = { viewport, ignoreHTTPSErrors: true, locale: 'es-CL', timezoneId: 'America/Santiago' };
  if (movil) Object.assign(opciones, { isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const vigente = cuenta && tokenVigente(cuenta.email);
  if (vigente) {
    opciones.storageState = { cookies: [], origins: [{ origin: FRONTEND, localStorage: [{ name: 'qys_token', value: vigente }] }] };
  }
  const context = await browser.newContext(opciones);
  ev.vigilar(context, etiqueta || (cuenta ? cuenta.email : 'visitante'));
  const page = await context.newPage();
  await page.goto(FRONTEND + (vigente ? inicio : '/index.php'));
  const usuario = await page.evaluate(() => QYS.listo);
  if (cuenta && (!usuario || usuario.email !== cuenta.email)) {
    // El login se hace en Inicio, que no recarga la pagina al entrar; despues se va a la pagina de la prueba
    olvidar(cuenta.email);
    if (!page.url().endsWith('/index.php')) await page.goto(FRONTEND + '/index.php');
    await loginUI(page, cuenta);
    await esperarSaludo(page, cuenta);
    if (inicio !== '/index.php') await page.goto(FRONTEND + inicio);
    await esperarSaludo(page, cuenta);
  } else if (cuenta) {
    await esperarSaludo(page, cuenta);
  } else if (inicio !== '/index.php' && page.url().endsWith('/index.php')) {
    await page.goto(FRONTEND + inicio);
  }
  return { context, page };
}

module.exports = { abrir, loginUI, esperarSaludo, tokenDe, olvidar, llamar, guardarToken, esperarCupo };
