// Configuracion de la suite. Chromium sin interfaz, una prueba a la vez y en el orden del archivo,
// porque todas comparten el mismo sistema en Docker.
// Navegador: si CHROMIUM_PATH apunta a un chrome.exe se usa ese; si no, el que instala `npx playwright install chromium`.
const path = require('path');
const { defineConfig } = require('@playwright/test');
const { EVIDENCIAS, RUN_ID, ESCRITORIO } = require('./lib/config');

const chromium = process.env.CHROMIUM_PATH;

module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 240000,
  reporter: [['list'], ['json', { outputFile: path.join(EVIDENCIAS, RUN_ID, 'reporte-playwright.json') }]],
  globalSetup: require.resolve('./lib/contexto.js'),
  use: {
    headless: true,
    // Condicion del entorno: el navegador de prueba no confia en la CA local (certs/ca.crt) del gateway y la pasarela
    ignoreHTTPSErrors: true,
    viewport: ESCRITORIO,
    locale: 'es-CL',
    timezoneId: 'America/Santiago',
    actionTimeout: 20000,
    launchOptions: chromium ? { executablePath: chromium } : {}
  }
});
