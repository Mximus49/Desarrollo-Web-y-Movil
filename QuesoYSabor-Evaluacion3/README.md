# Queso & Sabor

Sistema de ventas en línea de una quesería con tres locales (caso 31, basado en el Caso 19 del curso). El frontend responsivo (`FrontEnd`) se conecta a un backend de microservicios seguro (`BackEnd`). Todo corre en contenedores Docker con un solo comando.

Integrantes: Andrés Peña y Máximo Pérez.

| Carpeta | Contenido |
|---|---|
| `FrontEnd/` | Frontend: páginas PHP/HTML con Bootstrap y JavaScript que llama al API Gateway |
| `BackEnd/` | Backend: API Gateway, Auth Service, inventory, clients, orders, payments, analytics, GraphQL Gateway, notificaciones, pasarela simulada, scripts y el informe técnico de la Unidad 2 (`BackEnd/README.md`) |
| `Validacion/` | Expediente de la Evaluación 3: plan de pruebas, suite automatizada, ejecuciones, evidencias, incidencias, bitácora e informe |
| `Estudio/` | Material del curso y reglas del proyecto |

## 1. Requisitos

- Windows 10/11 con PowerShell.
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) abierto, con el estado **Engine running**.
- Anaconda (o cualquier Python 3.12), solo para generar los certificados y correr la prueba de humo.
- Node.js 18 o superior, solo para correr la suite de pruebas automatizadas.
- Chrome o Edge.

## 2. Instalación (una sola vez)

Abre una **Anaconda PowerShell Prompt** en la carpeta del repositorio:

```powershell
cd BackEnd
conda create -n quesoysabor python=3.12 -y
conda activate quesoysabor
pip install -r requirements.txt
python scripts\generar_certificados.py
```

Esto crea una autoridad certificadora local en `BackEnd\certs\` (no se sube al repositorio). Para que el navegador acepte las llamadas HTTPS al gateway y a la pasarela, importa esa CA como raíz de confianza de tu usuario y **reinicia el navegador**:

```powershell
certutil -user -addstore Root certs\ca.crt
```

Si algún día regeneras los certificados, vuelve a importar la CA.

## 3. Levantar, detener y restaurar

Desde `BackEnd`:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\iniciar_sistema.ps1
```

El script baja lo que hubiera, levanta los 15 contenedores, genera secretos nuevos en Vault, crea la base con los datos de prueba y espera hasta que el gateway vea los 7 servicios en OK. Tarda uno o dos minutos. Al terminar muestra:

| Qué | Dónde |
|---|---|
| Tienda (frontend) | http://localhost:8080 |
| API Gateway | https://localhost:8000 (estado en `/health`) |
| Pasarela de pagos simulada | https://localhost:8400 |
| Vault (gestor de secretos) | https://localhost:8200, método Token; el token cambia en cada arranque: `docker exec qys-vault printenv VAULT_DEV_ROOT_TOKEN_ID` |
| Correos enviados | `BackEnd\mensajeria\enviados\*.eml` |

- **Detener:** `.\scripts\detener_sistema.ps1`
- **Restaurar el estado inicial:** volver a correr `.\scripts\iniciar_sistema.ps1`. Vault y MongoDB guardan todo en memoria, así que cada arranque parte con los mismos datos de prueba y secretos nuevos.

Solo el frontend, el gateway, la pasarela y la interfaz de Vault publican puertos. El resto de los servicios, MongoDB y RabbitMQ viven en una red interna de Docker: el navegador no puede llamarlos directamente.

## 4. Cuentas de prueba

Son ficticias y solo existen en el ambiente local.

| Correo | Contraseña | Rol | Qué puede hacer |
|---|---|---|---|
| ana@quesoysabor.cl | Ana12345 | cliente | Comprar, pagar, ver y anular sus pedidos; tiene perfil completo en Providencia |
| pedro@quesoysabor.cl | Pedro12345 | cliente | Igual que Ana, pero sin perfil (sirve para probar el despacho sin dirección) |
| admin@quesoysabor.cl | Admin12345 | admin | Productos, stock, personal, clientes, despacho, caja y reportes |
| despacho@quesoysabor.cl | Despacho12345 | despacho | Cola de despacho, avanzar estados e imprimir órdenes |
| cajero@quesoysabor.cl | Cajero12345 | cajero | Caja del día y reenvío de boletas |
| dueno@quesoysabor.cl | Dueno12345 | dueño | Caja y reportes de ventas (solo lectura) |

