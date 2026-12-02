# Plan de validación (Evaluación 3)

Protocolo **v1.0**, redactado el 27-11-2026 antes de ejecutar cualquier prueba de esta etapa. Si se modifica, el cambio se registra al final de este archivo con su motivo y las pruebas que deben repetirse. Versión vigente: **v1.3** (la v1.1 agregó P27 a P33, la v1.2 agregó CA19, CA20 y P34 a P40 y la v1.3 agrega el protocolo manual de interfaz responsiva, sección 12, sin cambiar pruebas). RUN01 y RUN02 se ejecutaron con la v1.0, RUN03 y RUN04 con la v1.1, RUN05 y RUN06 con la v1.2. Las versiones del sistema se identifican con un número (v1.0 a v3.0, ver sección 10), no con identificadores del control de versiones.

Identificadores: `RFn` requisito (los mismos de la Unidad 2), `Sn` servicio de la Unidad 2, `Fn` flujo, `RCn` recorrido crítico, `CAn` criterio de aceptación, `Pn` prueba, `RUNn` ejecución, `En` evidencia, `INCn` incidencia.

## 1. Línea base

| Campo | Valor |
|---|---|
| Caso | 31 Queso & Sabor (requisitos del Caso 19) |
| Integrantes | Andrés Peña y Máximo Pérez |
| Versión inicial | v1.0, línea base: frontend de la Evaluación 1 con usuarios e inventario integrados al backend de la Evaluación 2 |
| Frontend inicial | `FrontEnd` (antes `Solemne1`): catálogo, ofertas, login, registro, perfil y administración de productos conectados al API Gateway |
| Backend inicial | `BackEnd` (antes `Solemne2`): todos los servicios implementados. En Docker solo corrían gateway, auth, clients, inventory, mensajería, Vault, MongoDB y el frontend |

Estado de los flujos al inicio:

- **Integrados de punta a punta:** F01, F02, F03 (sin manejo de sesión expirada), F04 y F14.
- **Solo en backend, sin pantalla:** F05 a F13, F15 (crear y desactivar usuarios) y F16. Se probaban por API con Postman en modo Windows.
- **Problemas conocidos:** la pasarela de pagos solo existía como script, así que el navegador no podía completar un pago. Crear un pedido no estaba protegido contra el reintento: un doble clic podía crear dos pedidos y reservar stock dos veces. Las reservas de stock de pedidos que nunca se pagan no expiran. El navegador debe confiar en la CA local (`certs/ca.crt`).

## 2. Componentes y dependencias

| Componente | Tipo | Nota |
|---|---|---|
| API Gateway, Auth Service, inventory, clients, orders, payments, analytics, GraphQL Gateway, notificaciones | Real (propio) | Contenedores Docker |
| HashiCorp Vault (modo dev con TLS) | Real | Secretos generados al azar en cada arranque |
| MongoDB 8 | Real | Un usuario por servicio; datos en memoria del contenedor |
| RabbitMQ con STOMP | Real | Cola de avisos de pedidos |
| Pasarela de pagos | **Doble de prueba** | Servicio propio que imita al proveedor: firma el aviso con HMAC. Las conclusiones de pago se limitan a ese contrato simulado |
| Proveedor de correo (mensajería) | **Doble de prueba** | Valida correos con reglas fijas y guarda los correos como `.eml` |
| Analítica | Aplica | Se mantiene la decisión de la Unidad 2 (ADR 1): servicio separado sin base propia |
| gRPC | No aplica | Se mantiene el ADR 2 de la Unidad 2: pocas llamadas internas y pequeñas, sin streaming. No hay pruebas de gRPC |

## 3. Inventario de flujos

Criticidad: **Crítica** si un fallo afecta dinero, stock o datos personales de forma irreversible; **Alta** si bloquea una tarea principal de un rol; **Media** si hay alternativa; **Baja** si es de apoyo.

