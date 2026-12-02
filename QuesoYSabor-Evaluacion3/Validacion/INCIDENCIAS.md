# Registro de incidencias (Evaluación 3)

## Estado

| Id | Origen | Prioridad | Corrección | Nueva ejecución | Regresión | Estado final |
|---|---|---|---|---|---|---|
| INC01 | RUN01/P22, E-RUN01-P22-4 y -5 | Baja | v2.4 | RUN03/P22: aprobada (E-RUN03-P22-4 y -5) | RUN03 y RUN04 (v2.8, P01 a P33): 33 de 33 en cada una; RUN05 y RUN06 (v3.0, P01 a P40): 40 de 40 en cada una, con las mismas verificaciones | Cerrada |
| INC02 | RUN01/P24, E-RUN01-P24-2 | Baja | v2.5 | RUN03/P24: aprobada (E-RUN03-P24-2 y -6) | ídem | Cerrada |
| INC03 | RUN01/P12, E-RUN01-P12-1 (y P26, E-RUN01-P26-20) | Baja | v2.6 | RUN03/P12 y P26: aprobadas (E-RUN03-P12-1 a -4, E-RUN03-P26-20 a -23) | ídem | Cerrada |
| INC04 | RUN01/P13, E-RUN01-P13-4 | Baja | v2.7 | RUN03/P13, P23 y P24: aprobadas (E-RUN03-P13-4, E-RUN03-P23-3, E-RUN03-P24-6) | ídem | Cerrada |

En la versión final v3.0 (RUN05 y RUN06, protocolo v1.2) **no hubo incidencias nuevas**: las 40 pruebas se aprobaron en las dos ejecuciones y los 13 chequeos de verificación de INC01 a INC04 se siguen cumpliendo. Las versiones del sistema (v1.0 a v3.0) se describen en `PLAN.md`, sección 10.

Historia: en RUN01 y RUN02 (versión v2.3, protocolo v1.0) las 26 pruebas se aprobaron y en ese momento se anotaron cuatro observaciones (OBS1 a OBS4) que no hacían fallar ningún criterio. En la revisión del equipo se decidió tratarlas como defectos reales de baja prioridad: pasan a ser INC01 a INC04 con el mismo origen. No se reescribieron los resultados de RUN01 y RUN02: siguen aprobadas, porque los criterios de esas fichas se cumplieron; las incidencias son sobre comportamientos que esos criterios no exigían. La corrección se valida con chequeos marcados "(verificación INCnn)" que la suite agrega desde RUN03.

Prioridad: las cuatro son **baja** con la escala del plan. Ninguna afecta dinero, stock ni datos personales, ninguna bloquea una tarea y en todas había una alternativa o el backend ya protegía lo importante.

## INC01: reportes no muestra el error del backend con un rango de fechas inválido

- **Origen:** RUN01/P22 (también RUN02/P22). Evidencias E-RUN01-P22-4 (pantalla) y E-RUN01-P22-5 (red: ninguna llamada a `/api/analytics` en ese paso); el 400 solo se vio con la llamada directa de verificación E-RUN01-P22-6.
- **Síntoma:** con desde 2026-12-31 y hasta 2026-11-01, Reportes muestra "La fecha desde no puede ser posterior a la fecha hasta." sin consultar al backend. El 400 de analytics y su código de seguimiento no llegan a la pantalla.
- **Impacto:** bajo. La persona ve un error y no obtiene datos falsos, pero la regla vive en dos lugares y la interfaz no muestra la decisión del servidor ni un código para buscar en los logs. La ficha P22 esperaba "error 400 visible".
- **Pasos:** entrar como dueño, abrir Reportes, poner desde mayor que hasta y apretar Consultar.
- **Esperado:** se llama a `GET /api/analytics/ventas`, responde 400 y la pantalla muestra ese error con su código de seguimiento. **Observado:** bloqueo local, sin solicitud.
- **Causa confirmada:** `Solemne1/reportes.js`, función `cargarVentas`, tenía `if (desde && hasta && desde > hasta) { aviso(...); return; }` antes de llamar al gateway.
- **Corrección:** versión v2.4, se quita el bloqueo; el error del servidor pasa por `QYS.api`, que agrega el código de seguimiento como en el resto de la aplicación.
- **Verificación:** P22 ahora espera la respuesta 400 de la propia pantalla y el texto "La fecha desde es mayor que hasta Código de seguimiento: <X-Request-Id>". Resultado: se cumplió en RUN03 ("La fecha desde es mayor que hasta Código de seguimiento: 4ab205d36bb6", E-RUN03-P22-4 y -5) y en RUN04 (rid 2741518299cd, E-RUN04-P22-4 y -5).

