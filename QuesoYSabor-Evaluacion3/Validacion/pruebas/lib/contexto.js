// Ficha de contexto de la ejecucion (globalSetup de Playwright): id, fecha y hora con zona, ejecutor, version,
// entorno, imagenes, navegador y viewports. Queda en evidencias/<RUN_ID>/contexto.json.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('@playwright/test');
const { RAIZ, RUN_ID, EVIDENCIAS, ESCRITORIO, MOVIL, TABLET, GATEWAY } = require('./config');
const { ejecutar } = require('./sistema');
const { horaLocal } = require('./evidencia');

module.exports = async function contexto() {
  if (!process.env.RUN_ID) throw new Error('Falta RUN_ID (por ejemplo $env:RUN_ID="RUN01")');
  const dir = path.join(EVIDENCIAS, RUN_ID);
  fs.mkdirSync(dir, { recursive: true });
  // La version del sistema se lee del archivo VERSION de la raiz; git es solo un dato secundario si existe
  const archivoVersion = path.join(RAIZ, 'VERSION');
  const versionSistema = fs.existsSync(archivoVersion) ? fs.readFileSync(archivoVersion, 'utf8').trim() : 'sin archivo VERSION';
  let git = () => '';
  try { if (ejecutar('git', ['-C', RAIZ, 'rev-parse', '--is-inside-work-tree']).codigo === 0) git = (...a) => ejecutar('git', ['-C', RAIZ, ...a]).stdout.trim(); } catch (e) { /* sin git */ }
  const cambios = git('status', '--porcelain').split('\n').filter(l => l && !l.includes('Validacion/'));
  const contenedores = ejecutar('docker', ['ps', '--filter', 'name=qys-', '--format', '{{.Names}}|{{.Image}}|{{.Status}}']).stdout.trim().split('\n')
    .filter(Boolean).map(l => {
      const [nombre, imagen, estado] = l.split('|');
      const id = ejecutar('docker', ['inspect', '--format', '{{.Image}}', nombre]).stdout.trim().slice(7, 19);
      return { nombre, imagen, imagen_id: id, estado };
    }).sort((a, b) => a.nombre.localeCompare(b.nombre));
  const navegador = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const version = navegador.version();
  await navegador.close();
  const so = ejecutar('powershell', ['-NoProfile', '-Command', '$o=Get-CimInstance Win32_OperatingSystem; "$($o.Caption) $($o.Version)"']).stdout.trim();
  let health = null;
  try { health = ejecutar('curl.exe', ['-s', '-k', GATEWAY + '/health']).stdout.trim(); } catch (e) { health = String(e.message); }

  const invocacion = {
    inicio: horaLocal(),
    zona_horaria: Intl.DateTimeFormat().resolvedOptions().timeZone + ` (UTC${horaLocal().slice(-6)})`,
    ejecutor: 'Suite Playwright automatizada, ejecutada en el equipo de trabajo',
    filtro: process.argv.slice(2).join(' ') || '(todas las pruebas)',
    version: versionSistema,
    cambios_sin_registrar_fuera_de_Validacion: cambios,
    entorno: {
      sistema: so || `${os.type()} ${os.release()}`,
      docker: ejecutar('docker', ['version', '--format', '{{.Server.Version}}']).stdout.trim(),
      compose: ejecutar('docker', ['compose', 'version', '--short']).stdout.trim(),
      node: process.version,
      playwright: require('@playwright/test/package.json').version,
      contenedores,
      health_gateway_al_inicio: health
    },
    navegador: `Chromium ${version} sin interfaz` + (process.env.CHROMIUM_PATH ? ` (CHROMIUM_PATH=${process.env.CHROMIUM_PATH})` : ' (instalado por Playwright)'),
    viewports: { escritorio: `${ESCRITORIO.width}x${ESCRITORIO.height}`, movil: `${MOVIL.width}x${MOVIL.height} emulado (isMobile, hasTouch) en P26 y P39`,
      tablet: `${TABLET.width}x${TABLET.height} emulado (isMobile, hasTouch) en P40` },
    condiciones: ['ignoreHTTPSErrors: el navegador de prueba no confía en la CA local del gateway y la pasarela']
  };
  const archivo = path.join(dir, 'contexto.json');
  const previo = fs.existsSync(archivo) ? JSON.parse(fs.readFileSync(archivo, 'utf8')) : { run: RUN_ID, invocaciones: [] };
  previo.invocaciones.push(invocacion);
  fs.writeFileSync(archivo, JSON.stringify(previo, null, 2), 'utf8');
};