| ID | Requisito | Objetivo del usuario | Rol | Pantalla | Servicios | Protocolos | Datos afectados | Criticidad | Justificación de la criticidad | Estado inicial | Responsable | Dependencia externa | Criterio |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 | RF1, RF7 (S01) | Ver productos, precios y ofertas | Visitante | catalogo.php, Ofertas.php | gateway, inventory | HTTPS REST | Lectura de productos | Media | Media: lectura sin efecto en datos; si falla, el cliente no ve precios, pero no hay pérdida | Integrado | Andrés Peña | — | CA01 |
| F02 | RF4, RF5, RF11 (S04) | Crear una cuenta | Visitante | Modal de registro | gateway, auth, mensajería | HTTPS REST (gateway, auth y API de mensajería) | quesoysabor_auth.usuarios | Alta | Alta: sin cuenta no se puede comprar (RF4) | Integrado | Andrés Peña | Mensajería (doble) | CA02 |
| F03 | RF12 (S03, S05, S06) | Iniciar y cerrar sesión | Todos | Header | gateway, auth | HTTPS REST | quesoysabor_auth.sesiones | Alta | Alta: sin sesión ningún rol trabaja; un fallo de revocación expone datos | Integrado sin sesión expirada | Andrés Peña | — | CA03 |
| F04 | RF5 (S07, S08) | Ver y corregir datos de despacho | Cliente | perfil.php | gateway, auth, clients | HTTPS REST | quesoysabor_clients.clientes | Alta | Alta: sin dirección correcta no hay despacho; maneja RUT y teléfono | Integrado | Andrés Peña | — | CA04 |
| F05 | RF1, RF4 (S10) | Comprar lo que hay en el carrito | Cliente | Carrito.php | gateway, auth, orders, inventory, clients | HTTPS REST (gateway, orders, inventory, clients) | pedidos, stock | Crítica | Crítica: reserva stock y fija el monto; un error vende sin stock o duplica pedidos | Sin pantalla | Máximo Pérez | — | CA05, CA19 |
| F06 | Pago, RF2 (S16, S18) | Pagar el pedido | Cliente | Carrito.php, pasarela, pedidos.php | gateway, payments, orders, pasarela | HTTPS REST y webhook firmado con HMAC (pasarela al gateway) | pagos, pedidos | Crítica | Crítica: mueve dinero; un aviso falso o duplicado cambiaría el estado del pago | Sin pantalla | Máximo Pérez | Pasarela (doble) | CA06 |
| F07 | RF8 (S31) | Recibir la boleta por correo | Cliente | Correo | orders, RabbitMQ, notificaciones, mensajería | STOMP (RabbitMQ) y HTTPS REST a la API de mensajería | bandeja_salida | Alta | Alta: la boleta es la constancia de la venta (RF8) | Sin pantalla | Máximo Pérez | Mensajería (doble) | CA07 |
| F08 | RF1 (S11, S20) | Ver mis pedidos con su detalle | Cliente | pedidos.php | gateway, GraphQL, orders, inventory | HTTPS REST y GraphQL | Lectura | Alta | Alta: es donde el cliente confirma qué pagó; muestra datos personales | Sin pantalla | Máximo Pérez | — | CA08 |
| F09 | RF3 (S13) | Anular un pedido | Cliente | pedidos.php | gateway, orders, inventory | HTTPS REST y STOMP (aviso de anulación) | pedidos, stock | Crítica | Crítica: devuelve stock y deja reembolsos pendientes; un error pierde stock o dinero | Sin pantalla | Máximo Pérez | — | CA09 |
| F10 | RF2, RF13 (S14, S15) | Preparar y entregar pedidos en orden | Despacho | despacho.php | gateway, orders | HTTPS REST y STOMP (aviso de cambio de estado) | pedidos | Alta | Alta: bloquea la entrega; un salto de estado prepara pedidos sin pagar | Sin pantalla | Andrés Peña | — | CA10 |
| F11 | RF13 (S29) | Imprimir órdenes de despacho | Despacho | despacho.php | gateway, orders | HTTPS REST (documento HTML) | Lectura | Baja | Baja: apoyo a cocina; hay alternativa en la cola de despacho | Sin pantalla | Andrés Peña | — | CA11 |
| F12 | RF4, RF8 (S30, S31) | Revisar la caja del día y reenviar boletas | Cajero | caja.php | gateway, orders, notificaciones | HTTPS REST y STOMP (reenvío de boleta) | Lectura, correo | Media | Media: el cajero tiene alternativa en reportes; no cambia dinero | Sin pantalla | Andrés Peña | Mensajería (doble) | CA12 |
| F13 | RF9 (S19, S20) | Ver ventas por período y bajo stock | Dueño, admin | reportes.php | gateway, analytics, GraphQL, inventory | HTTPS REST y GraphQL | Lectura | Media | Media: decisión del dueño; no cambia datos | Sin pantalla | Andrés Peña | — | CA13 |
| F14 | RF7, RF10 (S21 a S24) | Administrar productos y stock | Admin | admin.php | gateway, inventory | HTTPS REST | productos | Alta | Alta: precios y stock erróneos afectan todas las ventas | Integrado | Andrés Peña | — | CA14 |
| F15 | RF10, RF12 (S25 a S27) | Crear y desactivar personal | Admin | admin.php | gateway, auth, mensajería | HTTPS REST (gateway, auth y API de mensajería) | usuarios, sesiones | Alta | Alta: un usuario desactivado que sigue entrando es un riesgo de acceso | Solo lista | Máximo Pérez | Mensajería (doble) | CA15 |
| F16 | RF6 (S09, S28) | Registrar un cliente en el local | Admin | admin.php | gateway, clients, auth | HTTPS REST | usuarios, clientes | Media | Media: el cliente también puede registrarse solo | Sin pantalla | Máximo Pérez | Mensajería (doble) | CA16 |
| F17 | RF12 (transversal) | Que nadie acceda a lo que no le corresponde | Todos | Todas | gateway, auth, servicios | HTTPS REST, GraphQL y lectura de Vault por HTTPS | Ninguno (no debe cambiar nada) | Crítica | Crítica: un acceso indebido expone datos personales o permite cambios | Parcial | Máximo Pérez | — | CA17, CA20 |
| F18 | Calidad (transversal) | Entender qué pasa si un servicio cae | Todos | Catálogo, mis pedidos, carrito | inventory, orders, GraphQL | HTTPS REST y GraphQL | Ninguno | Alta | Alta: un fallo mal informado lleva a pagar dos veces o a decisiones con datos falsos | No probado desde la interfaz | Máximo Pérez | — | CA18 |