## INC02: el aviso de datos incompletos repite el mismo mensaje

- **Origen:** RUN01/P24 (también RUN02/P24). Evidencia E-RUN01-P24-2 y la nota de `RUN01/P24/resultado.json`: "inventory no disponible" nueve veces seguidas.
- **Síntoma:** con inventory detenido, Mis pedidos dice "Datos incompletos: parte de la información no se pudo cargar (inventory no disponible; inventory no disponible; ...)".
- **Impacto:** bajo, de legibilidad. El aviso no presentaba los datos como completos (CA08 y CA18 se cumplían), pero un mensaje repetido nueve veces se lee como una falla mayor y esconde mensajes distintos si los hay.
- **Pasos:** `docker stop qys-inventory`, entrar como ana y abrir Mis pedidos.
- **Esperado:** cada mensaje distinto una sola vez. **Observado:** un mensaje por cada línea de pedido afectada.
- **Causa confirmada:** GraphQL devuelve un error por cada campo que falla; con inventory caído falla `Linea.producto` en cada línea (`Solemne2/graphql/server.js`, todas comparten la misma llamada a inventory). En el frontend, `avisoIncompleto` y `verDetalle` de `Solemne1/pedidos.js` y `cargarPanel` de `Solemne1/reportes.js` unían todos los `message` sin quitar repetidos.
- **Corrección:** versión v2.5, `mensajesGraphql` de `Solemne1/api.js` deja cada mensaje distinto una vez y se expone como `QYS.mensajes`; lo usan Mis pedidos, su detalle y el panel de reportes.
- **Verificación:** P24 revisa que los mensajes dentro del aviso no se repitan. Resultado: se cumplió en RUN03 y RUN04: el aviso dice "(inventory no disponible)" una sola vez aunque GraphQL devolvió 9 errores (E-RUN03-P24-2, E-RUN04-P24-2).

## INC03: páginas por rol muestran formularios y tablas vacías cuando el gateway responde 403

- **Origen:** RUN01/P12, evidencia E-RUN01-P12-1, y su repetición móvil RUN01/P26, E-RUN01-P26-20 (igual en RUN02).
- **Síntoma:** ana (cliente) abre `admin.php` a mano: aparece el aviso "Su rol no tiene permiso", pero también los formularios de producto, usuario y cliente y las cabeceras de tabla vacías. Lo mismo pasaba en despacho, caja y reportes.
- **Impacto:** bajo. No se mostraban datos ni se podía operar (cada llamada recibe 403 del gateway y nada llega a inventory), pero la pantalla sugiere que hay algo que hacer y confunde al usuario.
- **Pasos:** entrar como ana y abrir `admin.php`, `despacho.php`, `caja.php` o `reportes.php` escribiendo la dirección.
- **Esperado:** solo el título y el aviso. **Observado:** el aviso más el HTML fijo de la página.
- **Causa confirmada:** el HTML de esas páginas está en el PHP y es visible desde el inicio; ante un 403, `admin.js`, `despacho.js`, `caja.js` y `reportes.js` solo llenaban el aviso y salían, sin ocultar el resto de `<main>`.
- **Corrección:** versión v2.6, función `QYS.soloAviso` en `Solemne1/api.js` que oculta todo lo de `<main>` salvo el título y el aviso; las cuatro páginas la llaman cuando reciben 403. La autorización sigue siendo del gateway.
- **Verificación:** P12 (y P26 en móvil) cuentan los formularios, tablas, botones y campos visibles en `<main>` de las cuatro páginas con la cuenta de ana; deben ser 0. Resultado: se cumplió en RUN03 y RUN04: 0 controles visibles en las cuatro páginas, en escritorio y en móvil (E-RUN03-P12-1 a -4, E-RUN03-P26-20 a -23 y las mismas de RUN04).

## INC04: GraphQL responde INTERNAL_SERVER_ERROR para un pedido ajeno