## 5. Cómo usarlo, paso a paso

### Como cliente: comprar y pagar

1. Abre http://localhost:8080 y entra a **Catálogo**. Los productos, precios y ofertas vienen del inventario; los agotados no se pueden agregar.
2. **Iniciar sesión** con `ana@quesoysabor.cl` / `Ana12345` (o **Registrarse** con un correo nuevo; el correo debe tener un dominio real, por ejemplo `@correo.cl`).
3. Agrega productos con **Agregar al carro** y abre **Carrito**.
4. Elige **Despacho a domicilio** (usa la dirección de tu perfil; despacho gratis a Providencia, Ñuñoa, Las Condes y Santiago) o **Retiro en local** con el local que prefieras.
5. Aprieta **Pagar**. El servidor crea el pedido con sus propios precios, reserva el stock y te lleva a la **pasarela de pagos simulada**.
6. En la pasarela aprieta **Aprobar** (o **Rechazar** para probar un pago fallido). Vuelves solo a **Mis pedidos**.
7. En **Mis pedidos** el pedido aparece **Pagado** con su boleta (folio, neto e IVA). El correo con la boleta queda en `BackEnd\mensajeria\enviados`.
8. Desde **Mis pedidos** puedes **Ver detalle**, **Pagar** un pedido pendiente o **Anular** un pedido pendiente o pagado (el stock vuelve al inventario).
9. En **Mi perfil** puedes corregir RUT, teléfono y dirección de despacho.

### Como despacho

1. Inicia sesión con `despacho@quesoysabor.cl` y entra a **Despacho**.
2. Filtra por estado. Los pedidos pagados aparecen en orden de llegada, con cliente, destino e ítems.
3. Aprieta **Avanzar a…** para pasar por En preparación, En reparto (o Listo para retiro) y Entregado. No se puede saltar un estado.
4. **Imprimir órdenes** abre las órdenes en una ventana nueva, lista para imprimir con Ctrl+P.

### Como cajero o dueño

- **Caja:** muestra las ventas del día con su folio, el total recaudado y los reembolsos pendientes. El cajero puede **Reenviar boleta**.
- **Reportes** (dueño y admin): ventas por período, ventas por día, productos más vendidos y productos con poco stock (este panel usa el GraphQL Gateway).

### Como administrador

En **Administración**:
- crear, editar, dar de baja y reactivar productos, incluido el stock;
- crear usuarios del personal (despacho, cajero, dueño, admin) y desactivarlos;
- ver los clientes (RUT enmascarado) y registrar un cliente en el local.

## 6. Cómo probarlo

### Prueba de humo por API (1 minuto)

Recorre el flujo completo por el gateway y la pasarela: login de todos los roles, pedido con Idempotency-Key y su reintento, pago aprobado, aviso duplicado, monto alterado, correo de boleta, GraphQL, analítica, despacho, caja e impresión.

```powershell
conda activate quesoysabor
cd BackEnd
python scripts\prueba_humo.py
```

Debe terminar con `Todos los pasos OK`.

### Suite automatizada desde el frontend

Las 40 pruebas del plan (`Validacion/PLAN.md`) se ejecutan en un navegador real (Chromium), en escritorio y en móvil y tablet emulados. Cada prueba guarda sus evidencias: capturas, red depurada, logs filtrados por X-Request-Id y consultas a la base. Con el sistema recién levantado:

```powershell
cd Validacion\pruebas
npm install                          # una vez
npx playwright install chromium      # una vez, si no tienes un Chromium de Playwright
$env:RUN_ID = 'RUN07'                # id nuevo por ejecución
npx playwright test                  # las 40 pruebas, unos 4 minutos
npx playwright test -g "P01 "        # una sola prueba
node consolidar.js                   # actualiza resultados.json y el índice de evidencias
```