## 4. Recorridos críticos

Cubren lectura, cambio persistente de estado y acceso protegido, e involucran inventory, orders, clients y payments.

| ID | Recorrido | Flujos | Por qué es crítico |
|---|---|---|---|
| RC1 | Compra completa: carrito, pedido, pago en la pasarela, pedido pagado con boleta visible en Mis pedidos y correo enviado | F05, F06, F07, F08 | Mueve dinero y stock; un fallo cobra mal, vende sin stock o deja al cliente sin comprobante |
| RC2 | Ciclo de vida del pedido: anular con devolución de stock y despacho hasta entregado | F09, F10 | Cambia estados que no deben retroceder ni saltarse; un fallo pierde stock o prepara pedidos sin pagar |
| RC3 | Acceso protegido a datos personales: perfil propio, recurso ajeno, rol sin permiso, sesión expirada y acceso directo al backend | F03, F04, F17 | Protege RUT, dirección y pedidos de cada cliente |

## 5. Criterios de aceptación

| ID | Criterio observable |
|---|---|
| CA01 | La pantalla muestra los productos activos que devuelve `GET /api/products` (mismos nombres y precio final). Un producto con stock 0 aparece como agotado. La respuesta no incluye el stock exacto |
| CA02 | Con datos válidos se crea la cuenta (201), queda en `quesoysabor_auth.usuarios` con contraseña en hash `pbkdf2$` y la sesión queda iniciada. Un correo que el proveedor declara inexistente se rechaza (422) sin crear nada |
| CA03 | El login correcto muestra el nombre en el header; el incorrecto muestra "Credenciales incorrectas" sin revelar si el correo existe. Tras cerrar sesión o con un token revocado, la siguiente operación protegida responde 401 y la interfaz pide iniciar sesión otra vez |
| CA04 | El perfil guardado se ve igual al recargar y en una sesión nueva, y coincide con `quesoysabor_clients.clientes`. Un RUT con dígito verificador malo se rechaza (422) y no cambia la base |
| CA05 | Al pagar el carrito se crea un pedido `PENDIENTE_PAGO` con el total calculado por el servidor y el stock de cada producto baja exactamente en la cantidad pedida. Repetir la solicitud con la misma Idempotency-Key devuelve el mismo pedido sin descontar stock otra vez. Pedir más que el stock disponible se rechaza (409) sin crear pedido |
| CA06 | Al aprobar en la pasarela, el pedido pasa a `PAGADO` con boleta (folio, neto e IVA) y el pago a `APROBADO`; la interfaz lo muestra tras volver de la pasarela. Si se rechaza, el pedido sigue `PENDIENTE_PAGO`. Un aviso duplicado no cambia nada la segunda vez. Un monto alterado se rechaza y el pedido sigue pendiente |
| CA07 | Tras el pago aparece un correo de boleta en `mensajeria/enviados` y un registro `ENVIADO` en `quesoysabor_notifications.bandeja_salida` |
| CA08 | Mis pedidos muestra los pedidos propios con estado, total y líneas que coinciden con orders, y datos de producto que vienen de inventory. Si inventory no responde, la pantalla avisa que hay datos incompletos. Una consulta que excede la profundidad permitida se rechaza. Un cliente no puede ver el campo stock |
| CA09 | Anular un pedido `PENDIENTE_PAGO` o `PAGADO` lo deja `ANULADO` con su motivo (y `reembolso_pendiente` si estaba pagado), y el stock vuelve a su valor anterior. Un pedido `EN_PREPARACION` no se puede anular (409) |
| CA10 | Despacho ve los pedidos pagados en orden de llegada y solo puede avanzar al siguiente estado (DESPACHO: EN_PREPARACION, EN_REPARTO, ENTREGADO). Saltarse un estado responde 409 y no cambia el pedido |
| CA11 | Imprimir órdenes abre un documento con los pedidos del estado elegido, en orden de llegada |
| CA12 | La caja del día lista la venta del pedido pagado con su folio y suma el total recaudado; reenviar la boleta genera otro correo |
| CA13 | Reportes muestra totales que coinciden con los pedidos pagados del período; desde mayor que hasta muestra un error; el panel de bajo stock lista los productos con stock menor o igual al límite |
| CA14 | Un cambio de stock o precio hecho en administración se ve en el catálogo público y en `quesoysabor_inventory.productos` |
| CA15 | Un usuario de personal creado por el admin puede iniciar sesión con su rol; al desactivarlo, su sesión deja de servir y no puede volver a entrar |
| CA16 | El cliente registrado en el local aparece en la lista de clientes con RUT enmascarado y puede iniciar sesión |
| CA17 | Sin sesión: 401. Rol sin permiso: 403 sin llegar al backend. Recurso ajeno: 404 sin datos. Llamada directa al backend sin la clave del gateway: 403. En ningún caso cambia la base |
| CA18 | Con una dependencia detenida, la interfaz muestra un mensaje comprensible (no una pantalla en blanco ni datos falsos) y al volver a levantarla el flujo funciona sin reiniciar el frontend |
| CA19 | (v1.2) El despacho solo se acepta dentro del radio: un pedido con Despacho de un perfil sin dirección o comuna, o con una comuna fuera del radio, se rechaza (400) con un mensaje que lleva al perfil, sin crear pedido ni descontar stock; el retiro en local sigue disponible para ese cliente |
| CA20 | (v1.2) Cada servicio lee de Vault solo sus rutas: con el token de un servicio, una ruta ajena responde 403 y una propia 200. La evidencia registra códigos HTTP y nombres de ruta, nunca valores de secretos |