- **Origen:** RUN01/P13, evidencia E-RUN01-P13-4 (red: `"extensions":{"code":"INTERNAL_SERVER_ERROR"}` en la respuesta a `resumenPedido` de un pedido de otra persona); igual en RUN02.
- **Síntoma:** todos los errores de GraphQL salen con el código `INTERNAL_SERVER_ERROR`, tanto el pedido no encontrado o ajeno como el campo `stock` no autorizado y la caída de un subsistema.
- **Impacto:** bajo. No se filtraban datos (CA17 se cumplía), pero el código hace creer que el servidor falló cuando en realidad negó el acceso o le faltó una dependencia, y no permite a un cliente distinguir los casos.
- **Pasos:** como pedro, consultar `resumenPedido` con el id de un pedido de ana.
- **Esperado:** `NOT_FOUND` sin datos. **Observado:** `INTERNAL_SERVER_ERROR`.
- **Causa confirmada:** `Solemne2/graphql/server.js` lanzaba `GraphQLError` sin `extensions.code`, y Apollo Server 3 asigna `INTERNAL_SERVER_ERROR` por defecto a los errores sin código.
- **Corrección:** versión v2.7, `ApolloError` con código: `NOT_FOUND` para pedido no encontrado o ajeno (el mismo mensaje en ambos casos, sin revelar cuál), `FORBIDDEN` para `panelAdmin` y `stock` sin el rol y para un 403 de un subsistema, y `SERVICE_UNAVAILABLE` cuando orders, inventory o analytics no responden o responden con error. El frontend solo muestra los mensajes, no dependía del código, así que no hubo que ajustarlo.
- **Verificación:** P13 espera `NOT_FOUND`, P23 `FORBIDDEN` en el campo stock y P24 `SERVICE_UNAVAILABLE` con inventory caído. Resultado: se cumplió en RUN03 y RUN04: NOT_FOUND en P13, FORBIDDEN en P23 y SERVICE_UNAVAILABLE en los 9 errores de P24 (E-RUN03-P13-4, E-RUN03-P23-3, E-RUN03-P24-6 y las mismas de RUN04); el pedido ajeno sigue sin devolver datos.

## Versión final v3.0: búsqueda de fallos y hallazgos de preparación

Además de repetir todas las pruebas anteriores, la v1.2 agregó escenarios pensados para encontrar fallos: analítica detenida (P34), lectura de secretos ajenos en Vault (P35), compra sin sesión (P36), estados vacíos (P37), despacho fuera del radio y sin dirección (P38), y RC2 y compra en móvil y tablet (P39, P40). En RUN05 y RUN06 el sistema rechazó, avisó o se recuperó como decía cada ficha.

Dos problemas aparecieron antes de esas ejecuciones y no se registran como incidencia porque no salieron de una ejecución del protocolo; quedan en `BITACORA.md` (incrementos 18 y 19):

- Al preparar P38 se vio en el código que el carrito bloqueaba en el navegador el despacho sin dirección, igual que INC01 en reportes: el 400 de orders y su código de seguimiento no llegaban a la pantalla. Se corrigió en la v3.0 antes de RUN05 (el despacho lo decide orders).
- En la primera corrida de desarrollo de la suite v1.2, `iniciar_sistema.ps1` (cambiado en la v3.0 para el token raíz al azar) dejaba contenedores del arranque anterior y GraphQL respondía 403 al gateway. Era un error del propio cambio, no de una versión evaluada; se corrigió antes de RUN05.

## Búsqueda de fallos

Además de las cuatro incidencias, estas pruebas intentaron provocar un fallo. En todas el sistema rechazó o se recuperó como decía la ficha, en todas las ejecuciones en que existían (P27 a P33 desde RUN03; P34 a P40 solo en RUN05 y RUN06):

