# Informe de integración y validación (Evaluación 3)

Caso 31 Queso & Sabor. Integrantes: Andrés Peña y Máximo Pérez.

**Versión final evaluada:** v3.0 (archivo `VERSION` de la raíz), con el protocolo de pruebas v1.2, validada en las ejecuciones RUN05 y RUN06 del 28-11-2026. Los resultados de versiones anteriores (v2.3 con RUN01 y RUN02; v2.8 con RUN03 y RUN04) se informan aparte y no se suman con los de la versión final. Las versiones y tareas (v1.0 a v3.0, T01 a T05) están descritas en la sección 10 de [PLAN.md](PLAN.md).

## 1. Caso y alcance

Tienda en línea de una quesería con tres locales. Los clientes compran con despacho o retiro y pagan por una pasarela externa. El cajero virtual emite la boleta y la envía por correo; despacho prepara y entrega en orden de llegada; el dueño revisa ventas y la caja; el administrador mantiene productos, personal y clientes.

El alcance son los 15 requisitos del caso (RF1 a RF13 de la Unidad 2, más el pago por plataforma externa y el despacho gratuito dentro del radio). Se organizan en 18 flujos (F01 a F18) que usan los componentes reales del proyecto: API Gateway, Auth Service, Vault, GraphQL Gateway, inventory, orders, clients, payments, analytics y notificaciones. El detalle de requisitos, flujos, riesgo, criterios y fichas está en [PLAN.md](PLAN.md).

## 2. Línea base

Al inicio (versión v1.0) solo 5 de los 18 flujos estaban integrados de punta a punta: catálogo, registro, sesión, perfil y administración de productos. El resto existía en el backend pero no tenía pantalla. En Docker corrían solo los servicios de usuarios e inventario, la pasarela de pagos existía solo como script y crear un pedido no estaba protegido contra el reintento. El detalle está en la sección 1 de [PLAN.md](PLAN.md).

## 3. Cambios de arquitectura y su motivo

| Cambio | Motivo |
|---|---|
| Todo el sistema corre en Docker (`BackEnd/docker-compose.sistema.yml`): 15 contenedores, con una red interna sin salida para los servicios, MongoDB y RabbitMQ | Probar con los componentes reales en un entorno que otra persona pueda levantar igual con un solo comando |
| Pasarela de pagos simulada como servicio propio (`qys-pasarela`, puerto 8400), declarada como doble de prueba | El navegador necesita una página del proveedor para completar el pago y no hay sandbox de un proveedor real disponible. La pasarela imita su contrato: firma el aviso con HMAC y lo envía al webhook del gateway |
| `POST /api/orders` acepta la cabecera `Idempotency-Key`, con un índice único `(user_id, idempotency_key)` | Un doble clic o un reintento por corte de red creaba dos pedidos y reservaba stock dos veces |
| Vault entrega un token propio a cada uno de los 11 servicios, incluido el broker; el token raíz se genera al azar en cada arranque | Mínimo privilegio también en los servicios nuevos y ninguna credencial fija en la configuración |
| El GraphQL Gateway devuelve `extensions.code` (`NOT_FOUND`, `FORBIDDEN`, `SERVICE_UNAVAILABLE`) | Corrección de INC04: un pedido ajeno aparecía como error interno |
| El `X-Request-Id` del gateway se propaga a los servicios internos y a RabbitMQ, y el frontend lo muestra como "Código de seguimiento" | Vincular la acción en pantalla, la solicitud, los logs y la base en una misma ejecución |
| El despacho fuera del radio o sin dirección lo decide el backend (el carrito ya no lo bloquea en el navegador) | Que el rechazo y su código de seguimiento lleguen a la pantalla, igual que en INC01 |
| Carpetas renombradas en v2.9: `Solemne1` pasó a `FrontEnd` y `Solemne2` a `BackEnd`. Los registros de RUN01 a RUN04 conservan las rutas con los nombres antiguos, vigentes al ejecutarlos | Nombres más claros para la entrega final |
| Analítica: se mantiene (ADR 1 de la Unidad 2). gRPC: sigue sin aplicar (ADR 2) | Las razones de la Unidad 2 siguen vigentes; con la integración no aparecieron llamadas que necesiten streaming ni contratos binarios |