## 6. Fichas de prueba

Todas las pruebas parten del estado inicial que deja `iniciar_sistema.ps1` (secretos nuevos, base vacía con los datos ficticios de `datos_prueba.py`). Esa es también la **restauración**: volver a correr el script. Cuentas: ana (cliente con perfil en Providencia), pedro (cliente sin perfil), admin, despacho, cajero y dueño (ver README).

Fuentes de evidencia: captura de pantalla (UI), solicitud y respuesta registradas por el navegador sin tokens (RED), log del contenedor filtrado por el `X-Request-Id` de esa solicitud (LOG) y consulta a MongoDB con `consultar_bd.ps1` (BD). La vinculación entre fuentes es el `X-Request-Id` y el id del pedido o pago.

| ID | Flujo | CA | Escenario | Precondiciones | Procedimiento | Resultado esperado | Verificación |
|---|---|---|---|---|---|---|---|
| P01 | F05, F06, F07, F08 (RC1) | CA05, CA06, CA07, CA08 | Éxito | ana con sesión; carrito vacío | Agregar 2 Chanco Ahumado; Carrito, modalidad Despacho, Pagar; en la pasarela Aprobar; volver a Mis pedidos | Pedido PAGADO con total 8.780 y boleta; stock de chanco-ahumado 35 a 33; pago APROBADO; correo de boleta | UI, RED, LOG (gateway, orders, inventory, payments, notificaciones), BD (pedidos, pagos, productos, bandeja_salida) |
| P02 | F05 (RC1) | CA05 | Rechazo | ana con sesión | Agregar 20 Azul Andino (stock 3) y pagar | 409 "Sin stock suficiente", mensaje en pantalla, sin pedido nuevo y stock sin cambio | UI, RED, BD |
| P03 | F05 (RC1) | CA05 | Límite: reintento | ana con sesión | Enviar dos veces la creación del pedido con la misma Idempotency-Key (doble clic simulado) | El mismo id de pedido las dos veces; stock descontado una sola vez | RED, LOG orders, BD |
| P04 | F06 (RC1) | CA06 | Rechazo | Pedido PENDIENTE_PAGO de ana | En la pasarela, Rechazar | Pedido sigue PENDIENTE_PAGO, pago RECHAZADO, la interfaz lo informa | UI, BD |
| P05 | F06 (RC1) | CA06 | Límite: aviso duplicado | Pedido PENDIENTE_PAGO de ana | En la pasarela, marcar "enviar el aviso dos veces" y Aprobar | Primer aviso procesado, segundo marcado duplicado; un solo folio de boleta | LOG payments y pasarela, BD |
| P06 | F06 (RC1) | CA06 | Rechazo: monto alterado | Pedido PENDIENTE_PAGO de ana | Abrir la URL de la pasarela con otro monto y Aprobar | Vuelve con pago=ERROR; pedido sigue PENDIENTE_PAGO | UI, LOG payments, BD |
| P07 | F09 (RC2) | CA09 | Éxito | Pedido PAGADO de ana | Mis pedidos, Anular con motivo | Pedido ANULADO con motivo y reembolso pendiente; stock devuelto | UI, RED, BD |
| P08 | F09 (RC2) | CA09 | Rechazo | Pedido EN_PREPARACION de ana | Intentar anular | 409 y mensaje; pedido sin cambio | UI, RED, BD |
| P09 | F10 (RC2) | CA10 | Éxito y rechazo | Pedido PAGADO con despacho | Como despacho: intentar pasar directo a ENTREGADO; después avanzar paso a paso | El salto responde 409; el avance llega a ENTREGADO en orden | UI, RED, LOG orders, BD |
| P10 | F04 (RC3) | CA04 | Éxito y persistencia | ana con sesión | Cambiar comuna y teléfono, guardar, recargar, cerrar sesión y volver a entrar | Los datos nuevos aparecen tras recargar y en la sesión nueva, iguales a la base | UI, RED, BD |
| P11 | F04 (RC3) | CA04 | Rechazo | ana con sesión | Guardar RUT 11111111-2 | 422 RUT inválido; base sin cambio | UI, RED, BD |
| P12 | F17 (RC3) | CA17 | Rol sin permiso | ana con sesión | Abrir admin.php a mano | 403 en las llamadas, mensaje en pantalla, log del gateway "no se enruta" y nada en inventory | UI, RED, LOG |
| P13 | F17, F08 (RC3) | CA17 | Recurso ajeno | Pedido de ana; pedro con sesión | pedro consulta el pedido de ana (REST y GraphQL resumenPedido) | 404 / "Pedido no encontrado" sin datos | RED, LOG orders |
| P14 | F03, F17 (RC3) | CA03, CA17 | Sesión expirada o revocada | ana con sesión | Revocar la sesión (logout en otra pestaña) y guardar el perfil | 401, aviso de sesión expirada, modal de login; base sin cambio | UI, RED, BD |
| P15 | F17 (RC3) | CA17 | Acceso directo al backend | Sistema levantado | `probar_acceso_directo.ps1` | 403 de inventory y línea de rechazo en su log | LOG |
| P16 | F01 | CA01 | Lectura | Visitante | Abrir Catálogo y Ofertas. Desde v1.2 además: buscar «chanco» con el buscador del header, revisar Destacados en Inicio y usar el formulario de Contacto | 8 productos y 4 ofertas iguales a la base; Especiado agotado. Desde v1.2: la búsqueda pide `/api/products?q=chanco` y muestra solo Chanco Ahumado; Destacados muestra 3 productos en oferta del inventario; Contacto arma un correo (mailto) y aclara que no se envía nada al servidor | UI, RED, BD |
| P17 | F02 | CA02 | Éxito y rechazo | Visitante | Registrar camila@correo.cl; luego intentar noexiste@correo.cl | Primera cuenta creada con hash; segunda rechazada 422 | UI, RED, BD |
| P18 | F14 | CA14 | Cambio persistente | admin con sesión | Subir el stock de Especiado de 0 a 10 | Catálogo lo muestra disponible; base con stock 10 | UI, RED, BD |
| P19 | F15 | CA15 | Éxito y revocación | admin con sesión | Crear un usuario despacho, iniciar sesión con él, desactivarlo y reintentar | Entra con su rol; tras desactivar su token deja de servir y el login responde 403 | UI, RED, BD |
| P20 | F16 | CA16 | Éxito | admin con sesión | Registrar un cliente en el local | Aparece con RUT enmascarado y puede iniciar sesión | UI, RED, BD |
| P21 | F12, F07 | CA12, CA07 | Lectura y aviso | Venta de P01 | Como cajero: ver la caja de hoy y reenviar la boleta | Venta con folio y total; nuevo correo | UI, RED, BD, archivos .eml |
| P22 | F13 | CA13 | Lectura y rechazo | Venta de P01 | Como dueño: reportes del día; luego desde > hasta | Totales iguales a los pedidos pagados; error 400 visible | UI, RED |
| P23 | F08 | CA08 | GraphQL: límites y campos | ana con sesión | Consulta que excede la profundidad; consulta del campo stock | Ambas rechazadas con error; datos permitidos sí llegan | RED, LOG graphql |
| P24 | F18 | CA18 | Fallo y recuperación | ana con sesión | Detener qys-inventory: abrir Catálogo y Mis pedidos; volver a levantarlo y recargar | Mensaje de inventario no disponible; Mis pedidos con aviso de datos incompletos; tras levantar, todo normal | UI, RED, LOG |
| P25 | F11 | CA11 | Lectura | Pedido PAGADO | Como despacho, Imprimir órdenes | Documento con los pedidos en orden de llegada | UI |
| P26 | Responsivo | CA05, CA04, CA17 | RC1 y RC3 en móvil | Viewport 390x844 emulado | Repetir P01, P10 y P12 | Mismo resultado que en escritorio | UI |
| P27 | F03 (RC3) | CA03 | Rechazo: credenciales incorrectas (v1.1) | Visitante | Iniciar sesión con ana@quesoysabor.cl y una contraseña equivocada; después con un correo que no existe (nadie@quesoysabor.cl) | 401 en ambos casos con el mismo mensaje "Credenciales incorrectas", que no revela si el correo existe; el header sigue sin sesión | UI, RED, LOG auth |
| P28 | F09 (RC2) | CA09 | Éxito: anular pedido pendiente (v1.1) | Pedido PENDIENTE_PAGO de ana | Mis pedidos, Anular con motivo | Pedido ANULADO con su motivo y sin reembolso pendiente; stock devuelto al valor anterior al pedido | UI, RED, BD |
| P29 | F10 (RC2) | CA10 | Lectura: cola en orden de llegada (v1.1) | Al menos tres pedidos PAGADO creados en momentos distintos | Como despacho, abrir Despacho con el filtro Pagados | Las tarjetas aparecen del pedido más antiguo al más nuevo, en el mismo orden que la base ordenada por fecha de creación | UI, RED, BD |
| P30 | F14 | CA14 | Cambio persistente de precio (v1.1) | admin con sesión | Cambiar el precio de Quesillo Fresco de 3.990 a 4.190 | Catálogo público muestra $4.190; base con precio 4190 | UI, RED, BD |
| P31 | F18, F05 (RC1) | CA18, CA05 | Fallo y recuperación de orders (v1.1) | ana con sesión y un producto en el carrito | Detener qys-orders y pagar el carrito; levantarlo, esperar que el gateway lo vea OK y pagar de nuevo hasta aprobar en la pasarela | Con orders detenido: mensaje comprensible, sin pedido nuevo y sin descuento de stock. Tras levantarlo: la compra termina con el pedido PAGADO y el stock baja una sola vez | UI, RED, LOG, BD |
| P32 | F18, F08 | CA18, CA08 | Fallo y recuperación de GraphQL (v1.1) | ana con sesión | Detener qys-graphql y abrir Mis pedidos; levantarlo y recargar | Mensaje comprensible sin pedidos falsos; tras levantarlo, la lista vuelve sin avisos | UI, RED, LOG |
| P33 | F18, F01 | CA18, CA01 | Respuesta demorada controlada (v1.1) | Visitante | `docker pause qys-inventory` y abrir Catálogo; `docker unpause` y recargar | El gateway corta por tiempo y la interfaz informa que el inventario no está disponible, sin productos falsos; se registra el tiempo de corte observado. Tras reanudar, el catálogo vuelve a mostrar los productos | UI, RED, LOG |
| P34 | F13, F18 | CA13, CA18 | Fallo y recuperación de analítica (v1.2) | dueño con sesión | Detener qys-analytics y abrir Reportes; levantarlo y recargar | Reportes muestra un mensaje comprensible con código de seguimiento en vez de totales; el panel GraphQL avisa datos incompletos y marca el histórico como no disponible mientras el bajo stock sí se muestra; tras levantarla, totales y panel sin avisos | UI, RED, LOG |
| P35 | F17 | CA20 | Aislamiento de secretos (v1.2) | Sistema levantado | Dentro de qys-payments, qys-orders y qys-inventory, leer `secret/quesoysabor/pasarela` con el token propio de cada contenedor; revisar el log de arranque del gateway | payments 200; orders e inventory 403; el gateway registra la lectura de sus claves desde Vault, sin valores. Se guardan solo códigos HTTP y nombres de ruta | LOG |
| P36 | F05, F17 | CA17, CA05 | Compra sin sesión (v1.2) | Visitante con un producto en el carrito | Abrir el carrito; enviar `POST /api/orders` sin token desde el navegador | El carrito no muestra Pagar sino un botón para iniciar sesión; la API responde 401; no se crea pedido ni cambia el stock | UI, RED, BD |
| P37 | F08, F10, F13 | CA08, CA10, CA13 | Estados vacíos (v1.2) | Visitante; despacho y dueño | Registrar una cuenta nueva y abrir Mis pedidos; como despacho elegir un estado sin pedidos; como dueño consultar un período sin ventas | Mis pedidos muestra que no hay pedidos; Despacho muestra "No hay pedidos en este estado."; Reportes muestra 0 pedidos, $0 y "Sin ventas en el rango." | UI, RED, BD |
| P38 | F05, F04 | CA19 | Radio de despacho (v1.2) | pedro con sesión, sin perfil, con un producto en el carrito | Pagar con Despacho; completar el perfil con comuna Maipú y pagar otra vez con Despacho; pagar con Retiro y aprobar en la pasarela | Primero 400 "Complete su direccion y comuna..." con enlace al perfil; luego 400 "La comuna esta fuera del radio de despacho" con enlace; en ambos casos sin pedido ni descuento de stock; con Retiro el pedido se crea y queda PAGADO | UI, RED, BD |
| P39 | Responsivo, F09, F10 (RC2) | CA09, CA10 | RC2 en móvil (v1.2) | Viewport 390x844 emulado | Repetir P07 y P28 (anular un pedido pagado y uno pendiente) y P09 y P29 (avance de despacho y cola en orden de llegada) | Mismo resultado que en escritorio | UI, RED, BD |
| P40 | Responsivo, F01, F05, F06 | CA01, CA05, CA06 | Tablet (v1.2) | Viewport 768x1024 emulado | Repetir P16 y P01 | Mismo resultado que en escritorio (en P01 el stock baja exactamente lo comprado) | UI, RED, BD |