| Tipo | Prueba | Qué se intentó | Qué protegió el sistema |
|---|---|---|---|
| Rechazo, regla de negocio | P02 | Comprar 20 Azul Andino con stock 3 | 409, sin pedido y sin tocar el stock |
| Límite, reintento | P03 | Mismo pedido dos veces con la misma Idempotency-Key (más dos envíos simultáneos, fuera del criterio) | Un solo pedido y un solo descuento de stock |
| Rechazo, pago | P04 | Rechazar en la pasarela | Pedido pendiente, pago RECHAZADO |
| Límite, aviso duplicado | P05 | Enviar el aviso de pago dos veces | Segundo aviso ignorado, un solo folio y un solo correo |
| Rechazo, manipulación | P06 | Pagar con el monto alterado en la URL | pago=ERROR, pedido pendiente |
| Rechazo, estado | P08 | Anular un pedido en preparación desde una página desactualizada | 409, pedido sin cambio |
| Rechazo, manipulación | P09 | Saltar de PAGADO a ENTREGADO con el botón alterado | 409, pedido sigue PAGADO |
| Rechazo, validación | P11 | RUT con dígito verificador malo | 422, base sin cambio |
| Acceso, rol | P12 y P26 | Abrir páginas de personal como cliente | 403 en el gateway, nada llega a inventory |
| Acceso, recurso ajeno | P13 | Pedido de ana pedido por pedro (REST y GraphQL) | 404 / NOT_FOUND sin datos |
| Acceso, sesión revocada | P14 | Guardar el perfil con un token revocado | 401, modal de login, base sin cambio |
| Acceso directo | P15 | Llamar a inventory sin la clave del gateway | 403 y línea de rechazo |
| Rechazo, proveedor | P17 | Registrar un correo inexistente | 422, sin cuenta |
| Revocación | P19 | Usar sesión y login de un usuario desactivado | 401 y 403 |
| Rechazo, validación | P22 | Reporte con desde mayor que hasta | 400 del backend visible (desde RUN03) |
| Límite, GraphQL | P23 | Consulta demasiado profunda y campo stock como cliente | Error en ambas; datos permitidos sí llegan |
| Rechazo, credenciales | P27 | Contraseña equivocada y correo inexistente | El mismo 401 "Credenciales incorrectas" en ambos casos |
| Fallo controlado | P24, P31, P32 | Detener inventory, orders y GraphQL mientras se usa la pantalla | Mensaje comprensible, ningún pedido ni descuento de stock con orders caído, recuperación sin reiniciar el frontend |
| Respuesta demorada | P33 | `docker pause qys-inventory` mientras se abre el catálogo | El gateway corta a los 10 s y la interfaz informa; se recupera al reanudar |
| Fallo controlado | P34 | Detener analytics con Reportes abierto | Mensaje con código de seguimiento, panel con datos incompletos marcados y recuperación |
| Aislamiento | P35 | Leer el secreto de la pasarela con el token de orders y de inventory | 403; solo payments lo lee |
| Acceso sin sesión | P36 | Pagar el carrito como visitante | Sin botón Pagar; la API responde 401 sin crear nada |
| Rechazo, regla de negocio | P38 | Despacho sin dirección y con comuna fuera del radio | 400 con enlace al perfil, sin pedido ni descuento de stock |
| Regresión | RUN03 y RUN04; RUN05 y RUN06 completas | Repetir todo desde cero con las correcciones | 33 de 33 en RUN03 y RUN04; 40 de 40 en RUN05 y RUN06, sin intermitentes |

Que no haya más incidencias significa que el sistema cumplió los criterios en estos escenarios, con datos ficticios, en un solo equipo y con dobles de prueba para pagos y correo; no dice nada de escenarios que no se probaron.

## Observaciones nuevas que no se registran como incidencia

| Id | Dónde se vio | Observación | Por qué no es incidencia |
|---|---|---|---|
| OBS5 | P33 | Ante el corte por tiempo, el gateway responde 502 ("Servicio inventory no disponible") y no 504 | CA18 pide un mensaje comprensible y recuperación, y se cumplen. El código HTTP no distingue "no responde a tiempo" de "no se puede conectar"; queda como posible mejora del gateway |
| OBS6 | P24, P31 | Con un contenedor detenido, el gateway tarda unos 3,8 s en responder 502 (hipótesis no confirmada: la resolución del nombre del contenedor detenido en la red de Docker) | La interfaz espera y muestra el mensaje; no afecta los criterios |

## Formato para incidencias futuras

Una sección `INCnn` con: ejecución y evidencia de origen, síntoma, impacto y prioridad, pasos, esperado contra observado, causa confirmada o hipótesis, corrección y commit, nueva ejecución, resultado de regresión y estado final.