Las evidencias quedan en `Validacion\evidencias\<RUN_ID>\`. Antes de cada ejecución completa vuelve a correr `iniciar_sistema.ps1`, porque las pruebas cuentan con el estado inicial. Hay más detalles en [`Validacion/pruebas/README.md`](Validacion/pruebas/README.md).

### Revisar la evidencia a mano

- **Logs de cada contenedor:** `docker logs -f qys-gateway` (también `qys-auth`, `qys-orders`, `qys-inventory`, `qys-payments`, `qys-clients`, `qys-graphql`, `qys-notifications`, `qys-pasarela`, `qys-mongo`). Cada solicitud tiene un identificador entre corchetes que se repite en el gateway, el Auth Service y el backend; es el mismo `X-Request-Id` que aparece en la pestaña Red del navegador y como "Código de seguimiento" en los mensajes de error.
- **Base de datos:** `.\scripts\consultar_bd.ps1 quesoysabor_orders pedidos '{"estado":"PAGADO"}'` (también `quesoysabor_inventory productos`, `quesoysabor_payments pagos`, `quesoysabor_clients clientes`, `quesoysabor_notifications bandeja_salida`). Nunca muestra hashes de contraseñas ni de tokens.
- **Backend protegido:** `.\scripts\probar_acceso_directo.ps1` llama a inventory sin pasar por el gateway; debe responder 403.
- **Interfaz responsiva a mano:** el protocolo manual está en [`Validacion/PLAN.md`](Validacion/PLAN.md), sección 12 (DevTools, Ctrl+Shift+M, móvil 390x844 y tablet 768x1024).
- **Falla de un servicio:** `docker stop qys-inventory`, recarga el Catálogo o Mis pedidos (debe aparecer un aviso, no datos falsos) y luego `docker start qys-inventory`.

## 7. Validación de la Evaluación 3

La versión final (v3.0, archivo `VERSION`, protocolo v1.2) se validó en dos ejecuciones independientes, RUN05 y RUN06. Cada una aprobó las 40 pruebas, sin fallidas, bloqueadas ni no ejecutadas. Las ejecuciones anteriores encontraron cuatro defectos menores, que se corrigieron y se volvieron a validar. Los indicadores (100 % de cobertura del diseño, 100 % de ejecución y de aprobación, 80 % de logro demostrado), la matriz de trazabilidad, las conclusiones y las limitaciones están en el informe.

| Documento | Contenido |
|---|---|
| [`Validacion/PLAN.md`](Validacion/PLAN.md) | Línea base, inventario de flujos con riesgo, recorridos críticos, criterios de aceptación y fichas de prueba |
| [`Validacion/BITACORA.md`](Validacion/BITACORA.md) | Incrementos de integración con su commit |
| [`Validacion/EJECUCIONES.md`](Validacion/EJECUCIONES.md) | Registro de cada ejecución con su resultado |
| [`Validacion/evidencias/INDICE.md`](Validacion/evidencias/INDICE.md) | Índice del paquete de evidencias |
| [`Validacion/INCIDENCIAS.md`](Validacion/INCIDENCIAS.md) | Incidencias, correcciones y nueva validación |
| [`Validacion/INFORME.md`](Validacion/INFORME.md) | Informe: resultados, indicadores, matriz de trazabilidad, conclusiones y limitaciones |
| [`Validacion/arquitectura.dsl`](Validacion/arquitectura.dsl) | Diagrama de arquitectura en Structurizr DSL (modelo C4): contexto, contenedores, secretos y la compra paso a paso. Se ve pegándolo en https://structurizr.com/dsl |

## 8. Problemas frecuentes

| Síntoma | Solución |
|---|---|
| "No se pudo conectar con el API Gateway" en la tienda | El navegador no confía en la CA local: `certutil -user -addstore Root certs\ca.crt` y reinicia el navegador |
| `iniciar_sistema.ps1` dice "Faltan certificados" | Corre `python scripts\generar_certificados.py` en `BackEnd` |
| `docker` no responde | Abre Docker Desktop y espera a que diga Engine running |
| "Demasiados intentos" al iniciar sesión | El gateway permite 5 intentos por minuto por correo; espera un minuto |
| El registro dice que el correo no existe | La mensajería simulada rechaza dominios de ejemplo (`example.com`, `.test`) y buzones que empiezan con `noexiste`; usa otro correo |
| La pasarela advierte del certificado | Falta importar la CA (ver arriba) |
| Después de levantar un solo contenedor con `docker compose up` algo falla | Levanta siempre todo con `iniciar_sistema.ps1`: los secretos se generan para el conjunto completo |