## 7. Ejecución y repeticiones

- Las pruebas automatizadas se corren con Playwright (Chromium, sin interfaz) desde el frontend, con viewport de escritorio 1366x768, móvil 390x844 emulado (P26 y P39) y tablet 768x1024 emulado (P40).
- Los recorridos críticos (P01 a P15) se ejecutan en **dos ejecuciones independientes** (RUN01 y RUN02), cada una desde el estado inicial que deja `iniciar_sistema.ps1`. Con la v1.1, todas las fichas (P01 a P33) se ejecutan en RUN03 y RUN04, también independientes y desde el estado inicial. Con la v1.2, P01 a P40 en RUN05 y RUN06.
- Un resultado intermitente (aprobado en una ejecución y fallido en otra) se informa como fallido en la consolidación, y se reportan ambas ejecuciones.
- Clasificación: aprobada, fallida, bloqueada o no ejecutada. Un rechazo previsto cuenta como aprobado cuando el sistema rechaza correctamente.

## 8. Rendimiento

En esta etapa no se fija un objetivo de rendimiento nuevo. Si se corre `prueba_carga.py`, el umbral es el de la Unidad 2 (p95 menor a 1 segundo con 20 usuarios concurrentes sobre el catálogo), en el mismo equipo local, y la conclusión se limita a ese entorno.

