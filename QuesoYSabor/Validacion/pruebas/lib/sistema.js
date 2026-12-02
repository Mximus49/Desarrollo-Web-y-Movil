// Acceso al sistema en Docker desde la suite: logs de contenedores, detener o iniciar uno,
// y consultas a MongoDB equivalentes a BackEnd/scripts/consultar_bd.ps1 (sin hashes).
const { spawnSync } = require('child_process');

function ejecutar(cmd, args, opciones = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...opciones });
  if (r.error) throw r.error;
  return { codigo: r.status, salida: (r.stdout || '') + (r.stderr || ''), stdout: r.stdout || '', stderr: r.stderr || '' };
}

// Lineas del log de un contenedor desde un instante (Date)
function logs(contenedor, desde) {
  const r = ejecutar('docker', ['logs', '--since', desde.toISOString(), contenedor]);
  return r.salida.split(/\r?\n/).filter(Boolean);
}

function docker(...args) {
  const r = ejecutar('docker', args);
  if (r.codigo !== 0) throw new Error(`docker ${args.join(' ')} fallo: ${r.salida}`);
  return r.salida.trim();
}

// La clave del administrador de MongoDB se lee de Vault en el momento y solo vive en memoria
let claveMongo = null;
function clave() {
  if (claveMongo) return claveMongo;
  // El token raiz de Vault es distinto en cada arranque y solo existe dentro del contenedor de Vault
  const r = ejecutar('docker', ['exec', '-e', 'VAULT_ADDR=https://127.0.0.1:8200', '-e', 'VAULT_SKIP_VERIFY=1', 'qys-vault',
    'sh', '-c', 'VAULT_TOKEN=$VAULT_DEV_ROOT_TOKEN_ID vault kv get -field=clave secret/quesoysabor/mongo-admin']);
  if (r.codigo !== 0 || !r.stdout.trim()) throw new Error('No se pudo leer la clave de MongoDB desde Vault');
  claveMongo = r.stdout.trim();
  return claveMongo;
}

function olvidarClave() { claveMongo = null; }

// Intenta leer una ruta de Vault con el token propio del contenedor (el de /run/qys/token) y devuelve
// solo el codigo HTTP; el valor del secreto nunca sale del contenedor
function codigoLecturaVault(contenedor, ruta) {
  if (!/^qys-[a-z]+$/.test(contenedor) || !/^[a-z/-]+$/.test(ruta)) throw new Error('Contenedor o ruta invalida');
  const py = 'import httpx, os; t = open("/run/qys/token").read().strip(); ' +
    `r = httpx.get(os.environ["VAULT_ADDR"] + "/v1/secret/data/quesoysabor/${ruta}", headers={"X-Vault-Token": t}, verify="/tmp/confianza.pem"); ` +
    'print(r.status_code)';
  const r = ejecutar('docker', ['exec', contenedor, 'python', '-c', py]);
  const codigo = Number((r.stdout.trim().split(/\s+/).pop()) || NaN);
  if (r.codigo !== 0 || Number.isNaN(codigo)) throw new Error(`No se pudo consultar Vault desde ${contenedor}: ${r.stderr.slice(-200)}`);
  return codigo;
}

function mongosh(js) {
  const r = ejecutar('docker', ['exec', '-e', `QYS_CLAVE=${clave()}`, 'qys-mongo', 'mongosh', '--quiet', '--eval',
    "db.getSiblingDB('admin').auth('admin', process.env.QYS_CLAVE);" + js]);
  if (r.codigo !== 0) throw new Error('mongosh fallo: ' + r.salida.slice(0, 500));
  return r.stdout.trim();
}

// Devuelve los documentos (EJSON relajado) de base.coleccion que cumplen el filtro, sin password_hash ni token_hash
function consultar(base, coleccion, filtro = {}, { orden = null, limite = 0 } = {}) {
  if (!/^\w+$/.test(base) || !/^\w+$/.test(coleccion)) throw new Error('Nombre de base o coleccion invalido');
  const f64 = Buffer.from(JSON.stringify(filtro)).toString('base64');
  const o64 = Buffer.from(JSON.stringify(orden || {})).toString('base64');
  const js = `const f = EJSON.parse(Buffer.from('${f64}', 'base64').toString('utf8'));` +
    `const o = EJSON.parse(Buffer.from('${o64}', 'base64').toString('utf8'));` +
    `const docs = db.getSiblingDB('${base}').getCollection('${coleccion}').find(f, {password_hash: 0, token_hash: 0})` +
    `.sort(o).limit(${Number(limite) || 0}).toArray();` +
    `print(EJSON.stringify(docs, {relaxed: true}));`;
  return JSON.parse(mongosh(js));
}

// Solo dice si el hash de la contrasena tiene el formato pbkdf2$, sin sacar el hash de la base
function formatoHash(email) {
  const e64 = Buffer.from(email).toString('base64');
  const js = `const u = db.getSiblingDB('quesoysabor_auth').usuarios.findOne({email: Buffer.from('${e64}', 'base64').toString('utf8')});` +
    `print(JSON.stringify(u ? {email: u.email, roles: u.roles, activo: u.activo, hash_pbkdf2: String(u.password_hash || '').startsWith('pbkdf2$'), ` +
    `hash_distinto_de_texto_plano: !!u.password_hash && !String(u.password_hash).includes('@')} : null));`;
  return JSON.parse(mongosh(js));
}

// Cantidad de sesiones vigentes de un usuario (sin mostrar token_hash)
function sesionesDe(userId) {
  const u64 = Buffer.from(userId).toString('base64');
  return Number(mongosh(`print(db.getSiblingDB('quesoysabor_auth').sesiones.countDocuments({user_id: Buffer.from('${u64}', 'base64').toString('utf8')}));`));
}

module.exports = { ejecutar, logs, docker, consultar, formatoHash, sesionesDe, olvidarClave, codigoLecturaVault };
