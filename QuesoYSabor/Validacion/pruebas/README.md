# Suite de validación (Playwright)

Implementa las fichas P01 a P40 de `Validacion/PLAN.md` (protocolo v1.2; P27 a P33 se agregaron en la v1.1 y P34 a P40 en la v1.2) recorriendo el frontend (http://localhost:8080) contra el sistema en Docker. Cada prueba deja sus evidencias en `Validacion/evidencias/<RUN_ID>/<Pxx>/` (capturas, red depurada, logs filtrados por `X-Request-Id`, consultas a MongoDB y `resultado.json`) y la ficha de la ejecución en `contexto.json`, con la versión del sistema leída del archivo `VERSION` de la raíz.

## Requisitos

- Sistema levantado desde cero: en `BackEnd`, `Set-ExecutionPolicy -Scope Process Bypass -Force; .\scripts\iniciar_sistema.ps1`.
- Node 24 y, una vez, `npm install` en esta carpeta (fija Playwright 1.65.1).
- Navegador, una de dos opciones:
  - un Chromium ya instalado, indicado con `CHROMIUM_PATH` (en el equipo del equipo de trabajo: `C:/Users/maximus_/AppData/Local/ms-playwright/chromium-1248/chrome-win64/chrome.exe`);
  - o, sin `CHROMIUM_PATH`, el que instala `npx playwright install chromium`.
- Condición del entorno: el navegador de prueba no confía en la CA local, por eso la suite usa `ignoreHTTPSErrors`.

## Cómo correrla (PowerShell, en esta carpeta)

```powershell
$env:CHROMIUM_PATH = 'C:/Users/maximus_/AppData/Local/ms-playwright/chromium-1248/chrome-win64/chrome.exe'  # opcional

# Una ejecución completa con su id (partir siempre de iniciar_sistema.ps1)
$env:RUN_ID = 'RUN01'; npx playwright test

# Una sola prueba (el espacio evita que P1 tome P10 a P19)
$env:RUN_ID = 'RUN03'; npx playwright test -g "P01 "

# Varias pruebas
$env:RUN_ID = 'RUN03'; npx playwright test -g "P0[1-6] |P26 "

# Consolidar: genera resultados.json, evidencias/INDICE.md y una tabla por ejecución
node consolidar.js
```

`RUN_ID` es obligatorio. Si la prueba ya existe en esa ejecución la suite se detiene, para no mezclar resultados: use un id nuevo. `EVIDENCIAS_DIR` permite mandar las evidencias a otra carpeta (corridas de desarrollo de la suite, que no son ejecuciones del protocolo).

## Notas

- Las pruebas corren en orden y una a la vez, porque comparten el sistema. Cada una prepara su propia precondición; las llamadas directas al gateway solo preparan datos o verifican y quedan en `*_api_suite.json`, separadas de la red del navegador. P03 y P15 son por API porque el plan las define así.
- El gateway admite 5 logins por minuto por correo: la suite reutiliza los tokens en memoria y espacia los logins. Los tokens nunca se escriben en disco.
- P24 detiene y vuelve a iniciar `qys-inventory` con `docker stop` y `docker start`; P31 hace lo mismo con `qys-orders` y P32 con `qys-graphql`; P33 usa `docker pause` y `docker unpause` sobre `qys-inventory` para provocar una respuesta demorada. Siempre se devuelve el contenedor a su estado, aunque la prueba falle.
- Los chequeos marcados "(verificación INCnn)" comprueban la corrección de una incidencia de `Validacion/INCIDENCIAS.md`; existen desde RUN03.
- P26 repite P01, P10 y P12 y P39 repite P07, P28, P09 y P29 con viewport 390x844 emulado; P40 repite P16 y P01 en tablet 768x1024 emulado (isMobile, hasTouch). El resto usa 1366x768.
- P34 detiene `qys-analytics`. P35 lee Vault dentro de los contenedores con su propio token y guarda solo códigos HTTP y nombres de ruta.
- El token raíz de Vault cambia en cada arranque; la suite lo usa dentro del contenedor de Vault (`VAULT_DEV_ROOT_TOKEN_ID`) y nunca lo escribe.