## 9. Indicadores

- Cobertura del diseño = requisitos en alcance con criterio y prueba / requisitos en alcance.
- Ejecución del plan = pruebas distintas aprobadas o fallidas / pruebas planificadas (bloqueadas y no ejecutadas aparte).
- Aprobación observada = pruebas distintas aprobadas / pruebas distintas ejecutadas.
- Logro demostrado = requisitos con todos sus criterios cumplidos y evidenciados / requisitos en alcance.

## 10. Ficha del entorno y versiones

| Elemento | Versión o valor |
|---|---|
| Sistema operativo | Microsoft Windows 11 Pro 10.0.26300 |
| Docker Engine y Compose | Docker 29.9.2; Docker Compose 5.6.1 |
| Imágenes de terceros | `hashicorp/vault:2.1.1`, `mongo:8.0`, `rabbitmq:3.13-management`, `php:8.3-apache` (frontend) |
| Imágenes propias | `quesoysabor-python` (base `python:3.12-slim`, Python 3.12.16) y `quesoysabor-graphql` (base `node:22-slim`, Node 22.23.5); se construyen en cada arranque |
| Librerías Python (`BackEnd/requirements.txt`) | fastapi 0.162.0, uvicorn 0.54.0, httpx 0.28.1, pydantic 2.14.3, motor 3.7.1, pymongo 4.19.0, stomp.py 9.0.0, cryptography 50.0.2, psutil 7.2.2 |
| GraphQL Gateway (`BackEnd/graphql/package.json`) | apollo-server-express 3.13.0, express 4.21.2, graphql 15.10.1 |
| Suite de pruebas | Node 24.20.0 en el equipo; Playwright 1.65.1 (`Validacion/pruebas/package.json`) |
| Navegador | Chromium 156.0.8078.4 sin interfaz (variable `CHROMIUM_PATH` o el que instala `npx playwright install chromium`) |
| Viewports | escritorio 1366x768; móvil 390x844 emulado; tablet 768x1024 emulado |
| Datos y restauración | `BackEnd/scripts/iniciar_sistema.ps1`: Vault con secretos y token raíz nuevos, MongoDB vacío con `datos_prueba.py` |
| Versión del sistema | archivo `VERSION` en la raíz; la suite la copia en `contexto.json` de cada ejecución |