Recorrido actualizado de las solicitudes:

```mermaid
flowchart LR
    nav[Navegador :8080] -->|HTTPS + Bearer| gw[API Gateway :8000]
    nav -->|redirección de pago| pas[Pasarela simulada :8400]
    pas -->|aviso firmado HMAC| gw
    subgraph privada [Red interna de Docker]
        gw -->|introspect| auth[Auth]
        gw --> inv[inventory] & cli[clients] & ord[orders] & pay[payments] & ana[analytics] & gql[GraphQL]
        gql --> ord & inv & ana
        ord -->|reservar / liberar| inv
        ord -->|dirección| cli
        pay -->|pagado| ord
        ana -->|ventas| ord
        ord -->|STOMP| mq[(RabbitMQ)] --> noti[notificaciones] --> men[mensajería simulada]
        vault[(Vault)] -.token por servicio.-> gw & auth & inv & cli & ord & pay & ana & gql & noti & men & pas
        auth & inv & cli & ord & pay & noti --> mongo[(MongoDB)]
    end
```

El mismo modelo, con todas las conexiones entre servicios, la persistencia, Vault y el recorrido de la compra, está en [`arquitectura.dsl`](arquitectura.dsl) (Structurizr DSL, modelo C4; se ve pegándolo en https://structurizr.com/dsl).

## 4. Estrategia incremental

La [bitácora](BITACORA.md) registra cada incremento con su versión, la diferencia de contrato encontrada, la prueba asociada y su estado:

1. T01: plan y criterios registrados antes de ejecutar (protocolo v1.0).
2. v2.0: backend completo en Docker, pasarela simulada e idempotencia. Su prueba de humo pasó 26 de 26 pasos.
3. v2.1 y v2.2: frontend con todos los flujos y ajuste de la pasarela.
4. v2.3 y T02: suite automatizada; RUN01 y RUN02.
5. v2.4 a v2.7: correcciones de INC01 a INC04.
6. v2.8 y T03: protocolo v1.1 (P27 a P33); RUN03 y RUN04.
7. v2.9: carpetas renombradas y ajuste de rutas.
8. v3.0 y T05: frontend sin elementos sin función, token de Vault al azar, protocolo v1.2 (P34 a P40); RUN05, RUN06 y CARGA02.
9. T06: protocolo manual de interfaz responsiva (protocolo v1.3, `PLAN.md` sección 12). Es solo documentación y no se ejecutó en RUN05 ni RUN06.

Antes de cada ejecución del protocolo se volvió a validar todo lo anterior: RUN05 es la regresión completa de la versión final.

## 5. Resultados

La suite automatizada ([pruebas/](pruebas/)) recorre cada ficha desde el frontend en Chromium, con viewport de escritorio 1366x768, móvil 390x844 emulado (P26 y P39) y tablet 768x1024 emulada (P40). Cada ejecución parte del estado inicial que deja `iniciar_sistema.ps1`. Cada prueba cruza cuatro fuentes:
- la pantalla;
- la red del navegador, depurada;
- los logs de los contenedores, filtrados por el `X-Request-Id` de esa prueba;
- una consulta a MongoDB independiente de la pantalla.

| Ejecución | Versión | Protocolo | Pruebas | Aprobadas | Fallidas | Bloqueadas | No ejecutadas | Evidencias |
|---|---|---|---|---|---|---|---|---|
| RUN01 | v2.3 | v1.0 | 26 | 26 | 0 | 0 | 0 | 201 |
| RUN02 | v2.3 | v1.0 | 26 | 26 | 0 | 0 | 0 | 201 |
| RUN03 | v2.8 | v1.1 | 33 | 33 | 0 | 0 | 0 | 249 |
| RUN04 | v2.8 | v1.1 | 33 | 33 | 0 | 0 | 0 | 249 |
| RUN05 | **v3.0 (final)** | v1.2 | 40 | 40 | 0 | 0 | 0 | 334 |
| RUN06 | **v3.0 (final)** | v1.2 | 40 | 40 | 0 | 0 | 0 | 334 |

Regla de consolidación, fijada en el plan antes de ejecutar: una prueba de la versión final cuenta como aprobada solo si lo fue en RUN05 y en RUN06, y un resultado intermitente cuenta como fallido. No hubo intermitentes. Los 13 chequeos de verificación de INC01 a INC04 se cumplen también en la versión final. El detalle por prueba (esperado, observado, evidencias y vinculación) está en [EJECUCIONES.md](EJECUCIONES.md) y el índice de evidencias en [evidencias/INDICE.md](evidencias/INDICE.md).

**Carga:** `CARGA02`, sobre la versión final con 20 usuarios concurrentes, dio un p95 de 395 ms en el catálogo y de 274 ms en Mis pedidos, con 0 errores, dentro del umbral del plan (menos de 1 s). Es una sola muestra en un equipo local; la conclusión se limita a ese entorno.

## 6. Incidencias y correcciones

Las ejecuciones RUN01 y RUN02 no tuvieron fallos, pero dejaron cuatro observaciones. Al analizarlas resultaron defectos reales de prioridad baja, que se registraron, corrigieron y volvieron a validar. El detalle completo (origen, causa confirmada en el código, corrección, nueva ejecución y regresión) está en [INCIDENCIAS.md](INCIDENCIAS.md).

| ID | Síntoma | Causa confirmada | Corrección | Validación posterior | Estado |
|---|---|---|---|---|---|
| INC01 | Reportes no mostraba el error del backend con un rango de fechas inválido | `reportes.js` bloqueaba el rango en el navegador y nunca llamaba al servidor | v2.4 | P22 en RUN03 a RUN06: el 400 llega a la pantalla con su código de seguimiento | Cerrada |
| INC02 | Con inventory caído, el aviso de Mis pedidos repetía el mismo mensaje nueve veces | GraphQL devuelve un error por línea y el frontend los concatenaba | v2.5 | P24 y P32: un solo mensaje | Cerrada |
| INC03 | Un cliente que abría `admin.php` veía formularios vacíos, aunque todas las llamadas recibían 403 | Las páginas solo llenaban el aviso y dejaban visible el resto | v2.6 | P12 y P26: 0 controles visibles en admin, despacho, caja y reportes, en escritorio y móvil | Cerrada |
| INC04 | Un pedido ajeno por GraphQL respondía `INTERNAL_SERVER_ERROR` | Apollo 3 asigna ese código a los errores lanzados sin código | v2.7 | P13 recibe `NOT_FOUND`, P23 `FORBIDDEN` y P24 `SERVICE_UNAVAILABLE` | Cerrada |

Incidencias abiertas: ninguna. En RUN05 y RUN06 no aparecieron incidencias nuevas.

Otros hallazgos registrados en la bitácora:
- **Cobertura incompleta del protocolo.** Al cerrar RUN02 se detectaron partes de criterios sin ficha (P27 a P33, protocolo v1.1). Al revisar el expediente contra la rúbrica antes de la entrega se detectaron otras: analítica caída, aislamiento de secretos, compra sin sesión, estados vacíos, radio de despacho, recorrido RC2 en móvil y tablet. Se cubrieron con P34 a P40 (protocolo v1.2), sin cambiar ningún criterio existente.
- **Antes de RUN05**, el carrito bloqueaba en el navegador el despacho sin dirección y el arranque generaba el token de Vault en el momento equivocado; ambos se corrigieron en v3.0 y quedan cubiertos por P38 y por el arranque de cada ejecución.
- **Observaciones sin efecto en los criterios:** OBS5 (ante un corte por tiempo el gateway responde 502 en vez de 504) y OBS6 (con un contenedor detenido el gateway tarda unos 3,8 s en responder; causa probable la resolución de nombres en Docker, no confirmada).

## 7. Indicadores (versión final v3.0)

| Indicador | Cálculo | Valor |
|---|---|---|
| Cobertura del diseño | Requisitos con criterio y prueba / requisitos en alcance = 15 / 15 | **100 %** |
| Ejecución del plan | Pruebas distintas aprobadas o fallidas / pruebas planificadas = 40 / 40. Bloqueadas: 0. No ejecutadas: 0 | **100 %** |
| Aprobación observada | Pruebas distintas aprobadas / pruebas distintas ejecutadas = 40 / 40 (consolidando RUN05 y RUN06) | **100 %** |
| Logro demostrado | Requisitos con sus criterios cumplidos y evidencia suficiente / requisitos en alcance = 12 / 15 | **80 %** |

- **Logro demostrado:** no cuentan como completos los tres requisitos que dependen de un doble de prueba: el pago por plataforma externa, el envío de la boleta por correo (RF8) y la validación del correo con la mensajería (RF11). La rúbrica indica que una dependencia simulada no acredita integración real con un proveedor.
- **Evolución:** en la línea base v1.0 había 5 de 18 flujos integrados; en v3.0 están los 18. La cobertura del diseño pasó de 93,3 % (v2.8) a 100 %, y el logro demostrado de 73,3 % a 80 %, por el criterio y la prueba nuevos del radio de despacho.
- Los porcentajes miden este plan en este entorno. No equivalen a la probabilidad de éxito en producción.

## 8. Matriz de trazabilidad

Evidencias de la versión final: carpetas `evidencias/RUN05/Pxx/` y `evidencias/RUN06/Pxx/`. En la columna Evidencias, `Pxx` significa las evidencias `E-RUN05-Pxx-*` y `E-RUN06-Pxx-*` de esa prueba (índice en [evidencias/INDICE.md](evidencias/INDICE.md)).

| Requisito | Flujos | Pantalla | Rol | Servicios | Criterios | Pruebas | Evidencias clave | Resultado (RUN05 y RUN06) | Conclusión |
|---|---|---|---|---|---|---|---|---|---|
| RF1 Armar un pedido con productos disponibles | F01, F05, F08 | Catálogo, Carrito, Mis pedidos | Visitante, cliente | inventory, orders, clients, GraphQL | CA01, CA05, CA08 | P01, P02, P03, P13, P16, P23, P26, P31, P32, P33, P37, P40 | E-RUN05-P01-1, -8, -10, -13, -14 | Aprobadas | Demostrado |
| RF2 Preparar solo pedidos pagados | F06, F10 | Pasarela, Despacho | Cliente, despacho | payments, orders | CA06, CA10 | P01, P04, P05, P06, P09, P29, P39 | P04, P09, P29 | Aprobadas | Demostrado. Límite: no se intentó avanzar un pedido no pagado (las transiciones empiezan en PAGADO) |
| RF3 Anular con motivo | F09 | Mis pedidos | Cliente | orders, inventory | CA09 | P07, P08, P28, P39 | P07, P28 | Aprobadas | Demostrado, en escritorio y móvil |
| RF4 Vender solo a registrados, en la caja web | F05, F12, F17 | Carrito, Caja | Visitante, cliente, cajero | orders, auth | CA05, CA12, CA17 | P01, P14, P21, P36 | P36, P21 | Aprobadas | Demostrado |
| RF5 Registro de clientes con sus datos | F02, F04 | Registro, Mi perfil | Visitante, cliente | auth, clients | CA02, CA04 | P10, P11, P17, P26 | P10, P11 | Aprobadas | Demostrado |
| RF6 Registro en el local por el admin | F16 | Administración | Admin | clients, auth | CA16 | P20 | P20 | Aprobada | Demostrado |
| RF7 Disponibilidad de productos | F01, F14 | Catálogo, Administración | Visitante, admin | inventory | CA01, CA14 | P16, P18, P30, P33, P40 | P16, P18, P30 | Aprobadas | Demostrado |
| RF8 Boleta digital enviada por correo | F06, F07, F12 | Mis pedidos, Caja, correo | Cliente, cajero | orders, RabbitMQ, notificaciones, mensajería | CA06, CA07, CA12 | P01, P05, P21 | E-RUN05-P01-11, -12; P21 | Aprobadas | Parcial: emisión y aviso demostrados; el envío llega a un doble de correo |
| RF9 Reporte de ventas por período | F13 | Reportes | Dueño, admin | analytics, GraphQL | CA13 | P22, P34, P37 | P22, P34 | Aprobadas | Demostrado, incluido el fallo y la recuperación de analítica |
| RF10 Mantenedores | F14, F15, F16 | Administración | Admin | inventory, auth, clients | CA14, CA15, CA16 | P18, P19, P20, P30 | P19, P30 | Aprobadas | Demostrado |
| RF11 Validar el correo con la API de mensajería | F02, F15 | Registro, Administración | Visitante, admin | auth, mensajería | CA02 | P17, P19 | P17 | Aprobadas | Parcial: demostrado solo contra el doble de prueba |
| RF12 Acceso según el perfil | F03, F17 | Header, todas | Todos | gateway, auth, Vault, servicios | CA03, CA15, CA17, CA20 | P12, P13, P14, P15, P19, P26, P27, P35, P36 | P12, P13, P35 | Aprobadas | Demostrado para los casos probados |
| RF13 Órdenes de despacho en orden de llegada | F10, F11 | Despacho | Despacho | orders | CA10, CA11 | P09, P25, P29, P39 | P25, P29 | Aprobadas | Demostrado |
| Pago por plataforma externa | F06 | Carrito, pasarela, Mis pedidos | Cliente | payments, orders, pasarela | CA06 | P01, P04, P05, P06, P31, P40 | E-RUN05-P01-5, -9; P05, P06 | Aprobadas | Parcial: demostrado el contrato simulado; no hay interoperabilidad con un proveedor real |
| Despacho gratuito dentro del radio | F05, F04 | Carrito, Mi perfil | Cliente | orders, clients | CA05, CA19 | P01, P38 | P38 | Aprobadas | Demostrado |

Calidad transversal: el fallo y la recuperación (F18, CA18) se probaron con P24, P31, P32, P33 y P34: inventory, orders, GraphQL y analítica detenidos, y una respuesta demorada de inventory.

## 9. Matriz de conclusiones

| Requisito o flujo | Afirmación | Criterio | Ejecuciones y evidencias | Resultado | Límite de validez | Riesgo pendiente | Próxima acción |
|---|---|---|---|---|---|---|---|
| F01 Catálogo (RF1, RF7) | La pantalla muestra los 8 productos y 4 ofertas de la base, el agotado deshabilitado, sin exponer stock; el buscador filtra contra el inventario | CA01 | RUN05/06: P16, P33, P40 | Demostrada | Datos sintéticos; tablet emulada | Ninguno relevante | — |
| F02 Registro (RF5, RF11) | La cuenta queda con contraseña en hash; un correo inexistente se rechaza sin crear nada | CA02 | P17 | Demostrada, la validación del correo solo contra el doble | Mensajería simulada | No se probó un proveedor de correo real | Integrar un proveedor con sandbox |
| F03 Sesión (RF12) | Credenciales incorrectas se rechazan sin revelar cuentas; con la sesión revocada la operación siguiente responde 401 y la interfaz pide login | CA03 | P14, P27 | Demostrada | No se esperó la expiración natural de 30 min (se revocó) | Bajo | — |
| F04 Perfil (RF5) | Los cambios persisten al recargar y en otra sesión y coinciden con la base; un RUT inválido se rechaza | CA04 | P10, P11, P26 | Demostrada | — | — | — |
| F05 Compra (RF1, RF4, despacho) | El pedido se crea con el total del servidor y el stock baja exactamente lo pedido; un reintento no duplica; sin stock, sin sesión o fuera del radio se rechaza sin crear pedido | CA05, CA19 | P01, P02, P03, P36, P38, P40; E-RUN05-P01-1, -8, -10 | Demostrada | Concurrencia limitada a dos envíos simultáneos | Reservas de pedidos impagos no expiran | Anulación automática de pedidos pendientes antiguos |
| F06 Pago | Aprobar deja el pedido pagado con boleta; rechazo, aviso duplicado y monto alterado no cobran indebidamente | CA06 | P01, P04, P05, P06 | Parcial | Pasarela simulada | Interoperabilidad con un proveedor real no probada | Sandbox de Webpay de integración |
| F07 Boleta por correo (RF8) | Cada pago genera el correo y el registro en la bandeja; el reenvío genera otro | CA07 | P01, P21; E-RUN05-P01-11, -12 | Parcial | Correo simulado | Entrega real no probada | Proveedor de correo con sandbox |
| F08 Mis pedidos (GraphQL) | Combina orders e inventory; con inventory o GraphQL caídos avisa datos incompletos; rechaza consultas fuera de límite y el campo stock a un cliente; estado vacío para un cliente sin pedidos | CA08 | P01, P13, P23, P24, P32, P37 | Demostrada | — | — | — |
| F09 Anular (RF3) | Anular un pedido pendiente o pagado devuelve el stock; en preparación no se puede | CA09 | P07, P08, P28, P39 | Demostrada en escritorio y móvil | Móvil emulado | — | — |
| F10 y F11 Despacho (RF2, RF13) | La cola respeta el orden de llegada, solo se avanza al estado siguiente y la impresión lista los pedidos en orden | CA10, CA11 | P09, P25, P29, P37, P39 | Demostrada | El salto de estado se intentó alterando el botón en el navegador | — | — |
| F12 Caja (RF4) | La venta aparece con su folio y el total recaudado | CA12 | P21 | Demostrada | Día calculado en UTC | Ventas cerca de medianoche pueden caer en otro día | Mostrar la caja en hora local |
| F13 Reportes (RF9) | Los totales coinciden con los pedidos pagados; rango inválido muestra el error del servidor; con analítica caída hay mensaje y recuperación | CA13 | P22, P34, P37 | Demostrada | — | — | — |
| F14 a F16 Administración (RF6, RF10) | Stock y precio se reflejan en catálogo y base; personal desactivado pierde sesión y acceso; el cliente registrado en el local inicia sesión | CA14 a CA16 | P18, P19, P20, P30 | Demostrada | — | — | — |
| F17 Acceso (RF12) | Se rechazan rol sin permiso (403), recurso ajeno (404), sesión revocada (401), compra sin sesión (401) y acceso directo al backend (403), sin cambios en la base; cada servicio lee de Vault solo sus secretos | CA17, CA20 | P12, P13, P14, P15, P35, P36 | Demostrada para los casos probados | No permite concluir que el sistema sea seguro en general | Ataques no probados (fuerza bruta distribuida, inyección) | Pruebas de seguridad específicas |
| F18 Fallos | Con inventory, orders, GraphQL o analítica detenidos, o con respuesta demorada (corte a los 10 s), la interfaz informa y se recupera sin reiniciar el frontend | CA18 | P24, P31, P32, P33, P34 | Demostrada | Caídas de payments, auth, clients, RabbitMQ y MongoDB no probadas | Comportamiento ante esas caídas | Fichas equivalentes para esos servicios |

**Conclusión global:** en el entorno evaluado (un equipo local con Docker, versión v3.0), los 18 flujos del caso operan desde el frontend hasta los servicios reales, con evidencia de persistencia, permisos, aislamiento de secretos, agregación GraphQL, analítica y comportamiento de la interfaz en escritorio, móvil y tablet emulados, repetida en dos ejecuciones independientes. No se puede afirmar la integración con proveedores reales de pago o de correo, el comportamiento con carga mayor a la medida ni el funcionamiento en dispositivos físicos o en otro entorno.

## 10. Amenazas a la validez

- **Datos:** pocos y sintéticos (6 cuentas y 8 productos ficticios).
- **Dobles de prueba:** la pasarela de pagos y el proveedor de correo; las conclusiones sobre pago y correo se limitan a su contrato.
- **Entorno:** todo corre en un solo equipo Windows con Docker. El navegador de prueba usa `ignoreHTTPSErrors` porque no confía en la CA local; en el uso manual la CA se importa como raíz de confianza.
- **Móvil y tablet:** solo emulados (390x844 y 768x1024), sin dispositivos físicos.
- **Observador:** las mismas personas que implementaron los flujos escribieron y ejecutaron la suite.
- **Pasos sin control visible:** P09, P13 y P23 ejercen su paso clave desde la sesión del navegador, porque la interfaz no tiene un control para esos intentos; P03 y P15 son por API.
- **Fallos no probados:** la caída de payments, auth, clients, RabbitMQ y MongoDB.
- **Carga:** una sola muestra de 20 usuarios.

## 11. Acciones pendientes

| Riesgo o evidencia faltante | Acción |
|---|---|
| Pago y correo solo contra dobles | Integrar el sandbox de un proveedor real (por ejemplo Webpay de integración) y repetir P01 y P04 a P06 |
| Caídas no probadas de payments, auth, clients, RabbitMQ y MongoDB | Fichas como P31 y P34 para esos servicios |
| Carga con una sola muestra | Repetir `prueba_carga.py` con más muestras y más usuarios |
| OBS5 y OBS6 | Que el gateway responda 504 ante un corte por tiempo e investigar la demora de 3,8 s |
| Reservas de stock de pedidos impagos sin vencimiento | Anular automáticamente los pedidos `PENDIENTE_PAGO` antiguos |
| Caja calculada en UTC | Mostrar y filtrar la caja en hora de Chile |

## 12. Contribuciones

| Integrante | Tareas realizadas |
|---|---|
| Andrés Peña | **Frontend:** vistas de catálogo y ofertas, modal de registro, inicio/cierre de sesión, Mi perfil (`perfil.php`), Despacho (`despacho.php`), Caja (`caja.php`), Reportes (`reportes.php`), administración de productos (`admin.php`) y ajustes de diseño responsivo.<br>**Backend:** microservicios de autenticación (`auth_service.py`), inventario (`inventory_api.py`), clientes (`clients_api.py`), analítica (`analytics_api.py`) y emisión de boletas electrónicas, hojas de cocina y cuadratura de caja en `orders_api.py`.<br>**Validación:** redacción del plan de pruebas y criterios CA01–CA20, revisión de la versión v1.1 del protocolo, ejecuciones RUN01–RUN03, validación de los flujos F01–F04 y F10–F14, y consolidación de `INFORME.md`, `PLAN.md` y matrices de trazabilidad. |
| Máximo Pérez | **Frontend:** flujo de carrito y checkout (`Carrito.php`), redirección y vista de pago, Mis pedidos (`pedidos.php`) conectado a GraphQL, anulación de pedidos y módulos de gestión de personal y registro de clientes en el local (`admin.php`).<br>**Backend:** API Gateway (`gateway.py`) con control de acceso por roles, TLS y *rate limiting*; GraphQL Gateway (`graphql/server.js`); ciclo de pedidos e idempotencia (`orders_api.py`), servicio de pagos con firma HMAC (`payments_api.py`) y pasarela simulada (`qys-pasarela`); mensajería asíncrona por RabbitMQ/STOMP (`notificaciones` y `mensajería`), secretos en HashiCorp Vault y despliegue completo en Docker (`docker-compose.sistema.yml`).<br>**Validación:** revisión de la versión v1.2 del protocolo, implementación de la suite automatizada en Playwright (`Validacion/pruebas/`) y scripts de aislamiento, fallos y carga (`CARGA02`), ejecuciones RUN04–RUN06, validación de los flujos F05–F09 y F15–F18, corrección de incidencias INC01–INC04 y video de demostración. |


## 13. Para la defensa

1. **Versión y entorno:** versión v3.0 (archivo `VERSION`) y `BackEnd\scripts\iniciar_sistema.ps1`.
2. **Flujo crítico pedido por el docente:** a mano siguiendo la sección 5 del [README](../README.md), o con la suite: `$env:RUN_ID='DEF01'; npx playwright test -g "P01 "`. Las evidencias quedan en `evidencias/DEF01/`.
3. **Rechazo o fallo controlado:** P12 (rol sin permiso), P13 (pedido ajeno), P36 (compra sin sesión), P38 (fuera del radio), P24 o P34 (servicio detenido), o `probar_acceso_directo.ps1`.
4. **Cadena probatoria de una conclusión:** por ejemplo F05:
    - CA05 en [PLAN.md](PLAN.md);
    - P01 y P03 en [EJECUCIONES.md](EJECUCIONES.md);
    - `E-RUN05-P01-1` y `E-RUN05-P01-10`, el stock antes y después;
    - `E-RUN05-P01-8`, el pedido en la base;
    - `E-RUN05-P01-13`, los logs por X-Request-Id;
    - `E-RUN05-P01-14`, la red del navegador.
5. **Una corrección:** INC03 en [INCIDENCIAS.md](INCIDENCIAS.md), con su evidencia de origen en RUN01 y su verificación en RUN03 a RUN06.
