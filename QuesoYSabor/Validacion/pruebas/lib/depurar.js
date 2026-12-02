// Depuracion de todo lo que se escribe como evidencia: nunca deben quedar tokens, contrasenas,
// cookies, la firma del webhook, claves de servicio ni valores de Vault.
const { CUENTAS, NUEVAS } = require('./config');

const CLAVES_SENSIBLES = new Set(['password', 'password_hash', 'token_hash', 'access_token', 'refresh_token', 'token',
  'authorization', 'cookie', 'set-cookie', 'x-firma', 'firma', 'webhook_secret', 'clave', 'x-service-key',
  'x-vault-token', 'secret', 'uri']);

// Tokens de sesion que la suite obtuvo durante la corrida: se reemplazan literalmente donde aparezcan
const conocidos = new Set();
const CONTRASENAS = [...Object.values(CUENTAS), ...Object.values(NUEVAS)].map(c => c.password);

function registrarSecreto(valor) {
  if (valor && valor.length >= 8) conocidos.add(valor);
}

function depurarTexto(texto) {
  if (texto == null) return texto;
  let s = String(texto);
  for (const v of conocidos) s = s.split(v).join('[TOKEN DEPURADO]');
  for (const p of CONTRASENAS) s = s.split(p).join('[CONTRASEÑA DEPURADA]');
  // Solo valores con forma de token; asi no se tapan textos como "Bearer token requerido"
  s = s.replace(/Bearer\s+[A-Za-z0-9._~+/=-]{16,}/g, 'Bearer [DEPURADO]');
  s = s.replace(/\b[a-fA-F0-9]{64}\b/g, '[HEX64 DEPURADO]');
  s = s.replace(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+/g, '[JWT DEPURADO]');
  s = s.replace(/("?(?:access_token|password|x-firma|webhook_secret)"?\s*[:=]\s*)"[^"]*"/gi, '$1"[DEPURADO]"');
  return s;
}

function depurarValor(v) {
  if (Array.isArray(v)) return v.map(depurarValor);
  if (v && typeof v === 'object') {
    const out = {};
    for (const [k, x] of Object.entries(v)) {
      out[k] = CLAVES_SENSIBLES.has(k.toLowerCase()) ? '[DEPURADO]' : depurarValor(x);
    }
    return out;
  }
  return typeof v === 'string' ? depurarTexto(v) : v;
}

// Cuerpo de solicitud o respuesta: si es JSON se depura por clave, si no como texto; se recorta a `max` caracteres
function depurarCuerpo(texto, max = 600) {
  if (texto == null || texto === '') return texto;
  let salida;
  try {
    salida = JSON.stringify(depurarValor(JSON.parse(texto)));
  } catch (e) {
    salida = depurarTexto(texto);
  }
  return salida.length > max ? salida.slice(0, max) + `… [recortado, ${salida.length} caracteres]` : salida;
}

module.exports = { registrarSecreto, depurarTexto, depurarValor, depurarCuerpo };

// Autocomprobacion: node lib/depurar.js
if (require.main === module) {
  const assert = require('assert');
  registrarSecreto('abcDEF123tokenSecreto');
  assert(!depurarTexto('x abcDEF123tokenSecreto y').includes('tokenSecreto'));
  assert(!depurarTexto('Authorization: Bearer abcdefghij.klmnopqrstuv').includes('klmnop'));
  assert(depurarTexto('Bearer token requerido') === 'Bearer token requerido');
  assert(!depurarTexto('a'.repeat(64)).includes('aaaa'));
  assert(!depurarCuerpo('{"email":"x","password":"Ana12345"}').includes('Ana12345'));
  assert(!depurarCuerpo('{"access_token":"zzz","token_type":"bearer"}').includes('zzz'));
  assert(depurarCuerpo('{"id":"6b091711aea4091a9a3ef3f3"}').includes('6b091711aea4091a9a3ef3f3'));
  assert(!depurarTexto('clave Ana12345').includes('Ana12345'));
  console.log('depurar.js OK');
}