Versiones del sistema y tareas de registro (las tareas Tnn no cambian el sistema):

| Id | Contenido |
|---|---|
| v1.0 | Línea base: frontend de la Evaluación 1 con usuarios e inventario integrados al backend de la Evaluación 2 |
| T01 | Plan de validación, protocolo v1.0 |
| v2.0 | Incremento 1: backend completo en Docker, pasarela simulada e idempotencia de pedidos |
| v2.1 | Incremento 2: frontend con todos los flujos |
| v2.2 | Ícono de la pasarela |
| v2.3 | Suite de validación; versión evaluada en RUN01 y RUN02 |
| T02 | Registro de RUN01 y RUN02 |
| v2.4 | Corrección de INC01 |
| v2.5 | Corrección de INC02 |
| v2.6 | Corrección de INC03 |
| v2.7 | Corrección de INC04 |
| v2.8 | Protocolo v1.1 y suite; versión evaluada en RUN03 y RUN04 |
| T03 | Registro de RUN03 y RUN04 |
| T04 | README de uso e informe |
| v2.9 | Carpetas renombradas a FrontEnd y BackEnd, ajuste de rutas y rótulo neutral del ejecutor de la suite |
| v3.0 | Versión final: token raíz de Vault al azar, frontend sin elementos sin función, despacho decidido por el backend, protocolo v1.2 y suite; evaluada en RUN05 y RUN06 |
| T05 | Registro de RUN05, RUN06 y CARGA02 |
| T06 | Protocolo manual de interfaz responsiva (protocolo v1.3, solo documentación, sin cambios de código) |

## 11. Revisión del protocolo entre integrantes

| Versión | Fecha | Revisado por | Observaciones |
|---|---|---|---|
| v1.0 | 27-11-2026 | Andrés Peña y Máximo Pérez | Se acordaron los tres recorridos críticos y los criterios CA01 a CA18 |
| v1.1 | 27-11-2026 | Andrés Peña | Se detectaron criterios sin ficha tras RUN02; se agregan P27 a P33 |
| v1.2 | 28-11-2026 | Máximo Pérez | Revisión contra la rúbrica antes de la entrega; se agregan CA19, CA20 y P34 a P40 |

## 12. Protocolo manual de interfaz responsiva

Procedimiento para revisar a mano el frontend responsivo en el navegador, sin la suite. Complementa P26, P39 y P40, que comprueban lo mismo de forma automatizada. Usa la emulación del navegador, que no equivale a probar en un dispositivo físico (ver las limitaciones del informe). Se agregó en el protocolo v1.3 y **no se ejecutó en RUN05 ni RUN06**: si se ejecuta, se registra como una ejecución nueva (por ejemplo RUNM01) en `EJECUCIONES.md`, con sus capturas en `evidencias/RUNM01/`.

**Preparación**

1. Sistema recién levantado con `.\scripts\iniciar_sistema.ps1` (estado inicial conocido; también es la restauración).
2. Chrome o Edge en http://localhost:8080, con la CA local importada.
3. F12 y luego Ctrl+Shift+M para abrir la barra de dispositivos. Tamaños: escritorio 1366x768 (modo Responsive), móvil 390x844 (iPhone 12 Pro) y tablet 768x1024 (iPad Mini). Recargar la página después de cambiar de tamaño.
4. Pestaña Red abierta con Conservar registro, para confirmar que en todos los tamaños las llamadas van al mismo gateway (`https://localhost:8000`).

**Controles generales**, en cada pantalla y cada tamaño:

| ID | Control |
|---|---|
| G1 | La página no se desplaza en horizontal; las tablas anchas se desplazan dentro de su propio recuadro |
| G2 | El menú y el enlace al Carrito se ven completos; en móvil el menú se acomoda en varias filas y el contenido pasa a una columna |
| G3 | Los textos se leen sin zoom y los botones se pueden tocar sin tapar otros elementos |
| G4 | Los mensajes de éxito, de error y el "Código de seguimiento" se leen completos |
| G5 | Las ventanas de inicio de sesión y registro caben en la pantalla y se pueden cerrar |

**Pasos**, repetidos en móvil y tablet (y en escritorio como referencia):

| Paso | Cuenta | Acción | Resultado esperado | Ficha automatizada |
|---|---|---|---|---|
| M1 | Visitante | Abrir Inicio y Catálogo; buscar «chanco» | 8 productos; la búsqueda muestra solo Chanco Ahumado; Especiado aparece agotado y no se puede agregar | P16, P40 |
| M2 | Visitante | Iniciar sesión dejando la contraseña vacía | El formulario marca el campo obligatorio y no envía nada al gateway | — |
| M3 | ana | Agregar 2 Chanco Ahumado, Carrito con Despacho, Pagar y Aprobar en la pasarela | La pasarela y Mis pedidos se ven completas; pedido Pagado con boleta por $8.780 | P01, P26, P40 |
| M4 | ana | Carrito con 20 Azul Andino y Pagar | Mensaje "Sin stock suficiente" visible y sin pedido nuevo | P02 |
| M5 | ana | Mi perfil: guardar RUT 11111111-2 | Mensaje de RUT inválido visible junto al formulario | P11 |
| M6 | ana | Mis pedidos: Anular el pedido de M3 | Pedido Anulado; el botón y el motivo se pueden usar en pantalla chica | P07, P39 |
| M7 | ana | Abrir `admin.php` a mano | Solo el aviso de permiso con su código de seguimiento, sin formularios ni tablas | P12, P26 |
| M8 | despacho | Despacho: avanzar un pedido pagado un estado | La cola y el botón Avanzar se usan sin desplazamiento horizontal de la página | P09, P39 |
| M9 | cajero y dueño | Abrir Caja y Reportes | Las tablas se desplazan dentro de su recuadro; los totales se leen completos | P21, P22 |

**Registro.** Por cada tamaño: fecha, hora con zona horaria, ejecutor, navegador y versión, viewport, versión del sistema (archivo `VERSION`), resultado de cada paso y de G1 a G5 (aprobado, fallido, bloqueado o no ejecutado, con motivo en los tres últimos) y el nombre de la captura de cada paso (`E-RUNM01-M3-movil.png`, por ejemplo). Un fallo se registra como incidencia en `INCIDENCIAS.md`.

## Cambios al protocolo

| Versión | Fecha | Cambio | Motivo | Pruebas a repetir |
|---|---|---|---|---|
| v1.0 | 27-11-2026 | Versión inicial | — | — |
| v1.1 | 27-11-2026 | Se agregan las fichas P27 a P33. No cambia ningún criterio ni ficha existente | Cobertura incompleta detectada en RUN01/RUN02: partes de CA03, CA09, CA10, CA14 y CA18 no tenían escenario (ver EJECUCIONES.md) | Todas (P01 a P33), en RUN03 y RUN04 |
| v1.2 | 28-11-2026 | Se agregan los criterios CA19 (despacho solo dentro del radio) y CA20 (aislamiento de secretos) y las fichas P34 a P40; P16 suma la búsqueda, los Destacados y el formulario de Contacto. Columnas Responsable, Protocolos y justificación de la criticidad en el inventario; secciones 10 y 11. No cambia ningún criterio existente | Brechas de cobertura detectadas al revisar RUN03/RUN04: analítica caída, aislamiento de secretos, compra sin sesión, estados vacíos, radio de despacho, RC2 en móvil y tablet; y elementos del frontend sin función | Todas (P01 a P40), en RUN05 y RUN06 |
| v1.3 | 29-11-2026 | Se agrega la sección 12, protocolo manual de interfaz responsiva. No cambia criterios, fichas ni la suite | La rúbrica pide entregar un protocolo manual de interfaz responsiva y solo existía la verificación automatizada (P26, P39, P40) | Ninguna automatizada. El protocolo manual no se ejecutó en RUN05 ni RUN06 y no respalda sus resultados |
