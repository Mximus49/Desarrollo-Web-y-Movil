# Índice de evidencias

Generado por `Validacion/pruebas/consolidar.js` a partir de los `resultado.json` de cada prueba. Las rutas son relativas a `Validacion/evidencias/`. Tipos: UI (captura o documento visto en el navegador), RED (solicitudes y respuestas depuradas), LOG (logs de contenedores filtrados por X-Request-Id), BD (consulta a MongoDB independiente de la pantalla), CORREO (archivo .eml).

## RUN01

| Evidencia | Tipo | Descripción | Ruta |
|---|---|---|---|
| E-RUN01-P01-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN01/P01/E-RUN01-P01-1_bd_stock_chanco_antes.txt](RUN01/P01/E-RUN01-P01-1_bd_stock_chanco_antes.txt) |
| E-RUN01-P01-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN01/P01/E-RUN01-P01-2_catalogo_2_chanco.png](RUN01/P01/E-RUN01-P01-2_catalogo_2_chanco.png) |
| E-RUN01-P01-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN01/P01/E-RUN01-P01-3_carrito_despacho.png](RUN01/P01/E-RUN01-P01-3_carrito_despacho.png) |
| E-RUN01-P01-4 | UI | Aviso de pedido creado con el total del servidor | [RUN01/P01/E-RUN01-P01-4_carrito_pedido_creado.png](RUN01/P01/E-RUN01-P01-4_carrito_pedido_creado.png) |
| E-RUN01-P01-5 | UI | Pasarela simulada con el monto del pedido | [RUN01/P01/E-RUN01-P01-5_pasarela.png](RUN01/P01/E-RUN01-P01-5_pasarela.png) |
| E-RUN01-P01-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN01/P01/E-RUN01-P01-6_mis_pedidos_pagado.png](RUN01/P01/E-RUN01-P01-6_mis_pedidos_pagado.png) |
| E-RUN01-P01-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN01/P01/E-RUN01-P01-7_detalle_pedido.png](RUN01/P01/E-RUN01-P01-7_detalle_pedido.png) |
| E-RUN01-P01-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c1ef5b7e420e3e20902"}} | [RUN01/P01/E-RUN01-P01-8_bd_pedido.txt](RUN01/P01/E-RUN01-P01-8_bd_pedido.txt) |
| E-RUN01-P01-9 | BD | quesoysabor_payments.pagos {"order_id":"6b091c1ef5b7e420e3e20902"} | [RUN01/P01/E-RUN01-P01-9_bd_pago.txt](RUN01/P01/E-RUN01-P01-9_bd_pago.txt) |
| E-RUN01-P01-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN01/P01/E-RUN01-P01-10_bd_stock_chanco_despues.txt](RUN01/P01/E-RUN01-P01-10_bd_stock_chanco_despues.txt) |
| E-RUN01-P01-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b091c1ef5b7e420e3e20902"} | [RUN01/P01/E-RUN01-P01-11_bd_bandeja_salida.txt](RUN01/P01/E-RUN01-P01-11_bd_bandeja_salida.txt) |
| E-RUN01-P01-12 | CORREO | Correo de boleta 9f6a8081ac1c49ccb8822e5eba79cc74.eml de mensajeria/enviados | [RUN01/P01/E-RUN01-P01-12_correo_boleta.eml](RUN01/P01/E-RUN01-P01-12_correo_boleta.eml) |
| E-RUN01-P01-13 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P01/E-RUN01-P01-13_logs.txt](RUN01/P01/E-RUN01-P01-13_logs.txt) |
| E-RUN01-P01-14 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P01/E-RUN01-P01-14_red_navegador.json](RUN01/P01/E-RUN01-P01-14_red_navegador.json) |
| E-RUN01-P02-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P02/E-RUN01-P02-1_bd_pedidos_ana_antes.txt](RUN01/P02/E-RUN01-P02-1_bd_pedidos_ana_antes.txt) |
| E-RUN01-P02-2 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN01/P02/E-RUN01-P02-2_bd_stock_azul_antes.txt](RUN01/P02/E-RUN01-P02-2_bd_stock_azul_antes.txt) |
| E-RUN01-P02-3 | UI | Carrito con 20 Azul Andino (stock 3) | [RUN01/P02/E-RUN01-P02-3_carrito_20_azul.png](RUN01/P02/E-RUN01-P02-3_carrito_20_azul.png) |
| E-RUN01-P02-4 | UI | Mensaje de stock insuficiente | [RUN01/P02/E-RUN01-P02-4_carrito_rechazo_stock.png](RUN01/P02/E-RUN01-P02-4_carrito_rechazo_stock.png) |
| E-RUN01-P02-5 | BD | quesoysabor_orders.pedidos {"user_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P02/E-RUN01-P02-5_bd_pedidos_ana_despues.txt](RUN01/P02/E-RUN01-P02-5_bd_pedidos_ana_despues.txt) |
| E-RUN01-P02-6 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN01/P02/E-RUN01-P02-6_bd_stock_azul_despues.txt](RUN01/P02/E-RUN01-P02-6_bd_stock_azul_despues.txt) |
| E-RUN01-P02-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P02/E-RUN01-P02-7_red_navegador.json](RUN01/P02/E-RUN01-P02-7_red_navegador.json) |
| E-RUN01-P02-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P02/E-RUN01-P02-8_logs.txt](RUN01/P02/E-RUN01-P02-8_logs.txt) |
| E-RUN01-P03-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN01/P03/E-RUN01-P03-1_bd_stock_chanco_antes.txt](RUN01/P03/E-RUN01-P03-1_bd_stock_chanco_antes.txt) |
| E-RUN01-P03-2 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03-6e41eeae-4a07-440c-93bc-d63490c2c240"} | [RUN01/P03/E-RUN01-P03-2_bd_pedidos_con_la_clave.txt](RUN01/P03/E-RUN01-P03-2_bd_pedidos_con_la_clave.txt) |
| E-RUN01-P03-3 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN01/P03/E-RUN01-P03-3_bd_stock_chanco_despues.txt](RUN01/P03/E-RUN01-P03-3_bd_stock_chanco_despues.txt) |
| E-RUN01-P03-4 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03b-6f9b1522-0203-4bf6-a2b6-60fcbdcb07aa"} | [RUN01/P03/E-RUN01-P03-4_bd_pedidos_clave_simultanea.txt](RUN01/P03/E-RUN01-P03-4_bd_pedidos_clave_simultanea.txt) |
| E-RUN01-P03-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P03/E-RUN01-P03-5_logs.txt](RUN01/P03/E-RUN01-P03-5_logs.txt) |
| E-RUN01-P03-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P03/E-RUN01-P03-6_api_suite.json](RUN01/P03/E-RUN01-P03-6_api_suite.json) |
| E-RUN01-P04-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN01/P04/E-RUN01-P04-1_mis_pedidos_pendiente.png](RUN01/P04/E-RUN01-P04-1_mis_pedidos_pendiente.png) |
| E-RUN01-P04-2 | UI | Pasarela simulada antes de rechazar | [RUN01/P04/E-RUN01-P04-2_pasarela.png](RUN01/P04/E-RUN01-P04-2_pasarela.png) |
| E-RUN01-P04-3 | UI | Aviso de pago rechazado y pedido aún pendiente | [RUN01/P04/E-RUN01-P04-3_pago_rechazado.png](RUN01/P04/E-RUN01-P04-3_pago_rechazado.png) |
| E-RUN01-P04-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c2ef5b7e420e3e20906"}} | [RUN01/P04/E-RUN01-P04-4_bd_pedido.txt](RUN01/P04/E-RUN01-P04-4_bd_pedido.txt) |
| E-RUN01-P04-5 | BD | quesoysabor_payments.pagos {"order_id":"6b091c2ef5b7e420e3e20906"} | [RUN01/P04/E-RUN01-P04-5_bd_pago.txt](RUN01/P04/E-RUN01-P04-5_bd_pago.txt) |
| E-RUN01-P04-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P04/E-RUN01-P04-6_red_navegador.json](RUN01/P04/E-RUN01-P04-6_red_navegador.json) |
| E-RUN01-P04-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P04/E-RUN01-P04-7_api_suite.json](RUN01/P04/E-RUN01-P04-7_api_suite.json) |
| E-RUN01-P04-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P04/E-RUN01-P04-8_logs.txt](RUN01/P04/E-RUN01-P04-8_logs.txt) |
| E-RUN01-P05-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN01/P05/E-RUN01-P05-1_mis_pedidos_pendiente.png](RUN01/P05/E-RUN01-P05-1_mis_pedidos_pendiente.png) |
| E-RUN01-P05-2 | UI | Pasarela con "Enviar el aviso dos veces" marcado | [RUN01/P05/E-RUN01-P05-2_pasarela_duplicar.png](RUN01/P05/E-RUN01-P05-2_pasarela_duplicar.png) |
| E-RUN01-P05-3 | UI | Pago confirmado y pedido pagado | [RUN01/P05/E-RUN01-P05-3_pago_confirmado.png](RUN01/P05/E-RUN01-P05-3_pago_confirmado.png) |
| E-RUN01-P05-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c31f5b7e420e3e20907"}} | [RUN01/P05/E-RUN01-P05-4_bd_pedido.txt](RUN01/P05/E-RUN01-P05-4_bd_pedido.txt) |
| E-RUN01-P05-5 | BD | quesoysabor_payments.pagos {"order_id":"6b091c31f5b7e420e3e20907"} | [RUN01/P05/E-RUN01-P05-5_bd_pago.txt](RUN01/P05/E-RUN01-P05-5_bd_pago.txt) |
| E-RUN01-P05-6 | BD | quesoysabor_payments.eventos_pasarela {"evento_id":"151282ed-5e05-443b-99de-efb02c52efdd"} | [RUN01/P05/E-RUN01-P05-6_bd_eventos_pasarela.txt](RUN01/P05/E-RUN01-P05-6_bd_eventos_pasarela.txt) |
| E-RUN01-P05-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P05/E-RUN01-P05-7_logs.txt](RUN01/P05/E-RUN01-P05-7_logs.txt) |
| E-RUN01-P05-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P05/E-RUN01-P05-8_red_navegador.json](RUN01/P05/E-RUN01-P05-8_red_navegador.json) |
| E-RUN01-P05-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P05/E-RUN01-P05-9_api_suite.json](RUN01/P05/E-RUN01-P05-9_api_suite.json) |
| E-RUN01-P06-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN01/P06/E-RUN01-P06-1_mis_pedidos_pendiente.png](RUN01/P06/E-RUN01-P06-1_mis_pedidos_pendiente.png) |
| E-RUN01-P06-2 | UI | Pasarela abierta con el monto alterado en la URL | [RUN01/P06/E-RUN01-P06-2_pasarela_monto_alterado.png](RUN01/P06/E-RUN01-P06-2_pasarela_monto_alterado.png) |
| E-RUN01-P06-3 | UI | Aviso de error y pedido aún pendiente | [RUN01/P06/E-RUN01-P06-3_pago_error.png](RUN01/P06/E-RUN01-P06-3_pago_error.png) |
| E-RUN01-P06-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c38f5b7e420e3e20908"}} | [RUN01/P06/E-RUN01-P06-4_bd_pedido.txt](RUN01/P06/E-RUN01-P06-4_bd_pedido.txt) |
| E-RUN01-P06-5 | BD | quesoysabor_payments.pagos {"order_id":"6b091c38f5b7e420e3e20908"} | [RUN01/P06/E-RUN01-P06-5_bd_pago.txt](RUN01/P06/E-RUN01-P06-5_bd_pago.txt) |
| E-RUN01-P06-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P06/E-RUN01-P06-6_logs.txt](RUN01/P06/E-RUN01-P06-6_logs.txt) |
| E-RUN01-P06-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P06/E-RUN01-P06-7_red_navegador.json](RUN01/P06/E-RUN01-P06-7_red_navegador.json) |
| E-RUN01-P06-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P06/E-RUN01-P06-8_api_suite.json](RUN01/P06/E-RUN01-P06-8_api_suite.json) |
| E-RUN01-P07-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN01/P07/E-RUN01-P07-1_bd_stock_quesillo_inicial.txt](RUN01/P07/E-RUN01-P07-1_bd_stock_quesillo_inicial.txt) |
| E-RUN01-P07-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c3cf5b7e420e3e20909"}} | [RUN01/P07/E-RUN01-P07-2_bd_pedido_precondicion.txt](RUN01/P07/E-RUN01-P07-2_bd_pedido_precondicion.txt) |
| E-RUN01-P07-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN01/P07/E-RUN01-P07-3_mis_pedidos_pagado.png](RUN01/P07/E-RUN01-P07-3_mis_pedidos_pagado.png) |
| E-RUN01-P07-4 | UI | Pedido anulado en Mis pedidos | [RUN01/P07/E-RUN01-P07-4_pedido_anulado.png](RUN01/P07/E-RUN01-P07-4_pedido_anulado.png) |
| E-RUN01-P07-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c3cf5b7e420e3e20909"}} | [RUN01/P07/E-RUN01-P07-5_bd_pedido.txt](RUN01/P07/E-RUN01-P07-5_bd_pedido.txt) |
| E-RUN01-P07-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN01/P07/E-RUN01-P07-6_bd_stock_quesillo_final.txt](RUN01/P07/E-RUN01-P07-6_bd_stock_quesillo_final.txt) |
| E-RUN01-P07-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P07/E-RUN01-P07-7_red_navegador.json](RUN01/P07/E-RUN01-P07-7_red_navegador.json) |
| E-RUN01-P07-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P07/E-RUN01-P07-8_api_suite.json](RUN01/P07/E-RUN01-P07-8_api_suite.json) |
| E-RUN01-P07-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P07/E-RUN01-P07-9_logs.txt](RUN01/P07/E-RUN01-P07-9_logs.txt) |
| E-RUN01-P08-1 | UI | Mis pedidos abierto con el pedido pagado (la página no se recarga) | [RUN01/P08/E-RUN01-P08-1_mis_pedidos_antes.png](RUN01/P08/E-RUN01-P08-1_mis_pedidos_antes.png) |
| E-RUN01-P08-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c41f5b7e420e3e2090a"}} | [RUN01/P08/E-RUN01-P08-2_bd_pedido_antes.txt](RUN01/P08/E-RUN01-P08-2_bd_pedido_antes.txt) |
| E-RUN01-P08-3 | UI | Mensaje de rechazo y pedido en preparación | [RUN01/P08/E-RUN01-P08-3_anular_rechazado.png](RUN01/P08/E-RUN01-P08-3_anular_rechazado.png) |
| E-RUN01-P08-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c41f5b7e420e3e2090a"}} | [RUN01/P08/E-RUN01-P08-4_bd_pedido_despues.txt](RUN01/P08/E-RUN01-P08-4_bd_pedido_despues.txt) |
| E-RUN01-P08-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P08/E-RUN01-P08-5_red_navegador.json](RUN01/P08/E-RUN01-P08-5_red_navegador.json) |
| E-RUN01-P08-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P08/E-RUN01-P08-6_api_suite.json](RUN01/P08/E-RUN01-P08-6_api_suite.json) |
| E-RUN01-P08-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P08/E-RUN01-P08-7_logs.txt](RUN01/P08/E-RUN01-P08-7_logs.txt) |
| E-RUN01-P09-1 | UI | Cola de pedidos pagados en despacho | [RUN01/P09/E-RUN01-P09-1_despacho_pagados.png](RUN01/P09/E-RUN01-P09-1_despacho_pagados.png) |
| E-RUN01-P09-2 | UI | Mensaje de rechazo del salto de estado | [RUN01/P09/E-RUN01-P09-2_salto_rechazado.png](RUN01/P09/E-RUN01-P09-2_salto_rechazado.png) |
| E-RUN01-P09-3 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c44f5b7e420e3e2090b"}} | [RUN01/P09/E-RUN01-P09-3_bd_tras_salto.txt](RUN01/P09/E-RUN01-P09-3_bd_tras_salto.txt) |
| E-RUN01-P09-4 | UI | Pedido avanzado a EN_PREPARACION | [RUN01/P09/E-RUN01-P09-4_avance_en_preparacion.png](RUN01/P09/E-RUN01-P09-4_avance_en_preparacion.png) |
| E-RUN01-P09-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c44f5b7e420e3e2090b"}} | [RUN01/P09/E-RUN01-P09-5_bd_en_preparacion.txt](RUN01/P09/E-RUN01-P09-5_bd_en_preparacion.txt) |
| E-RUN01-P09-6 | UI | Pedido avanzado a EN_REPARTO | [RUN01/P09/E-RUN01-P09-6_avance_en_reparto.png](RUN01/P09/E-RUN01-P09-6_avance_en_reparto.png) |
| E-RUN01-P09-7 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c44f5b7e420e3e2090b"}} | [RUN01/P09/E-RUN01-P09-7_bd_en_reparto.txt](RUN01/P09/E-RUN01-P09-7_bd_en_reparto.txt) |
| E-RUN01-P09-8 | UI | Pedido avanzado a ENTREGADO | [RUN01/P09/E-RUN01-P09-8_avance_entregado.png](RUN01/P09/E-RUN01-P09-8_avance_entregado.png) |
| E-RUN01-P09-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c44f5b7e420e3e2090b"}} | [RUN01/P09/E-RUN01-P09-9_bd_entregado.txt](RUN01/P09/E-RUN01-P09-9_bd_entregado.txt) |
| E-RUN01-P09-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P09/E-RUN01-P09-10_logs.txt](RUN01/P09/E-RUN01-P09-10_logs.txt) |
| E-RUN01-P09-11 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P09/E-RUN01-P09-11_red_navegador.json](RUN01/P09/E-RUN01-P09-11_red_navegador.json) |
| E-RUN01-P09-12 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P09/E-RUN01-P09-12_api_suite.json](RUN01/P09/E-RUN01-P09-12_api_suite.json) |
| E-RUN01-P10-1 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P10/E-RUN01-P10-1_bd_perfil_antes.txt](RUN01/P10/E-RUN01-P10-1_bd_perfil_antes.txt) |
| E-RUN01-P10-2 | UI | Perfil con comuna Ñuñoa y teléfono +56933334444 antes de guardar | [RUN01/P10/E-RUN01-P10-2_perfil_editado.png](RUN01/P10/E-RUN01-P10-2_perfil_editado.png) |
| E-RUN01-P10-3 | UI | Aviso "Perfil guardado." | [RUN01/P10/E-RUN01-P10-3_perfil_guardado.png](RUN01/P10/E-RUN01-P10-3_perfil_guardado.png) |
| E-RUN01-P10-4 | UI | Perfil después de recargar la página | [RUN01/P10/E-RUN01-P10-4_perfil_recargado.png](RUN01/P10/E-RUN01-P10-4_perfil_recargado.png) |
| E-RUN01-P10-5 | UI | Perfil después de cerrar sesión | [RUN01/P10/E-RUN01-P10-5_sesion_cerrada.png](RUN01/P10/E-RUN01-P10-5_sesion_cerrada.png) |
| E-RUN01-P10-6 | UI | Perfil en una sesión nueva | [RUN01/P10/E-RUN01-P10-6_perfil_sesion_nueva.png](RUN01/P10/E-RUN01-P10-6_perfil_sesion_nueva.png) |
| E-RUN01-P10-7 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P10/E-RUN01-P10-7_bd_perfil_despues.txt](RUN01/P10/E-RUN01-P10-7_bd_perfil_despues.txt) |
| E-RUN01-P10-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P10/E-RUN01-P10-8_red_navegador.json](RUN01/P10/E-RUN01-P10-8_red_navegador.json) |
| E-RUN01-P10-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P10/E-RUN01-P10-9_logs.txt](RUN01/P10/E-RUN01-P10-9_logs.txt) |
| E-RUN01-P11-1 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P11/E-RUN01-P11-1_bd_perfil_antes.txt](RUN01/P11/E-RUN01-P11-1_bd_perfil_antes.txt) |
| E-RUN01-P11-2 | UI | Perfil con RUT 11111111-2 antes de guardar | [RUN01/P11/E-RUN01-P11-2_rut_invalido.png](RUN01/P11/E-RUN01-P11-2_rut_invalido.png) |
| E-RUN01-P11-3 | UI | Mensaje de RUT inválido | [RUN01/P11/E-RUN01-P11-3_rut_rechazado.png](RUN01/P11/E-RUN01-P11-3_rut_rechazado.png) |
| E-RUN01-P11-4 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P11/E-RUN01-P11-4_bd_perfil_despues.txt](RUN01/P11/E-RUN01-P11-4_bd_perfil_despues.txt) |
| E-RUN01-P11-5 | UI | Perfil recargado con el RUT original | [RUN01/P11/E-RUN01-P11-5_perfil_recargado.png](RUN01/P11/E-RUN01-P11-5_perfil_recargado.png) |
| E-RUN01-P11-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P11/E-RUN01-P11-6_red_navegador.json](RUN01/P11/E-RUN01-P11-6_red_navegador.json) |
| E-RUN01-P11-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P11/E-RUN01-P11-7_logs.txt](RUN01/P11/E-RUN01-P11-7_logs.txt) |
| E-RUN01-P12-1 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN01/P12/E-RUN01-P12-1_admin_como_cliente.png](RUN01/P12/E-RUN01-P12-1_admin_como_cliente.png) |
| E-RUN01-P12-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P12/E-RUN01-P12-2_logs.txt](RUN01/P12/E-RUN01-P12-2_logs.txt) |
| E-RUN01-P12-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P12/E-RUN01-P12-3_red_navegador.json](RUN01/P12/E-RUN01-P12-3_red_navegador.json) |
| E-RUN01-P13-1 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c44f5b7e420e3e2090b"}} | [RUN01/P13/E-RUN01-P13-1_bd_pedido_de_ana.txt](RUN01/P13/E-RUN01-P13-1_bd_pedido_de_ana.txt) |
| E-RUN01-P13-2 | UI | Mis pedidos de pedro: no aparece el pedido de ana | [RUN01/P13/E-RUN01-P13-2_mis_pedidos_pedro.png](RUN01/P13/E-RUN01-P13-2_mis_pedidos_pedro.png) |
| E-RUN01-P13-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P13/E-RUN01-P13-3_logs.txt](RUN01/P13/E-RUN01-P13-3_logs.txt) |
| E-RUN01-P13-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P13/E-RUN01-P13-4_red_navegador.json](RUN01/P13/E-RUN01-P13-4_red_navegador.json) |
| E-RUN01-P14-1 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P14/E-RUN01-P14-1_bd_perfil_antes.txt](RUN01/P14/E-RUN01-P14-1_bd_perfil_antes.txt) |
| E-RUN01-P14-2 | UI | Perfil con un teléfono nuevo, todavía sin guardar | [RUN01/P14/E-RUN01-P14-2_perfil_editado.png](RUN01/P14/E-RUN01-P14-2_perfil_editado.png) |
| E-RUN01-P14-3 | UI | Modal de login con el aviso de sesión expirada | [RUN01/P14/E-RUN01-P14-3_sesion_expirada.png](RUN01/P14/E-RUN01-P14-3_sesion_expirada.png) |
| E-RUN01-P14-4 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P14/E-RUN01-P14-4_bd_perfil_despues.txt](RUN01/P14/E-RUN01-P14-4_bd_perfil_despues.txt) |
| E-RUN01-P14-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P14/E-RUN01-P14-5_red_navegador.json](RUN01/P14/E-RUN01-P14-5_red_navegador.json) |
| E-RUN01-P14-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P14/E-RUN01-P14-6_api_suite.json](RUN01/P14/E-RUN01-P14-6_api_suite.json) |
| E-RUN01-P14-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P14/E-RUN01-P14-7_logs.txt](RUN01/P14/E-RUN01-P14-7_logs.txt) |
| E-RUN01-P15-1 | LOG | Salida del script de acceso directo a inventory | [RUN01/P15/E-RUN01-P15-1_salida_probar_acceso_directo.txt](RUN01/P15/E-RUN01-P15-1_salida_probar_acceso_directo.txt) |
| E-RUN01-P15-2 | LOG | Líneas de rechazo en el log de inventory durante la prueba | [RUN01/P15/E-RUN01-P15-2_log_inventory_rechazo.txt](RUN01/P15/E-RUN01-P15-2_log_inventory_rechazo.txt) |
| E-RUN01-P15-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P15/E-RUN01-P15-3_logs.txt](RUN01/P15/E-RUN01-P15-3_logs.txt) |
| E-RUN01-P16-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN01/P16/E-RUN01-P16-1_bd_productos_activos.txt](RUN01/P16/E-RUN01-P16-1_bd_productos_activos.txt) |
| E-RUN01-P16-2 | UI | Catálogo como visitante | [RUN01/P16/E-RUN01-P16-2_catalogo.png](RUN01/P16/E-RUN01-P16-2_catalogo.png) |
| E-RUN01-P16-3 | UI | Ofertas como visitante | [RUN01/P16/E-RUN01-P16-3_ofertas.png](RUN01/P16/E-RUN01-P16-3_ofertas.png) |
| E-RUN01-P16-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P16/E-RUN01-P16-4_red_navegador.json](RUN01/P16/E-RUN01-P16-4_red_navegador.json) |
| E-RUN01-P16-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P16/E-RUN01-P16-5_logs.txt](RUN01/P16/E-RUN01-P16-5_logs.txt) |
| E-RUN01-P17-1 | UI | Cuenta creada y sesión iniciada como Camila | [RUN01/P17/E-RUN01-P17-1_registro_camila.png](RUN01/P17/E-RUN01-P17-1_registro_camila.png) |
| E-RUN01-P17-2 | BD | quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae) | [RUN01/P17/E-RUN01-P17-2_bd_hash_camila.txt](RUN01/P17/E-RUN01-P17-2_bd_hash_camila.txt) |
| E-RUN01-P17-3 | UI | Mensaje de correo inexistente en el registro | [RUN01/P17/E-RUN01-P17-3_registro_rechazado.png](RUN01/P17/E-RUN01-P17-3_registro_rechazado.png) |
| E-RUN01-P17-4 | BD | quesoysabor_auth.usuarios {"email":"noexiste@correo.cl"} | [RUN01/P17/E-RUN01-P17-4_bd_noexiste.txt](RUN01/P17/E-RUN01-P17-4_bd_noexiste.txt) |
| E-RUN01-P17-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P17/E-RUN01-P17-5_red_navegador.json](RUN01/P17/E-RUN01-P17-5_red_navegador.json) |
| E-RUN01-P17-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P17/E-RUN01-P17-6_logs.txt](RUN01/P17/E-RUN01-P17-6_logs.txt) |
| E-RUN01-P18-1 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN01/P18/E-RUN01-P18-1_bd_especiado_antes.txt](RUN01/P18/E-RUN01-P18-1_bd_especiado_antes.txt) |
| E-RUN01-P18-2 | UI | Edición de Especiado con stock 10 | [RUN01/P18/E-RUN01-P18-2_editar_stock.png](RUN01/P18/E-RUN01-P18-2_editar_stock.png) |
| E-RUN01-P18-3 | UI | Tabla de administración con el stock nuevo | [RUN01/P18/E-RUN01-P18-3_stock_actualizado.png](RUN01/P18/E-RUN01-P18-3_stock_actualizado.png) |
| E-RUN01-P18-4 | UI | Catálogo público con Especiado disponible | [RUN01/P18/E-RUN01-P18-4_catalogo_disponible.png](RUN01/P18/E-RUN01-P18-4_catalogo_disponible.png) |
| E-RUN01-P18-5 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN01/P18/E-RUN01-P18-5_bd_especiado_despues.txt](RUN01/P18/E-RUN01-P18-5_bd_especiado_despues.txt) |
| E-RUN01-P18-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P18/E-RUN01-P18-6_red_navegador.json](RUN01/P18/E-RUN01-P18-6_red_navegador.json) |
| E-RUN01-P18-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P18/E-RUN01-P18-7_logs.txt](RUN01/P18/E-RUN01-P18-7_logs.txt) |
| E-RUN01-P19-1 | UI | Cuenta de despacho creada por el admin | [RUN01/P19/E-RUN01-P19-1_usuario_creado.png](RUN01/P19/E-RUN01-P19-1_usuario_creado.png) |
| E-RUN01-P19-2 | UI | Sesión del usuario nuevo en Despacho | [RUN01/P19/E-RUN01-P19-2_despacho_nuevo_entra.png](RUN01/P19/E-RUN01-P19-2_despacho_nuevo_entra.png) |
| E-RUN01-P19-3 | BD | Sesiones vigentes del usuario 6b091c667ac0cdfd30fbbd51 en quesoysabor_auth.sesiones (sin token_hash) | [RUN01/P19/E-RUN01-P19-3_bd_sesiones_antes.txt](RUN01/P19/E-RUN01-P19-3_bd_sesiones_antes.txt) |
| E-RUN01-P19-4 | UI | Cuenta desactivada en administración | [RUN01/P19/E-RUN01-P19-4_usuario_desactivado.png](RUN01/P19/E-RUN01-P19-4_usuario_desactivado.png) |
| E-RUN01-P19-5 | BD | quesoysabor_auth.usuarios {"email":"despacho2@quesoysabor.cl"} | [RUN01/P19/E-RUN01-P19-5_bd_usuario.txt](RUN01/P19/E-RUN01-P19-5_bd_usuario.txt) |
| E-RUN01-P19-6 | BD | Sesiones vigentes del usuario 6b091c667ac0cdfd30fbbd51 después de desactivarlo | [RUN01/P19/E-RUN01-P19-6_bd_sesiones_despues.txt](RUN01/P19/E-RUN01-P19-6_bd_sesiones_despues.txt) |
| E-RUN01-P19-7 | UI | La sesión del usuario desactivado expira y se pide entrar de nuevo | [RUN01/P19/E-RUN01-P19-7_token_revocado.png](RUN01/P19/E-RUN01-P19-7_token_revocado.png) |
| E-RUN01-P19-8 | UI | Login rechazado del usuario desactivado | [RUN01/P19/E-RUN01-P19-8_login_rechazado.png](RUN01/P19/E-RUN01-P19-8_login_rechazado.png) |
| E-RUN01-P19-9 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P19/E-RUN01-P19-9_red_navegador.json](RUN01/P19/E-RUN01-P19-9_red_navegador.json) |
| E-RUN01-P19-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P19/E-RUN01-P19-10_logs.txt](RUN01/P19/E-RUN01-P19-10_logs.txt) |
| E-RUN01-P20-1 | UI | Formulario de registro de cliente en el local | [RUN01/P20/E-RUN01-P20-1_formulario_cliente.png](RUN01/P20/E-RUN01-P20-1_formulario_cliente.png) |
| E-RUN01-P20-2 | UI | Lista de clientes con el RUT enmascarado | [RUN01/P20/E-RUN01-P20-2_cliente_en_lista.png](RUN01/P20/E-RUN01-P20-2_cliente_en_lista.png) |
| E-RUN01-P20-3 | BD | quesoysabor_clients.clientes {"email":"marta@correo.cl"} | [RUN01/P20/E-RUN01-P20-3_bd_cliente.txt](RUN01/P20/E-RUN01-P20-3_bd_cliente.txt) |
| E-RUN01-P20-4 | BD | quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo) | [RUN01/P20/E-RUN01-P20-4_bd_usuario.txt](RUN01/P20/E-RUN01-P20-4_bd_usuario.txt) |
| E-RUN01-P20-5 | UI | Sesión iniciada con la cuenta creada en el local | [RUN01/P20/E-RUN01-P20-5_cliente_inicia_sesion.png](RUN01/P20/E-RUN01-P20-5_cliente_inicia_sesion.png) |
| E-RUN01-P20-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P20/E-RUN01-P20-6_red_navegador.json](RUN01/P20/E-RUN01-P20-6_red_navegador.json) |
| E-RUN01-P20-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P20/E-RUN01-P20-7_logs.txt](RUN01/P20/E-RUN01-P20-7_logs.txt) |
| E-RUN01-P21-1 | BD | quesoysabor_orders.pedidos {"boleta":{"$ne":null}} | [RUN01/P21/E-RUN01-P21-1_bd_pedidos_con_boleta.txt](RUN01/P21/E-RUN01-P21-1_bd_pedidos_con_boleta.txt) |
| E-RUN01-P21-2 | UI | Caja del día vista por el cajero | [RUN01/P21/E-RUN01-P21-2_caja_del_dia.png](RUN01/P21/E-RUN01-P21-2_caja_del_dia.png) |
| E-RUN01-P21-3 | UI | Aviso de boleta reenviada | [RUN01/P21/E-RUN01-P21-3_boleta_reenviada.png](RUN01/P21/E-RUN01-P21-3_boleta_reenviada.png) |
| E-RUN01-P21-4 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b091c1ef5b7e420e3e20902","tipo":"pedido_pagado"} | [RUN01/P21/E-RUN01-P21-4_bd_bandeja_salida.txt](RUN01/P21/E-RUN01-P21-4_bd_bandeja_salida.txt) |
| E-RUN01-P21-5 | CORREO | Correo reenviado b4793fb3751745e5b4df75ecf4ca5700.eml | [RUN01/P21/E-RUN01-P21-5_correo_reenviado.eml](RUN01/P21/E-RUN01-P21-5_correo_reenviado.eml) |
| E-RUN01-P21-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P21/E-RUN01-P21-6_red_navegador.json](RUN01/P21/E-RUN01-P21-6_red_navegador.json) |
| E-RUN01-P21-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P21/E-RUN01-P21-7_logs.txt](RUN01/P21/E-RUN01-P21-7_logs.txt) |
| E-RUN01-P22-1 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN01/P22/E-RUN01-P22-1_bd_pedidos_pagados.txt](RUN01/P22/E-RUN01-P22-1_bd_pedidos_pagados.txt) |
| E-RUN01-P22-2 | BD | quesoysabor_inventory.productos {"stock":{"$lte":5}} | [RUN01/P22/E-RUN01-P22-2_bd_bajo_stock.txt](RUN01/P22/E-RUN01-P22-2_bd_bajo_stock.txt) |
| E-RUN01-P22-3 | UI | Reportes del período y panel de bajo stock | [RUN01/P22/E-RUN01-P22-3_reportes_periodo.png](RUN01/P22/E-RUN01-P22-3_reportes_periodo.png) |
| E-RUN01-P22-4 | UI | Error visible con desde mayor que hasta | [RUN01/P22/E-RUN01-P22-4_reportes_rango_invalido.png](RUN01/P22/E-RUN01-P22-4_reportes_rango_invalido.png) |
| E-RUN01-P22-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P22/E-RUN01-P22-5_red_navegador.json](RUN01/P22/E-RUN01-P22-5_red_navegador.json) |
| E-RUN01-P22-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P22/E-RUN01-P22-6_api_suite.json](RUN01/P22/E-RUN01-P22-6_api_suite.json) |
| E-RUN01-P22-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P22/E-RUN01-P22-7_logs.txt](RUN01/P22/E-RUN01-P22-7_logs.txt) |
| E-RUN01-P23-1 | UI | Mis pedidos cargado por GraphQL | [RUN01/P23/E-RUN01-P23-1_mis_pedidos_graphql.png](RUN01/P23/E-RUN01-P23-1_mis_pedidos_graphql.png) |
| E-RUN01-P23-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P23/E-RUN01-P23-2_logs.txt](RUN01/P23/E-RUN01-P23-2_logs.txt) |
| E-RUN01-P23-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P23/E-RUN01-P23-3_red_navegador.json](RUN01/P23/E-RUN01-P23-3_red_navegador.json) |
| E-RUN01-P24-1 | UI | Catálogo con inventory detenido | [RUN01/P24/E-RUN01-P24-1_catalogo_inventory_caido.png](RUN01/P24/E-RUN01-P24-1_catalogo_inventory_caido.png) |
| E-RUN01-P24-2 | UI | Mis pedidos con aviso de datos incompletos | [RUN01/P24/E-RUN01-P24-2_pedidos_inventory_caido.png](RUN01/P24/E-RUN01-P24-2_pedidos_inventory_caido.png) |
| E-RUN01-P24-3 | UI | Catálogo después de levantar inventory | [RUN01/P24/E-RUN01-P24-3_catalogo_recuperado.png](RUN01/P24/E-RUN01-P24-3_catalogo_recuperado.png) |
| E-RUN01-P24-4 | UI | Mis pedidos después de levantar inventory | [RUN01/P24/E-RUN01-P24-4_pedidos_recuperado.png](RUN01/P24/E-RUN01-P24-4_pedidos_recuperado.png) |
| E-RUN01-P24-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P24/E-RUN01-P24-5_logs.txt](RUN01/P24/E-RUN01-P24-5_logs.txt) |
| E-RUN01-P24-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P24/E-RUN01-P24-6_red_navegador.json](RUN01/P24/E-RUN01-P24-6_red_navegador.json) |
| E-RUN01-P24-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN01/P24/E-RUN01-P24-7_api_suite.json](RUN01/P24/E-RUN01-P24-7_api_suite.json) |
| E-RUN01-P25-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN01/P25/E-RUN01-P25-1_bd_pagados_orden_llegada.txt](RUN01/P25/E-RUN01-P25-1_bd_pagados_orden_llegada.txt) |
| E-RUN01-P25-2 | UI | Despacho con el filtro Pagados | [RUN01/P25/E-RUN01-P25-2_despacho_pagados.png](RUN01/P25/E-RUN01-P25-2_despacho_pagados.png) |
| E-RUN01-P25-3 | UI | Documento HTML de órdenes de despacho tal como lo abrió el navegador | [RUN01/P25/E-RUN01-P25-3_documento_ordenes.html](RUN01/P25/E-RUN01-P25-3_documento_ordenes.html) |
| E-RUN01-P25-4 | UI | Ventana de órdenes para imprimir | [RUN01/P25/E-RUN01-P25-4_ordenes_imprimir.png](RUN01/P25/E-RUN01-P25-4_ordenes_imprimir.png) |
| E-RUN01-P25-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P25/E-RUN01-P25-5_red_navegador.json](RUN01/P25/E-RUN01-P25-5_red_navegador.json) |
| E-RUN01-P25-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P25/E-RUN01-P25-6_logs.txt](RUN01/P25/E-RUN01-P25-6_logs.txt) |
| E-RUN01-P26-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN01/P26/E-RUN01-P26-1_P01m_bd_stock_chanco_antes.txt](RUN01/P26/E-RUN01-P26-1_P01m_bd_stock_chanco_antes.txt) |
| E-RUN01-P26-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN01/P26/E-RUN01-P26-2_P01m_catalogo_2_chanco.png](RUN01/P26/E-RUN01-P26-2_P01m_catalogo_2_chanco.png) |
| E-RUN01-P26-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN01/P26/E-RUN01-P26-3_P01m_carrito_despacho.png](RUN01/P26/E-RUN01-P26-3_P01m_carrito_despacho.png) |
| E-RUN01-P26-4 | UI | Aviso de pedido creado con el total del servidor | [RUN01/P26/E-RUN01-P26-4_P01m_carrito_pedido_creado.png](RUN01/P26/E-RUN01-P26-4_P01m_carrito_pedido_creado.png) |
| E-RUN01-P26-5 | UI | Pasarela simulada con el monto del pedido | [RUN01/P26/E-RUN01-P26-5_P01m_pasarela.png](RUN01/P26/E-RUN01-P26-5_P01m_pasarela.png) |
| E-RUN01-P26-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN01/P26/E-RUN01-P26-6_P01m_mis_pedidos_pagado.png](RUN01/P26/E-RUN01-P26-6_P01m_mis_pedidos_pagado.png) |
| E-RUN01-P26-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN01/P26/E-RUN01-P26-7_P01m_detalle_pedido.png](RUN01/P26/E-RUN01-P26-7_P01m_detalle_pedido.png) |
| E-RUN01-P26-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091c8ef5b7e420e3e2090c"}} | [RUN01/P26/E-RUN01-P26-8_P01m_bd_pedido.txt](RUN01/P26/E-RUN01-P26-8_P01m_bd_pedido.txt) |
| E-RUN01-P26-9 | BD | quesoysabor_payments.pagos {"order_id":"6b091c8ef5b7e420e3e2090c"} | [RUN01/P26/E-RUN01-P26-9_P01m_bd_pago.txt](RUN01/P26/E-RUN01-P26-9_P01m_bd_pago.txt) |
| E-RUN01-P26-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN01/P26/E-RUN01-P26-10_P01m_bd_stock_chanco_despues.txt](RUN01/P26/E-RUN01-P26-10_P01m_bd_stock_chanco_despues.txt) |
| E-RUN01-P26-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b091c8ef5b7e420e3e2090c"} | [RUN01/P26/E-RUN01-P26-11_P01m_bd_bandeja_salida.txt](RUN01/P26/E-RUN01-P26-11_P01m_bd_bandeja_salida.txt) |
| E-RUN01-P26-12 | CORREO | Correo de boleta ffe3c0e68d484084abe575db17935a08.eml de mensajeria/enviados | [RUN01/P26/E-RUN01-P26-12_P01m_correo_boleta.eml](RUN01/P26/E-RUN01-P26-12_P01m_correo_boleta.eml) |
| E-RUN01-P26-13 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P26/E-RUN01-P26-13_P10m_bd_perfil_antes.txt](RUN01/P26/E-RUN01-P26-13_P10m_bd_perfil_antes.txt) |
| E-RUN01-P26-14 | UI | Perfil con comuna Providencia y teléfono +56955556666 antes de guardar | [RUN01/P26/E-RUN01-P26-14_P10m_perfil_editado.png](RUN01/P26/E-RUN01-P26-14_P10m_perfil_editado.png) |
| E-RUN01-P26-15 | UI | Aviso "Perfil guardado." | [RUN01/P26/E-RUN01-P26-15_P10m_perfil_guardado.png](RUN01/P26/E-RUN01-P26-15_P10m_perfil_guardado.png) |
| E-RUN01-P26-16 | UI | Perfil después de recargar la página | [RUN01/P26/E-RUN01-P26-16_P10m_perfil_recargado.png](RUN01/P26/E-RUN01-P26-16_P10m_perfil_recargado.png) |
| E-RUN01-P26-17 | UI | Perfil después de cerrar sesión | [RUN01/P26/E-RUN01-P26-17_P10m_sesion_cerrada.png](RUN01/P26/E-RUN01-P26-17_P10m_sesion_cerrada.png) |
| E-RUN01-P26-18 | UI | Perfil en una sesión nueva | [RUN01/P26/E-RUN01-P26-18_P10m_perfil_sesion_nueva.png](RUN01/P26/E-RUN01-P26-18_P10m_perfil_sesion_nueva.png) |
| E-RUN01-P26-19 | BD | quesoysabor_clients.clientes {"_id":"6b091c0f03594deb309bcd4d"} | [RUN01/P26/E-RUN01-P26-19_P10m_bd_perfil_despues.txt](RUN01/P26/E-RUN01-P26-19_P10m_bd_perfil_despues.txt) |
| E-RUN01-P26-20 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN01/P26/E-RUN01-P26-20_P12m_admin_como_cliente.png](RUN01/P26/E-RUN01-P26-20_P12m_admin_como_cliente.png) |
| E-RUN01-P26-21 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN01/P26/E-RUN01-P26-21_logs.txt](RUN01/P26/E-RUN01-P26-21_logs.txt) |
| E-RUN01-P26-22 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN01/P26/E-RUN01-P26-22_red_navegador.json](RUN01/P26/E-RUN01-P26-22_red_navegador.json) |

## RUN02

| Evidencia | Tipo | Descripción | Ruta |
|---|---|---|---|
| E-RUN02-P01-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN02/P01/E-RUN02-P01-1_bd_stock_chanco_antes.txt](RUN02/P01/E-RUN02-P01-1_bd_stock_chanco_antes.txt) |
| E-RUN02-P01-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN02/P01/E-RUN02-P01-2_catalogo_2_chanco.png](RUN02/P01/E-RUN02-P01-2_catalogo_2_chanco.png) |
| E-RUN02-P01-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN02/P01/E-RUN02-P01-3_carrito_despacho.png](RUN02/P01/E-RUN02-P01-3_carrito_despacho.png) |
| E-RUN02-P01-4 | UI | Aviso de pedido creado con el total del servidor | [RUN02/P01/E-RUN02-P01-4_carrito_pedido_creado.png](RUN02/P01/E-RUN02-P01-4_carrito_pedido_creado.png) |
| E-RUN02-P01-5 | UI | Pasarela simulada con el monto del pedido | [RUN02/P01/E-RUN02-P01-5_pasarela.png](RUN02/P01/E-RUN02-P01-5_pasarela.png) |
| E-RUN02-P01-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN02/P01/E-RUN02-P01-6_mis_pedidos_pagado.png](RUN02/P01/E-RUN02-P01-6_mis_pedidos_pagado.png) |
| E-RUN02-P01-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN02/P01/E-RUN02-P01-7_detalle_pedido.png](RUN02/P01/E-RUN02-P01-7_detalle_pedido.png) |
| E-RUN02-P01-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cd3ad137cc5412b4b86"}} | [RUN02/P01/E-RUN02-P01-8_bd_pedido.txt](RUN02/P01/E-RUN02-P01-8_bd_pedido.txt) |
| E-RUN02-P01-9 | BD | quesoysabor_payments.pagos {"order_id":"6b091cd3ad137cc5412b4b86"} | [RUN02/P01/E-RUN02-P01-9_bd_pago.txt](RUN02/P01/E-RUN02-P01-9_bd_pago.txt) |
| E-RUN02-P01-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN02/P01/E-RUN02-P01-10_bd_stock_chanco_despues.txt](RUN02/P01/E-RUN02-P01-10_bd_stock_chanco_despues.txt) |
| E-RUN02-P01-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b091cd3ad137cc5412b4b86"} | [RUN02/P01/E-RUN02-P01-11_bd_bandeja_salida.txt](RUN02/P01/E-RUN02-P01-11_bd_bandeja_salida.txt) |
| E-RUN02-P01-12 | CORREO | Correo de boleta ddb9436a3fee4d438d0cf47bb43a32a2.eml de mensajeria/enviados | [RUN02/P01/E-RUN02-P01-12_correo_boleta.eml](RUN02/P01/E-RUN02-P01-12_correo_boleta.eml) |
| E-RUN02-P01-13 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P01/E-RUN02-P01-13_logs.txt](RUN02/P01/E-RUN02-P01-13_logs.txt) |
| E-RUN02-P01-14 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P01/E-RUN02-P01-14_red_navegador.json](RUN02/P01/E-RUN02-P01-14_red_navegador.json) |
| E-RUN02-P02-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b091cc4131eaad03c99af26"} | [RUN02/P02/E-RUN02-P02-1_bd_pedidos_ana_antes.txt](RUN02/P02/E-RUN02-P02-1_bd_pedidos_ana_antes.txt) |
| E-RUN02-P02-2 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN02/P02/E-RUN02-P02-2_bd_stock_azul_antes.txt](RUN02/P02/E-RUN02-P02-2_bd_stock_azul_antes.txt) |
| E-RUN02-P02-3 | UI | Carrito con 20 Azul Andino (stock 3) | [RUN02/P02/E-RUN02-P02-3_carrito_20_azul.png](RUN02/P02/E-RUN02-P02-3_carrito_20_azul.png) |
| E-RUN02-P02-4 | UI | Mensaje de stock insuficiente | [RUN02/P02/E-RUN02-P02-4_carrito_rechazo_stock.png](RUN02/P02/E-RUN02-P02-4_carrito_rechazo_stock.png) |
| E-RUN02-P02-5 | BD | quesoysabor_orders.pedidos {"user_id":"6b091cc4131eaad03c99af26"} | [RUN02/P02/E-RUN02-P02-5_bd_pedidos_ana_despues.txt](RUN02/P02/E-RUN02-P02-5_bd_pedidos_ana_despues.txt) |
| E-RUN02-P02-6 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN02/P02/E-RUN02-P02-6_bd_stock_azul_despues.txt](RUN02/P02/E-RUN02-P02-6_bd_stock_azul_despues.txt) |
| E-RUN02-P02-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P02/E-RUN02-P02-7_red_navegador.json](RUN02/P02/E-RUN02-P02-7_red_navegador.json) |
| E-RUN02-P02-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P02/E-RUN02-P02-8_logs.txt](RUN02/P02/E-RUN02-P02-8_logs.txt) |
| E-RUN02-P03-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN02/P03/E-RUN02-P03-1_bd_stock_chanco_antes.txt](RUN02/P03/E-RUN02-P03-1_bd_stock_chanco_antes.txt) |
| E-RUN02-P03-2 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03-72eba0fb-3f69-448a-b714-d2b2fd717429"} | [RUN02/P03/E-RUN02-P03-2_bd_pedidos_con_la_clave.txt](RUN02/P03/E-RUN02-P03-2_bd_pedidos_con_la_clave.txt) |
| E-RUN02-P03-3 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN02/P03/E-RUN02-P03-3_bd_stock_chanco_despues.txt](RUN02/P03/E-RUN02-P03-3_bd_stock_chanco_despues.txt) |
| E-RUN02-P03-4 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03b-4c576a7d-9cee-4a99-ad58-a06ca2f1410c"} | [RUN02/P03/E-RUN02-P03-4_bd_pedidos_clave_simultanea.txt](RUN02/P03/E-RUN02-P03-4_bd_pedidos_clave_simultanea.txt) |
| E-RUN02-P03-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P03/E-RUN02-P03-5_logs.txt](RUN02/P03/E-RUN02-P03-5_logs.txt) |
| E-RUN02-P03-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P03/E-RUN02-P03-6_api_suite.json](RUN02/P03/E-RUN02-P03-6_api_suite.json) |
| E-RUN02-P04-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN02/P04/E-RUN02-P04-1_mis_pedidos_pendiente.png](RUN02/P04/E-RUN02-P04-1_mis_pedidos_pendiente.png) |
| E-RUN02-P04-2 | UI | Pasarela simulada antes de rechazar | [RUN02/P04/E-RUN02-P04-2_pasarela.png](RUN02/P04/E-RUN02-P04-2_pasarela.png) |
| E-RUN02-P04-3 | UI | Aviso de pago rechazado y pedido aún pendiente | [RUN02/P04/E-RUN02-P04-3_pago_rechazado.png](RUN02/P04/E-RUN02-P04-3_pago_rechazado.png) |
| E-RUN02-P04-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091ce4ad137cc5412b4b8a"}} | [RUN02/P04/E-RUN02-P04-4_bd_pedido.txt](RUN02/P04/E-RUN02-P04-4_bd_pedido.txt) |
| E-RUN02-P04-5 | BD | quesoysabor_payments.pagos {"order_id":"6b091ce4ad137cc5412b4b8a"} | [RUN02/P04/E-RUN02-P04-5_bd_pago.txt](RUN02/P04/E-RUN02-P04-5_bd_pago.txt) |
| E-RUN02-P04-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P04/E-RUN02-P04-6_red_navegador.json](RUN02/P04/E-RUN02-P04-6_red_navegador.json) |
| E-RUN02-P04-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P04/E-RUN02-P04-7_api_suite.json](RUN02/P04/E-RUN02-P04-7_api_suite.json) |
| E-RUN02-P04-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P04/E-RUN02-P04-8_logs.txt](RUN02/P04/E-RUN02-P04-8_logs.txt) |
| E-RUN02-P05-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN02/P05/E-RUN02-P05-1_mis_pedidos_pendiente.png](RUN02/P05/E-RUN02-P05-1_mis_pedidos_pendiente.png) |
| E-RUN02-P05-2 | UI | Pasarela con "Enviar el aviso dos veces" marcado | [RUN02/P05/E-RUN02-P05-2_pasarela_duplicar.png](RUN02/P05/E-RUN02-P05-2_pasarela_duplicar.png) |
| E-RUN02-P05-3 | UI | Pago confirmado y pedido pagado | [RUN02/P05/E-RUN02-P05-3_pago_confirmado.png](RUN02/P05/E-RUN02-P05-3_pago_confirmado.png) |
| E-RUN02-P05-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091ce7ad137cc5412b4b8b"}} | [RUN02/P05/E-RUN02-P05-4_bd_pedido.txt](RUN02/P05/E-RUN02-P05-4_bd_pedido.txt) |
| E-RUN02-P05-5 | BD | quesoysabor_payments.pagos {"order_id":"6b091ce7ad137cc5412b4b8b"} | [RUN02/P05/E-RUN02-P05-5_bd_pago.txt](RUN02/P05/E-RUN02-P05-5_bd_pago.txt) |
| E-RUN02-P05-6 | BD | quesoysabor_payments.eventos_pasarela {"evento_id":"abc2de88-103f-4776-a274-e30593b0af83"} | [RUN02/P05/E-RUN02-P05-6_bd_eventos_pasarela.txt](RUN02/P05/E-RUN02-P05-6_bd_eventos_pasarela.txt) |
| E-RUN02-P05-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P05/E-RUN02-P05-7_logs.txt](RUN02/P05/E-RUN02-P05-7_logs.txt) |
| E-RUN02-P05-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P05/E-RUN02-P05-8_red_navegador.json](RUN02/P05/E-RUN02-P05-8_red_navegador.json) |
| E-RUN02-P05-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P05/E-RUN02-P05-9_api_suite.json](RUN02/P05/E-RUN02-P05-9_api_suite.json) |
| E-RUN02-P06-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN02/P06/E-RUN02-P06-1_mis_pedidos_pendiente.png](RUN02/P06/E-RUN02-P06-1_mis_pedidos_pendiente.png) |
| E-RUN02-P06-2 | UI | Pasarela abierta con el monto alterado en la URL | [RUN02/P06/E-RUN02-P06-2_pasarela_monto_alterado.png](RUN02/P06/E-RUN02-P06-2_pasarela_monto_alterado.png) |
| E-RUN02-P06-3 | UI | Aviso de error y pedido aún pendiente | [RUN02/P06/E-RUN02-P06-3_pago_error.png](RUN02/P06/E-RUN02-P06-3_pago_error.png) |
| E-RUN02-P06-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091ceead137cc5412b4b8c"}} | [RUN02/P06/E-RUN02-P06-4_bd_pedido.txt](RUN02/P06/E-RUN02-P06-4_bd_pedido.txt) |
| E-RUN02-P06-5 | BD | quesoysabor_payments.pagos {"order_id":"6b091ceead137cc5412b4b8c"} | [RUN02/P06/E-RUN02-P06-5_bd_pago.txt](RUN02/P06/E-RUN02-P06-5_bd_pago.txt) |
| E-RUN02-P06-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P06/E-RUN02-P06-6_logs.txt](RUN02/P06/E-RUN02-P06-6_logs.txt) |
| E-RUN02-P06-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P06/E-RUN02-P06-7_red_navegador.json](RUN02/P06/E-RUN02-P06-7_red_navegador.json) |
| E-RUN02-P06-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P06/E-RUN02-P06-8_api_suite.json](RUN02/P06/E-RUN02-P06-8_api_suite.json) |
| E-RUN02-P07-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN02/P07/E-RUN02-P07-1_bd_stock_quesillo_inicial.txt](RUN02/P07/E-RUN02-P07-1_bd_stock_quesillo_inicial.txt) |
| E-RUN02-P07-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf2ad137cc5412b4b8d"}} | [RUN02/P07/E-RUN02-P07-2_bd_pedido_precondicion.txt](RUN02/P07/E-RUN02-P07-2_bd_pedido_precondicion.txt) |
| E-RUN02-P07-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN02/P07/E-RUN02-P07-3_mis_pedidos_pagado.png](RUN02/P07/E-RUN02-P07-3_mis_pedidos_pagado.png) |
| E-RUN02-P07-4 | UI | Pedido anulado en Mis pedidos | [RUN02/P07/E-RUN02-P07-4_pedido_anulado.png](RUN02/P07/E-RUN02-P07-4_pedido_anulado.png) |
| E-RUN02-P07-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf2ad137cc5412b4b8d"}} | [RUN02/P07/E-RUN02-P07-5_bd_pedido.txt](RUN02/P07/E-RUN02-P07-5_bd_pedido.txt) |
| E-RUN02-P07-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN02/P07/E-RUN02-P07-6_bd_stock_quesillo_final.txt](RUN02/P07/E-RUN02-P07-6_bd_stock_quesillo_final.txt) |
| E-RUN02-P07-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P07/E-RUN02-P07-7_red_navegador.json](RUN02/P07/E-RUN02-P07-7_red_navegador.json) |
| E-RUN02-P07-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P07/E-RUN02-P07-8_api_suite.json](RUN02/P07/E-RUN02-P07-8_api_suite.json) |
| E-RUN02-P07-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P07/E-RUN02-P07-9_logs.txt](RUN02/P07/E-RUN02-P07-9_logs.txt) |
| E-RUN02-P08-1 | UI | Mis pedidos abierto con el pedido pagado (la página no se recarga) | [RUN02/P08/E-RUN02-P08-1_mis_pedidos_antes.png](RUN02/P08/E-RUN02-P08-1_mis_pedidos_antes.png) |
| E-RUN02-P08-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf6ad137cc5412b4b8e"}} | [RUN02/P08/E-RUN02-P08-2_bd_pedido_antes.txt](RUN02/P08/E-RUN02-P08-2_bd_pedido_antes.txt) |
| E-RUN02-P08-3 | UI | Mensaje de rechazo y pedido en preparación | [RUN02/P08/E-RUN02-P08-3_anular_rechazado.png](RUN02/P08/E-RUN02-P08-3_anular_rechazado.png) |
| E-RUN02-P08-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf6ad137cc5412b4b8e"}} | [RUN02/P08/E-RUN02-P08-4_bd_pedido_despues.txt](RUN02/P08/E-RUN02-P08-4_bd_pedido_despues.txt) |
| E-RUN02-P08-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P08/E-RUN02-P08-5_red_navegador.json](RUN02/P08/E-RUN02-P08-5_red_navegador.json) |
| E-RUN02-P08-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P08/E-RUN02-P08-6_api_suite.json](RUN02/P08/E-RUN02-P08-6_api_suite.json) |
| E-RUN02-P08-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P08/E-RUN02-P08-7_logs.txt](RUN02/P08/E-RUN02-P08-7_logs.txt) |
| E-RUN02-P09-1 | UI | Cola de pedidos pagados en despacho | [RUN02/P09/E-RUN02-P09-1_despacho_pagados.png](RUN02/P09/E-RUN02-P09-1_despacho_pagados.png) |
| E-RUN02-P09-2 | UI | Mensaje de rechazo del salto de estado | [RUN02/P09/E-RUN02-P09-2_salto_rechazado.png](RUN02/P09/E-RUN02-P09-2_salto_rechazado.png) |
| E-RUN02-P09-3 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf9ad137cc5412b4b8f"}} | [RUN02/P09/E-RUN02-P09-3_bd_tras_salto.txt](RUN02/P09/E-RUN02-P09-3_bd_tras_salto.txt) |
| E-RUN02-P09-4 | UI | Pedido avanzado a EN_PREPARACION | [RUN02/P09/E-RUN02-P09-4_avance_en_preparacion.png](RUN02/P09/E-RUN02-P09-4_avance_en_preparacion.png) |
| E-RUN02-P09-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf9ad137cc5412b4b8f"}} | [RUN02/P09/E-RUN02-P09-5_bd_en_preparacion.txt](RUN02/P09/E-RUN02-P09-5_bd_en_preparacion.txt) |
| E-RUN02-P09-6 | UI | Pedido avanzado a EN_REPARTO | [RUN02/P09/E-RUN02-P09-6_avance_en_reparto.png](RUN02/P09/E-RUN02-P09-6_avance_en_reparto.png) |
| E-RUN02-P09-7 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf9ad137cc5412b4b8f"}} | [RUN02/P09/E-RUN02-P09-7_bd_en_reparto.txt](RUN02/P09/E-RUN02-P09-7_bd_en_reparto.txt) |
| E-RUN02-P09-8 | UI | Pedido avanzado a ENTREGADO | [RUN02/P09/E-RUN02-P09-8_avance_entregado.png](RUN02/P09/E-RUN02-P09-8_avance_entregado.png) |
| E-RUN02-P09-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf9ad137cc5412b4b8f"}} | [RUN02/P09/E-RUN02-P09-9_bd_entregado.txt](RUN02/P09/E-RUN02-P09-9_bd_entregado.txt) |
| E-RUN02-P09-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P09/E-RUN02-P09-10_logs.txt](RUN02/P09/E-RUN02-P09-10_logs.txt) |
| E-RUN02-P09-11 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P09/E-RUN02-P09-11_red_navegador.json](RUN02/P09/E-RUN02-P09-11_red_navegador.json) |
| E-RUN02-P09-12 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P09/E-RUN02-P09-12_api_suite.json](RUN02/P09/E-RUN02-P09-12_api_suite.json) |
| E-RUN02-P10-1 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P10/E-RUN02-P10-1_bd_perfil_antes.txt](RUN02/P10/E-RUN02-P10-1_bd_perfil_antes.txt) |
| E-RUN02-P10-2 | UI | Perfil con comuna Ñuñoa y teléfono +56933334444 antes de guardar | [RUN02/P10/E-RUN02-P10-2_perfil_editado.png](RUN02/P10/E-RUN02-P10-2_perfil_editado.png) |
| E-RUN02-P10-3 | UI | Aviso "Perfil guardado." | [RUN02/P10/E-RUN02-P10-3_perfil_guardado.png](RUN02/P10/E-RUN02-P10-3_perfil_guardado.png) |
| E-RUN02-P10-4 | UI | Perfil después de recargar la página | [RUN02/P10/E-RUN02-P10-4_perfil_recargado.png](RUN02/P10/E-RUN02-P10-4_perfil_recargado.png) |
| E-RUN02-P10-5 | UI | Perfil después de cerrar sesión | [RUN02/P10/E-RUN02-P10-5_sesion_cerrada.png](RUN02/P10/E-RUN02-P10-5_sesion_cerrada.png) |
| E-RUN02-P10-6 | UI | Perfil en una sesión nueva | [RUN02/P10/E-RUN02-P10-6_perfil_sesion_nueva.png](RUN02/P10/E-RUN02-P10-6_perfil_sesion_nueva.png) |
| E-RUN02-P10-7 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P10/E-RUN02-P10-7_bd_perfil_despues.txt](RUN02/P10/E-RUN02-P10-7_bd_perfil_despues.txt) |
| E-RUN02-P10-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P10/E-RUN02-P10-8_red_navegador.json](RUN02/P10/E-RUN02-P10-8_red_navegador.json) |
| E-RUN02-P10-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P10/E-RUN02-P10-9_logs.txt](RUN02/P10/E-RUN02-P10-9_logs.txt) |
| E-RUN02-P11-1 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P11/E-RUN02-P11-1_bd_perfil_antes.txt](RUN02/P11/E-RUN02-P11-1_bd_perfil_antes.txt) |
| E-RUN02-P11-2 | UI | Perfil con RUT 11111111-2 antes de guardar | [RUN02/P11/E-RUN02-P11-2_rut_invalido.png](RUN02/P11/E-RUN02-P11-2_rut_invalido.png) |
| E-RUN02-P11-3 | UI | Mensaje de RUT inválido | [RUN02/P11/E-RUN02-P11-3_rut_rechazado.png](RUN02/P11/E-RUN02-P11-3_rut_rechazado.png) |
| E-RUN02-P11-4 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P11/E-RUN02-P11-4_bd_perfil_despues.txt](RUN02/P11/E-RUN02-P11-4_bd_perfil_despues.txt) |
| E-RUN02-P11-5 | UI | Perfil recargado con el RUT original | [RUN02/P11/E-RUN02-P11-5_perfil_recargado.png](RUN02/P11/E-RUN02-P11-5_perfil_recargado.png) |
| E-RUN02-P11-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P11/E-RUN02-P11-6_red_navegador.json](RUN02/P11/E-RUN02-P11-6_red_navegador.json) |
| E-RUN02-P11-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P11/E-RUN02-P11-7_logs.txt](RUN02/P11/E-RUN02-P11-7_logs.txt) |
| E-RUN02-P12-1 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN02/P12/E-RUN02-P12-1_admin_como_cliente.png](RUN02/P12/E-RUN02-P12-1_admin_como_cliente.png) |
| E-RUN02-P12-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P12/E-RUN02-P12-2_logs.txt](RUN02/P12/E-RUN02-P12-2_logs.txt) |
| E-RUN02-P12-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P12/E-RUN02-P12-3_red_navegador.json](RUN02/P12/E-RUN02-P12-3_red_navegador.json) |
| E-RUN02-P13-1 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091cf9ad137cc5412b4b8f"}} | [RUN02/P13/E-RUN02-P13-1_bd_pedido_de_ana.txt](RUN02/P13/E-RUN02-P13-1_bd_pedido_de_ana.txt) |
| E-RUN02-P13-2 | UI | Mis pedidos de pedro: no aparece el pedido de ana | [RUN02/P13/E-RUN02-P13-2_mis_pedidos_pedro.png](RUN02/P13/E-RUN02-P13-2_mis_pedidos_pedro.png) |
| E-RUN02-P13-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P13/E-RUN02-P13-3_logs.txt](RUN02/P13/E-RUN02-P13-3_logs.txt) |
| E-RUN02-P13-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P13/E-RUN02-P13-4_red_navegador.json](RUN02/P13/E-RUN02-P13-4_red_navegador.json) |
| E-RUN02-P14-1 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P14/E-RUN02-P14-1_bd_perfil_antes.txt](RUN02/P14/E-RUN02-P14-1_bd_perfil_antes.txt) |
| E-RUN02-P14-2 | UI | Perfil con un teléfono nuevo, todavía sin guardar | [RUN02/P14/E-RUN02-P14-2_perfil_editado.png](RUN02/P14/E-RUN02-P14-2_perfil_editado.png) |
| E-RUN02-P14-3 | UI | Modal de login con el aviso de sesión expirada | [RUN02/P14/E-RUN02-P14-3_sesion_expirada.png](RUN02/P14/E-RUN02-P14-3_sesion_expirada.png) |
| E-RUN02-P14-4 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P14/E-RUN02-P14-4_bd_perfil_despues.txt](RUN02/P14/E-RUN02-P14-4_bd_perfil_despues.txt) |
| E-RUN02-P14-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P14/E-RUN02-P14-5_red_navegador.json](RUN02/P14/E-RUN02-P14-5_red_navegador.json) |
| E-RUN02-P14-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P14/E-RUN02-P14-6_api_suite.json](RUN02/P14/E-RUN02-P14-6_api_suite.json) |
| E-RUN02-P14-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P14/E-RUN02-P14-7_logs.txt](RUN02/P14/E-RUN02-P14-7_logs.txt) |
| E-RUN02-P15-1 | LOG | Salida del script de acceso directo a inventory | [RUN02/P15/E-RUN02-P15-1_salida_probar_acceso_directo.txt](RUN02/P15/E-RUN02-P15-1_salida_probar_acceso_directo.txt) |
| E-RUN02-P15-2 | LOG | Líneas de rechazo en el log de inventory durante la prueba | [RUN02/P15/E-RUN02-P15-2_log_inventory_rechazo.txt](RUN02/P15/E-RUN02-P15-2_log_inventory_rechazo.txt) |
| E-RUN02-P15-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P15/E-RUN02-P15-3_logs.txt](RUN02/P15/E-RUN02-P15-3_logs.txt) |
| E-RUN02-P16-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN02/P16/E-RUN02-P16-1_bd_productos_activos.txt](RUN02/P16/E-RUN02-P16-1_bd_productos_activos.txt) |
| E-RUN02-P16-2 | UI | Catálogo como visitante | [RUN02/P16/E-RUN02-P16-2_catalogo.png](RUN02/P16/E-RUN02-P16-2_catalogo.png) |
| E-RUN02-P16-3 | UI | Ofertas como visitante | [RUN02/P16/E-RUN02-P16-3_ofertas.png](RUN02/P16/E-RUN02-P16-3_ofertas.png) |
| E-RUN02-P16-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P16/E-RUN02-P16-4_red_navegador.json](RUN02/P16/E-RUN02-P16-4_red_navegador.json) |
| E-RUN02-P16-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P16/E-RUN02-P16-5_logs.txt](RUN02/P16/E-RUN02-P16-5_logs.txt) |
| E-RUN02-P17-1 | UI | Cuenta creada y sesión iniciada como Camila | [RUN02/P17/E-RUN02-P17-1_registro_camila.png](RUN02/P17/E-RUN02-P17-1_registro_camila.png) |
| E-RUN02-P17-2 | BD | quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae) | [RUN02/P17/E-RUN02-P17-2_bd_hash_camila.txt](RUN02/P17/E-RUN02-P17-2_bd_hash_camila.txt) |
| E-RUN02-P17-3 | UI | Mensaje de correo inexistente en el registro | [RUN02/P17/E-RUN02-P17-3_registro_rechazado.png](RUN02/P17/E-RUN02-P17-3_registro_rechazado.png) |
| E-RUN02-P17-4 | BD | quesoysabor_auth.usuarios {"email":"noexiste@correo.cl"} | [RUN02/P17/E-RUN02-P17-4_bd_noexiste.txt](RUN02/P17/E-RUN02-P17-4_bd_noexiste.txt) |
| E-RUN02-P17-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P17/E-RUN02-P17-5_red_navegador.json](RUN02/P17/E-RUN02-P17-5_red_navegador.json) |
| E-RUN02-P17-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P17/E-RUN02-P17-6_logs.txt](RUN02/P17/E-RUN02-P17-6_logs.txt) |
| E-RUN02-P18-1 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN02/P18/E-RUN02-P18-1_bd_especiado_antes.txt](RUN02/P18/E-RUN02-P18-1_bd_especiado_antes.txt) |
| E-RUN02-P18-2 | UI | Edición de Especiado con stock 10 | [RUN02/P18/E-RUN02-P18-2_editar_stock.png](RUN02/P18/E-RUN02-P18-2_editar_stock.png) |
| E-RUN02-P18-3 | UI | Tabla de administración con el stock nuevo | [RUN02/P18/E-RUN02-P18-3_stock_actualizado.png](RUN02/P18/E-RUN02-P18-3_stock_actualizado.png) |
| E-RUN02-P18-4 | UI | Catálogo público con Especiado disponible | [RUN02/P18/E-RUN02-P18-4_catalogo_disponible.png](RUN02/P18/E-RUN02-P18-4_catalogo_disponible.png) |
| E-RUN02-P18-5 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN02/P18/E-RUN02-P18-5_bd_especiado_despues.txt](RUN02/P18/E-RUN02-P18-5_bd_especiado_despues.txt) |
| E-RUN02-P18-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P18/E-RUN02-P18-6_red_navegador.json](RUN02/P18/E-RUN02-P18-6_red_navegador.json) |
| E-RUN02-P18-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P18/E-RUN02-P18-7_logs.txt](RUN02/P18/E-RUN02-P18-7_logs.txt) |
| E-RUN02-P19-1 | UI | Cuenta de despacho creada por el admin | [RUN02/P19/E-RUN02-P19-1_usuario_creado.png](RUN02/P19/E-RUN02-P19-1_usuario_creado.png) |
| E-RUN02-P19-2 | UI | Sesión del usuario nuevo en Despacho | [RUN02/P19/E-RUN02-P19-2_despacho_nuevo_entra.png](RUN02/P19/E-RUN02-P19-2_despacho_nuevo_entra.png) |
| E-RUN02-P19-3 | BD | Sesiones vigentes del usuario 6b091d1bec582c24e7bb6338 en quesoysabor_auth.sesiones (sin token_hash) | [RUN02/P19/E-RUN02-P19-3_bd_sesiones_antes.txt](RUN02/P19/E-RUN02-P19-3_bd_sesiones_antes.txt) |
| E-RUN02-P19-4 | UI | Cuenta desactivada en administración | [RUN02/P19/E-RUN02-P19-4_usuario_desactivado.png](RUN02/P19/E-RUN02-P19-4_usuario_desactivado.png) |
| E-RUN02-P19-5 | BD | quesoysabor_auth.usuarios {"email":"despacho2@quesoysabor.cl"} | [RUN02/P19/E-RUN02-P19-5_bd_usuario.txt](RUN02/P19/E-RUN02-P19-5_bd_usuario.txt) |
| E-RUN02-P19-6 | BD | Sesiones vigentes del usuario 6b091d1bec582c24e7bb6338 después de desactivarlo | [RUN02/P19/E-RUN02-P19-6_bd_sesiones_despues.txt](RUN02/P19/E-RUN02-P19-6_bd_sesiones_despues.txt) |
| E-RUN02-P19-7 | UI | La sesión del usuario desactivado expira y se pide entrar de nuevo | [RUN02/P19/E-RUN02-P19-7_token_revocado.png](RUN02/P19/E-RUN02-P19-7_token_revocado.png) |
| E-RUN02-P19-8 | UI | Login rechazado del usuario desactivado | [RUN02/P19/E-RUN02-P19-8_login_rechazado.png](RUN02/P19/E-RUN02-P19-8_login_rechazado.png) |
| E-RUN02-P19-9 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P19/E-RUN02-P19-9_red_navegador.json](RUN02/P19/E-RUN02-P19-9_red_navegador.json) |
| E-RUN02-P19-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P19/E-RUN02-P19-10_logs.txt](RUN02/P19/E-RUN02-P19-10_logs.txt) |
| E-RUN02-P20-1 | UI | Formulario de registro de cliente en el local | [RUN02/P20/E-RUN02-P20-1_formulario_cliente.png](RUN02/P20/E-RUN02-P20-1_formulario_cliente.png) |
| E-RUN02-P20-2 | UI | Lista de clientes con el RUT enmascarado | [RUN02/P20/E-RUN02-P20-2_cliente_en_lista.png](RUN02/P20/E-RUN02-P20-2_cliente_en_lista.png) |
| E-RUN02-P20-3 | BD | quesoysabor_clients.clientes {"email":"marta@correo.cl"} | [RUN02/P20/E-RUN02-P20-3_bd_cliente.txt](RUN02/P20/E-RUN02-P20-3_bd_cliente.txt) |
| E-RUN02-P20-4 | BD | quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo) | [RUN02/P20/E-RUN02-P20-4_bd_usuario.txt](RUN02/P20/E-RUN02-P20-4_bd_usuario.txt) |
| E-RUN02-P20-5 | UI | Sesión iniciada con la cuenta creada en el local | [RUN02/P20/E-RUN02-P20-5_cliente_inicia_sesion.png](RUN02/P20/E-RUN02-P20-5_cliente_inicia_sesion.png) |
| E-RUN02-P20-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P20/E-RUN02-P20-6_red_navegador.json](RUN02/P20/E-RUN02-P20-6_red_navegador.json) |
| E-RUN02-P20-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P20/E-RUN02-P20-7_logs.txt](RUN02/P20/E-RUN02-P20-7_logs.txt) |
| E-RUN02-P21-1 | BD | quesoysabor_orders.pedidos {"boleta":{"$ne":null}} | [RUN02/P21/E-RUN02-P21-1_bd_pedidos_con_boleta.txt](RUN02/P21/E-RUN02-P21-1_bd_pedidos_con_boleta.txt) |
| E-RUN02-P21-2 | UI | Caja del día vista por el cajero | [RUN02/P21/E-RUN02-P21-2_caja_del_dia.png](RUN02/P21/E-RUN02-P21-2_caja_del_dia.png) |
| E-RUN02-P21-3 | UI | Aviso de boleta reenviada | [RUN02/P21/E-RUN02-P21-3_boleta_reenviada.png](RUN02/P21/E-RUN02-P21-3_boleta_reenviada.png) |
| E-RUN02-P21-4 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b091cd3ad137cc5412b4b86","tipo":"pedido_pagado"} | [RUN02/P21/E-RUN02-P21-4_bd_bandeja_salida.txt](RUN02/P21/E-RUN02-P21-4_bd_bandeja_salida.txt) |
| E-RUN02-P21-5 | CORREO | Correo reenviado 948bfffccb2a4091a61da50b2dfe495e.eml | [RUN02/P21/E-RUN02-P21-5_correo_reenviado.eml](RUN02/P21/E-RUN02-P21-5_correo_reenviado.eml) |
| E-RUN02-P21-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P21/E-RUN02-P21-6_red_navegador.json](RUN02/P21/E-RUN02-P21-6_red_navegador.json) |
| E-RUN02-P21-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P21/E-RUN02-P21-7_logs.txt](RUN02/P21/E-RUN02-P21-7_logs.txt) |
| E-RUN02-P22-1 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN02/P22/E-RUN02-P22-1_bd_pedidos_pagados.txt](RUN02/P22/E-RUN02-P22-1_bd_pedidos_pagados.txt) |
| E-RUN02-P22-2 | BD | quesoysabor_inventory.productos {"stock":{"$lte":5}} | [RUN02/P22/E-RUN02-P22-2_bd_bajo_stock.txt](RUN02/P22/E-RUN02-P22-2_bd_bajo_stock.txt) |
| E-RUN02-P22-3 | UI | Reportes del período y panel de bajo stock | [RUN02/P22/E-RUN02-P22-3_reportes_periodo.png](RUN02/P22/E-RUN02-P22-3_reportes_periodo.png) |
| E-RUN02-P22-4 | UI | Error visible con desde mayor que hasta | [RUN02/P22/E-RUN02-P22-4_reportes_rango_invalido.png](RUN02/P22/E-RUN02-P22-4_reportes_rango_invalido.png) |
| E-RUN02-P22-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P22/E-RUN02-P22-5_red_navegador.json](RUN02/P22/E-RUN02-P22-5_red_navegador.json) |
| E-RUN02-P22-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P22/E-RUN02-P22-6_api_suite.json](RUN02/P22/E-RUN02-P22-6_api_suite.json) |
| E-RUN02-P22-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P22/E-RUN02-P22-7_logs.txt](RUN02/P22/E-RUN02-P22-7_logs.txt) |
| E-RUN02-P23-1 | UI | Mis pedidos cargado por GraphQL | [RUN02/P23/E-RUN02-P23-1_mis_pedidos_graphql.png](RUN02/P23/E-RUN02-P23-1_mis_pedidos_graphql.png) |
| E-RUN02-P23-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P23/E-RUN02-P23-2_logs.txt](RUN02/P23/E-RUN02-P23-2_logs.txt) |
| E-RUN02-P23-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P23/E-RUN02-P23-3_red_navegador.json](RUN02/P23/E-RUN02-P23-3_red_navegador.json) |
| E-RUN02-P24-1 | UI | Catálogo con inventory detenido | [RUN02/P24/E-RUN02-P24-1_catalogo_inventory_caido.png](RUN02/P24/E-RUN02-P24-1_catalogo_inventory_caido.png) |
| E-RUN02-P24-2 | UI | Mis pedidos con aviso de datos incompletos | [RUN02/P24/E-RUN02-P24-2_pedidos_inventory_caido.png](RUN02/P24/E-RUN02-P24-2_pedidos_inventory_caido.png) |
| E-RUN02-P24-3 | UI | Catálogo después de levantar inventory | [RUN02/P24/E-RUN02-P24-3_catalogo_recuperado.png](RUN02/P24/E-RUN02-P24-3_catalogo_recuperado.png) |
| E-RUN02-P24-4 | UI | Mis pedidos después de levantar inventory | [RUN02/P24/E-RUN02-P24-4_pedidos_recuperado.png](RUN02/P24/E-RUN02-P24-4_pedidos_recuperado.png) |
| E-RUN02-P24-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P24/E-RUN02-P24-5_logs.txt](RUN02/P24/E-RUN02-P24-5_logs.txt) |
| E-RUN02-P24-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P24/E-RUN02-P24-6_red_navegador.json](RUN02/P24/E-RUN02-P24-6_red_navegador.json) |
| E-RUN02-P24-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN02/P24/E-RUN02-P24-7_api_suite.json](RUN02/P24/E-RUN02-P24-7_api_suite.json) |
| E-RUN02-P25-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN02/P25/E-RUN02-P25-1_bd_pagados_orden_llegada.txt](RUN02/P25/E-RUN02-P25-1_bd_pagados_orden_llegada.txt) |
| E-RUN02-P25-2 | UI | Despacho con el filtro Pagados | [RUN02/P25/E-RUN02-P25-2_despacho_pagados.png](RUN02/P25/E-RUN02-P25-2_despacho_pagados.png) |
| E-RUN02-P25-3 | UI | Documento HTML de órdenes de despacho tal como lo abrió el navegador | [RUN02/P25/E-RUN02-P25-3_documento_ordenes.html](RUN02/P25/E-RUN02-P25-3_documento_ordenes.html) |
| E-RUN02-P25-4 | UI | Ventana de órdenes para imprimir | [RUN02/P25/E-RUN02-P25-4_ordenes_imprimir.png](RUN02/P25/E-RUN02-P25-4_ordenes_imprimir.png) |
| E-RUN02-P25-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P25/E-RUN02-P25-5_red_navegador.json](RUN02/P25/E-RUN02-P25-5_red_navegador.json) |
| E-RUN02-P25-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P25/E-RUN02-P25-6_logs.txt](RUN02/P25/E-RUN02-P25-6_logs.txt) |
| E-RUN02-P26-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN02/P26/E-RUN02-P26-1_P01m_bd_stock_chanco_antes.txt](RUN02/P26/E-RUN02-P26-1_P01m_bd_stock_chanco_antes.txt) |
| E-RUN02-P26-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN02/P26/E-RUN02-P26-2_P01m_catalogo_2_chanco.png](RUN02/P26/E-RUN02-P26-2_P01m_catalogo_2_chanco.png) |
| E-RUN02-P26-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN02/P26/E-RUN02-P26-3_P01m_carrito_despacho.png](RUN02/P26/E-RUN02-P26-3_P01m_carrito_despacho.png) |
| E-RUN02-P26-4 | UI | Aviso de pedido creado con el total del servidor | [RUN02/P26/E-RUN02-P26-4_P01m_carrito_pedido_creado.png](RUN02/P26/E-RUN02-P26-4_P01m_carrito_pedido_creado.png) |
| E-RUN02-P26-5 | UI | Pasarela simulada con el monto del pedido | [RUN02/P26/E-RUN02-P26-5_P01m_pasarela.png](RUN02/P26/E-RUN02-P26-5_P01m_pasarela.png) |
| E-RUN02-P26-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN02/P26/E-RUN02-P26-6_P01m_mis_pedidos_pagado.png](RUN02/P26/E-RUN02-P26-6_P01m_mis_pedidos_pagado.png) |
| E-RUN02-P26-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN02/P26/E-RUN02-P26-7_P01m_detalle_pedido.png](RUN02/P26/E-RUN02-P26-7_P01m_detalle_pedido.png) |
| E-RUN02-P26-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b091d42ad137cc5412b4b90"}} | [RUN02/P26/E-RUN02-P26-8_P01m_bd_pedido.txt](RUN02/P26/E-RUN02-P26-8_P01m_bd_pedido.txt) |
| E-RUN02-P26-9 | BD | quesoysabor_payments.pagos {"order_id":"6b091d42ad137cc5412b4b90"} | [RUN02/P26/E-RUN02-P26-9_P01m_bd_pago.txt](RUN02/P26/E-RUN02-P26-9_P01m_bd_pago.txt) |
| E-RUN02-P26-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN02/P26/E-RUN02-P26-10_P01m_bd_stock_chanco_despues.txt](RUN02/P26/E-RUN02-P26-10_P01m_bd_stock_chanco_despues.txt) |
| E-RUN02-P26-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b091d42ad137cc5412b4b90"} | [RUN02/P26/E-RUN02-P26-11_P01m_bd_bandeja_salida.txt](RUN02/P26/E-RUN02-P26-11_P01m_bd_bandeja_salida.txt) |
| E-RUN02-P26-12 | CORREO | Correo de boleta c281bb60d16842b399f5db28770a6b22.eml de mensajeria/enviados | [RUN02/P26/E-RUN02-P26-12_P01m_correo_boleta.eml](RUN02/P26/E-RUN02-P26-12_P01m_correo_boleta.eml) |
| E-RUN02-P26-13 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P26/E-RUN02-P26-13_P10m_bd_perfil_antes.txt](RUN02/P26/E-RUN02-P26-13_P10m_bd_perfil_antes.txt) |
| E-RUN02-P26-14 | UI | Perfil con comuna Providencia y teléfono +56955556666 antes de guardar | [RUN02/P26/E-RUN02-P26-14_P10m_perfil_editado.png](RUN02/P26/E-RUN02-P26-14_P10m_perfil_editado.png) |
| E-RUN02-P26-15 | UI | Aviso "Perfil guardado." | [RUN02/P26/E-RUN02-P26-15_P10m_perfil_guardado.png](RUN02/P26/E-RUN02-P26-15_P10m_perfil_guardado.png) |
| E-RUN02-P26-16 | UI | Perfil después de recargar la página | [RUN02/P26/E-RUN02-P26-16_P10m_perfil_recargado.png](RUN02/P26/E-RUN02-P26-16_P10m_perfil_recargado.png) |
| E-RUN02-P26-17 | UI | Perfil después de cerrar sesión | [RUN02/P26/E-RUN02-P26-17_P10m_sesion_cerrada.png](RUN02/P26/E-RUN02-P26-17_P10m_sesion_cerrada.png) |
| E-RUN02-P26-18 | UI | Perfil en una sesión nueva | [RUN02/P26/E-RUN02-P26-18_P10m_perfil_sesion_nueva.png](RUN02/P26/E-RUN02-P26-18_P10m_perfil_sesion_nueva.png) |
| E-RUN02-P26-19 | BD | quesoysabor_clients.clientes {"_id":"6b091cc4131eaad03c99af26"} | [RUN02/P26/E-RUN02-P26-19_P10m_bd_perfil_despues.txt](RUN02/P26/E-RUN02-P26-19_P10m_bd_perfil_despues.txt) |
| E-RUN02-P26-20 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN02/P26/E-RUN02-P26-20_P12m_admin_como_cliente.png](RUN02/P26/E-RUN02-P26-20_P12m_admin_como_cliente.png) |
| E-RUN02-P26-21 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN02/P26/E-RUN02-P26-21_logs.txt](RUN02/P26/E-RUN02-P26-21_logs.txt) |
| E-RUN02-P26-22 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN02/P26/E-RUN02-P26-22_red_navegador.json](RUN02/P26/E-RUN02-P26-22_red_navegador.json) |

## RUN03

| Evidencia | Tipo | Descripción | Ruta |
|---|---|---|---|
| E-RUN03-P01-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN03/P01/E-RUN03-P01-1_bd_stock_chanco_antes.txt](RUN03/P01/E-RUN03-P01-1_bd_stock_chanco_antes.txt) |
| E-RUN03-P01-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN03/P01/E-RUN03-P01-2_catalogo_2_chanco.png](RUN03/P01/E-RUN03-P01-2_catalogo_2_chanco.png) |
| E-RUN03-P01-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN03/P01/E-RUN03-P01-3_carrito_despacho.png](RUN03/P01/E-RUN03-P01-3_carrito_despacho.png) |
| E-RUN03-P01-4 | UI | Aviso de pedido creado con el total del servidor | [RUN03/P01/E-RUN03-P01-4_carrito_pedido_creado.png](RUN03/P01/E-RUN03-P01-4_carrito_pedido_creado.png) |
| E-RUN03-P01-5 | UI | Pasarela simulada con el monto del pedido | [RUN03/P01/E-RUN03-P01-5_pasarela.png](RUN03/P01/E-RUN03-P01-5_pasarela.png) |
| E-RUN03-P01-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN03/P01/E-RUN03-P01-6_mis_pedidos_pagado.png](RUN03/P01/E-RUN03-P01-6_mis_pedidos_pagado.png) |
| E-RUN03-P01-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN03/P01/E-RUN03-P01-7_detalle_pedido.png](RUN03/P01/E-RUN03-P01-7_detalle_pedido.png) |
| E-RUN03-P01-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aef3e4c0070c92996022"}} | [RUN03/P01/E-RUN03-P01-8_bd_pedido.txt](RUN03/P01/E-RUN03-P01-8_bd_pedido.txt) |
| E-RUN03-P01-9 | BD | quesoysabor_payments.pagos {"order_id":"6b09aef3e4c0070c92996022"} | [RUN03/P01/E-RUN03-P01-9_bd_pago.txt](RUN03/P01/E-RUN03-P01-9_bd_pago.txt) |
| E-RUN03-P01-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN03/P01/E-RUN03-P01-10_bd_stock_chanco_despues.txt](RUN03/P01/E-RUN03-P01-10_bd_stock_chanco_despues.txt) |
| E-RUN03-P01-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b09aef3e4c0070c92996022"} | [RUN03/P01/E-RUN03-P01-11_bd_bandeja_salida.txt](RUN03/P01/E-RUN03-P01-11_bd_bandeja_salida.txt) |
| E-RUN03-P01-12 | CORREO | Correo de boleta c879a08ed089415b95e5ff60715dc708.eml de mensajeria/enviados | [RUN03/P01/E-RUN03-P01-12_correo_boleta.eml](RUN03/P01/E-RUN03-P01-12_correo_boleta.eml) |
| E-RUN03-P01-13 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P01/E-RUN03-P01-13_logs.txt](RUN03/P01/E-RUN03-P01-13_logs.txt) |
| E-RUN03-P01-14 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P01/E-RUN03-P01-14_red_navegador.json](RUN03/P01/E-RUN03-P01-14_red_navegador.json) |
| E-RUN03-P02-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P02/E-RUN03-P02-1_bd_pedidos_ana_antes.txt](RUN03/P02/E-RUN03-P02-1_bd_pedidos_ana_antes.txt) |
| E-RUN03-P02-2 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN03/P02/E-RUN03-P02-2_bd_stock_azul_antes.txt](RUN03/P02/E-RUN03-P02-2_bd_stock_azul_antes.txt) |
| E-RUN03-P02-3 | UI | Carrito con 20 Azul Andino (stock 3) | [RUN03/P02/E-RUN03-P02-3_carrito_20_azul.png](RUN03/P02/E-RUN03-P02-3_carrito_20_azul.png) |
| E-RUN03-P02-4 | UI | Mensaje de stock insuficiente | [RUN03/P02/E-RUN03-P02-4_carrito_rechazo_stock.png](RUN03/P02/E-RUN03-P02-4_carrito_rechazo_stock.png) |
| E-RUN03-P02-5 | BD | quesoysabor_orders.pedidos {"user_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P02/E-RUN03-P02-5_bd_pedidos_ana_despues.txt](RUN03/P02/E-RUN03-P02-5_bd_pedidos_ana_despues.txt) |
| E-RUN03-P02-6 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN03/P02/E-RUN03-P02-6_bd_stock_azul_despues.txt](RUN03/P02/E-RUN03-P02-6_bd_stock_azul_despues.txt) |
| E-RUN03-P02-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P02/E-RUN03-P02-7_red_navegador.json](RUN03/P02/E-RUN03-P02-7_red_navegador.json) |
| E-RUN03-P02-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P02/E-RUN03-P02-8_logs.txt](RUN03/P02/E-RUN03-P02-8_logs.txt) |
| E-RUN03-P03-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN03/P03/E-RUN03-P03-1_bd_stock_chanco_antes.txt](RUN03/P03/E-RUN03-P03-1_bd_stock_chanco_antes.txt) |
| E-RUN03-P03-2 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03-72ac3bc4-a838-496a-84e7-045c7c74af3b"} | [RUN03/P03/E-RUN03-P03-2_bd_pedidos_con_la_clave.txt](RUN03/P03/E-RUN03-P03-2_bd_pedidos_con_la_clave.txt) |
| E-RUN03-P03-3 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN03/P03/E-RUN03-P03-3_bd_stock_chanco_despues.txt](RUN03/P03/E-RUN03-P03-3_bd_stock_chanco_despues.txt) |
| E-RUN03-P03-4 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03b-9470bc33-1a7e-4c38-b10e-cf99c60069f6"} | [RUN03/P03/E-RUN03-P03-4_bd_pedidos_clave_simultanea.txt](RUN03/P03/E-RUN03-P03-4_bd_pedidos_clave_simultanea.txt) |
| E-RUN03-P03-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P03/E-RUN03-P03-5_logs.txt](RUN03/P03/E-RUN03-P03-5_logs.txt) |
| E-RUN03-P03-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P03/E-RUN03-P03-6_api_suite.json](RUN03/P03/E-RUN03-P03-6_api_suite.json) |
| E-RUN03-P04-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN03/P04/E-RUN03-P04-1_mis_pedidos_pendiente.png](RUN03/P04/E-RUN03-P04-1_mis_pedidos_pendiente.png) |
| E-RUN03-P04-2 | UI | Pasarela simulada antes de rechazar | [RUN03/P04/E-RUN03-P04-2_pasarela.png](RUN03/P04/E-RUN03-P04-2_pasarela.png) |
| E-RUN03-P04-3 | UI | Aviso de pago rechazado y pedido aún pendiente | [RUN03/P04/E-RUN03-P04-3_pago_rechazado.png](RUN03/P04/E-RUN03-P04-3_pago_rechazado.png) |
| E-RUN03-P04-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af03e4c0070c92996026"}} | [RUN03/P04/E-RUN03-P04-4_bd_pedido.txt](RUN03/P04/E-RUN03-P04-4_bd_pedido.txt) |
| E-RUN03-P04-5 | BD | quesoysabor_payments.pagos {"order_id":"6b09af03e4c0070c92996026"} | [RUN03/P04/E-RUN03-P04-5_bd_pago.txt](RUN03/P04/E-RUN03-P04-5_bd_pago.txt) |
| E-RUN03-P04-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P04/E-RUN03-P04-6_red_navegador.json](RUN03/P04/E-RUN03-P04-6_red_navegador.json) |
| E-RUN03-P04-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P04/E-RUN03-P04-7_api_suite.json](RUN03/P04/E-RUN03-P04-7_api_suite.json) |
| E-RUN03-P04-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P04/E-RUN03-P04-8_logs.txt](RUN03/P04/E-RUN03-P04-8_logs.txt) |
| E-RUN03-P05-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN03/P05/E-RUN03-P05-1_mis_pedidos_pendiente.png](RUN03/P05/E-RUN03-P05-1_mis_pedidos_pendiente.png) |
| E-RUN03-P05-2 | UI | Pasarela con "Enviar el aviso dos veces" marcado | [RUN03/P05/E-RUN03-P05-2_pasarela_duplicar.png](RUN03/P05/E-RUN03-P05-2_pasarela_duplicar.png) |
| E-RUN03-P05-3 | UI | Pago confirmado y pedido pagado | [RUN03/P05/E-RUN03-P05-3_pago_confirmado.png](RUN03/P05/E-RUN03-P05-3_pago_confirmado.png) |
| E-RUN03-P05-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af05e4c0070c92996027"}} | [RUN03/P05/E-RUN03-P05-4_bd_pedido.txt](RUN03/P05/E-RUN03-P05-4_bd_pedido.txt) |
| E-RUN03-P05-5 | BD | quesoysabor_payments.pagos {"order_id":"6b09af05e4c0070c92996027"} | [RUN03/P05/E-RUN03-P05-5_bd_pago.txt](RUN03/P05/E-RUN03-P05-5_bd_pago.txt) |
| E-RUN03-P05-6 | BD | quesoysabor_payments.eventos_pasarela {"evento_id":"7f359a64-c2a1-4b31-936d-43a12cb5ea37"} | [RUN03/P05/E-RUN03-P05-6_bd_eventos_pasarela.txt](RUN03/P05/E-RUN03-P05-6_bd_eventos_pasarela.txt) |
| E-RUN03-P05-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P05/E-RUN03-P05-7_logs.txt](RUN03/P05/E-RUN03-P05-7_logs.txt) |
| E-RUN03-P05-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P05/E-RUN03-P05-8_red_navegador.json](RUN03/P05/E-RUN03-P05-8_red_navegador.json) |
| E-RUN03-P05-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P05/E-RUN03-P05-9_api_suite.json](RUN03/P05/E-RUN03-P05-9_api_suite.json) |
| E-RUN03-P06-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN03/P06/E-RUN03-P06-1_mis_pedidos_pendiente.png](RUN03/P06/E-RUN03-P06-1_mis_pedidos_pendiente.png) |
| E-RUN03-P06-2 | UI | Pasarela abierta con el monto alterado en la URL | [RUN03/P06/E-RUN03-P06-2_pasarela_monto_alterado.png](RUN03/P06/E-RUN03-P06-2_pasarela_monto_alterado.png) |
| E-RUN03-P06-3 | UI | Aviso de error y pedido aún pendiente | [RUN03/P06/E-RUN03-P06-3_pago_error.png](RUN03/P06/E-RUN03-P06-3_pago_error.png) |
| E-RUN03-P06-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af0ce4c0070c92996028"}} | [RUN03/P06/E-RUN03-P06-4_bd_pedido.txt](RUN03/P06/E-RUN03-P06-4_bd_pedido.txt) |
| E-RUN03-P06-5 | BD | quesoysabor_payments.pagos {"order_id":"6b09af0ce4c0070c92996028"} | [RUN03/P06/E-RUN03-P06-5_bd_pago.txt](RUN03/P06/E-RUN03-P06-5_bd_pago.txt) |
| E-RUN03-P06-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P06/E-RUN03-P06-6_logs.txt](RUN03/P06/E-RUN03-P06-6_logs.txt) |
| E-RUN03-P06-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P06/E-RUN03-P06-7_red_navegador.json](RUN03/P06/E-RUN03-P06-7_red_navegador.json) |
| E-RUN03-P06-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P06/E-RUN03-P06-8_api_suite.json](RUN03/P06/E-RUN03-P06-8_api_suite.json) |
| E-RUN03-P07-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN03/P07/E-RUN03-P07-1_bd_stock_quesillo_inicial.txt](RUN03/P07/E-RUN03-P07-1_bd_stock_quesillo_inicial.txt) |
| E-RUN03-P07-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af0fe4c0070c92996029"}} | [RUN03/P07/E-RUN03-P07-2_bd_pedido_precondicion.txt](RUN03/P07/E-RUN03-P07-2_bd_pedido_precondicion.txt) |
| E-RUN03-P07-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN03/P07/E-RUN03-P07-3_mis_pedidos_pagado.png](RUN03/P07/E-RUN03-P07-3_mis_pedidos_pagado.png) |
| E-RUN03-P07-4 | UI | Pedido anulado en Mis pedidos | [RUN03/P07/E-RUN03-P07-4_pedido_anulado.png](RUN03/P07/E-RUN03-P07-4_pedido_anulado.png) |
| E-RUN03-P07-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af0fe4c0070c92996029"}} | [RUN03/P07/E-RUN03-P07-5_bd_pedido.txt](RUN03/P07/E-RUN03-P07-5_bd_pedido.txt) |
| E-RUN03-P07-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN03/P07/E-RUN03-P07-6_bd_stock_quesillo_final.txt](RUN03/P07/E-RUN03-P07-6_bd_stock_quesillo_final.txt) |
| E-RUN03-P07-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P07/E-RUN03-P07-7_red_navegador.json](RUN03/P07/E-RUN03-P07-7_red_navegador.json) |
| E-RUN03-P07-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P07/E-RUN03-P07-8_api_suite.json](RUN03/P07/E-RUN03-P07-8_api_suite.json) |
| E-RUN03-P07-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P07/E-RUN03-P07-9_logs.txt](RUN03/P07/E-RUN03-P07-9_logs.txt) |
| E-RUN03-P08-1 | UI | Mis pedidos abierto con el pedido pagado (la página no se recarga) | [RUN03/P08/E-RUN03-P08-1_mis_pedidos_antes.png](RUN03/P08/E-RUN03-P08-1_mis_pedidos_antes.png) |
| E-RUN03-P08-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af13e4c0070c9299602a"}} | [RUN03/P08/E-RUN03-P08-2_bd_pedido_antes.txt](RUN03/P08/E-RUN03-P08-2_bd_pedido_antes.txt) |
| E-RUN03-P08-3 | UI | Mensaje de rechazo y pedido en preparación | [RUN03/P08/E-RUN03-P08-3_anular_rechazado.png](RUN03/P08/E-RUN03-P08-3_anular_rechazado.png) |
| E-RUN03-P08-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af13e4c0070c9299602a"}} | [RUN03/P08/E-RUN03-P08-4_bd_pedido_despues.txt](RUN03/P08/E-RUN03-P08-4_bd_pedido_despues.txt) |
| E-RUN03-P08-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P08/E-RUN03-P08-5_red_navegador.json](RUN03/P08/E-RUN03-P08-5_red_navegador.json) |
| E-RUN03-P08-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P08/E-RUN03-P08-6_api_suite.json](RUN03/P08/E-RUN03-P08-6_api_suite.json) |
| E-RUN03-P08-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P08/E-RUN03-P08-7_logs.txt](RUN03/P08/E-RUN03-P08-7_logs.txt) |
| E-RUN03-P09-1 | UI | Cola de pedidos pagados en despacho | [RUN03/P09/E-RUN03-P09-1_despacho_pagados.png](RUN03/P09/E-RUN03-P09-1_despacho_pagados.png) |
| E-RUN03-P09-2 | UI | Mensaje de rechazo del salto de estado | [RUN03/P09/E-RUN03-P09-2_salto_rechazado.png](RUN03/P09/E-RUN03-P09-2_salto_rechazado.png) |
| E-RUN03-P09-3 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af16e4c0070c9299602b"}} | [RUN03/P09/E-RUN03-P09-3_bd_tras_salto.txt](RUN03/P09/E-RUN03-P09-3_bd_tras_salto.txt) |
| E-RUN03-P09-4 | UI | Pedido avanzado a EN_PREPARACION | [RUN03/P09/E-RUN03-P09-4_avance_en_preparacion.png](RUN03/P09/E-RUN03-P09-4_avance_en_preparacion.png) |
| E-RUN03-P09-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af16e4c0070c9299602b"}} | [RUN03/P09/E-RUN03-P09-5_bd_en_preparacion.txt](RUN03/P09/E-RUN03-P09-5_bd_en_preparacion.txt) |
| E-RUN03-P09-6 | UI | Pedido avanzado a EN_REPARTO | [RUN03/P09/E-RUN03-P09-6_avance_en_reparto.png](RUN03/P09/E-RUN03-P09-6_avance_en_reparto.png) |
| E-RUN03-P09-7 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af16e4c0070c9299602b"}} | [RUN03/P09/E-RUN03-P09-7_bd_en_reparto.txt](RUN03/P09/E-RUN03-P09-7_bd_en_reparto.txt) |
| E-RUN03-P09-8 | UI | Pedido avanzado a ENTREGADO | [RUN03/P09/E-RUN03-P09-8_avance_entregado.png](RUN03/P09/E-RUN03-P09-8_avance_entregado.png) |
| E-RUN03-P09-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af16e4c0070c9299602b"}} | [RUN03/P09/E-RUN03-P09-9_bd_entregado.txt](RUN03/P09/E-RUN03-P09-9_bd_entregado.txt) |
| E-RUN03-P09-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P09/E-RUN03-P09-10_logs.txt](RUN03/P09/E-RUN03-P09-10_logs.txt) |
| E-RUN03-P09-11 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P09/E-RUN03-P09-11_red_navegador.json](RUN03/P09/E-RUN03-P09-11_red_navegador.json) |
| E-RUN03-P09-12 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P09/E-RUN03-P09-12_api_suite.json](RUN03/P09/E-RUN03-P09-12_api_suite.json) |
| E-RUN03-P10-1 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P10/E-RUN03-P10-1_bd_perfil_antes.txt](RUN03/P10/E-RUN03-P10-1_bd_perfil_antes.txt) |
| E-RUN03-P10-2 | UI | Perfil con comuna Ñuñoa y teléfono +56933334444 antes de guardar | [RUN03/P10/E-RUN03-P10-2_perfil_editado.png](RUN03/P10/E-RUN03-P10-2_perfil_editado.png) |
| E-RUN03-P10-3 | UI | Aviso "Perfil guardado." | [RUN03/P10/E-RUN03-P10-3_perfil_guardado.png](RUN03/P10/E-RUN03-P10-3_perfil_guardado.png) |
| E-RUN03-P10-4 | UI | Perfil después de recargar la página | [RUN03/P10/E-RUN03-P10-4_perfil_recargado.png](RUN03/P10/E-RUN03-P10-4_perfil_recargado.png) |
| E-RUN03-P10-5 | UI | Perfil después de cerrar sesión | [RUN03/P10/E-RUN03-P10-5_sesion_cerrada.png](RUN03/P10/E-RUN03-P10-5_sesion_cerrada.png) |
| E-RUN03-P10-6 | UI | Perfil en una sesión nueva | [RUN03/P10/E-RUN03-P10-6_perfil_sesion_nueva.png](RUN03/P10/E-RUN03-P10-6_perfil_sesion_nueva.png) |
| E-RUN03-P10-7 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P10/E-RUN03-P10-7_bd_perfil_despues.txt](RUN03/P10/E-RUN03-P10-7_bd_perfil_despues.txt) |
| E-RUN03-P10-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P10/E-RUN03-P10-8_red_navegador.json](RUN03/P10/E-RUN03-P10-8_red_navegador.json) |
| E-RUN03-P10-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P10/E-RUN03-P10-9_logs.txt](RUN03/P10/E-RUN03-P10-9_logs.txt) |
| E-RUN03-P11-1 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P11/E-RUN03-P11-1_bd_perfil_antes.txt](RUN03/P11/E-RUN03-P11-1_bd_perfil_antes.txt) |
| E-RUN03-P11-2 | UI | Perfil con RUT 11111111-2 antes de guardar | [RUN03/P11/E-RUN03-P11-2_rut_invalido.png](RUN03/P11/E-RUN03-P11-2_rut_invalido.png) |
| E-RUN03-P11-3 | UI | Mensaje de RUT inválido | [RUN03/P11/E-RUN03-P11-3_rut_rechazado.png](RUN03/P11/E-RUN03-P11-3_rut_rechazado.png) |
| E-RUN03-P11-4 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P11/E-RUN03-P11-4_bd_perfil_despues.txt](RUN03/P11/E-RUN03-P11-4_bd_perfil_despues.txt) |
| E-RUN03-P11-5 | UI | Perfil recargado con el RUT original | [RUN03/P11/E-RUN03-P11-5_perfil_recargado.png](RUN03/P11/E-RUN03-P11-5_perfil_recargado.png) |
| E-RUN03-P11-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P11/E-RUN03-P11-6_red_navegador.json](RUN03/P11/E-RUN03-P11-6_red_navegador.json) |
| E-RUN03-P11-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P11/E-RUN03-P11-7_logs.txt](RUN03/P11/E-RUN03-P11-7_logs.txt) |
| E-RUN03-P12-1 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P12/E-RUN03-P12-1_admin_como_cliente.png](RUN03/P12/E-RUN03-P12-1_admin_como_cliente.png) |
| E-RUN03-P12-2 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P12/E-RUN03-P12-2_despacho_como_cliente.png](RUN03/P12/E-RUN03-P12-2_despacho_como_cliente.png) |
| E-RUN03-P12-3 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P12/E-RUN03-P12-3_caja_como_cliente.png](RUN03/P12/E-RUN03-P12-3_caja_como_cliente.png) |
| E-RUN03-P12-4 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P12/E-RUN03-P12-4_reportes_como_cliente.png](RUN03/P12/E-RUN03-P12-4_reportes_como_cliente.png) |
| E-RUN03-P12-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P12/E-RUN03-P12-5_logs.txt](RUN03/P12/E-RUN03-P12-5_logs.txt) |
| E-RUN03-P12-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P12/E-RUN03-P12-6_red_navegador.json](RUN03/P12/E-RUN03-P12-6_red_navegador.json) |
| E-RUN03-P13-1 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af16e4c0070c9299602b"}} | [RUN03/P13/E-RUN03-P13-1_bd_pedido_de_ana.txt](RUN03/P13/E-RUN03-P13-1_bd_pedido_de_ana.txt) |
| E-RUN03-P13-2 | UI | Mis pedidos de pedro: no aparece el pedido de ana | [RUN03/P13/E-RUN03-P13-2_mis_pedidos_pedro.png](RUN03/P13/E-RUN03-P13-2_mis_pedidos_pedro.png) |
| E-RUN03-P13-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P13/E-RUN03-P13-3_logs.txt](RUN03/P13/E-RUN03-P13-3_logs.txt) |
| E-RUN03-P13-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P13/E-RUN03-P13-4_red_navegador.json](RUN03/P13/E-RUN03-P13-4_red_navegador.json) |
| E-RUN03-P14-1 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P14/E-RUN03-P14-1_bd_perfil_antes.txt](RUN03/P14/E-RUN03-P14-1_bd_perfil_antes.txt) |
| E-RUN03-P14-2 | UI | Perfil con un teléfono nuevo, todavía sin guardar | [RUN03/P14/E-RUN03-P14-2_perfil_editado.png](RUN03/P14/E-RUN03-P14-2_perfil_editado.png) |
| E-RUN03-P14-3 | UI | Modal de login con el aviso de sesión expirada | [RUN03/P14/E-RUN03-P14-3_sesion_expirada.png](RUN03/P14/E-RUN03-P14-3_sesion_expirada.png) |
| E-RUN03-P14-4 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P14/E-RUN03-P14-4_bd_perfil_despues.txt](RUN03/P14/E-RUN03-P14-4_bd_perfil_despues.txt) |
| E-RUN03-P14-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P14/E-RUN03-P14-5_red_navegador.json](RUN03/P14/E-RUN03-P14-5_red_navegador.json) |
| E-RUN03-P14-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P14/E-RUN03-P14-6_api_suite.json](RUN03/P14/E-RUN03-P14-6_api_suite.json) |
| E-RUN03-P14-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P14/E-RUN03-P14-7_logs.txt](RUN03/P14/E-RUN03-P14-7_logs.txt) |
| E-RUN03-P15-1 | LOG | Salida del script de acceso directo a inventory | [RUN03/P15/E-RUN03-P15-1_salida_probar_acceso_directo.txt](RUN03/P15/E-RUN03-P15-1_salida_probar_acceso_directo.txt) |
| E-RUN03-P15-2 | LOG | Líneas de rechazo en el log de inventory durante la prueba | [RUN03/P15/E-RUN03-P15-2_log_inventory_rechazo.txt](RUN03/P15/E-RUN03-P15-2_log_inventory_rechazo.txt) |
| E-RUN03-P15-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P15/E-RUN03-P15-3_logs.txt](RUN03/P15/E-RUN03-P15-3_logs.txt) |
| E-RUN03-P16-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN03/P16/E-RUN03-P16-1_bd_productos_activos.txt](RUN03/P16/E-RUN03-P16-1_bd_productos_activos.txt) |
| E-RUN03-P16-2 | UI | Catálogo como visitante | [RUN03/P16/E-RUN03-P16-2_catalogo.png](RUN03/P16/E-RUN03-P16-2_catalogo.png) |
| E-RUN03-P16-3 | UI | Ofertas como visitante | [RUN03/P16/E-RUN03-P16-3_ofertas.png](RUN03/P16/E-RUN03-P16-3_ofertas.png) |
| E-RUN03-P16-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P16/E-RUN03-P16-4_red_navegador.json](RUN03/P16/E-RUN03-P16-4_red_navegador.json) |
| E-RUN03-P16-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P16/E-RUN03-P16-5_logs.txt](RUN03/P16/E-RUN03-P16-5_logs.txt) |
| E-RUN03-P17-1 | UI | Cuenta creada y sesión iniciada como Camila | [RUN03/P17/E-RUN03-P17-1_registro_camila.png](RUN03/P17/E-RUN03-P17-1_registro_camila.png) |
| E-RUN03-P17-2 | BD | quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae) | [RUN03/P17/E-RUN03-P17-2_bd_hash_camila.txt](RUN03/P17/E-RUN03-P17-2_bd_hash_camila.txt) |
| E-RUN03-P17-3 | UI | Mensaje de correo inexistente en el registro | [RUN03/P17/E-RUN03-P17-3_registro_rechazado.png](RUN03/P17/E-RUN03-P17-3_registro_rechazado.png) |
| E-RUN03-P17-4 | BD | quesoysabor_auth.usuarios {"email":"noexiste@correo.cl"} | [RUN03/P17/E-RUN03-P17-4_bd_noexiste.txt](RUN03/P17/E-RUN03-P17-4_bd_noexiste.txt) |
| E-RUN03-P17-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P17/E-RUN03-P17-5_red_navegador.json](RUN03/P17/E-RUN03-P17-5_red_navegador.json) |
| E-RUN03-P17-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P17/E-RUN03-P17-6_logs.txt](RUN03/P17/E-RUN03-P17-6_logs.txt) |
| E-RUN03-P18-1 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN03/P18/E-RUN03-P18-1_bd_especiado_antes.txt](RUN03/P18/E-RUN03-P18-1_bd_especiado_antes.txt) |
| E-RUN03-P18-2 | UI | Edición de Especiado con stock 10 | [RUN03/P18/E-RUN03-P18-2_editar_stock.png](RUN03/P18/E-RUN03-P18-2_editar_stock.png) |
| E-RUN03-P18-3 | UI | Tabla de administración con el stock nuevo | [RUN03/P18/E-RUN03-P18-3_stock_actualizado.png](RUN03/P18/E-RUN03-P18-3_stock_actualizado.png) |
| E-RUN03-P18-4 | UI | Catálogo público con Especiado disponible | [RUN03/P18/E-RUN03-P18-4_catalogo_disponible.png](RUN03/P18/E-RUN03-P18-4_catalogo_disponible.png) |
| E-RUN03-P18-5 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN03/P18/E-RUN03-P18-5_bd_especiado_despues.txt](RUN03/P18/E-RUN03-P18-5_bd_especiado_despues.txt) |
| E-RUN03-P18-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P18/E-RUN03-P18-6_red_navegador.json](RUN03/P18/E-RUN03-P18-6_red_navegador.json) |
| E-RUN03-P18-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P18/E-RUN03-P18-7_logs.txt](RUN03/P18/E-RUN03-P18-7_logs.txt) |
| E-RUN03-P19-1 | UI | Cuenta de despacho creada por el admin | [RUN03/P19/E-RUN03-P19-1_usuario_creado.png](RUN03/P19/E-RUN03-P19-1_usuario_creado.png) |
| E-RUN03-P19-2 | UI | Sesión del usuario nuevo en Despacho | [RUN03/P19/E-RUN03-P19-2_despacho_nuevo_entra.png](RUN03/P19/E-RUN03-P19-2_despacho_nuevo_entra.png) |
| E-RUN03-P19-3 | BD | Sesiones vigentes del usuario 6b09af368ce13fc7cfe9a186 en quesoysabor_auth.sesiones (sin token_hash) | [RUN03/P19/E-RUN03-P19-3_bd_sesiones_antes.txt](RUN03/P19/E-RUN03-P19-3_bd_sesiones_antes.txt) |
| E-RUN03-P19-4 | UI | Cuenta desactivada en administración | [RUN03/P19/E-RUN03-P19-4_usuario_desactivado.png](RUN03/P19/E-RUN03-P19-4_usuario_desactivado.png) |
| E-RUN03-P19-5 | BD | quesoysabor_auth.usuarios {"email":"despacho2@quesoysabor.cl"} | [RUN03/P19/E-RUN03-P19-5_bd_usuario.txt](RUN03/P19/E-RUN03-P19-5_bd_usuario.txt) |
| E-RUN03-P19-6 | BD | Sesiones vigentes del usuario 6b09af368ce13fc7cfe9a186 después de desactivarlo | [RUN03/P19/E-RUN03-P19-6_bd_sesiones_despues.txt](RUN03/P19/E-RUN03-P19-6_bd_sesiones_despues.txt) |
| E-RUN03-P19-7 | UI | La sesión del usuario desactivado expira y se pide entrar de nuevo | [RUN03/P19/E-RUN03-P19-7_token_revocado.png](RUN03/P19/E-RUN03-P19-7_token_revocado.png) |
| E-RUN03-P19-8 | UI | Login rechazado del usuario desactivado | [RUN03/P19/E-RUN03-P19-8_login_rechazado.png](RUN03/P19/E-RUN03-P19-8_login_rechazado.png) |
| E-RUN03-P19-9 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P19/E-RUN03-P19-9_red_navegador.json](RUN03/P19/E-RUN03-P19-9_red_navegador.json) |
| E-RUN03-P19-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P19/E-RUN03-P19-10_logs.txt](RUN03/P19/E-RUN03-P19-10_logs.txt) |
| E-RUN03-P20-1 | UI | Formulario de registro de cliente en el local | [RUN03/P20/E-RUN03-P20-1_formulario_cliente.png](RUN03/P20/E-RUN03-P20-1_formulario_cliente.png) |
| E-RUN03-P20-2 | UI | Lista de clientes con el RUT enmascarado | [RUN03/P20/E-RUN03-P20-2_cliente_en_lista.png](RUN03/P20/E-RUN03-P20-2_cliente_en_lista.png) |
| E-RUN03-P20-3 | BD | quesoysabor_clients.clientes {"email":"marta@correo.cl"} | [RUN03/P20/E-RUN03-P20-3_bd_cliente.txt](RUN03/P20/E-RUN03-P20-3_bd_cliente.txt) |
| E-RUN03-P20-4 | BD | quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo) | [RUN03/P20/E-RUN03-P20-4_bd_usuario.txt](RUN03/P20/E-RUN03-P20-4_bd_usuario.txt) |
| E-RUN03-P20-5 | UI | Sesión iniciada con la cuenta creada en el local | [RUN03/P20/E-RUN03-P20-5_cliente_inicia_sesion.png](RUN03/P20/E-RUN03-P20-5_cliente_inicia_sesion.png) |
| E-RUN03-P20-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P20/E-RUN03-P20-6_red_navegador.json](RUN03/P20/E-RUN03-P20-6_red_navegador.json) |
| E-RUN03-P20-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P20/E-RUN03-P20-7_logs.txt](RUN03/P20/E-RUN03-P20-7_logs.txt) |
| E-RUN03-P21-1 | BD | quesoysabor_orders.pedidos {"boleta":{"$ne":null}} | [RUN03/P21/E-RUN03-P21-1_bd_pedidos_con_boleta.txt](RUN03/P21/E-RUN03-P21-1_bd_pedidos_con_boleta.txt) |
| E-RUN03-P21-2 | UI | Caja del día vista por el cajero | [RUN03/P21/E-RUN03-P21-2_caja_del_dia.png](RUN03/P21/E-RUN03-P21-2_caja_del_dia.png) |
| E-RUN03-P21-3 | UI | Aviso de boleta reenviada | [RUN03/P21/E-RUN03-P21-3_boleta_reenviada.png](RUN03/P21/E-RUN03-P21-3_boleta_reenviada.png) |
| E-RUN03-P21-4 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b09aef3e4c0070c92996022","tipo":"pedido_pagado"} | [RUN03/P21/E-RUN03-P21-4_bd_bandeja_salida.txt](RUN03/P21/E-RUN03-P21-4_bd_bandeja_salida.txt) |
| E-RUN03-P21-5 | CORREO | Correo reenviado d44f5bf319d840dc91667b46da2f4871.eml | [RUN03/P21/E-RUN03-P21-5_correo_reenviado.eml](RUN03/P21/E-RUN03-P21-5_correo_reenviado.eml) |
| E-RUN03-P21-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P21/E-RUN03-P21-6_red_navegador.json](RUN03/P21/E-RUN03-P21-6_red_navegador.json) |
| E-RUN03-P21-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P21/E-RUN03-P21-7_logs.txt](RUN03/P21/E-RUN03-P21-7_logs.txt) |
| E-RUN03-P22-1 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN03/P22/E-RUN03-P22-1_bd_pedidos_pagados.txt](RUN03/P22/E-RUN03-P22-1_bd_pedidos_pagados.txt) |
| E-RUN03-P22-2 | BD | quesoysabor_inventory.productos {"stock":{"$lte":5}} | [RUN03/P22/E-RUN03-P22-2_bd_bajo_stock.txt](RUN03/P22/E-RUN03-P22-2_bd_bajo_stock.txt) |
| E-RUN03-P22-3 | UI | Reportes del período y panel de bajo stock | [RUN03/P22/E-RUN03-P22-3_reportes_periodo.png](RUN03/P22/E-RUN03-P22-3_reportes_periodo.png) |
| E-RUN03-P22-4 | UI | Error 400 del backend visible con desde mayor que hasta | [RUN03/P22/E-RUN03-P22-4_reportes_rango_invalido.png](RUN03/P22/E-RUN03-P22-4_reportes_rango_invalido.png) |
| E-RUN03-P22-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P22/E-RUN03-P22-5_red_navegador.json](RUN03/P22/E-RUN03-P22-5_red_navegador.json) |
| E-RUN03-P22-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P22/E-RUN03-P22-6_logs.txt](RUN03/P22/E-RUN03-P22-6_logs.txt) |
| E-RUN03-P23-1 | UI | Mis pedidos cargado por GraphQL | [RUN03/P23/E-RUN03-P23-1_mis_pedidos_graphql.png](RUN03/P23/E-RUN03-P23-1_mis_pedidos_graphql.png) |
| E-RUN03-P23-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P23/E-RUN03-P23-2_logs.txt](RUN03/P23/E-RUN03-P23-2_logs.txt) |
| E-RUN03-P23-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P23/E-RUN03-P23-3_red_navegador.json](RUN03/P23/E-RUN03-P23-3_red_navegador.json) |
| E-RUN03-P24-1 | UI | Catálogo con inventory detenido | [RUN03/P24/E-RUN03-P24-1_catalogo_inventory_caido.png](RUN03/P24/E-RUN03-P24-1_catalogo_inventory_caido.png) |
| E-RUN03-P24-2 | UI | Mis pedidos con aviso de datos incompletos | [RUN03/P24/E-RUN03-P24-2_pedidos_inventory_caido.png](RUN03/P24/E-RUN03-P24-2_pedidos_inventory_caido.png) |
| E-RUN03-P24-3 | UI | Catálogo después de levantar inventory | [RUN03/P24/E-RUN03-P24-3_catalogo_recuperado.png](RUN03/P24/E-RUN03-P24-3_catalogo_recuperado.png) |
| E-RUN03-P24-4 | UI | Mis pedidos después de levantar inventory | [RUN03/P24/E-RUN03-P24-4_pedidos_recuperado.png](RUN03/P24/E-RUN03-P24-4_pedidos_recuperado.png) |
| E-RUN03-P24-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P24/E-RUN03-P24-5_logs.txt](RUN03/P24/E-RUN03-P24-5_logs.txt) |
| E-RUN03-P24-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P24/E-RUN03-P24-6_red_navegador.json](RUN03/P24/E-RUN03-P24-6_red_navegador.json) |
| E-RUN03-P24-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P24/E-RUN03-P24-7_api_suite.json](RUN03/P24/E-RUN03-P24-7_api_suite.json) |
| E-RUN03-P25-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN03/P25/E-RUN03-P25-1_bd_pagados_orden_llegada.txt](RUN03/P25/E-RUN03-P25-1_bd_pagados_orden_llegada.txt) |
| E-RUN03-P25-2 | UI | Despacho con el filtro Pagados | [RUN03/P25/E-RUN03-P25-2_despacho_pagados.png](RUN03/P25/E-RUN03-P25-2_despacho_pagados.png) |
| E-RUN03-P25-3 | UI | Documento HTML de órdenes de despacho tal como lo abrió el navegador | [RUN03/P25/E-RUN03-P25-3_documento_ordenes.html](RUN03/P25/E-RUN03-P25-3_documento_ordenes.html) |
| E-RUN03-P25-4 | UI | Ventana de órdenes para imprimir | [RUN03/P25/E-RUN03-P25-4_ordenes_imprimir.png](RUN03/P25/E-RUN03-P25-4_ordenes_imprimir.png) |
| E-RUN03-P25-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P25/E-RUN03-P25-5_red_navegador.json](RUN03/P25/E-RUN03-P25-5_red_navegador.json) |
| E-RUN03-P25-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P25/E-RUN03-P25-6_logs.txt](RUN03/P25/E-RUN03-P25-6_logs.txt) |
| E-RUN03-P26-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN03/P26/E-RUN03-P26-1_P01m_bd_stock_chanco_antes.txt](RUN03/P26/E-RUN03-P26-1_P01m_bd_stock_chanco_antes.txt) |
| E-RUN03-P26-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN03/P26/E-RUN03-P26-2_P01m_catalogo_2_chanco.png](RUN03/P26/E-RUN03-P26-2_P01m_catalogo_2_chanco.png) |
| E-RUN03-P26-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN03/P26/E-RUN03-P26-3_P01m_carrito_despacho.png](RUN03/P26/E-RUN03-P26-3_P01m_carrito_despacho.png) |
| E-RUN03-P26-4 | UI | Aviso de pedido creado con el total del servidor | [RUN03/P26/E-RUN03-P26-4_P01m_carrito_pedido_creado.png](RUN03/P26/E-RUN03-P26-4_P01m_carrito_pedido_creado.png) |
| E-RUN03-P26-5 | UI | Pasarela simulada con el monto del pedido | [RUN03/P26/E-RUN03-P26-5_P01m_pasarela.png](RUN03/P26/E-RUN03-P26-5_P01m_pasarela.png) |
| E-RUN03-P26-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN03/P26/E-RUN03-P26-6_P01m_mis_pedidos_pagado.png](RUN03/P26/E-RUN03-P26-6_P01m_mis_pedidos_pagado.png) |
| E-RUN03-P26-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN03/P26/E-RUN03-P26-7_P01m_detalle_pedido.png](RUN03/P26/E-RUN03-P26-7_P01m_detalle_pedido.png) |
| E-RUN03-P26-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af59e4c0070c9299602c"}} | [RUN03/P26/E-RUN03-P26-8_P01m_bd_pedido.txt](RUN03/P26/E-RUN03-P26-8_P01m_bd_pedido.txt) |
| E-RUN03-P26-9 | BD | quesoysabor_payments.pagos {"order_id":"6b09af59e4c0070c9299602c"} | [RUN03/P26/E-RUN03-P26-9_P01m_bd_pago.txt](RUN03/P26/E-RUN03-P26-9_P01m_bd_pago.txt) |
| E-RUN03-P26-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN03/P26/E-RUN03-P26-10_P01m_bd_stock_chanco_despues.txt](RUN03/P26/E-RUN03-P26-10_P01m_bd_stock_chanco_despues.txt) |
| E-RUN03-P26-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b09af59e4c0070c9299602c"} | [RUN03/P26/E-RUN03-P26-11_P01m_bd_bandeja_salida.txt](RUN03/P26/E-RUN03-P26-11_P01m_bd_bandeja_salida.txt) |
| E-RUN03-P26-12 | CORREO | Correo de boleta b1607634279944b3bd820ecb245db958.eml de mensajeria/enviados | [RUN03/P26/E-RUN03-P26-12_P01m_correo_boleta.eml](RUN03/P26/E-RUN03-P26-12_P01m_correo_boleta.eml) |
| E-RUN03-P26-13 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P26/E-RUN03-P26-13_P10m_bd_perfil_antes.txt](RUN03/P26/E-RUN03-P26-13_P10m_bd_perfil_antes.txt) |
| E-RUN03-P26-14 | UI | Perfil con comuna Providencia y teléfono +56955556666 antes de guardar | [RUN03/P26/E-RUN03-P26-14_P10m_perfil_editado.png](RUN03/P26/E-RUN03-P26-14_P10m_perfil_editado.png) |
| E-RUN03-P26-15 | UI | Aviso "Perfil guardado." | [RUN03/P26/E-RUN03-P26-15_P10m_perfil_guardado.png](RUN03/P26/E-RUN03-P26-15_P10m_perfil_guardado.png) |
| E-RUN03-P26-16 | UI | Perfil después de recargar la página | [RUN03/P26/E-RUN03-P26-16_P10m_perfil_recargado.png](RUN03/P26/E-RUN03-P26-16_P10m_perfil_recargado.png) |
| E-RUN03-P26-17 | UI | Perfil después de cerrar sesión | [RUN03/P26/E-RUN03-P26-17_P10m_sesion_cerrada.png](RUN03/P26/E-RUN03-P26-17_P10m_sesion_cerrada.png) |
| E-RUN03-P26-18 | UI | Perfil en una sesión nueva | [RUN03/P26/E-RUN03-P26-18_P10m_perfil_sesion_nueva.png](RUN03/P26/E-RUN03-P26-18_P10m_perfil_sesion_nueva.png) |
| E-RUN03-P26-19 | BD | quesoysabor_clients.clientes {"_id":"6b09aee5bf3ad1dd494b8634"} | [RUN03/P26/E-RUN03-P26-19_P10m_bd_perfil_despues.txt](RUN03/P26/E-RUN03-P26-19_P10m_bd_perfil_despues.txt) |
| E-RUN03-P26-20 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P26/E-RUN03-P26-20_P12m_admin_como_cliente.png](RUN03/P26/E-RUN03-P26-20_P12m_admin_como_cliente.png) |
| E-RUN03-P26-21 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P26/E-RUN03-P26-21_P12m_despacho_como_cliente.png](RUN03/P26/E-RUN03-P26-21_P12m_despacho_como_cliente.png) |
| E-RUN03-P26-22 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P26/E-RUN03-P26-22_P12m_caja_como_cliente.png](RUN03/P26/E-RUN03-P26-22_P12m_caja_como_cliente.png) |
| E-RUN03-P26-23 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN03/P26/E-RUN03-P26-23_P12m_reportes_como_cliente.png](RUN03/P26/E-RUN03-P26-23_P12m_reportes_como_cliente.png) |
| E-RUN03-P26-24 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P26/E-RUN03-P26-24_logs.txt](RUN03/P26/E-RUN03-P26-24_logs.txt) |
| E-RUN03-P26-25 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P26/E-RUN03-P26-25_red_navegador.json](RUN03/P26/E-RUN03-P26-25_red_navegador.json) |
| E-RUN03-P27-1 | UI | Login rechazado: correo existente con contraseña equivocada | [RUN03/P27/E-RUN03-P27-1_ana_clave_incorrecta.png](RUN03/P27/E-RUN03-P27-1_ana_clave_incorrecta.png) |
| E-RUN03-P27-2 | UI | Login rechazado: correo que no existe | [RUN03/P27/E-RUN03-P27-2_correo_inexistente.png](RUN03/P27/E-RUN03-P27-2_correo_inexistente.png) |
| E-RUN03-P27-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P27/E-RUN03-P27-3_logs.txt](RUN03/P27/E-RUN03-P27-3_logs.txt) |
| E-RUN03-P27-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P27/E-RUN03-P27-4_red_navegador.json](RUN03/P27/E-RUN03-P27-4_red_navegador.json) |
| E-RUN03-P28-1 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN03/P28/E-RUN03-P28-1_bd_stock_crema_inicial.txt](RUN03/P28/E-RUN03-P28-1_bd_stock_crema_inicial.txt) |
| E-RUN03-P28-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af68e4c0070c9299602d"}} | [RUN03/P28/E-RUN03-P28-2_bd_pedido_precondicion.txt](RUN03/P28/E-RUN03-P28-2_bd_pedido_precondicion.txt) |
| E-RUN03-P28-3 | UI | Mis pedidos con el pedido pendiente y el botón Anular | [RUN03/P28/E-RUN03-P28-3_mis_pedidos_pendiente.png](RUN03/P28/E-RUN03-P28-3_mis_pedidos_pendiente.png) |
| E-RUN03-P28-4 | UI | Pedido pendiente anulado en Mis pedidos | [RUN03/P28/E-RUN03-P28-4_pedido_anulado.png](RUN03/P28/E-RUN03-P28-4_pedido_anulado.png) |
| E-RUN03-P28-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af68e4c0070c9299602d"}} | [RUN03/P28/E-RUN03-P28-5_bd_pedido.txt](RUN03/P28/E-RUN03-P28-5_bd_pedido.txt) |
| E-RUN03-P28-6 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN03/P28/E-RUN03-P28-6_bd_stock_crema_final.txt](RUN03/P28/E-RUN03-P28-6_bd_stock_crema_final.txt) |
| E-RUN03-P28-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P28/E-RUN03-P28-7_red_navegador.json](RUN03/P28/E-RUN03-P28-7_red_navegador.json) |
| E-RUN03-P28-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P28/E-RUN03-P28-8_api_suite.json](RUN03/P28/E-RUN03-P28-8_api_suite.json) |
| E-RUN03-P28-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P28/E-RUN03-P28-9_logs.txt](RUN03/P28/E-RUN03-P28-9_logs.txt) |
| E-RUN03-P29-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN03/P29/E-RUN03-P29-1_bd_pagados_orden_llegada.txt](RUN03/P29/E-RUN03-P29-1_bd_pagados_orden_llegada.txt) |
| E-RUN03-P29-2 | UI | Cola de despacho con el filtro Pagados | [RUN03/P29/E-RUN03-P29-2_cola_despacho.png](RUN03/P29/E-RUN03-P29-2_cola_despacho.png) |
| E-RUN03-P29-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P29/E-RUN03-P29-3_red_navegador.json](RUN03/P29/E-RUN03-P29-3_red_navegador.json) |
| E-RUN03-P29-4 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P29/E-RUN03-P29-4_logs.txt](RUN03/P29/E-RUN03-P29-4_logs.txt) |
| E-RUN03-P30-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN03/P30/E-RUN03-P30-1_bd_quesillo_antes.txt](RUN03/P30/E-RUN03-P30-1_bd_quesillo_antes.txt) |
| E-RUN03-P30-2 | UI | Edición de Quesillo Fresco con precio 4.190 | [RUN03/P30/E-RUN03-P30-2_editar_precio.png](RUN03/P30/E-RUN03-P30-2_editar_precio.png) |
| E-RUN03-P30-3 | UI | Tabla de administración con el precio nuevo | [RUN03/P30/E-RUN03-P30-3_precio_actualizado.png](RUN03/P30/E-RUN03-P30-3_precio_actualizado.png) |
| E-RUN03-P30-4 | UI | Catálogo público con el precio nuevo | [RUN03/P30/E-RUN03-P30-4_catalogo_precio_nuevo.png](RUN03/P30/E-RUN03-P30-4_catalogo_precio_nuevo.png) |
| E-RUN03-P30-5 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN03/P30/E-RUN03-P30-5_bd_quesillo_despues.txt](RUN03/P30/E-RUN03-P30-5_bd_quesillo_despues.txt) |
| E-RUN03-P30-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P30/E-RUN03-P30-6_red_navegador.json](RUN03/P30/E-RUN03-P30-6_red_navegador.json) |
| E-RUN03-P30-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P30/E-RUN03-P30-7_logs.txt](RUN03/P30/E-RUN03-P30-7_logs.txt) |
| E-RUN03-P31-1 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN03/P31/E-RUN03-P31-1_bd_stock_reserva_antes.txt](RUN03/P31/E-RUN03-P31-1_bd_stock_reserva_antes.txt) |
| E-RUN03-P31-2 | UI | Carrito con orders detenido | [RUN03/P31/E-RUN03-P31-2_carrito_orders_caido.png](RUN03/P31/E-RUN03-P31-2_carrito_orders_caido.png) |
| E-RUN03-P31-3 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN03/P31/E-RUN03-P31-3_bd_stock_reserva_con_orders_caido.txt](RUN03/P31/E-RUN03-P31-3_bd_stock_reserva_con_orders_caido.txt) |
| E-RUN03-P31-4 | UI | Compra terminada después de levantar orders | [RUN03/P31/E-RUN03-P31-4_compra_recuperada.png](RUN03/P31/E-RUN03-P31-4_compra_recuperada.png) |
| E-RUN03-P31-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09af7f5a12308b036894e2"}} | [RUN03/P31/E-RUN03-P31-5_bd_pedido.txt](RUN03/P31/E-RUN03-P31-5_bd_pedido.txt) |
| E-RUN03-P31-6 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN03/P31/E-RUN03-P31-6_bd_stock_reserva_despues.txt](RUN03/P31/E-RUN03-P31-6_bd_stock_reserva_despues.txt) |
| E-RUN03-P31-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P31/E-RUN03-P31-7_logs.txt](RUN03/P31/E-RUN03-P31-7_logs.txt) |
| E-RUN03-P31-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P31/E-RUN03-P31-8_red_navegador.json](RUN03/P31/E-RUN03-P31-8_red_navegador.json) |
| E-RUN03-P31-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P31/E-RUN03-P31-9_api_suite.json](RUN03/P31/E-RUN03-P31-9_api_suite.json) |
| E-RUN03-P32-1 | UI | Mis pedidos con GraphQL detenido | [RUN03/P32/E-RUN03-P32-1_pedidos_graphql_caido.png](RUN03/P32/E-RUN03-P32-1_pedidos_graphql_caido.png) |
| E-RUN03-P32-2 | UI | Mis pedidos después de levantar GraphQL | [RUN03/P32/E-RUN03-P32-2_pedidos_recuperado.png](RUN03/P32/E-RUN03-P32-2_pedidos_recuperado.png) |
| E-RUN03-P32-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P32/E-RUN03-P32-3_logs.txt](RUN03/P32/E-RUN03-P32-3_logs.txt) |
| E-RUN03-P32-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P32/E-RUN03-P32-4_red_navegador.json](RUN03/P32/E-RUN03-P32-4_red_navegador.json) |
| E-RUN03-P32-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P32/E-RUN03-P32-5_api_suite.json](RUN03/P32/E-RUN03-P32-5_api_suite.json) |
| E-RUN03-P33-1 | UI | Catálogo con inventory en pausa (respuesta demorada) | [RUN03/P33/E-RUN03-P33-1_catalogo_inventory_en_pausa.png](RUN03/P33/E-RUN03-P33-1_catalogo_inventory_en_pausa.png) |
| E-RUN03-P33-2 | UI | Catálogo después de reanudar inventory | [RUN03/P33/E-RUN03-P33-2_catalogo_recuperado.png](RUN03/P33/E-RUN03-P33-2_catalogo_recuperado.png) |
| E-RUN03-P33-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN03/P33/E-RUN03-P33-3_logs.txt](RUN03/P33/E-RUN03-P33-3_logs.txt) |
| E-RUN03-P33-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN03/P33/E-RUN03-P33-4_red_navegador.json](RUN03/P33/E-RUN03-P33-4_red_navegador.json) |
| E-RUN03-P33-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN03/P33/E-RUN03-P33-5_api_suite.json](RUN03/P33/E-RUN03-P33-5_api_suite.json) |

## RUN04

| Evidencia | Tipo | Descripción | Ruta |
|---|---|---|---|
| E-RUN04-P01-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN04/P01/E-RUN04-P01-1_bd_stock_chanco_antes.txt](RUN04/P01/E-RUN04-P01-1_bd_stock_chanco_antes.txt) |
| E-RUN04-P01-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN04/P01/E-RUN04-P01-2_catalogo_2_chanco.png](RUN04/P01/E-RUN04-P01-2_catalogo_2_chanco.png) |
| E-RUN04-P01-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN04/P01/E-RUN04-P01-3_carrito_despacho.png](RUN04/P01/E-RUN04-P01-3_carrito_despacho.png) |
| E-RUN04-P01-4 | UI | Aviso de pedido creado con el total del servidor | [RUN04/P01/E-RUN04-P01-4_carrito_pedido_creado.png](RUN04/P01/E-RUN04-P01-4_carrito_pedido_creado.png) |
| E-RUN04-P01-5 | UI | Pasarela simulada con el monto del pedido | [RUN04/P01/E-RUN04-P01-5_pasarela.png](RUN04/P01/E-RUN04-P01-5_pasarela.png) |
| E-RUN04-P01-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN04/P01/E-RUN04-P01-6_mis_pedidos_pagado.png](RUN04/P01/E-RUN04-P01-6_mis_pedidos_pagado.png) |
| E-RUN04-P01-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN04/P01/E-RUN04-P01-7_detalle_pedido.png](RUN04/P01/E-RUN04-P01-7_detalle_pedido.png) |
| E-RUN04-P01-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09afd5e3e54d7417463775"}} | [RUN04/P01/E-RUN04-P01-8_bd_pedido.txt](RUN04/P01/E-RUN04-P01-8_bd_pedido.txt) |
| E-RUN04-P01-9 | BD | quesoysabor_payments.pagos {"order_id":"6b09afd5e3e54d7417463775"} | [RUN04/P01/E-RUN04-P01-9_bd_pago.txt](RUN04/P01/E-RUN04-P01-9_bd_pago.txt) |
| E-RUN04-P01-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN04/P01/E-RUN04-P01-10_bd_stock_chanco_despues.txt](RUN04/P01/E-RUN04-P01-10_bd_stock_chanco_despues.txt) |
| E-RUN04-P01-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b09afd5e3e54d7417463775"} | [RUN04/P01/E-RUN04-P01-11_bd_bandeja_salida.txt](RUN04/P01/E-RUN04-P01-11_bd_bandeja_salida.txt) |
| E-RUN04-P01-12 | CORREO | Correo de boleta 8bb42d3f255946398a28819f2c8c96b8.eml de mensajeria/enviados | [RUN04/P01/E-RUN04-P01-12_correo_boleta.eml](RUN04/P01/E-RUN04-P01-12_correo_boleta.eml) |
| E-RUN04-P01-13 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P01/E-RUN04-P01-13_logs.txt](RUN04/P01/E-RUN04-P01-13_logs.txt) |
| E-RUN04-P01-14 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P01/E-RUN04-P01-14_red_navegador.json](RUN04/P01/E-RUN04-P01-14_red_navegador.json) |
| E-RUN04-P02-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b09afc837ae18aaad202b77"} | [RUN04/P02/E-RUN04-P02-1_bd_pedidos_ana_antes.txt](RUN04/P02/E-RUN04-P02-1_bd_pedidos_ana_antes.txt) |
| E-RUN04-P02-2 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN04/P02/E-RUN04-P02-2_bd_stock_azul_antes.txt](RUN04/P02/E-RUN04-P02-2_bd_stock_azul_antes.txt) |
| E-RUN04-P02-3 | UI | Carrito con 20 Azul Andino (stock 3) | [RUN04/P02/E-RUN04-P02-3_carrito_20_azul.png](RUN04/P02/E-RUN04-P02-3_carrito_20_azul.png) |
| E-RUN04-P02-4 | UI | Mensaje de stock insuficiente | [RUN04/P02/E-RUN04-P02-4_carrito_rechazo_stock.png](RUN04/P02/E-RUN04-P02-4_carrito_rechazo_stock.png) |
| E-RUN04-P02-5 | BD | quesoysabor_orders.pedidos {"user_id":"6b09afc837ae18aaad202b77"} | [RUN04/P02/E-RUN04-P02-5_bd_pedidos_ana_despues.txt](RUN04/P02/E-RUN04-P02-5_bd_pedidos_ana_despues.txt) |
| E-RUN04-P02-6 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN04/P02/E-RUN04-P02-6_bd_stock_azul_despues.txt](RUN04/P02/E-RUN04-P02-6_bd_stock_azul_despues.txt) |
| E-RUN04-P02-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P02/E-RUN04-P02-7_red_navegador.json](RUN04/P02/E-RUN04-P02-7_red_navegador.json) |
| E-RUN04-P02-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P02/E-RUN04-P02-8_logs.txt](RUN04/P02/E-RUN04-P02-8_logs.txt) |
| E-RUN04-P03-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN04/P03/E-RUN04-P03-1_bd_stock_chanco_antes.txt](RUN04/P03/E-RUN04-P03-1_bd_stock_chanco_antes.txt) |
| E-RUN04-P03-2 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03-49527cdd-b53d-4d5c-b5ca-c9fcc7195e89"} | [RUN04/P03/E-RUN04-P03-2_bd_pedidos_con_la_clave.txt](RUN04/P03/E-RUN04-P03-2_bd_pedidos_con_la_clave.txt) |
| E-RUN04-P03-3 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN04/P03/E-RUN04-P03-3_bd_stock_chanco_despues.txt](RUN04/P03/E-RUN04-P03-3_bd_stock_chanco_despues.txt) |
| E-RUN04-P03-4 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03b-ca39233e-14ac-404f-85e3-efa6dd39d716"} | [RUN04/P03/E-RUN04-P03-4_bd_pedidos_clave_simultanea.txt](RUN04/P03/E-RUN04-P03-4_bd_pedidos_clave_simultanea.txt) |
| E-RUN04-P03-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P03/E-RUN04-P03-5_logs.txt](RUN04/P03/E-RUN04-P03-5_logs.txt) |
| E-RUN04-P03-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P03/E-RUN04-P03-6_api_suite.json](RUN04/P03/E-RUN04-P03-6_api_suite.json) |
| E-RUN04-P04-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN04/P04/E-RUN04-P04-1_mis_pedidos_pendiente.png](RUN04/P04/E-RUN04-P04-1_mis_pedidos_pendiente.png) |
| E-RUN04-P04-2 | UI | Pasarela simulada antes de rechazar | [RUN04/P04/E-RUN04-P04-2_pasarela.png](RUN04/P04/E-RUN04-P04-2_pasarela.png) |
| E-RUN04-P04-3 | UI | Aviso de pago rechazado y pedido aún pendiente | [RUN04/P04/E-RUN04-P04-3_pago_rechazado.png](RUN04/P04/E-RUN04-P04-3_pago_rechazado.png) |
| E-RUN04-P04-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09afe4e3e54d7417463779"}} | [RUN04/P04/E-RUN04-P04-4_bd_pedido.txt](RUN04/P04/E-RUN04-P04-4_bd_pedido.txt) |
| E-RUN04-P04-5 | BD | quesoysabor_payments.pagos {"order_id":"6b09afe4e3e54d7417463779"} | [RUN04/P04/E-RUN04-P04-5_bd_pago.txt](RUN04/P04/E-RUN04-P04-5_bd_pago.txt) |
| E-RUN04-P04-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P04/E-RUN04-P04-6_red_navegador.json](RUN04/P04/E-RUN04-P04-6_red_navegador.json) |
| E-RUN04-P04-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P04/E-RUN04-P04-7_api_suite.json](RUN04/P04/E-RUN04-P04-7_api_suite.json) |
| E-RUN04-P04-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P04/E-RUN04-P04-8_logs.txt](RUN04/P04/E-RUN04-P04-8_logs.txt) |
| E-RUN04-P05-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN04/P05/E-RUN04-P05-1_mis_pedidos_pendiente.png](RUN04/P05/E-RUN04-P05-1_mis_pedidos_pendiente.png) |
| E-RUN04-P05-2 | UI | Pasarela con "Enviar el aviso dos veces" marcado | [RUN04/P05/E-RUN04-P05-2_pasarela_duplicar.png](RUN04/P05/E-RUN04-P05-2_pasarela_duplicar.png) |
| E-RUN04-P05-3 | UI | Pago confirmado y pedido pagado | [RUN04/P05/E-RUN04-P05-3_pago_confirmado.png](RUN04/P05/E-RUN04-P05-3_pago_confirmado.png) |
| E-RUN04-P05-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09afe7e3e54d741746377a"}} | [RUN04/P05/E-RUN04-P05-4_bd_pedido.txt](RUN04/P05/E-RUN04-P05-4_bd_pedido.txt) |
| E-RUN04-P05-5 | BD | quesoysabor_payments.pagos {"order_id":"6b09afe7e3e54d741746377a"} | [RUN04/P05/E-RUN04-P05-5_bd_pago.txt](RUN04/P05/E-RUN04-P05-5_bd_pago.txt) |
| E-RUN04-P05-6 | BD | quesoysabor_payments.eventos_pasarela {"evento_id":"27fad0d7-578e-40aa-b5c0-d2adc76eacc7"} | [RUN04/P05/E-RUN04-P05-6_bd_eventos_pasarela.txt](RUN04/P05/E-RUN04-P05-6_bd_eventos_pasarela.txt) |
| E-RUN04-P05-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P05/E-RUN04-P05-7_logs.txt](RUN04/P05/E-RUN04-P05-7_logs.txt) |
| E-RUN04-P05-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P05/E-RUN04-P05-8_red_navegador.json](RUN04/P05/E-RUN04-P05-8_red_navegador.json) |
| E-RUN04-P05-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P05/E-RUN04-P05-9_api_suite.json](RUN04/P05/E-RUN04-P05-9_api_suite.json) |
| E-RUN04-P06-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN04/P06/E-RUN04-P06-1_mis_pedidos_pendiente.png](RUN04/P06/E-RUN04-P06-1_mis_pedidos_pendiente.png) |
| E-RUN04-P06-2 | UI | Pasarela abierta con el monto alterado en la URL | [RUN04/P06/E-RUN04-P06-2_pasarela_monto_alterado.png](RUN04/P06/E-RUN04-P06-2_pasarela_monto_alterado.png) |
| E-RUN04-P06-3 | UI | Aviso de error y pedido aún pendiente | [RUN04/P06/E-RUN04-P06-3_pago_error.png](RUN04/P06/E-RUN04-P06-3_pago_error.png) |
| E-RUN04-P06-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09afede3e54d741746377b"}} | [RUN04/P06/E-RUN04-P06-4_bd_pedido.txt](RUN04/P06/E-RUN04-P06-4_bd_pedido.txt) |
| E-RUN04-P06-5 | BD | quesoysabor_payments.pagos {"order_id":"6b09afede3e54d741746377b"} | [RUN04/P06/E-RUN04-P06-5_bd_pago.txt](RUN04/P06/E-RUN04-P06-5_bd_pago.txt) |
| E-RUN04-P06-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P06/E-RUN04-P06-6_logs.txt](RUN04/P06/E-RUN04-P06-6_logs.txt) |
| E-RUN04-P06-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P06/E-RUN04-P06-7_red_navegador.json](RUN04/P06/E-RUN04-P06-7_red_navegador.json) |
| E-RUN04-P06-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P06/E-RUN04-P06-8_api_suite.json](RUN04/P06/E-RUN04-P06-8_api_suite.json) |
| E-RUN04-P07-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN04/P07/E-RUN04-P07-1_bd_stock_quesillo_inicial.txt](RUN04/P07/E-RUN04-P07-1_bd_stock_quesillo_inicial.txt) |
| E-RUN04-P07-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff1e3e54d741746377c"}} | [RUN04/P07/E-RUN04-P07-2_bd_pedido_precondicion.txt](RUN04/P07/E-RUN04-P07-2_bd_pedido_precondicion.txt) |
| E-RUN04-P07-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN04/P07/E-RUN04-P07-3_mis_pedidos_pagado.png](RUN04/P07/E-RUN04-P07-3_mis_pedidos_pagado.png) |
| E-RUN04-P07-4 | UI | Pedido anulado en Mis pedidos | [RUN04/P07/E-RUN04-P07-4_pedido_anulado.png](RUN04/P07/E-RUN04-P07-4_pedido_anulado.png) |
| E-RUN04-P07-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff1e3e54d741746377c"}} | [RUN04/P07/E-RUN04-P07-5_bd_pedido.txt](RUN04/P07/E-RUN04-P07-5_bd_pedido.txt) |
| E-RUN04-P07-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN04/P07/E-RUN04-P07-6_bd_stock_quesillo_final.txt](RUN04/P07/E-RUN04-P07-6_bd_stock_quesillo_final.txt) |
| E-RUN04-P07-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P07/E-RUN04-P07-7_red_navegador.json](RUN04/P07/E-RUN04-P07-7_red_navegador.json) |
| E-RUN04-P07-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P07/E-RUN04-P07-8_api_suite.json](RUN04/P07/E-RUN04-P07-8_api_suite.json) |
| E-RUN04-P07-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P07/E-RUN04-P07-9_logs.txt](RUN04/P07/E-RUN04-P07-9_logs.txt) |
| E-RUN04-P08-1 | UI | Mis pedidos abierto con el pedido pagado (la página no se recarga) | [RUN04/P08/E-RUN04-P08-1_mis_pedidos_antes.png](RUN04/P08/E-RUN04-P08-1_mis_pedidos_antes.png) |
| E-RUN04-P08-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff5e3e54d741746377d"}} | [RUN04/P08/E-RUN04-P08-2_bd_pedido_antes.txt](RUN04/P08/E-RUN04-P08-2_bd_pedido_antes.txt) |
| E-RUN04-P08-3 | UI | Mensaje de rechazo y pedido en preparación | [RUN04/P08/E-RUN04-P08-3_anular_rechazado.png](RUN04/P08/E-RUN04-P08-3_anular_rechazado.png) |
| E-RUN04-P08-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff5e3e54d741746377d"}} | [RUN04/P08/E-RUN04-P08-4_bd_pedido_despues.txt](RUN04/P08/E-RUN04-P08-4_bd_pedido_despues.txt) |
| E-RUN04-P08-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P08/E-RUN04-P08-5_red_navegador.json](RUN04/P08/E-RUN04-P08-5_red_navegador.json) |
| E-RUN04-P08-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P08/E-RUN04-P08-6_api_suite.json](RUN04/P08/E-RUN04-P08-6_api_suite.json) |
| E-RUN04-P08-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P08/E-RUN04-P08-7_logs.txt](RUN04/P08/E-RUN04-P08-7_logs.txt) |
| E-RUN04-P09-1 | UI | Cola de pedidos pagados en despacho | [RUN04/P09/E-RUN04-P09-1_despacho_pagados.png](RUN04/P09/E-RUN04-P09-1_despacho_pagados.png) |
| E-RUN04-P09-2 | UI | Mensaje de rechazo del salto de estado | [RUN04/P09/E-RUN04-P09-2_salto_rechazado.png](RUN04/P09/E-RUN04-P09-2_salto_rechazado.png) |
| E-RUN04-P09-3 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff7e3e54d741746377e"}} | [RUN04/P09/E-RUN04-P09-3_bd_tras_salto.txt](RUN04/P09/E-RUN04-P09-3_bd_tras_salto.txt) |
| E-RUN04-P09-4 | UI | Pedido avanzado a EN_PREPARACION | [RUN04/P09/E-RUN04-P09-4_avance_en_preparacion.png](RUN04/P09/E-RUN04-P09-4_avance_en_preparacion.png) |
| E-RUN04-P09-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff7e3e54d741746377e"}} | [RUN04/P09/E-RUN04-P09-5_bd_en_preparacion.txt](RUN04/P09/E-RUN04-P09-5_bd_en_preparacion.txt) |
| E-RUN04-P09-6 | UI | Pedido avanzado a EN_REPARTO | [RUN04/P09/E-RUN04-P09-6_avance_en_reparto.png](RUN04/P09/E-RUN04-P09-6_avance_en_reparto.png) |
| E-RUN04-P09-7 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff7e3e54d741746377e"}} | [RUN04/P09/E-RUN04-P09-7_bd_en_reparto.txt](RUN04/P09/E-RUN04-P09-7_bd_en_reparto.txt) |
| E-RUN04-P09-8 | UI | Pedido avanzado a ENTREGADO | [RUN04/P09/E-RUN04-P09-8_avance_entregado.png](RUN04/P09/E-RUN04-P09-8_avance_entregado.png) |
| E-RUN04-P09-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff7e3e54d741746377e"}} | [RUN04/P09/E-RUN04-P09-9_bd_entregado.txt](RUN04/P09/E-RUN04-P09-9_bd_entregado.txt) |
| E-RUN04-P09-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P09/E-RUN04-P09-10_logs.txt](RUN04/P09/E-RUN04-P09-10_logs.txt) |
| E-RUN04-P09-11 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P09/E-RUN04-P09-11_red_navegador.json](RUN04/P09/E-RUN04-P09-11_red_navegador.json) |
| E-RUN04-P09-12 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P09/E-RUN04-P09-12_api_suite.json](RUN04/P09/E-RUN04-P09-12_api_suite.json) |
| E-RUN04-P10-1 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P10/E-RUN04-P10-1_bd_perfil_antes.txt](RUN04/P10/E-RUN04-P10-1_bd_perfil_antes.txt) |
| E-RUN04-P10-2 | UI | Perfil con comuna Ñuñoa y teléfono +56933334444 antes de guardar | [RUN04/P10/E-RUN04-P10-2_perfil_editado.png](RUN04/P10/E-RUN04-P10-2_perfil_editado.png) |
| E-RUN04-P10-3 | UI | Aviso "Perfil guardado." | [RUN04/P10/E-RUN04-P10-3_perfil_guardado.png](RUN04/P10/E-RUN04-P10-3_perfil_guardado.png) |
| E-RUN04-P10-4 | UI | Perfil después de recargar la página | [RUN04/P10/E-RUN04-P10-4_perfil_recargado.png](RUN04/P10/E-RUN04-P10-4_perfil_recargado.png) |
| E-RUN04-P10-5 | UI | Perfil después de cerrar sesión | [RUN04/P10/E-RUN04-P10-5_sesion_cerrada.png](RUN04/P10/E-RUN04-P10-5_sesion_cerrada.png) |
| E-RUN04-P10-6 | UI | Perfil en una sesión nueva | [RUN04/P10/E-RUN04-P10-6_perfil_sesion_nueva.png](RUN04/P10/E-RUN04-P10-6_perfil_sesion_nueva.png) |
| E-RUN04-P10-7 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P10/E-RUN04-P10-7_bd_perfil_despues.txt](RUN04/P10/E-RUN04-P10-7_bd_perfil_despues.txt) |
| E-RUN04-P10-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P10/E-RUN04-P10-8_red_navegador.json](RUN04/P10/E-RUN04-P10-8_red_navegador.json) |
| E-RUN04-P10-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P10/E-RUN04-P10-9_logs.txt](RUN04/P10/E-RUN04-P10-9_logs.txt) |
| E-RUN04-P11-1 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P11/E-RUN04-P11-1_bd_perfil_antes.txt](RUN04/P11/E-RUN04-P11-1_bd_perfil_antes.txt) |
| E-RUN04-P11-2 | UI | Perfil con RUT 11111111-2 antes de guardar | [RUN04/P11/E-RUN04-P11-2_rut_invalido.png](RUN04/P11/E-RUN04-P11-2_rut_invalido.png) |
| E-RUN04-P11-3 | UI | Mensaje de RUT inválido | [RUN04/P11/E-RUN04-P11-3_rut_rechazado.png](RUN04/P11/E-RUN04-P11-3_rut_rechazado.png) |
| E-RUN04-P11-4 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P11/E-RUN04-P11-4_bd_perfil_despues.txt](RUN04/P11/E-RUN04-P11-4_bd_perfil_despues.txt) |
| E-RUN04-P11-5 | UI | Perfil recargado con el RUT original | [RUN04/P11/E-RUN04-P11-5_perfil_recargado.png](RUN04/P11/E-RUN04-P11-5_perfil_recargado.png) |
| E-RUN04-P11-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P11/E-RUN04-P11-6_red_navegador.json](RUN04/P11/E-RUN04-P11-6_red_navegador.json) |
| E-RUN04-P11-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P11/E-RUN04-P11-7_logs.txt](RUN04/P11/E-RUN04-P11-7_logs.txt) |
| E-RUN04-P12-1 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P12/E-RUN04-P12-1_admin_como_cliente.png](RUN04/P12/E-RUN04-P12-1_admin_como_cliente.png) |
| E-RUN04-P12-2 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P12/E-RUN04-P12-2_despacho_como_cliente.png](RUN04/P12/E-RUN04-P12-2_despacho_como_cliente.png) |
| E-RUN04-P12-3 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P12/E-RUN04-P12-3_caja_como_cliente.png](RUN04/P12/E-RUN04-P12-3_caja_como_cliente.png) |
| E-RUN04-P12-4 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P12/E-RUN04-P12-4_reportes_como_cliente.png](RUN04/P12/E-RUN04-P12-4_reportes_como_cliente.png) |
| E-RUN04-P12-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P12/E-RUN04-P12-5_logs.txt](RUN04/P12/E-RUN04-P12-5_logs.txt) |
| E-RUN04-P12-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P12/E-RUN04-P12-6_red_navegador.json](RUN04/P12/E-RUN04-P12-6_red_navegador.json) |
| E-RUN04-P13-1 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09aff7e3e54d741746377e"}} | [RUN04/P13/E-RUN04-P13-1_bd_pedido_de_ana.txt](RUN04/P13/E-RUN04-P13-1_bd_pedido_de_ana.txt) |
| E-RUN04-P13-2 | UI | Mis pedidos de pedro: no aparece el pedido de ana | [RUN04/P13/E-RUN04-P13-2_mis_pedidos_pedro.png](RUN04/P13/E-RUN04-P13-2_mis_pedidos_pedro.png) |
| E-RUN04-P13-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P13/E-RUN04-P13-3_logs.txt](RUN04/P13/E-RUN04-P13-3_logs.txt) |
| E-RUN04-P13-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P13/E-RUN04-P13-4_red_navegador.json](RUN04/P13/E-RUN04-P13-4_red_navegador.json) |
| E-RUN04-P14-1 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P14/E-RUN04-P14-1_bd_perfil_antes.txt](RUN04/P14/E-RUN04-P14-1_bd_perfil_antes.txt) |
| E-RUN04-P14-2 | UI | Perfil con un teléfono nuevo, todavía sin guardar | [RUN04/P14/E-RUN04-P14-2_perfil_editado.png](RUN04/P14/E-RUN04-P14-2_perfil_editado.png) |
| E-RUN04-P14-3 | UI | Modal de login con el aviso de sesión expirada | [RUN04/P14/E-RUN04-P14-3_sesion_expirada.png](RUN04/P14/E-RUN04-P14-3_sesion_expirada.png) |
| E-RUN04-P14-4 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P14/E-RUN04-P14-4_bd_perfil_despues.txt](RUN04/P14/E-RUN04-P14-4_bd_perfil_despues.txt) |
| E-RUN04-P14-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P14/E-RUN04-P14-5_red_navegador.json](RUN04/P14/E-RUN04-P14-5_red_navegador.json) |
| E-RUN04-P14-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P14/E-RUN04-P14-6_api_suite.json](RUN04/P14/E-RUN04-P14-6_api_suite.json) |
| E-RUN04-P14-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P14/E-RUN04-P14-7_logs.txt](RUN04/P14/E-RUN04-P14-7_logs.txt) |
| E-RUN04-P15-1 | LOG | Salida del script de acceso directo a inventory | [RUN04/P15/E-RUN04-P15-1_salida_probar_acceso_directo.txt](RUN04/P15/E-RUN04-P15-1_salida_probar_acceso_directo.txt) |
| E-RUN04-P15-2 | LOG | Líneas de rechazo en el log de inventory durante la prueba | [RUN04/P15/E-RUN04-P15-2_log_inventory_rechazo.txt](RUN04/P15/E-RUN04-P15-2_log_inventory_rechazo.txt) |
| E-RUN04-P15-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P15/E-RUN04-P15-3_logs.txt](RUN04/P15/E-RUN04-P15-3_logs.txt) |
| E-RUN04-P16-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN04/P16/E-RUN04-P16-1_bd_productos_activos.txt](RUN04/P16/E-RUN04-P16-1_bd_productos_activos.txt) |
| E-RUN04-P16-2 | UI | Catálogo como visitante | [RUN04/P16/E-RUN04-P16-2_catalogo.png](RUN04/P16/E-RUN04-P16-2_catalogo.png) |
| E-RUN04-P16-3 | UI | Ofertas como visitante | [RUN04/P16/E-RUN04-P16-3_ofertas.png](RUN04/P16/E-RUN04-P16-3_ofertas.png) |
| E-RUN04-P16-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P16/E-RUN04-P16-4_red_navegador.json](RUN04/P16/E-RUN04-P16-4_red_navegador.json) |
| E-RUN04-P16-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P16/E-RUN04-P16-5_logs.txt](RUN04/P16/E-RUN04-P16-5_logs.txt) |
| E-RUN04-P17-1 | UI | Cuenta creada y sesión iniciada como Camila | [RUN04/P17/E-RUN04-P17-1_registro_camila.png](RUN04/P17/E-RUN04-P17-1_registro_camila.png) |
| E-RUN04-P17-2 | BD | quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae) | [RUN04/P17/E-RUN04-P17-2_bd_hash_camila.txt](RUN04/P17/E-RUN04-P17-2_bd_hash_camila.txt) |
| E-RUN04-P17-3 | UI | Mensaje de correo inexistente en el registro | [RUN04/P17/E-RUN04-P17-3_registro_rechazado.png](RUN04/P17/E-RUN04-P17-3_registro_rechazado.png) |
| E-RUN04-P17-4 | BD | quesoysabor_auth.usuarios {"email":"noexiste@correo.cl"} | [RUN04/P17/E-RUN04-P17-4_bd_noexiste.txt](RUN04/P17/E-RUN04-P17-4_bd_noexiste.txt) |
| E-RUN04-P17-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P17/E-RUN04-P17-5_red_navegador.json](RUN04/P17/E-RUN04-P17-5_red_navegador.json) |
| E-RUN04-P17-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P17/E-RUN04-P17-6_logs.txt](RUN04/P17/E-RUN04-P17-6_logs.txt) |
| E-RUN04-P18-1 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN04/P18/E-RUN04-P18-1_bd_especiado_antes.txt](RUN04/P18/E-RUN04-P18-1_bd_especiado_antes.txt) |
| E-RUN04-P18-2 | UI | Edición de Especiado con stock 10 | [RUN04/P18/E-RUN04-P18-2_editar_stock.png](RUN04/P18/E-RUN04-P18-2_editar_stock.png) |
| E-RUN04-P18-3 | UI | Tabla de administración con el stock nuevo | [RUN04/P18/E-RUN04-P18-3_stock_actualizado.png](RUN04/P18/E-RUN04-P18-3_stock_actualizado.png) |
| E-RUN04-P18-4 | UI | Catálogo público con Especiado disponible | [RUN04/P18/E-RUN04-P18-4_catalogo_disponible.png](RUN04/P18/E-RUN04-P18-4_catalogo_disponible.png) |
| E-RUN04-P18-5 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN04/P18/E-RUN04-P18-5_bd_especiado_despues.txt](RUN04/P18/E-RUN04-P18-5_bd_especiado_despues.txt) |
| E-RUN04-P18-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P18/E-RUN04-P18-6_red_navegador.json](RUN04/P18/E-RUN04-P18-6_red_navegador.json) |
| E-RUN04-P18-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P18/E-RUN04-P18-7_logs.txt](RUN04/P18/E-RUN04-P18-7_logs.txt) |
| E-RUN04-P19-1 | UI | Cuenta de despacho creada por el admin | [RUN04/P19/E-RUN04-P19-1_usuario_creado.png](RUN04/P19/E-RUN04-P19-1_usuario_creado.png) |
| E-RUN04-P19-2 | UI | Sesión del usuario nuevo en Despacho | [RUN04/P19/E-RUN04-P19-2_despacho_nuevo_entra.png](RUN04/P19/E-RUN04-P19-2_despacho_nuevo_entra.png) |
| E-RUN04-P19-3 | BD | Sesiones vigentes del usuario 6b09b01851e590795825a8e3 en quesoysabor_auth.sesiones (sin token_hash) | [RUN04/P19/E-RUN04-P19-3_bd_sesiones_antes.txt](RUN04/P19/E-RUN04-P19-3_bd_sesiones_antes.txt) |
| E-RUN04-P19-4 | UI | Cuenta desactivada en administración | [RUN04/P19/E-RUN04-P19-4_usuario_desactivado.png](RUN04/P19/E-RUN04-P19-4_usuario_desactivado.png) |
| E-RUN04-P19-5 | BD | quesoysabor_auth.usuarios {"email":"despacho2@quesoysabor.cl"} | [RUN04/P19/E-RUN04-P19-5_bd_usuario.txt](RUN04/P19/E-RUN04-P19-5_bd_usuario.txt) |
| E-RUN04-P19-6 | BD | Sesiones vigentes del usuario 6b09b01851e590795825a8e3 después de desactivarlo | [RUN04/P19/E-RUN04-P19-6_bd_sesiones_despues.txt](RUN04/P19/E-RUN04-P19-6_bd_sesiones_despues.txt) |
| E-RUN04-P19-7 | UI | La sesión del usuario desactivado expira y se pide entrar de nuevo | [RUN04/P19/E-RUN04-P19-7_token_revocado.png](RUN04/P19/E-RUN04-P19-7_token_revocado.png) |
| E-RUN04-P19-8 | UI | Login rechazado del usuario desactivado | [RUN04/P19/E-RUN04-P19-8_login_rechazado.png](RUN04/P19/E-RUN04-P19-8_login_rechazado.png) |
| E-RUN04-P19-9 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P19/E-RUN04-P19-9_red_navegador.json](RUN04/P19/E-RUN04-P19-9_red_navegador.json) |
| E-RUN04-P19-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P19/E-RUN04-P19-10_logs.txt](RUN04/P19/E-RUN04-P19-10_logs.txt) |
| E-RUN04-P20-1 | UI | Formulario de registro de cliente en el local | [RUN04/P20/E-RUN04-P20-1_formulario_cliente.png](RUN04/P20/E-RUN04-P20-1_formulario_cliente.png) |
| E-RUN04-P20-2 | UI | Lista de clientes con el RUT enmascarado | [RUN04/P20/E-RUN04-P20-2_cliente_en_lista.png](RUN04/P20/E-RUN04-P20-2_cliente_en_lista.png) |
| E-RUN04-P20-3 | BD | quesoysabor_clients.clientes {"email":"marta@correo.cl"} | [RUN04/P20/E-RUN04-P20-3_bd_cliente.txt](RUN04/P20/E-RUN04-P20-3_bd_cliente.txt) |
| E-RUN04-P20-4 | BD | quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo) | [RUN04/P20/E-RUN04-P20-4_bd_usuario.txt](RUN04/P20/E-RUN04-P20-4_bd_usuario.txt) |
| E-RUN04-P20-5 | UI | Sesión iniciada con la cuenta creada en el local | [RUN04/P20/E-RUN04-P20-5_cliente_inicia_sesion.png](RUN04/P20/E-RUN04-P20-5_cliente_inicia_sesion.png) |
| E-RUN04-P20-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P20/E-RUN04-P20-6_red_navegador.json](RUN04/P20/E-RUN04-P20-6_red_navegador.json) |
| E-RUN04-P20-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P20/E-RUN04-P20-7_logs.txt](RUN04/P20/E-RUN04-P20-7_logs.txt) |
| E-RUN04-P21-1 | BD | quesoysabor_orders.pedidos {"boleta":{"$ne":null}} | [RUN04/P21/E-RUN04-P21-1_bd_pedidos_con_boleta.txt](RUN04/P21/E-RUN04-P21-1_bd_pedidos_con_boleta.txt) |
| E-RUN04-P21-2 | UI | Caja del día vista por el cajero | [RUN04/P21/E-RUN04-P21-2_caja_del_dia.png](RUN04/P21/E-RUN04-P21-2_caja_del_dia.png) |
| E-RUN04-P21-3 | UI | Aviso de boleta reenviada | [RUN04/P21/E-RUN04-P21-3_boleta_reenviada.png](RUN04/P21/E-RUN04-P21-3_boleta_reenviada.png) |
| E-RUN04-P21-4 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b09afd5e3e54d7417463775","tipo":"pedido_pagado"} | [RUN04/P21/E-RUN04-P21-4_bd_bandeja_salida.txt](RUN04/P21/E-RUN04-P21-4_bd_bandeja_salida.txt) |
| E-RUN04-P21-5 | CORREO | Correo reenviado 8cf6fe1f66f64d4faa328997c6afd6a7.eml | [RUN04/P21/E-RUN04-P21-5_correo_reenviado.eml](RUN04/P21/E-RUN04-P21-5_correo_reenviado.eml) |
| E-RUN04-P21-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P21/E-RUN04-P21-6_red_navegador.json](RUN04/P21/E-RUN04-P21-6_red_navegador.json) |
| E-RUN04-P21-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P21/E-RUN04-P21-7_logs.txt](RUN04/P21/E-RUN04-P21-7_logs.txt) |
| E-RUN04-P22-1 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN04/P22/E-RUN04-P22-1_bd_pedidos_pagados.txt](RUN04/P22/E-RUN04-P22-1_bd_pedidos_pagados.txt) |
| E-RUN04-P22-2 | BD | quesoysabor_inventory.productos {"stock":{"$lte":5}} | [RUN04/P22/E-RUN04-P22-2_bd_bajo_stock.txt](RUN04/P22/E-RUN04-P22-2_bd_bajo_stock.txt) |
| E-RUN04-P22-3 | UI | Reportes del período y panel de bajo stock | [RUN04/P22/E-RUN04-P22-3_reportes_periodo.png](RUN04/P22/E-RUN04-P22-3_reportes_periodo.png) |
| E-RUN04-P22-4 | UI | Error 400 del backend visible con desde mayor que hasta | [RUN04/P22/E-RUN04-P22-4_reportes_rango_invalido.png](RUN04/P22/E-RUN04-P22-4_reportes_rango_invalido.png) |
| E-RUN04-P22-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P22/E-RUN04-P22-5_red_navegador.json](RUN04/P22/E-RUN04-P22-5_red_navegador.json) |
| E-RUN04-P22-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P22/E-RUN04-P22-6_logs.txt](RUN04/P22/E-RUN04-P22-6_logs.txt) |
| E-RUN04-P23-1 | UI | Mis pedidos cargado por GraphQL | [RUN04/P23/E-RUN04-P23-1_mis_pedidos_graphql.png](RUN04/P23/E-RUN04-P23-1_mis_pedidos_graphql.png) |
| E-RUN04-P23-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P23/E-RUN04-P23-2_logs.txt](RUN04/P23/E-RUN04-P23-2_logs.txt) |
| E-RUN04-P23-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P23/E-RUN04-P23-3_red_navegador.json](RUN04/P23/E-RUN04-P23-3_red_navegador.json) |
| E-RUN04-P24-1 | UI | Catálogo con inventory detenido | [RUN04/P24/E-RUN04-P24-1_catalogo_inventory_caido.png](RUN04/P24/E-RUN04-P24-1_catalogo_inventory_caido.png) |
| E-RUN04-P24-2 | UI | Mis pedidos con aviso de datos incompletos | [RUN04/P24/E-RUN04-P24-2_pedidos_inventory_caido.png](RUN04/P24/E-RUN04-P24-2_pedidos_inventory_caido.png) |
| E-RUN04-P24-3 | UI | Catálogo después de levantar inventory | [RUN04/P24/E-RUN04-P24-3_catalogo_recuperado.png](RUN04/P24/E-RUN04-P24-3_catalogo_recuperado.png) |
| E-RUN04-P24-4 | UI | Mis pedidos después de levantar inventory | [RUN04/P24/E-RUN04-P24-4_pedidos_recuperado.png](RUN04/P24/E-RUN04-P24-4_pedidos_recuperado.png) |
| E-RUN04-P24-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P24/E-RUN04-P24-5_logs.txt](RUN04/P24/E-RUN04-P24-5_logs.txt) |
| E-RUN04-P24-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P24/E-RUN04-P24-6_red_navegador.json](RUN04/P24/E-RUN04-P24-6_red_navegador.json) |
| E-RUN04-P24-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P24/E-RUN04-P24-7_api_suite.json](RUN04/P24/E-RUN04-P24-7_api_suite.json) |
| E-RUN04-P25-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN04/P25/E-RUN04-P25-1_bd_pagados_orden_llegada.txt](RUN04/P25/E-RUN04-P25-1_bd_pagados_orden_llegada.txt) |
| E-RUN04-P25-2 | UI | Despacho con el filtro Pagados | [RUN04/P25/E-RUN04-P25-2_despacho_pagados.png](RUN04/P25/E-RUN04-P25-2_despacho_pagados.png) |
| E-RUN04-P25-3 | UI | Documento HTML de órdenes de despacho tal como lo abrió el navegador | [RUN04/P25/E-RUN04-P25-3_documento_ordenes.html](RUN04/P25/E-RUN04-P25-3_documento_ordenes.html) |
| E-RUN04-P25-4 | UI | Ventana de órdenes para imprimir | [RUN04/P25/E-RUN04-P25-4_ordenes_imprimir.png](RUN04/P25/E-RUN04-P25-4_ordenes_imprimir.png) |
| E-RUN04-P25-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P25/E-RUN04-P25-5_red_navegador.json](RUN04/P25/E-RUN04-P25-5_red_navegador.json) |
| E-RUN04-P25-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P25/E-RUN04-P25-6_logs.txt](RUN04/P25/E-RUN04-P25-6_logs.txt) |
| E-RUN04-P26-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN04/P26/E-RUN04-P26-1_P01m_bd_stock_chanco_antes.txt](RUN04/P26/E-RUN04-P26-1_P01m_bd_stock_chanco_antes.txt) |
| E-RUN04-P26-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN04/P26/E-RUN04-P26-2_P01m_catalogo_2_chanco.png](RUN04/P26/E-RUN04-P26-2_P01m_catalogo_2_chanco.png) |
| E-RUN04-P26-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN04/P26/E-RUN04-P26-3_P01m_carrito_despacho.png](RUN04/P26/E-RUN04-P26-3_P01m_carrito_despacho.png) |
| E-RUN04-P26-4 | UI | Aviso de pedido creado con el total del servidor | [RUN04/P26/E-RUN04-P26-4_P01m_carrito_pedido_creado.png](RUN04/P26/E-RUN04-P26-4_P01m_carrito_pedido_creado.png) |
| E-RUN04-P26-5 | UI | Pasarela simulada con el monto del pedido | [RUN04/P26/E-RUN04-P26-5_P01m_pasarela.png](RUN04/P26/E-RUN04-P26-5_P01m_pasarela.png) |
| E-RUN04-P26-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN04/P26/E-RUN04-P26-6_P01m_mis_pedidos_pagado.png](RUN04/P26/E-RUN04-P26-6_P01m_mis_pedidos_pagado.png) |
| E-RUN04-P26-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN04/P26/E-RUN04-P26-7_P01m_detalle_pedido.png](RUN04/P26/E-RUN04-P26-7_P01m_detalle_pedido.png) |
| E-RUN04-P26-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09b03be3e54d741746377f"}} | [RUN04/P26/E-RUN04-P26-8_P01m_bd_pedido.txt](RUN04/P26/E-RUN04-P26-8_P01m_bd_pedido.txt) |
| E-RUN04-P26-9 | BD | quesoysabor_payments.pagos {"order_id":"6b09b03be3e54d741746377f"} | [RUN04/P26/E-RUN04-P26-9_P01m_bd_pago.txt](RUN04/P26/E-RUN04-P26-9_P01m_bd_pago.txt) |
| E-RUN04-P26-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN04/P26/E-RUN04-P26-10_P01m_bd_stock_chanco_despues.txt](RUN04/P26/E-RUN04-P26-10_P01m_bd_stock_chanco_despues.txt) |
| E-RUN04-P26-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b09b03be3e54d741746377f"} | [RUN04/P26/E-RUN04-P26-11_P01m_bd_bandeja_salida.txt](RUN04/P26/E-RUN04-P26-11_P01m_bd_bandeja_salida.txt) |
| E-RUN04-P26-12 | CORREO | Correo de boleta dce3934ed8594609ba39084627e67e64.eml de mensajeria/enviados | [RUN04/P26/E-RUN04-P26-12_P01m_correo_boleta.eml](RUN04/P26/E-RUN04-P26-12_P01m_correo_boleta.eml) |
| E-RUN04-P26-13 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P26/E-RUN04-P26-13_P10m_bd_perfil_antes.txt](RUN04/P26/E-RUN04-P26-13_P10m_bd_perfil_antes.txt) |
| E-RUN04-P26-14 | UI | Perfil con comuna Providencia y teléfono +56955556666 antes de guardar | [RUN04/P26/E-RUN04-P26-14_P10m_perfil_editado.png](RUN04/P26/E-RUN04-P26-14_P10m_perfil_editado.png) |
| E-RUN04-P26-15 | UI | Aviso "Perfil guardado." | [RUN04/P26/E-RUN04-P26-15_P10m_perfil_guardado.png](RUN04/P26/E-RUN04-P26-15_P10m_perfil_guardado.png) |
| E-RUN04-P26-16 | UI | Perfil después de recargar la página | [RUN04/P26/E-RUN04-P26-16_P10m_perfil_recargado.png](RUN04/P26/E-RUN04-P26-16_P10m_perfil_recargado.png) |
| E-RUN04-P26-17 | UI | Perfil después de cerrar sesión | [RUN04/P26/E-RUN04-P26-17_P10m_sesion_cerrada.png](RUN04/P26/E-RUN04-P26-17_P10m_sesion_cerrada.png) |
| E-RUN04-P26-18 | UI | Perfil en una sesión nueva | [RUN04/P26/E-RUN04-P26-18_P10m_perfil_sesion_nueva.png](RUN04/P26/E-RUN04-P26-18_P10m_perfil_sesion_nueva.png) |
| E-RUN04-P26-19 | BD | quesoysabor_clients.clientes {"_id":"6b09afc837ae18aaad202b77"} | [RUN04/P26/E-RUN04-P26-19_P10m_bd_perfil_despues.txt](RUN04/P26/E-RUN04-P26-19_P10m_bd_perfil_despues.txt) |
| E-RUN04-P26-20 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P26/E-RUN04-P26-20_P12m_admin_como_cliente.png](RUN04/P26/E-RUN04-P26-20_P12m_admin_como_cliente.png) |
| E-RUN04-P26-21 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P26/E-RUN04-P26-21_P12m_despacho_como_cliente.png](RUN04/P26/E-RUN04-P26-21_P12m_despacho_como_cliente.png) |
| E-RUN04-P26-22 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P26/E-RUN04-P26-22_P12m_caja_como_cliente.png](RUN04/P26/E-RUN04-P26-22_P12m_caja_como_cliente.png) |
| E-RUN04-P26-23 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN04/P26/E-RUN04-P26-23_P12m_reportes_como_cliente.png](RUN04/P26/E-RUN04-P26-23_P12m_reportes_como_cliente.png) |
| E-RUN04-P26-24 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P26/E-RUN04-P26-24_logs.txt](RUN04/P26/E-RUN04-P26-24_logs.txt) |
| E-RUN04-P26-25 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P26/E-RUN04-P26-25_red_navegador.json](RUN04/P26/E-RUN04-P26-25_red_navegador.json) |
| E-RUN04-P27-1 | UI | Login rechazado: correo existente con contraseña equivocada | [RUN04/P27/E-RUN04-P27-1_ana_clave_incorrecta.png](RUN04/P27/E-RUN04-P27-1_ana_clave_incorrecta.png) |
| E-RUN04-P27-2 | UI | Login rechazado: correo que no existe | [RUN04/P27/E-RUN04-P27-2_correo_inexistente.png](RUN04/P27/E-RUN04-P27-2_correo_inexistente.png) |
| E-RUN04-P27-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P27/E-RUN04-P27-3_logs.txt](RUN04/P27/E-RUN04-P27-3_logs.txt) |
| E-RUN04-P27-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P27/E-RUN04-P27-4_red_navegador.json](RUN04/P27/E-RUN04-P27-4_red_navegador.json) |
| E-RUN04-P28-1 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN04/P28/E-RUN04-P28-1_bd_stock_crema_inicial.txt](RUN04/P28/E-RUN04-P28-1_bd_stock_crema_inicial.txt) |
| E-RUN04-P28-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09b04ae3e54d7417463780"}} | [RUN04/P28/E-RUN04-P28-2_bd_pedido_precondicion.txt](RUN04/P28/E-RUN04-P28-2_bd_pedido_precondicion.txt) |
| E-RUN04-P28-3 | UI | Mis pedidos con el pedido pendiente y el botón Anular | [RUN04/P28/E-RUN04-P28-3_mis_pedidos_pendiente.png](RUN04/P28/E-RUN04-P28-3_mis_pedidos_pendiente.png) |
| E-RUN04-P28-4 | UI | Pedido pendiente anulado en Mis pedidos | [RUN04/P28/E-RUN04-P28-4_pedido_anulado.png](RUN04/P28/E-RUN04-P28-4_pedido_anulado.png) |
| E-RUN04-P28-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09b04ae3e54d7417463780"}} | [RUN04/P28/E-RUN04-P28-5_bd_pedido.txt](RUN04/P28/E-RUN04-P28-5_bd_pedido.txt) |
| E-RUN04-P28-6 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN04/P28/E-RUN04-P28-6_bd_stock_crema_final.txt](RUN04/P28/E-RUN04-P28-6_bd_stock_crema_final.txt) |
| E-RUN04-P28-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P28/E-RUN04-P28-7_red_navegador.json](RUN04/P28/E-RUN04-P28-7_red_navegador.json) |
| E-RUN04-P28-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P28/E-RUN04-P28-8_api_suite.json](RUN04/P28/E-RUN04-P28-8_api_suite.json) |
| E-RUN04-P28-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P28/E-RUN04-P28-9_logs.txt](RUN04/P28/E-RUN04-P28-9_logs.txt) |
| E-RUN04-P29-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN04/P29/E-RUN04-P29-1_bd_pagados_orden_llegada.txt](RUN04/P29/E-RUN04-P29-1_bd_pagados_orden_llegada.txt) |
| E-RUN04-P29-2 | UI | Cola de despacho con el filtro Pagados | [RUN04/P29/E-RUN04-P29-2_cola_despacho.png](RUN04/P29/E-RUN04-P29-2_cola_despacho.png) |
| E-RUN04-P29-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P29/E-RUN04-P29-3_red_navegador.json](RUN04/P29/E-RUN04-P29-3_red_navegador.json) |
| E-RUN04-P29-4 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P29/E-RUN04-P29-4_logs.txt](RUN04/P29/E-RUN04-P29-4_logs.txt) |
| E-RUN04-P30-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN04/P30/E-RUN04-P30-1_bd_quesillo_antes.txt](RUN04/P30/E-RUN04-P30-1_bd_quesillo_antes.txt) |
| E-RUN04-P30-2 | UI | Edición de Quesillo Fresco con precio 4.190 | [RUN04/P30/E-RUN04-P30-2_editar_precio.png](RUN04/P30/E-RUN04-P30-2_editar_precio.png) |
| E-RUN04-P30-3 | UI | Tabla de administración con el precio nuevo | [RUN04/P30/E-RUN04-P30-3_precio_actualizado.png](RUN04/P30/E-RUN04-P30-3_precio_actualizado.png) |
| E-RUN04-P30-4 | UI | Catálogo público con el precio nuevo | [RUN04/P30/E-RUN04-P30-4_catalogo_precio_nuevo.png](RUN04/P30/E-RUN04-P30-4_catalogo_precio_nuevo.png) |
| E-RUN04-P30-5 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN04/P30/E-RUN04-P30-5_bd_quesillo_despues.txt](RUN04/P30/E-RUN04-P30-5_bd_quesillo_despues.txt) |
| E-RUN04-P30-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P30/E-RUN04-P30-6_red_navegador.json](RUN04/P30/E-RUN04-P30-6_red_navegador.json) |
| E-RUN04-P30-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P30/E-RUN04-P30-7_logs.txt](RUN04/P30/E-RUN04-P30-7_logs.txt) |
| E-RUN04-P31-1 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN04/P31/E-RUN04-P31-1_bd_stock_reserva_antes.txt](RUN04/P31/E-RUN04-P31-1_bd_stock_reserva_antes.txt) |
| E-RUN04-P31-2 | UI | Carrito con orders detenido | [RUN04/P31/E-RUN04-P31-2_carrito_orders_caido.png](RUN04/P31/E-RUN04-P31-2_carrito_orders_caido.png) |
| E-RUN04-P31-3 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN04/P31/E-RUN04-P31-3_bd_stock_reserva_con_orders_caido.txt](RUN04/P31/E-RUN04-P31-3_bd_stock_reserva_con_orders_caido.txt) |
| E-RUN04-P31-4 | UI | Compra terminada después de levantar orders | [RUN04/P31/E-RUN04-P31-4_compra_recuperada.png](RUN04/P31/E-RUN04-P31-4_compra_recuperada.png) |
| E-RUN04-P31-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b09b06169d14cdf4f4d2804"}} | [RUN04/P31/E-RUN04-P31-5_bd_pedido.txt](RUN04/P31/E-RUN04-P31-5_bd_pedido.txt) |
| E-RUN04-P31-6 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN04/P31/E-RUN04-P31-6_bd_stock_reserva_despues.txt](RUN04/P31/E-RUN04-P31-6_bd_stock_reserva_despues.txt) |
| E-RUN04-P31-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P31/E-RUN04-P31-7_logs.txt](RUN04/P31/E-RUN04-P31-7_logs.txt) |
| E-RUN04-P31-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P31/E-RUN04-P31-8_red_navegador.json](RUN04/P31/E-RUN04-P31-8_red_navegador.json) |
| E-RUN04-P31-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P31/E-RUN04-P31-9_api_suite.json](RUN04/P31/E-RUN04-P31-9_api_suite.json) |
| E-RUN04-P32-1 | UI | Mis pedidos con GraphQL detenido | [RUN04/P32/E-RUN04-P32-1_pedidos_graphql_caido.png](RUN04/P32/E-RUN04-P32-1_pedidos_graphql_caido.png) |
| E-RUN04-P32-2 | UI | Mis pedidos después de levantar GraphQL | [RUN04/P32/E-RUN04-P32-2_pedidos_recuperado.png](RUN04/P32/E-RUN04-P32-2_pedidos_recuperado.png) |
| E-RUN04-P32-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P32/E-RUN04-P32-3_logs.txt](RUN04/P32/E-RUN04-P32-3_logs.txt) |
| E-RUN04-P32-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P32/E-RUN04-P32-4_red_navegador.json](RUN04/P32/E-RUN04-P32-4_red_navegador.json) |
| E-RUN04-P32-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P32/E-RUN04-P32-5_api_suite.json](RUN04/P32/E-RUN04-P32-5_api_suite.json) |
| E-RUN04-P33-1 | UI | Catálogo con inventory en pausa (respuesta demorada) | [RUN04/P33/E-RUN04-P33-1_catalogo_inventory_en_pausa.png](RUN04/P33/E-RUN04-P33-1_catalogo_inventory_en_pausa.png) |
| E-RUN04-P33-2 | UI | Catálogo después de reanudar inventory | [RUN04/P33/E-RUN04-P33-2_catalogo_recuperado.png](RUN04/P33/E-RUN04-P33-2_catalogo_recuperado.png) |
| E-RUN04-P33-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN04/P33/E-RUN04-P33-3_logs.txt](RUN04/P33/E-RUN04-P33-3_logs.txt) |
| E-RUN04-P33-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN04/P33/E-RUN04-P33-4_red_navegador.json](RUN04/P33/E-RUN04-P33-4_red_navegador.json) |
| E-RUN04-P33-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN04/P33/E-RUN04-P33-5_api_suite.json](RUN04/P33/E-RUN04-P33-5_api_suite.json) |

## RUN05

| Evidencia | Tipo | Descripción | Ruta |
|---|---|---|---|
| E-RUN05-P01-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P01/E-RUN05-P01-1_bd_stock_chanco_antes.txt](RUN05/P01/E-RUN05-P01-1_bd_stock_chanco_antes.txt) |
| E-RUN05-P01-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN05/P01/E-RUN05-P01-2_catalogo_2_chanco.png](RUN05/P01/E-RUN05-P01-2_catalogo_2_chanco.png) |
| E-RUN05-P01-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN05/P01/E-RUN05-P01-3_carrito_despacho.png](RUN05/P01/E-RUN05-P01-3_carrito_despacho.png) |
| E-RUN05-P01-4 | UI | Aviso de pedido creado con el total del servidor | [RUN05/P01/E-RUN05-P01-4_carrito_pedido_creado.png](RUN05/P01/E-RUN05-P01-4_carrito_pedido_creado.png) |
| E-RUN05-P01-5 | UI | Pasarela simulada con el monto del pedido | [RUN05/P01/E-RUN05-P01-5_pasarela.png](RUN05/P01/E-RUN05-P01-5_pasarela.png) |
| E-RUN05-P01-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN05/P01/E-RUN05-P01-6_mis_pedidos_pagado.png](RUN05/P01/E-RUN05-P01-6_mis_pedidos_pagado.png) |
| E-RUN05-P01-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN05/P01/E-RUN05-P01-7_detalle_pedido.png](RUN05/P01/E-RUN05-P01-7_detalle_pedido.png) |
| E-RUN05-P01-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11d0a55187266d8fd33a"}} | [RUN05/P01/E-RUN05-P01-8_bd_pedido.txt](RUN05/P01/E-RUN05-P01-8_bd_pedido.txt) |
| E-RUN05-P01-9 | BD | quesoysabor_payments.pagos {"order_id":"6b0b11d0a55187266d8fd33a"} | [RUN05/P01/E-RUN05-P01-9_bd_pago.txt](RUN05/P01/E-RUN05-P01-9_bd_pago.txt) |
| E-RUN05-P01-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P01/E-RUN05-P01-10_bd_stock_chanco_despues.txt](RUN05/P01/E-RUN05-P01-10_bd_stock_chanco_despues.txt) |
| E-RUN05-P01-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b11d0a55187266d8fd33a"} | [RUN05/P01/E-RUN05-P01-11_bd_bandeja_salida.txt](RUN05/P01/E-RUN05-P01-11_bd_bandeja_salida.txt) |
| E-RUN05-P01-12 | CORREO | Correo de boleta 9ac806126a084e17a94789fd5fc56f1c.eml de mensajeria/enviados | [RUN05/P01/E-RUN05-P01-12_correo_boleta.eml](RUN05/P01/E-RUN05-P01-12_correo_boleta.eml) |
| E-RUN05-P01-13 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P01/E-RUN05-P01-13_logs.txt](RUN05/P01/E-RUN05-P01-13_logs.txt) |
| E-RUN05-P01-14 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P01/E-RUN05-P01-14_red_navegador.json](RUN05/P01/E-RUN05-P01-14_red_navegador.json) |
| E-RUN05-P02-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b11c300407487b5b96404"} | [RUN05/P02/E-RUN05-P02-1_bd_pedidos_ana_antes.txt](RUN05/P02/E-RUN05-P02-1_bd_pedidos_ana_antes.txt) |
| E-RUN05-P02-2 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN05/P02/E-RUN05-P02-2_bd_stock_azul_antes.txt](RUN05/P02/E-RUN05-P02-2_bd_stock_azul_antes.txt) |
| E-RUN05-P02-3 | UI | Carrito con 20 Azul Andino (stock 3) | [RUN05/P02/E-RUN05-P02-3_carrito_20_azul.png](RUN05/P02/E-RUN05-P02-3_carrito_20_azul.png) |
| E-RUN05-P02-4 | UI | Mensaje de stock insuficiente | [RUN05/P02/E-RUN05-P02-4_carrito_rechazo_stock.png](RUN05/P02/E-RUN05-P02-4_carrito_rechazo_stock.png) |
| E-RUN05-P02-5 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b11c300407487b5b96404"} | [RUN05/P02/E-RUN05-P02-5_bd_pedidos_ana_despues.txt](RUN05/P02/E-RUN05-P02-5_bd_pedidos_ana_despues.txt) |
| E-RUN05-P02-6 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN05/P02/E-RUN05-P02-6_bd_stock_azul_despues.txt](RUN05/P02/E-RUN05-P02-6_bd_stock_azul_despues.txt) |
| E-RUN05-P02-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P02/E-RUN05-P02-7_red_navegador.json](RUN05/P02/E-RUN05-P02-7_red_navegador.json) |
| E-RUN05-P02-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P02/E-RUN05-P02-8_logs.txt](RUN05/P02/E-RUN05-P02-8_logs.txt) |
| E-RUN05-P03-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P03/E-RUN05-P03-1_bd_stock_chanco_antes.txt](RUN05/P03/E-RUN05-P03-1_bd_stock_chanco_antes.txt) |
| E-RUN05-P03-2 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03-e30b7f73-7a19-469a-ad71-e1d2eafae4ca"} | [RUN05/P03/E-RUN05-P03-2_bd_pedidos_con_la_clave.txt](RUN05/P03/E-RUN05-P03-2_bd_pedidos_con_la_clave.txt) |
| E-RUN05-P03-3 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P03/E-RUN05-P03-3_bd_stock_chanco_despues.txt](RUN05/P03/E-RUN05-P03-3_bd_stock_chanco_despues.txt) |
| E-RUN05-P03-4 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03b-55362a22-6ef9-4d56-81b0-d2c1fae256db"} | [RUN05/P03/E-RUN05-P03-4_bd_pedidos_clave_simultanea.txt](RUN05/P03/E-RUN05-P03-4_bd_pedidos_clave_simultanea.txt) |
| E-RUN05-P03-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P03/E-RUN05-P03-5_logs.txt](RUN05/P03/E-RUN05-P03-5_logs.txt) |
| E-RUN05-P03-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P03/E-RUN05-P03-6_api_suite.json](RUN05/P03/E-RUN05-P03-6_api_suite.json) |
| E-RUN05-P04-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN05/P04/E-RUN05-P04-1_mis_pedidos_pendiente.png](RUN05/P04/E-RUN05-P04-1_mis_pedidos_pendiente.png) |
| E-RUN05-P04-2 | UI | Pasarela simulada antes de rechazar | [RUN05/P04/E-RUN05-P04-2_pasarela.png](RUN05/P04/E-RUN05-P04-2_pasarela.png) |
| E-RUN05-P04-3 | UI | Aviso de pago rechazado y pedido aún pendiente | [RUN05/P04/E-RUN05-P04-3_pago_rechazado.png](RUN05/P04/E-RUN05-P04-3_pago_rechazado.png) |
| E-RUN05-P04-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11dfa55187266d8fd33e"}} | [RUN05/P04/E-RUN05-P04-4_bd_pedido.txt](RUN05/P04/E-RUN05-P04-4_bd_pedido.txt) |
| E-RUN05-P04-5 | BD | quesoysabor_payments.pagos {"order_id":"6b0b11dfa55187266d8fd33e"} | [RUN05/P04/E-RUN05-P04-5_bd_pago.txt](RUN05/P04/E-RUN05-P04-5_bd_pago.txt) |
| E-RUN05-P04-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P04/E-RUN05-P04-6_red_navegador.json](RUN05/P04/E-RUN05-P04-6_red_navegador.json) |
| E-RUN05-P04-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P04/E-RUN05-P04-7_api_suite.json](RUN05/P04/E-RUN05-P04-7_api_suite.json) |
| E-RUN05-P04-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P04/E-RUN05-P04-8_logs.txt](RUN05/P04/E-RUN05-P04-8_logs.txt) |
| E-RUN05-P05-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN05/P05/E-RUN05-P05-1_mis_pedidos_pendiente.png](RUN05/P05/E-RUN05-P05-1_mis_pedidos_pendiente.png) |
| E-RUN05-P05-2 | UI | Pasarela con "Enviar el aviso dos veces" marcado | [RUN05/P05/E-RUN05-P05-2_pasarela_duplicar.png](RUN05/P05/E-RUN05-P05-2_pasarela_duplicar.png) |
| E-RUN05-P05-3 | UI | Pago confirmado y pedido pagado | [RUN05/P05/E-RUN05-P05-3_pago_confirmado.png](RUN05/P05/E-RUN05-P05-3_pago_confirmado.png) |
| E-RUN05-P05-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11e2a55187266d8fd33f"}} | [RUN05/P05/E-RUN05-P05-4_bd_pedido.txt](RUN05/P05/E-RUN05-P05-4_bd_pedido.txt) |
| E-RUN05-P05-5 | BD | quesoysabor_payments.pagos {"order_id":"6b0b11e2a55187266d8fd33f"} | [RUN05/P05/E-RUN05-P05-5_bd_pago.txt](RUN05/P05/E-RUN05-P05-5_bd_pago.txt) |
| E-RUN05-P05-6 | BD | quesoysabor_payments.eventos_pasarela {"evento_id":"099e6598-c0bd-4c4f-8e18-23219c26b52e"} | [RUN05/P05/E-RUN05-P05-6_bd_eventos_pasarela.txt](RUN05/P05/E-RUN05-P05-6_bd_eventos_pasarela.txt) |
| E-RUN05-P05-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P05/E-RUN05-P05-7_logs.txt](RUN05/P05/E-RUN05-P05-7_logs.txt) |
| E-RUN05-P05-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P05/E-RUN05-P05-8_red_navegador.json](RUN05/P05/E-RUN05-P05-8_red_navegador.json) |
| E-RUN05-P05-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P05/E-RUN05-P05-9_api_suite.json](RUN05/P05/E-RUN05-P05-9_api_suite.json) |
| E-RUN05-P06-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN05/P06/E-RUN05-P06-1_mis_pedidos_pendiente.png](RUN05/P06/E-RUN05-P06-1_mis_pedidos_pendiente.png) |
| E-RUN05-P06-2 | UI | Pasarela abierta con el monto alterado en la URL | [RUN05/P06/E-RUN05-P06-2_pasarela_monto_alterado.png](RUN05/P06/E-RUN05-P06-2_pasarela_monto_alterado.png) |
| E-RUN05-P06-3 | UI | Aviso de error y pedido aún pendiente | [RUN05/P06/E-RUN05-P06-3_pago_error.png](RUN05/P06/E-RUN05-P06-3_pago_error.png) |
| E-RUN05-P06-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11e8a55187266d8fd340"}} | [RUN05/P06/E-RUN05-P06-4_bd_pedido.txt](RUN05/P06/E-RUN05-P06-4_bd_pedido.txt) |
| E-RUN05-P06-5 | BD | quesoysabor_payments.pagos {"order_id":"6b0b11e8a55187266d8fd340"} | [RUN05/P06/E-RUN05-P06-5_bd_pago.txt](RUN05/P06/E-RUN05-P06-5_bd_pago.txt) |
| E-RUN05-P06-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P06/E-RUN05-P06-6_logs.txt](RUN05/P06/E-RUN05-P06-6_logs.txt) |
| E-RUN05-P06-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P06/E-RUN05-P06-7_red_navegador.json](RUN05/P06/E-RUN05-P06-7_red_navegador.json) |
| E-RUN05-P06-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P06/E-RUN05-P06-8_api_suite.json](RUN05/P06/E-RUN05-P06-8_api_suite.json) |
| E-RUN05-P07-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN05/P07/E-RUN05-P07-1_bd_stock_quesillo_inicial.txt](RUN05/P07/E-RUN05-P07-1_bd_stock_quesillo_inicial.txt) |
| E-RUN05-P07-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11eca55187266d8fd341"}} | [RUN05/P07/E-RUN05-P07-2_bd_pedido_precondicion.txt](RUN05/P07/E-RUN05-P07-2_bd_pedido_precondicion.txt) |
| E-RUN05-P07-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN05/P07/E-RUN05-P07-3_mis_pedidos_pagado.png](RUN05/P07/E-RUN05-P07-3_mis_pedidos_pagado.png) |
| E-RUN05-P07-4 | UI | Pedido anulado en Mis pedidos | [RUN05/P07/E-RUN05-P07-4_pedido_anulado.png](RUN05/P07/E-RUN05-P07-4_pedido_anulado.png) |
| E-RUN05-P07-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11eca55187266d8fd341"}} | [RUN05/P07/E-RUN05-P07-5_bd_pedido.txt](RUN05/P07/E-RUN05-P07-5_bd_pedido.txt) |
| E-RUN05-P07-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN05/P07/E-RUN05-P07-6_bd_stock_quesillo_final.txt](RUN05/P07/E-RUN05-P07-6_bd_stock_quesillo_final.txt) |
| E-RUN05-P07-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P07/E-RUN05-P07-7_red_navegador.json](RUN05/P07/E-RUN05-P07-7_red_navegador.json) |
| E-RUN05-P07-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P07/E-RUN05-P07-8_api_suite.json](RUN05/P07/E-RUN05-P07-8_api_suite.json) |
| E-RUN05-P07-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P07/E-RUN05-P07-9_logs.txt](RUN05/P07/E-RUN05-P07-9_logs.txt) |
| E-RUN05-P08-1 | UI | Mis pedidos abierto con el pedido pagado (la página no se recarga) | [RUN05/P08/E-RUN05-P08-1_mis_pedidos_antes.png](RUN05/P08/E-RUN05-P08-1_mis_pedidos_antes.png) |
| E-RUN05-P08-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11efa55187266d8fd342"}} | [RUN05/P08/E-RUN05-P08-2_bd_pedido_antes.txt](RUN05/P08/E-RUN05-P08-2_bd_pedido_antes.txt) |
| E-RUN05-P08-3 | UI | Mensaje de rechazo y pedido en preparación | [RUN05/P08/E-RUN05-P08-3_anular_rechazado.png](RUN05/P08/E-RUN05-P08-3_anular_rechazado.png) |
| E-RUN05-P08-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11efa55187266d8fd342"}} | [RUN05/P08/E-RUN05-P08-4_bd_pedido_despues.txt](RUN05/P08/E-RUN05-P08-4_bd_pedido_despues.txt) |
| E-RUN05-P08-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P08/E-RUN05-P08-5_red_navegador.json](RUN05/P08/E-RUN05-P08-5_red_navegador.json) |
| E-RUN05-P08-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P08/E-RUN05-P08-6_api_suite.json](RUN05/P08/E-RUN05-P08-6_api_suite.json) |
| E-RUN05-P08-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P08/E-RUN05-P08-7_logs.txt](RUN05/P08/E-RUN05-P08-7_logs.txt) |
| E-RUN05-P09-1 | UI | Cola de pedidos pagados en despacho | [RUN05/P09/E-RUN05-P09-1_despacho_pagados.png](RUN05/P09/E-RUN05-P09-1_despacho_pagados.png) |
| E-RUN05-P09-2 | UI | Mensaje de rechazo del salto de estado | [RUN05/P09/E-RUN05-P09-2_salto_rechazado.png](RUN05/P09/E-RUN05-P09-2_salto_rechazado.png) |
| E-RUN05-P09-3 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11f2a55187266d8fd343"}} | [RUN05/P09/E-RUN05-P09-3_bd_tras_salto.txt](RUN05/P09/E-RUN05-P09-3_bd_tras_salto.txt) |
| E-RUN05-P09-4 | UI | Pedido avanzado a EN_PREPARACION | [RUN05/P09/E-RUN05-P09-4_avance_en_preparacion.png](RUN05/P09/E-RUN05-P09-4_avance_en_preparacion.png) |
| E-RUN05-P09-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11f2a55187266d8fd343"}} | [RUN05/P09/E-RUN05-P09-5_bd_en_preparacion.txt](RUN05/P09/E-RUN05-P09-5_bd_en_preparacion.txt) |
| E-RUN05-P09-6 | UI | Pedido avanzado a EN_REPARTO | [RUN05/P09/E-RUN05-P09-6_avance_en_reparto.png](RUN05/P09/E-RUN05-P09-6_avance_en_reparto.png) |
| E-RUN05-P09-7 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11f2a55187266d8fd343"}} | [RUN05/P09/E-RUN05-P09-7_bd_en_reparto.txt](RUN05/P09/E-RUN05-P09-7_bd_en_reparto.txt) |
| E-RUN05-P09-8 | UI | Pedido avanzado a ENTREGADO | [RUN05/P09/E-RUN05-P09-8_avance_entregado.png](RUN05/P09/E-RUN05-P09-8_avance_entregado.png) |
| E-RUN05-P09-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11f2a55187266d8fd343"}} | [RUN05/P09/E-RUN05-P09-9_bd_entregado.txt](RUN05/P09/E-RUN05-P09-9_bd_entregado.txt) |
| E-RUN05-P09-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P09/E-RUN05-P09-10_logs.txt](RUN05/P09/E-RUN05-P09-10_logs.txt) |
| E-RUN05-P09-11 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P09/E-RUN05-P09-11_red_navegador.json](RUN05/P09/E-RUN05-P09-11_red_navegador.json) |
| E-RUN05-P09-12 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P09/E-RUN05-P09-12_api_suite.json](RUN05/P09/E-RUN05-P09-12_api_suite.json) |
| E-RUN05-P10-1 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P10/E-RUN05-P10-1_bd_perfil_antes.txt](RUN05/P10/E-RUN05-P10-1_bd_perfil_antes.txt) |
| E-RUN05-P10-2 | UI | Perfil con comuna Ñuñoa y teléfono +56933334444 antes de guardar | [RUN05/P10/E-RUN05-P10-2_perfil_editado.png](RUN05/P10/E-RUN05-P10-2_perfil_editado.png) |
| E-RUN05-P10-3 | UI | Aviso "Perfil guardado." | [RUN05/P10/E-RUN05-P10-3_perfil_guardado.png](RUN05/P10/E-RUN05-P10-3_perfil_guardado.png) |
| E-RUN05-P10-4 | UI | Perfil después de recargar la página | [RUN05/P10/E-RUN05-P10-4_perfil_recargado.png](RUN05/P10/E-RUN05-P10-4_perfil_recargado.png) |
| E-RUN05-P10-5 | UI | Perfil después de cerrar sesión | [RUN05/P10/E-RUN05-P10-5_sesion_cerrada.png](RUN05/P10/E-RUN05-P10-5_sesion_cerrada.png) |
| E-RUN05-P10-6 | UI | Perfil en una sesión nueva | [RUN05/P10/E-RUN05-P10-6_perfil_sesion_nueva.png](RUN05/P10/E-RUN05-P10-6_perfil_sesion_nueva.png) |
| E-RUN05-P10-7 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P10/E-RUN05-P10-7_bd_perfil_despues.txt](RUN05/P10/E-RUN05-P10-7_bd_perfil_despues.txt) |
| E-RUN05-P10-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P10/E-RUN05-P10-8_red_navegador.json](RUN05/P10/E-RUN05-P10-8_red_navegador.json) |
| E-RUN05-P10-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P10/E-RUN05-P10-9_logs.txt](RUN05/P10/E-RUN05-P10-9_logs.txt) |
| E-RUN05-P11-1 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P11/E-RUN05-P11-1_bd_perfil_antes.txt](RUN05/P11/E-RUN05-P11-1_bd_perfil_antes.txt) |
| E-RUN05-P11-2 | UI | Perfil con RUT 11111111-2 antes de guardar | [RUN05/P11/E-RUN05-P11-2_rut_invalido.png](RUN05/P11/E-RUN05-P11-2_rut_invalido.png) |
| E-RUN05-P11-3 | UI | Mensaje de RUT inválido | [RUN05/P11/E-RUN05-P11-3_rut_rechazado.png](RUN05/P11/E-RUN05-P11-3_rut_rechazado.png) |
| E-RUN05-P11-4 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P11/E-RUN05-P11-4_bd_perfil_despues.txt](RUN05/P11/E-RUN05-P11-4_bd_perfil_despues.txt) |
| E-RUN05-P11-5 | UI | Perfil recargado con el RUT original | [RUN05/P11/E-RUN05-P11-5_perfil_recargado.png](RUN05/P11/E-RUN05-P11-5_perfil_recargado.png) |
| E-RUN05-P11-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P11/E-RUN05-P11-6_red_navegador.json](RUN05/P11/E-RUN05-P11-6_red_navegador.json) |
| E-RUN05-P11-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P11/E-RUN05-P11-7_logs.txt](RUN05/P11/E-RUN05-P11-7_logs.txt) |
| E-RUN05-P12-1 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P12/E-RUN05-P12-1_admin_como_cliente.png](RUN05/P12/E-RUN05-P12-1_admin_como_cliente.png) |
| E-RUN05-P12-2 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P12/E-RUN05-P12-2_despacho_como_cliente.png](RUN05/P12/E-RUN05-P12-2_despacho_como_cliente.png) |
| E-RUN05-P12-3 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P12/E-RUN05-P12-3_caja_como_cliente.png](RUN05/P12/E-RUN05-P12-3_caja_como_cliente.png) |
| E-RUN05-P12-4 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P12/E-RUN05-P12-4_reportes_como_cliente.png](RUN05/P12/E-RUN05-P12-4_reportes_como_cliente.png) |
| E-RUN05-P12-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P12/E-RUN05-P12-5_logs.txt](RUN05/P12/E-RUN05-P12-5_logs.txt) |
| E-RUN05-P12-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P12/E-RUN05-P12-6_red_navegador.json](RUN05/P12/E-RUN05-P12-6_red_navegador.json) |
| E-RUN05-P13-1 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b11f2a55187266d8fd343"}} | [RUN05/P13/E-RUN05-P13-1_bd_pedido_de_ana.txt](RUN05/P13/E-RUN05-P13-1_bd_pedido_de_ana.txt) |
| E-RUN05-P13-2 | UI | Mis pedidos de pedro: no aparece el pedido de ana | [RUN05/P13/E-RUN05-P13-2_mis_pedidos_pedro.png](RUN05/P13/E-RUN05-P13-2_mis_pedidos_pedro.png) |
| E-RUN05-P13-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P13/E-RUN05-P13-3_logs.txt](RUN05/P13/E-RUN05-P13-3_logs.txt) |
| E-RUN05-P13-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P13/E-RUN05-P13-4_red_navegador.json](RUN05/P13/E-RUN05-P13-4_red_navegador.json) |
| E-RUN05-P14-1 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P14/E-RUN05-P14-1_bd_perfil_antes.txt](RUN05/P14/E-RUN05-P14-1_bd_perfil_antes.txt) |
| E-RUN05-P14-2 | UI | Perfil con un teléfono nuevo, todavía sin guardar | [RUN05/P14/E-RUN05-P14-2_perfil_editado.png](RUN05/P14/E-RUN05-P14-2_perfil_editado.png) |
| E-RUN05-P14-3 | UI | Modal de login con el aviso de sesión expirada | [RUN05/P14/E-RUN05-P14-3_sesion_expirada.png](RUN05/P14/E-RUN05-P14-3_sesion_expirada.png) |
| E-RUN05-P14-4 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P14/E-RUN05-P14-4_bd_perfil_despues.txt](RUN05/P14/E-RUN05-P14-4_bd_perfil_despues.txt) |
| E-RUN05-P14-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P14/E-RUN05-P14-5_red_navegador.json](RUN05/P14/E-RUN05-P14-5_red_navegador.json) |
| E-RUN05-P14-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P14/E-RUN05-P14-6_api_suite.json](RUN05/P14/E-RUN05-P14-6_api_suite.json) |
| E-RUN05-P14-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P14/E-RUN05-P14-7_logs.txt](RUN05/P14/E-RUN05-P14-7_logs.txt) |
| E-RUN05-P15-1 | LOG | Salida del script de acceso directo a inventory | [RUN05/P15/E-RUN05-P15-1_salida_probar_acceso_directo.txt](RUN05/P15/E-RUN05-P15-1_salida_probar_acceso_directo.txt) |
| E-RUN05-P15-2 | LOG | Líneas de rechazo en el log de inventory durante la prueba | [RUN05/P15/E-RUN05-P15-2_log_inventory_rechazo.txt](RUN05/P15/E-RUN05-P15-2_log_inventory_rechazo.txt) |
| E-RUN05-P15-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P15/E-RUN05-P15-3_logs.txt](RUN05/P15/E-RUN05-P15-3_logs.txt) |
| E-RUN05-P16-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN05/P16/E-RUN05-P16-1_bd_productos_activos.txt](RUN05/P16/E-RUN05-P16-1_bd_productos_activos.txt) |
| E-RUN05-P16-2 | UI | Catálogo como visitante | [RUN05/P16/E-RUN05-P16-2_catalogo.png](RUN05/P16/E-RUN05-P16-2_catalogo.png) |
| E-RUN05-P16-3 | UI | Ofertas como visitante | [RUN05/P16/E-RUN05-P16-3_ofertas.png](RUN05/P16/E-RUN05-P16-3_ofertas.png) |
| E-RUN05-P16-4 | UI | Resultado de buscar «chanco» desde el header | [RUN05/P16/E-RUN05-P16-4_busqueda_chanco.png](RUN05/P16/E-RUN05-P16-4_busqueda_chanco.png) |
| E-RUN05-P16-5 | UI | Destacados de Inicio cargados desde el inventario | [RUN05/P16/E-RUN05-P16-5_destacados_inicio.png](RUN05/P16/E-RUN05-P16-5_destacados_inicio.png) |
| E-RUN05-P16-6 | UI | Formulario de Contacto después de apretar Escribir el correo | [RUN05/P16/E-RUN05-P16-6_contacto_mailto.png](RUN05/P16/E-RUN05-P16-6_contacto_mailto.png) |
| E-RUN05-P16-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P16/E-RUN05-P16-7_red_navegador.json](RUN05/P16/E-RUN05-P16-7_red_navegador.json) |
| E-RUN05-P16-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P16/E-RUN05-P16-8_logs.txt](RUN05/P16/E-RUN05-P16-8_logs.txt) |
| E-RUN05-P17-1 | UI | Cuenta creada y sesión iniciada como Camila | [RUN05/P17/E-RUN05-P17-1_registro_camila.png](RUN05/P17/E-RUN05-P17-1_registro_camila.png) |
| E-RUN05-P17-2 | BD | quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae) | [RUN05/P17/E-RUN05-P17-2_bd_hash_camila.txt](RUN05/P17/E-RUN05-P17-2_bd_hash_camila.txt) |
| E-RUN05-P17-3 | UI | Mensaje de correo inexistente en el registro | [RUN05/P17/E-RUN05-P17-3_registro_rechazado.png](RUN05/P17/E-RUN05-P17-3_registro_rechazado.png) |
| E-RUN05-P17-4 | BD | quesoysabor_auth.usuarios {"email":"noexiste@correo.cl"} | [RUN05/P17/E-RUN05-P17-4_bd_noexiste.txt](RUN05/P17/E-RUN05-P17-4_bd_noexiste.txt) |
| E-RUN05-P17-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P17/E-RUN05-P17-5_red_navegador.json](RUN05/P17/E-RUN05-P17-5_red_navegador.json) |
| E-RUN05-P17-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P17/E-RUN05-P17-6_logs.txt](RUN05/P17/E-RUN05-P17-6_logs.txt) |
| E-RUN05-P18-1 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN05/P18/E-RUN05-P18-1_bd_especiado_antes.txt](RUN05/P18/E-RUN05-P18-1_bd_especiado_antes.txt) |
| E-RUN05-P18-2 | UI | Edición de Especiado con stock 10 | [RUN05/P18/E-RUN05-P18-2_editar_stock.png](RUN05/P18/E-RUN05-P18-2_editar_stock.png) |
| E-RUN05-P18-3 | UI | Tabla de administración con el stock nuevo | [RUN05/P18/E-RUN05-P18-3_stock_actualizado.png](RUN05/P18/E-RUN05-P18-3_stock_actualizado.png) |
| E-RUN05-P18-4 | UI | Catálogo público con Especiado disponible | [RUN05/P18/E-RUN05-P18-4_catalogo_disponible.png](RUN05/P18/E-RUN05-P18-4_catalogo_disponible.png) |
| E-RUN05-P18-5 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN05/P18/E-RUN05-P18-5_bd_especiado_despues.txt](RUN05/P18/E-RUN05-P18-5_bd_especiado_despues.txt) |
| E-RUN05-P18-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P18/E-RUN05-P18-6_red_navegador.json](RUN05/P18/E-RUN05-P18-6_red_navegador.json) |
| E-RUN05-P18-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P18/E-RUN05-P18-7_logs.txt](RUN05/P18/E-RUN05-P18-7_logs.txt) |
| E-RUN05-P19-1 | UI | Cuenta de despacho creada por el admin | [RUN05/P19/E-RUN05-P19-1_usuario_creado.png](RUN05/P19/E-RUN05-P19-1_usuario_creado.png) |
| E-RUN05-P19-2 | UI | Sesión del usuario nuevo en Despacho | [RUN05/P19/E-RUN05-P19-2_despacho_nuevo_entra.png](RUN05/P19/E-RUN05-P19-2_despacho_nuevo_entra.png) |
| E-RUN05-P19-3 | BD | Sesiones vigentes del usuario 6b0b1212509fc408c303e26e en quesoysabor_auth.sesiones (sin token_hash) | [RUN05/P19/E-RUN05-P19-3_bd_sesiones_antes.txt](RUN05/P19/E-RUN05-P19-3_bd_sesiones_antes.txt) |
| E-RUN05-P19-4 | UI | Cuenta desactivada en administración | [RUN05/P19/E-RUN05-P19-4_usuario_desactivado.png](RUN05/P19/E-RUN05-P19-4_usuario_desactivado.png) |
| E-RUN05-P19-5 | BD | quesoysabor_auth.usuarios {"email":"despacho2@quesoysabor.cl"} | [RUN05/P19/E-RUN05-P19-5_bd_usuario.txt](RUN05/P19/E-RUN05-P19-5_bd_usuario.txt) |
| E-RUN05-P19-6 | BD | Sesiones vigentes del usuario 6b0b1212509fc408c303e26e después de desactivarlo | [RUN05/P19/E-RUN05-P19-6_bd_sesiones_despues.txt](RUN05/P19/E-RUN05-P19-6_bd_sesiones_despues.txt) |
| E-RUN05-P19-7 | UI | La sesión del usuario desactivado expira y se pide entrar de nuevo | [RUN05/P19/E-RUN05-P19-7_token_revocado.png](RUN05/P19/E-RUN05-P19-7_token_revocado.png) |
| E-RUN05-P19-8 | UI | Login rechazado del usuario desactivado | [RUN05/P19/E-RUN05-P19-8_login_rechazado.png](RUN05/P19/E-RUN05-P19-8_login_rechazado.png) |
| E-RUN05-P19-9 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P19/E-RUN05-P19-9_red_navegador.json](RUN05/P19/E-RUN05-P19-9_red_navegador.json) |
| E-RUN05-P19-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P19/E-RUN05-P19-10_logs.txt](RUN05/P19/E-RUN05-P19-10_logs.txt) |
| E-RUN05-P20-1 | UI | Formulario de registro de cliente en el local | [RUN05/P20/E-RUN05-P20-1_formulario_cliente.png](RUN05/P20/E-RUN05-P20-1_formulario_cliente.png) |
| E-RUN05-P20-2 | UI | Lista de clientes con el RUT enmascarado | [RUN05/P20/E-RUN05-P20-2_cliente_en_lista.png](RUN05/P20/E-RUN05-P20-2_cliente_en_lista.png) |
| E-RUN05-P20-3 | BD | quesoysabor_clients.clientes {"email":"marta@correo.cl"} | [RUN05/P20/E-RUN05-P20-3_bd_cliente.txt](RUN05/P20/E-RUN05-P20-3_bd_cliente.txt) |
| E-RUN05-P20-4 | BD | quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo) | [RUN05/P20/E-RUN05-P20-4_bd_usuario.txt](RUN05/P20/E-RUN05-P20-4_bd_usuario.txt) |
| E-RUN05-P20-5 | UI | Sesión iniciada con la cuenta creada en el local | [RUN05/P20/E-RUN05-P20-5_cliente_inicia_sesion.png](RUN05/P20/E-RUN05-P20-5_cliente_inicia_sesion.png) |
| E-RUN05-P20-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P20/E-RUN05-P20-6_red_navegador.json](RUN05/P20/E-RUN05-P20-6_red_navegador.json) |
| E-RUN05-P20-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P20/E-RUN05-P20-7_logs.txt](RUN05/P20/E-RUN05-P20-7_logs.txt) |
| E-RUN05-P21-1 | BD | quesoysabor_orders.pedidos {"boleta":{"$ne":null}} | [RUN05/P21/E-RUN05-P21-1_bd_pedidos_con_boleta.txt](RUN05/P21/E-RUN05-P21-1_bd_pedidos_con_boleta.txt) |
| E-RUN05-P21-2 | UI | Caja del día vista por el cajero | [RUN05/P21/E-RUN05-P21-2_caja_del_dia.png](RUN05/P21/E-RUN05-P21-2_caja_del_dia.png) |
| E-RUN05-P21-3 | UI | Aviso de boleta reenviada | [RUN05/P21/E-RUN05-P21-3_boleta_reenviada.png](RUN05/P21/E-RUN05-P21-3_boleta_reenviada.png) |
| E-RUN05-P21-4 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b11d0a55187266d8fd33a","tipo":"pedido_pagado"} | [RUN05/P21/E-RUN05-P21-4_bd_bandeja_salida.txt](RUN05/P21/E-RUN05-P21-4_bd_bandeja_salida.txt) |
| E-RUN05-P21-5 | CORREO | Correo reenviado a7f24441b16b43afa5538849396f1870.eml | [RUN05/P21/E-RUN05-P21-5_correo_reenviado.eml](RUN05/P21/E-RUN05-P21-5_correo_reenviado.eml) |
| E-RUN05-P21-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P21/E-RUN05-P21-6_red_navegador.json](RUN05/P21/E-RUN05-P21-6_red_navegador.json) |
| E-RUN05-P21-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P21/E-RUN05-P21-7_logs.txt](RUN05/P21/E-RUN05-P21-7_logs.txt) |
| E-RUN05-P22-1 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN05/P22/E-RUN05-P22-1_bd_pedidos_pagados.txt](RUN05/P22/E-RUN05-P22-1_bd_pedidos_pagados.txt) |
| E-RUN05-P22-2 | BD | quesoysabor_inventory.productos {"stock":{"$lte":5}} | [RUN05/P22/E-RUN05-P22-2_bd_bajo_stock.txt](RUN05/P22/E-RUN05-P22-2_bd_bajo_stock.txt) |
| E-RUN05-P22-3 | UI | Reportes del período y panel de bajo stock | [RUN05/P22/E-RUN05-P22-3_reportes_periodo.png](RUN05/P22/E-RUN05-P22-3_reportes_periodo.png) |
| E-RUN05-P22-4 | UI | Error 400 del backend visible con desde mayor que hasta | [RUN05/P22/E-RUN05-P22-4_reportes_rango_invalido.png](RUN05/P22/E-RUN05-P22-4_reportes_rango_invalido.png) |
| E-RUN05-P22-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P22/E-RUN05-P22-5_red_navegador.json](RUN05/P22/E-RUN05-P22-5_red_navegador.json) |
| E-RUN05-P22-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P22/E-RUN05-P22-6_logs.txt](RUN05/P22/E-RUN05-P22-6_logs.txt) |
| E-RUN05-P23-1 | UI | Mis pedidos cargado por GraphQL | [RUN05/P23/E-RUN05-P23-1_mis_pedidos_graphql.png](RUN05/P23/E-RUN05-P23-1_mis_pedidos_graphql.png) |
| E-RUN05-P23-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P23/E-RUN05-P23-2_logs.txt](RUN05/P23/E-RUN05-P23-2_logs.txt) |
| E-RUN05-P23-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P23/E-RUN05-P23-3_red_navegador.json](RUN05/P23/E-RUN05-P23-3_red_navegador.json) |
| E-RUN05-P24-1 | UI | Catálogo con inventory detenido | [RUN05/P24/E-RUN05-P24-1_catalogo_inventory_caido.png](RUN05/P24/E-RUN05-P24-1_catalogo_inventory_caido.png) |
| E-RUN05-P24-2 | UI | Mis pedidos con aviso de datos incompletos | [RUN05/P24/E-RUN05-P24-2_pedidos_inventory_caido.png](RUN05/P24/E-RUN05-P24-2_pedidos_inventory_caido.png) |
| E-RUN05-P24-3 | UI | Catálogo después de levantar inventory | [RUN05/P24/E-RUN05-P24-3_catalogo_recuperado.png](RUN05/P24/E-RUN05-P24-3_catalogo_recuperado.png) |
| E-RUN05-P24-4 | UI | Mis pedidos después de levantar inventory | [RUN05/P24/E-RUN05-P24-4_pedidos_recuperado.png](RUN05/P24/E-RUN05-P24-4_pedidos_recuperado.png) |
| E-RUN05-P24-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P24/E-RUN05-P24-5_logs.txt](RUN05/P24/E-RUN05-P24-5_logs.txt) |
| E-RUN05-P24-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P24/E-RUN05-P24-6_red_navegador.json](RUN05/P24/E-RUN05-P24-6_red_navegador.json) |
| E-RUN05-P24-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P24/E-RUN05-P24-7_api_suite.json](RUN05/P24/E-RUN05-P24-7_api_suite.json) |
| E-RUN05-P25-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN05/P25/E-RUN05-P25-1_bd_pagados_orden_llegada.txt](RUN05/P25/E-RUN05-P25-1_bd_pagados_orden_llegada.txt) |
| E-RUN05-P25-2 | UI | Despacho con el filtro Pagados | [RUN05/P25/E-RUN05-P25-2_despacho_pagados.png](RUN05/P25/E-RUN05-P25-2_despacho_pagados.png) |
| E-RUN05-P25-3 | UI | Documento HTML de órdenes de despacho tal como lo abrió el navegador | [RUN05/P25/E-RUN05-P25-3_documento_ordenes.html](RUN05/P25/E-RUN05-P25-3_documento_ordenes.html) |
| E-RUN05-P25-4 | UI | Ventana de órdenes para imprimir | [RUN05/P25/E-RUN05-P25-4_ordenes_imprimir.png](RUN05/P25/E-RUN05-P25-4_ordenes_imprimir.png) |
| E-RUN05-P25-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P25/E-RUN05-P25-5_red_navegador.json](RUN05/P25/E-RUN05-P25-5_red_navegador.json) |
| E-RUN05-P25-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P25/E-RUN05-P25-6_logs.txt](RUN05/P25/E-RUN05-P25-6_logs.txt) |
| E-RUN05-P26-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P26/E-RUN05-P26-1_P01m_bd_stock_chanco_antes.txt](RUN05/P26/E-RUN05-P26-1_P01m_bd_stock_chanco_antes.txt) |
| E-RUN05-P26-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN05/P26/E-RUN05-P26-2_P01m_catalogo_2_chanco.png](RUN05/P26/E-RUN05-P26-2_P01m_catalogo_2_chanco.png) |
| E-RUN05-P26-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN05/P26/E-RUN05-P26-3_P01m_carrito_despacho.png](RUN05/P26/E-RUN05-P26-3_P01m_carrito_despacho.png) |
| E-RUN05-P26-4 | UI | Aviso de pedido creado con el total del servidor | [RUN05/P26/E-RUN05-P26-4_P01m_carrito_pedido_creado.png](RUN05/P26/E-RUN05-P26-4_P01m_carrito_pedido_creado.png) |
| E-RUN05-P26-5 | UI | Pasarela simulada con el monto del pedido | [RUN05/P26/E-RUN05-P26-5_P01m_pasarela.png](RUN05/P26/E-RUN05-P26-5_P01m_pasarela.png) |
| E-RUN05-P26-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN05/P26/E-RUN05-P26-6_P01m_mis_pedidos_pagado.png](RUN05/P26/E-RUN05-P26-6_P01m_mis_pedidos_pagado.png) |
| E-RUN05-P26-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN05/P26/E-RUN05-P26-7_P01m_detalle_pedido.png](RUN05/P26/E-RUN05-P26-7_P01m_detalle_pedido.png) |
| E-RUN05-P26-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1237a55187266d8fd344"}} | [RUN05/P26/E-RUN05-P26-8_P01m_bd_pedido.txt](RUN05/P26/E-RUN05-P26-8_P01m_bd_pedido.txt) |
| E-RUN05-P26-9 | BD | quesoysabor_payments.pagos {"order_id":"6b0b1237a55187266d8fd344"} | [RUN05/P26/E-RUN05-P26-9_P01m_bd_pago.txt](RUN05/P26/E-RUN05-P26-9_P01m_bd_pago.txt) |
| E-RUN05-P26-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P26/E-RUN05-P26-10_P01m_bd_stock_chanco_despues.txt](RUN05/P26/E-RUN05-P26-10_P01m_bd_stock_chanco_despues.txt) |
| E-RUN05-P26-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b1237a55187266d8fd344"} | [RUN05/P26/E-RUN05-P26-11_P01m_bd_bandeja_salida.txt](RUN05/P26/E-RUN05-P26-11_P01m_bd_bandeja_salida.txt) |
| E-RUN05-P26-12 | CORREO | Correo de boleta 6b41cff0d0004476be480c58f7456d5f.eml de mensajeria/enviados | [RUN05/P26/E-RUN05-P26-12_P01m_correo_boleta.eml](RUN05/P26/E-RUN05-P26-12_P01m_correo_boleta.eml) |
| E-RUN05-P26-13 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P26/E-RUN05-P26-13_P10m_bd_perfil_antes.txt](RUN05/P26/E-RUN05-P26-13_P10m_bd_perfil_antes.txt) |
| E-RUN05-P26-14 | UI | Perfil con comuna Providencia y teléfono +56955556666 antes de guardar | [RUN05/P26/E-RUN05-P26-14_P10m_perfil_editado.png](RUN05/P26/E-RUN05-P26-14_P10m_perfil_editado.png) |
| E-RUN05-P26-15 | UI | Aviso "Perfil guardado." | [RUN05/P26/E-RUN05-P26-15_P10m_perfil_guardado.png](RUN05/P26/E-RUN05-P26-15_P10m_perfil_guardado.png) |
| E-RUN05-P26-16 | UI | Perfil después de recargar la página | [RUN05/P26/E-RUN05-P26-16_P10m_perfil_recargado.png](RUN05/P26/E-RUN05-P26-16_P10m_perfil_recargado.png) |
| E-RUN05-P26-17 | UI | Perfil después de cerrar sesión | [RUN05/P26/E-RUN05-P26-17_P10m_sesion_cerrada.png](RUN05/P26/E-RUN05-P26-17_P10m_sesion_cerrada.png) |
| E-RUN05-P26-18 | UI | Perfil en una sesión nueva | [RUN05/P26/E-RUN05-P26-18_P10m_perfil_sesion_nueva.png](RUN05/P26/E-RUN05-P26-18_P10m_perfil_sesion_nueva.png) |
| E-RUN05-P26-19 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96404"} | [RUN05/P26/E-RUN05-P26-19_P10m_bd_perfil_despues.txt](RUN05/P26/E-RUN05-P26-19_P10m_bd_perfil_despues.txt) |
| E-RUN05-P26-20 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P26/E-RUN05-P26-20_P12m_admin_como_cliente.png](RUN05/P26/E-RUN05-P26-20_P12m_admin_como_cliente.png) |
| E-RUN05-P26-21 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P26/E-RUN05-P26-21_P12m_despacho_como_cliente.png](RUN05/P26/E-RUN05-P26-21_P12m_despacho_como_cliente.png) |
| E-RUN05-P26-22 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P26/E-RUN05-P26-22_P12m_caja_como_cliente.png](RUN05/P26/E-RUN05-P26-22_P12m_caja_como_cliente.png) |
| E-RUN05-P26-23 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN05/P26/E-RUN05-P26-23_P12m_reportes_como_cliente.png](RUN05/P26/E-RUN05-P26-23_P12m_reportes_como_cliente.png) |
| E-RUN05-P26-24 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P26/E-RUN05-P26-24_logs.txt](RUN05/P26/E-RUN05-P26-24_logs.txt) |
| E-RUN05-P26-25 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P26/E-RUN05-P26-25_red_navegador.json](RUN05/P26/E-RUN05-P26-25_red_navegador.json) |
| E-RUN05-P27-1 | UI | Login rechazado: correo existente con contraseña equivocada | [RUN05/P27/E-RUN05-P27-1_ana_clave_incorrecta.png](RUN05/P27/E-RUN05-P27-1_ana_clave_incorrecta.png) |
| E-RUN05-P27-2 | UI | Login rechazado: correo que no existe | [RUN05/P27/E-RUN05-P27-2_correo_inexistente.png](RUN05/P27/E-RUN05-P27-2_correo_inexistente.png) |
| E-RUN05-P27-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P27/E-RUN05-P27-3_logs.txt](RUN05/P27/E-RUN05-P27-3_logs.txt) |
| E-RUN05-P27-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P27/E-RUN05-P27-4_red_navegador.json](RUN05/P27/E-RUN05-P27-4_red_navegador.json) |
| E-RUN05-P28-1 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN05/P28/E-RUN05-P28-1_bd_stock_crema_inicial.txt](RUN05/P28/E-RUN05-P28-1_bd_stock_crema_inicial.txt) |
| E-RUN05-P28-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1246a55187266d8fd345"}} | [RUN05/P28/E-RUN05-P28-2_bd_pedido_precondicion.txt](RUN05/P28/E-RUN05-P28-2_bd_pedido_precondicion.txt) |
| E-RUN05-P28-3 | UI | Mis pedidos con el pedido pendiente y el botón Anular | [RUN05/P28/E-RUN05-P28-3_mis_pedidos_pendiente.png](RUN05/P28/E-RUN05-P28-3_mis_pedidos_pendiente.png) |
| E-RUN05-P28-4 | UI | Pedido pendiente anulado en Mis pedidos | [RUN05/P28/E-RUN05-P28-4_pedido_anulado.png](RUN05/P28/E-RUN05-P28-4_pedido_anulado.png) |
| E-RUN05-P28-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1246a55187266d8fd345"}} | [RUN05/P28/E-RUN05-P28-5_bd_pedido.txt](RUN05/P28/E-RUN05-P28-5_bd_pedido.txt) |
| E-RUN05-P28-6 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN05/P28/E-RUN05-P28-6_bd_stock_crema_final.txt](RUN05/P28/E-RUN05-P28-6_bd_stock_crema_final.txt) |
| E-RUN05-P28-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P28/E-RUN05-P28-7_red_navegador.json](RUN05/P28/E-RUN05-P28-7_red_navegador.json) |
| E-RUN05-P28-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P28/E-RUN05-P28-8_api_suite.json](RUN05/P28/E-RUN05-P28-8_api_suite.json) |
| E-RUN05-P28-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P28/E-RUN05-P28-9_logs.txt](RUN05/P28/E-RUN05-P28-9_logs.txt) |
| E-RUN05-P29-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN05/P29/E-RUN05-P29-1_bd_pagados_orden_llegada.txt](RUN05/P29/E-RUN05-P29-1_bd_pagados_orden_llegada.txt) |
| E-RUN05-P29-2 | UI | Cola de despacho con el filtro Pagados | [RUN05/P29/E-RUN05-P29-2_cola_despacho.png](RUN05/P29/E-RUN05-P29-2_cola_despacho.png) |
| E-RUN05-P29-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P29/E-RUN05-P29-3_red_navegador.json](RUN05/P29/E-RUN05-P29-3_red_navegador.json) |
| E-RUN05-P29-4 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P29/E-RUN05-P29-4_logs.txt](RUN05/P29/E-RUN05-P29-4_logs.txt) |
| E-RUN05-P30-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN05/P30/E-RUN05-P30-1_bd_quesillo_antes.txt](RUN05/P30/E-RUN05-P30-1_bd_quesillo_antes.txt) |
| E-RUN05-P30-2 | UI | Edición de Quesillo Fresco con precio 4.190 | [RUN05/P30/E-RUN05-P30-2_editar_precio.png](RUN05/P30/E-RUN05-P30-2_editar_precio.png) |
| E-RUN05-P30-3 | UI | Tabla de administración con el precio nuevo | [RUN05/P30/E-RUN05-P30-3_precio_actualizado.png](RUN05/P30/E-RUN05-P30-3_precio_actualizado.png) |
| E-RUN05-P30-4 | UI | Catálogo público con el precio nuevo | [RUN05/P30/E-RUN05-P30-4_catalogo_precio_nuevo.png](RUN05/P30/E-RUN05-P30-4_catalogo_precio_nuevo.png) |
| E-RUN05-P30-5 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN05/P30/E-RUN05-P30-5_bd_quesillo_despues.txt](RUN05/P30/E-RUN05-P30-5_bd_quesillo_despues.txt) |
| E-RUN05-P30-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P30/E-RUN05-P30-6_red_navegador.json](RUN05/P30/E-RUN05-P30-6_red_navegador.json) |
| E-RUN05-P30-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P30/E-RUN05-P30-7_logs.txt](RUN05/P30/E-RUN05-P30-7_logs.txt) |
| E-RUN05-P31-1 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN05/P31/E-RUN05-P31-1_bd_stock_reserva_antes.txt](RUN05/P31/E-RUN05-P31-1_bd_stock_reserva_antes.txt) |
| E-RUN05-P31-2 | UI | Carrito con orders detenido | [RUN05/P31/E-RUN05-P31-2_carrito_orders_caido.png](RUN05/P31/E-RUN05-P31-2_carrito_orders_caido.png) |
| E-RUN05-P31-3 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN05/P31/E-RUN05-P31-3_bd_stock_reserva_con_orders_caido.txt](RUN05/P31/E-RUN05-P31-3_bd_stock_reserva_con_orders_caido.txt) |
| E-RUN05-P31-4 | UI | Compra terminada después de levantar orders | [RUN05/P31/E-RUN05-P31-4_compra_recuperada.png](RUN05/P31/E-RUN05-P31-4_compra_recuperada.png) |
| E-RUN05-P31-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b125d9d7a60e8b951e720"}} | [RUN05/P31/E-RUN05-P31-5_bd_pedido.txt](RUN05/P31/E-RUN05-P31-5_bd_pedido.txt) |
| E-RUN05-P31-6 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN05/P31/E-RUN05-P31-6_bd_stock_reserva_despues.txt](RUN05/P31/E-RUN05-P31-6_bd_stock_reserva_despues.txt) |
| E-RUN05-P31-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P31/E-RUN05-P31-7_logs.txt](RUN05/P31/E-RUN05-P31-7_logs.txt) |
| E-RUN05-P31-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P31/E-RUN05-P31-8_red_navegador.json](RUN05/P31/E-RUN05-P31-8_red_navegador.json) |
| E-RUN05-P31-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P31/E-RUN05-P31-9_api_suite.json](RUN05/P31/E-RUN05-P31-9_api_suite.json) |
| E-RUN05-P32-1 | UI | Mis pedidos con GraphQL detenido | [RUN05/P32/E-RUN05-P32-1_pedidos_graphql_caido.png](RUN05/P32/E-RUN05-P32-1_pedidos_graphql_caido.png) |
| E-RUN05-P32-2 | UI | Mis pedidos después de levantar GraphQL | [RUN05/P32/E-RUN05-P32-2_pedidos_recuperado.png](RUN05/P32/E-RUN05-P32-2_pedidos_recuperado.png) |
| E-RUN05-P32-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P32/E-RUN05-P32-3_logs.txt](RUN05/P32/E-RUN05-P32-3_logs.txt) |
| E-RUN05-P32-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P32/E-RUN05-P32-4_red_navegador.json](RUN05/P32/E-RUN05-P32-4_red_navegador.json) |
| E-RUN05-P32-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P32/E-RUN05-P32-5_api_suite.json](RUN05/P32/E-RUN05-P32-5_api_suite.json) |
| E-RUN05-P33-1 | UI | Catálogo con inventory en pausa (respuesta demorada) | [RUN05/P33/E-RUN05-P33-1_catalogo_inventory_en_pausa.png](RUN05/P33/E-RUN05-P33-1_catalogo_inventory_en_pausa.png) |
| E-RUN05-P33-2 | UI | Catálogo después de reanudar inventory | [RUN05/P33/E-RUN05-P33-2_catalogo_recuperado.png](RUN05/P33/E-RUN05-P33-2_catalogo_recuperado.png) |
| E-RUN05-P33-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P33/E-RUN05-P33-3_logs.txt](RUN05/P33/E-RUN05-P33-3_logs.txt) |
| E-RUN05-P33-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P33/E-RUN05-P33-4_red_navegador.json](RUN05/P33/E-RUN05-P33-4_red_navegador.json) |
| E-RUN05-P33-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P33/E-RUN05-P33-5_api_suite.json](RUN05/P33/E-RUN05-P33-5_api_suite.json) |
| E-RUN05-P34-1 | UI | Reportes con analytics detenido | [RUN05/P34/E-RUN05-P34-1_reportes_analytics_caido.png](RUN05/P34/E-RUN05-P34-1_reportes_analytics_caido.png) |
| E-RUN05-P34-2 | UI | Reportes después de levantar analytics | [RUN05/P34/E-RUN05-P34-2_reportes_recuperado.png](RUN05/P34/E-RUN05-P34-2_reportes_recuperado.png) |
| E-RUN05-P34-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P34/E-RUN05-P34-3_logs.txt](RUN05/P34/E-RUN05-P34-3_logs.txt) |
| E-RUN05-P34-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P34/E-RUN05-P34-4_red_navegador.json](RUN05/P34/E-RUN05-P34-4_red_navegador.json) |
| E-RUN05-P34-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P34/E-RUN05-P34-5_api_suite.json](RUN05/P34/E-RUN05-P34-5_api_suite.json) |
| E-RUN05-P35-1 | LOG | Códigos HTTP de lecturas de Vault por contenedor | [RUN05/P35/E-RUN05-P35-1_lecturas_vault.json](RUN05/P35/E-RUN05-P35-1_lecturas_vault.json) |
| E-RUN05-P35-2 | LOG | Líneas [secret-manager] del arranque del gateway | [RUN05/P35/E-RUN05-P35-2_log_gateway_secret_manager.txt](RUN05/P35/E-RUN05-P35-2_log_gateway_secret_manager.txt) |
| E-RUN05-P35-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P35/E-RUN05-P35-3_logs.txt](RUN05/P35/E-RUN05-P35-3_logs.txt) |
| E-RUN05-P36-1 | BD | quesoysabor_inventory.productos {"_id":"mantecoso-anejo"} | [RUN05/P36/E-RUN05-P36-1_bd_stock_mantecoso_antes.txt](RUN05/P36/E-RUN05-P36-1_bd_stock_mantecoso_antes.txt) |
| E-RUN05-P36-2 | UI | Carrito de un visitante con un producto | [RUN05/P36/E-RUN05-P36-2_carrito_sin_sesion.png](RUN05/P36/E-RUN05-P36-2_carrito_sin_sesion.png) |
| E-RUN05-P36-3 | BD | quesoysabor_inventory.productos {"_id":"mantecoso-anejo"} | [RUN05/P36/E-RUN05-P36-3_bd_stock_mantecoso_despues.txt](RUN05/P36/E-RUN05-P36-3_bd_stock_mantecoso_despues.txt) |
| E-RUN05-P36-4 | BD | Cantidad de documentos en quesoysabor_orders.pedidos antes y después | [RUN05/P36/E-RUN05-P36-4_bd_cantidad_pedidos.txt](RUN05/P36/E-RUN05-P36-4_bd_cantidad_pedidos.txt) |
| E-RUN05-P36-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P36/E-RUN05-P36-5_logs.txt](RUN05/P36/E-RUN05-P36-5_logs.txt) |
| E-RUN05-P36-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P36/E-RUN05-P36-6_red_navegador.json](RUN05/P36/E-RUN05-P36-6_red_navegador.json) |
| E-RUN05-P37-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b128e509fc408c303e276"} | [RUN05/P37/E-RUN05-P37-1_bd_pedidos_luis.txt](RUN05/P37/E-RUN05-P37-1_bd_pedidos_luis.txt) |
| E-RUN05-P37-2 | UI | Mis pedidos de un cliente recién registrado | [RUN05/P37/E-RUN05-P37-2_mis_pedidos_vacio.png](RUN05/P37/E-RUN05-P37-2_mis_pedidos_vacio.png) |
| E-RUN05-P37-3 | BD | quesoysabor_orders.pedidos {"estado":"LISTO_RETIRO"} | [RUN05/P37/E-RUN05-P37-3_bd_pedidos_listo_retiro.txt](RUN05/P37/E-RUN05-P37-3_bd_pedidos_listo_retiro.txt) |
| E-RUN05-P37-4 | UI | Despacho con el filtro Listos para retiro, sin pedidos | [RUN05/P37/E-RUN05-P37-4_despacho_vacio.png](RUN05/P37/E-RUN05-P37-4_despacho_vacio.png) |
| E-RUN05-P37-5 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN05/P37/E-RUN05-P37-5_bd_pagados_enero.txt](RUN05/P37/E-RUN05-P37-5_bd_pagados_enero.txt) |
| E-RUN05-P37-6 | UI | Reportes de enero de 2026, sin ventas | [RUN05/P37/E-RUN05-P37-6_reportes_sin_ventas.png](RUN05/P37/E-RUN05-P37-6_reportes_sin_ventas.png) |
| E-RUN05-P37-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P37/E-RUN05-P37-7_red_navegador.json](RUN05/P37/E-RUN05-P37-7_red_navegador.json) |
| E-RUN05-P37-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P37/E-RUN05-P37-8_logs.txt](RUN05/P37/E-RUN05-P37-8_logs.txt) |
| E-RUN05-P38-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b11c300407487b5b96405"} | [RUN05/P38/E-RUN05-P38-1_bd_pedidos_pedro_antes.txt](RUN05/P38/E-RUN05-P38-1_bd_pedidos_pedro_antes.txt) |
| E-RUN05-P38-2 | BD | quesoysabor_inventory.productos {"_id":"manchego-reserva"} | [RUN05/P38/E-RUN05-P38-2_bd_stock_manchego_antes.txt](RUN05/P38/E-RUN05-P38-2_bd_stock_manchego_antes.txt) |
| E-RUN05-P38-3 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96405"} | [RUN05/P38/E-RUN05-P38-3_bd_perfil_pedro_antes.txt](RUN05/P38/E-RUN05-P38-3_bd_perfil_pedro_antes.txt) |
| E-RUN05-P38-4 | UI | Despacho rechazado: perfil sin dirección | [RUN05/P38/E-RUN05-P38-4_despacho_sin_perfil.png](RUN05/P38/E-RUN05-P38-4_despacho_sin_perfil.png) |
| E-RUN05-P38-5 | UI | Perfil de pedro con comuna Maipú | [RUN05/P38/E-RUN05-P38-5_perfil_maipu.png](RUN05/P38/E-RUN05-P38-5_perfil_maipu.png) |
| E-RUN05-P38-6 | UI | Despacho rechazado: comuna fuera del radio | [RUN05/P38/E-RUN05-P38-6_despacho_fuera_radio.png](RUN05/P38/E-RUN05-P38-6_despacho_fuera_radio.png) |
| E-RUN05-P38-7 | BD | quesoysabor_inventory.productos {"_id":"manchego-reserva"} | [RUN05/P38/E-RUN05-P38-7_bd_stock_manchego_tras_rechazos.txt](RUN05/P38/E-RUN05-P38-7_bd_stock_manchego_tras_rechazos.txt) |
| E-RUN05-P38-8 | UI | Pedido con Retiro pagado | [RUN05/P38/E-RUN05-P38-8_retiro_pagado.png](RUN05/P38/E-RUN05-P38-8_retiro_pagado.png) |
| E-RUN05-P38-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b129a9d7a60e8b951e721"}} | [RUN05/P38/E-RUN05-P38-9_bd_pedido_retiro.txt](RUN05/P38/E-RUN05-P38-9_bd_pedido_retiro.txt) |
| E-RUN05-P38-10 | BD | quesoysabor_inventory.productos {"_id":"manchego-reserva"} | [RUN05/P38/E-RUN05-P38-10_bd_stock_manchego_despues.txt](RUN05/P38/E-RUN05-P38-10_bd_stock_manchego_despues.txt) |
| E-RUN05-P38-11 | BD | quesoysabor_clients.clientes {"_id":"6b0b11c300407487b5b96405"} | [RUN05/P38/E-RUN05-P38-11_bd_perfil_pedro_despues.txt](RUN05/P38/E-RUN05-P38-11_bd_perfil_pedro_despues.txt) |
| E-RUN05-P38-12 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P38/E-RUN05-P38-12_logs.txt](RUN05/P38/E-RUN05-P38-12_logs.txt) |
| E-RUN05-P38-13 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P38/E-RUN05-P38-13_red_navegador.json](RUN05/P38/E-RUN05-P38-13_red_navegador.json) |
| E-RUN05-P39-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN05/P39/E-RUN05-P39-1_bd_stock_quesillo_inicial.txt](RUN05/P39/E-RUN05-P39-1_bd_stock_quesillo_inicial.txt) |
| E-RUN05-P39-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b129f9d7a60e8b951e722"}} | [RUN05/P39/E-RUN05-P39-2_bd_pedido_precondicion.txt](RUN05/P39/E-RUN05-P39-2_bd_pedido_precondicion.txt) |
| E-RUN05-P39-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN05/P39/E-RUN05-P39-3_mis_pedidos_pagado.png](RUN05/P39/E-RUN05-P39-3_mis_pedidos_pagado.png) |
| E-RUN05-P39-4 | UI | Pedido anulado en Mis pedidos | [RUN05/P39/E-RUN05-P39-4_pedido_anulado.png](RUN05/P39/E-RUN05-P39-4_pedido_anulado.png) |
| E-RUN05-P39-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b129f9d7a60e8b951e722"}} | [RUN05/P39/E-RUN05-P39-5_bd_pedido.txt](RUN05/P39/E-RUN05-P39-5_bd_pedido.txt) |
| E-RUN05-P39-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN05/P39/E-RUN05-P39-6_bd_stock_quesillo_final.txt](RUN05/P39/E-RUN05-P39-6_bd_stock_quesillo_final.txt) |
| E-RUN05-P39-7 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN05/P39/E-RUN05-P39-7_bd_stock_crema_inicial.txt](RUN05/P39/E-RUN05-P39-7_bd_stock_crema_inicial.txt) |
| E-RUN05-P39-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12a39d7a60e8b951e723"}} | [RUN05/P39/E-RUN05-P39-8_bd_pedido_precondicion.txt](RUN05/P39/E-RUN05-P39-8_bd_pedido_precondicion.txt) |
| E-RUN05-P39-9 | UI | Mis pedidos con el pedido pendiente y el botón Anular | [RUN05/P39/E-RUN05-P39-9_mis_pedidos_pendiente.png](RUN05/P39/E-RUN05-P39-9_mis_pedidos_pendiente.png) |
| E-RUN05-P39-10 | UI | Pedido pendiente anulado en Mis pedidos | [RUN05/P39/E-RUN05-P39-10_pedido_anulado.png](RUN05/P39/E-RUN05-P39-10_pedido_anulado.png) |
| E-RUN05-P39-11 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12a39d7a60e8b951e723"}} | [RUN05/P39/E-RUN05-P39-11_bd_pedido.txt](RUN05/P39/E-RUN05-P39-11_bd_pedido.txt) |
| E-RUN05-P39-12 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN05/P39/E-RUN05-P39-12_bd_stock_crema_final.txt](RUN05/P39/E-RUN05-P39-12_bd_stock_crema_final.txt) |
| E-RUN05-P39-13 | UI | Cola de pedidos pagados en despacho | [RUN05/P39/E-RUN05-P39-13_despacho_pagados.png](RUN05/P39/E-RUN05-P39-13_despacho_pagados.png) |
| E-RUN05-P39-14 | UI | Mensaje de rechazo del salto de estado | [RUN05/P39/E-RUN05-P39-14_salto_rechazado.png](RUN05/P39/E-RUN05-P39-14_salto_rechazado.png) |
| E-RUN05-P39-15 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12a69d7a60e8b951e724"}} | [RUN05/P39/E-RUN05-P39-15_bd_tras_salto.txt](RUN05/P39/E-RUN05-P39-15_bd_tras_salto.txt) |
| E-RUN05-P39-16 | UI | Pedido avanzado a EN_PREPARACION | [RUN05/P39/E-RUN05-P39-16_avance_en_preparacion.png](RUN05/P39/E-RUN05-P39-16_avance_en_preparacion.png) |
| E-RUN05-P39-17 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12a69d7a60e8b951e724"}} | [RUN05/P39/E-RUN05-P39-17_bd_en_preparacion.txt](RUN05/P39/E-RUN05-P39-17_bd_en_preparacion.txt) |
| E-RUN05-P39-18 | UI | Pedido avanzado a EN_REPARTO | [RUN05/P39/E-RUN05-P39-18_avance_en_reparto.png](RUN05/P39/E-RUN05-P39-18_avance_en_reparto.png) |
| E-RUN05-P39-19 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12a69d7a60e8b951e724"}} | [RUN05/P39/E-RUN05-P39-19_bd_en_reparto.txt](RUN05/P39/E-RUN05-P39-19_bd_en_reparto.txt) |
| E-RUN05-P39-20 | UI | Pedido avanzado a ENTREGADO | [RUN05/P39/E-RUN05-P39-20_avance_entregado.png](RUN05/P39/E-RUN05-P39-20_avance_entregado.png) |
| E-RUN05-P39-21 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12a69d7a60e8b951e724"}} | [RUN05/P39/E-RUN05-P39-21_bd_entregado.txt](RUN05/P39/E-RUN05-P39-21_bd_entregado.txt) |
| E-RUN05-P39-22 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P39/E-RUN05-P39-22_logs.txt](RUN05/P39/E-RUN05-P39-22_logs.txt) |
| E-RUN05-P39-23 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN05/P39/E-RUN05-P39-23_bd_pagados_orden_llegada.txt](RUN05/P39/E-RUN05-P39-23_bd_pagados_orden_llegada.txt) |
| E-RUN05-P39-24 | UI | Cola de despacho con el filtro Pagados | [RUN05/P39/E-RUN05-P39-24_cola_despacho.png](RUN05/P39/E-RUN05-P39-24_cola_despacho.png) |
| E-RUN05-P39-25 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P39/E-RUN05-P39-25_logs.txt](RUN05/P39/E-RUN05-P39-25_logs.txt) |
| E-RUN05-P39-26 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P39/E-RUN05-P39-26_red_navegador.json](RUN05/P39/E-RUN05-P39-26_red_navegador.json) |
| E-RUN05-P39-27 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN05/P39/E-RUN05-P39-27_api_suite.json](RUN05/P39/E-RUN05-P39-27_api_suite.json) |
| E-RUN05-P40-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN05/P40/E-RUN05-P40-1_bd_productos_activos.txt](RUN05/P40/E-RUN05-P40-1_bd_productos_activos.txt) |
| E-RUN05-P40-2 | UI | Catálogo como visitante | [RUN05/P40/E-RUN05-P40-2_catalogo.png](RUN05/P40/E-RUN05-P40-2_catalogo.png) |
| E-RUN05-P40-3 | UI | Ofertas como visitante | [RUN05/P40/E-RUN05-P40-3_ofertas.png](RUN05/P40/E-RUN05-P40-3_ofertas.png) |
| E-RUN05-P40-4 | UI | Resultado de buscar «chanco» desde el header | [RUN05/P40/E-RUN05-P40-4_busqueda_chanco.png](RUN05/P40/E-RUN05-P40-4_busqueda_chanco.png) |
| E-RUN05-P40-5 | UI | Destacados de Inicio cargados desde el inventario | [RUN05/P40/E-RUN05-P40-5_destacados_inicio.png](RUN05/P40/E-RUN05-P40-5_destacados_inicio.png) |
| E-RUN05-P40-6 | UI | Formulario de Contacto después de apretar Escribir el correo | [RUN05/P40/E-RUN05-P40-6_contacto_mailto.png](RUN05/P40/E-RUN05-P40-6_contacto_mailto.png) |
| E-RUN05-P40-7 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P40/E-RUN05-P40-7_P01t_bd_stock_chanco_antes.txt](RUN05/P40/E-RUN05-P40-7_P01t_bd_stock_chanco_antes.txt) |
| E-RUN05-P40-8 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN05/P40/E-RUN05-P40-8_P01t_catalogo_2_chanco.png](RUN05/P40/E-RUN05-P40-8_P01t_catalogo_2_chanco.png) |
| E-RUN05-P40-9 | UI | Carrito con modalidad Despacho antes de pagar | [RUN05/P40/E-RUN05-P40-9_P01t_carrito_despacho.png](RUN05/P40/E-RUN05-P40-9_P01t_carrito_despacho.png) |
| E-RUN05-P40-10 | UI | Aviso de pedido creado con el total del servidor | [RUN05/P40/E-RUN05-P40-10_P01t_carrito_pedido_creado.png](RUN05/P40/E-RUN05-P40-10_P01t_carrito_pedido_creado.png) |
| E-RUN05-P40-11 | UI | Pasarela simulada con el monto del pedido | [RUN05/P40/E-RUN05-P40-11_P01t_pasarela.png](RUN05/P40/E-RUN05-P40-11_P01t_pasarela.png) |
| E-RUN05-P40-12 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN05/P40/E-RUN05-P40-12_P01t_mis_pedidos_pagado.png](RUN05/P40/E-RUN05-P40-12_P01t_mis_pedidos_pagado.png) |
| E-RUN05-P40-13 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN05/P40/E-RUN05-P40-13_P01t_detalle_pedido.png](RUN05/P40/E-RUN05-P40-13_P01t_detalle_pedido.png) |
| E-RUN05-P40-14 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12b19d7a60e8b951e725"}} | [RUN05/P40/E-RUN05-P40-14_P01t_bd_pedido.txt](RUN05/P40/E-RUN05-P40-14_P01t_bd_pedido.txt) |
| E-RUN05-P40-15 | BD | quesoysabor_payments.pagos {"order_id":"6b0b12b19d7a60e8b951e725"} | [RUN05/P40/E-RUN05-P40-15_P01t_bd_pago.txt](RUN05/P40/E-RUN05-P40-15_P01t_bd_pago.txt) |
| E-RUN05-P40-16 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN05/P40/E-RUN05-P40-16_P01t_bd_stock_chanco_despues.txt](RUN05/P40/E-RUN05-P40-16_P01t_bd_stock_chanco_despues.txt) |
| E-RUN05-P40-17 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b12b19d7a60e8b951e725"} | [RUN05/P40/E-RUN05-P40-17_P01t_bd_bandeja_salida.txt](RUN05/P40/E-RUN05-P40-17_P01t_bd_bandeja_salida.txt) |
| E-RUN05-P40-18 | CORREO | Correo de boleta 50d2cc54a23a4a5497f62f02ea8e8434.eml de mensajeria/enviados | [RUN05/P40/E-RUN05-P40-18_P01t_correo_boleta.eml](RUN05/P40/E-RUN05-P40-18_P01t_correo_boleta.eml) |
| E-RUN05-P40-19 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN05/P40/E-RUN05-P40-19_logs.txt](RUN05/P40/E-RUN05-P40-19_logs.txt) |
| E-RUN05-P40-20 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN05/P40/E-RUN05-P40-20_red_navegador.json](RUN05/P40/E-RUN05-P40-20_red_navegador.json) |

## RUN06

| Evidencia | Tipo | Descripción | Ruta |
|---|---|---|---|
| E-RUN06-P01-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P01/E-RUN06-P01-1_bd_stock_chanco_antes.txt](RUN06/P01/E-RUN06-P01-1_bd_stock_chanco_antes.txt) |
| E-RUN06-P01-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN06/P01/E-RUN06-P01-2_catalogo_2_chanco.png](RUN06/P01/E-RUN06-P01-2_catalogo_2_chanco.png) |
| E-RUN06-P01-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN06/P01/E-RUN06-P01-3_carrito_despacho.png](RUN06/P01/E-RUN06-P01-3_carrito_despacho.png) |
| E-RUN06-P01-4 | UI | Aviso de pedido creado con el total del servidor | [RUN06/P01/E-RUN06-P01-4_carrito_pedido_creado.png](RUN06/P01/E-RUN06-P01-4_carrito_pedido_creado.png) |
| E-RUN06-P01-5 | UI | Pasarela simulada con el monto del pedido | [RUN06/P01/E-RUN06-P01-5_pasarela.png](RUN06/P01/E-RUN06-P01-5_pasarela.png) |
| E-RUN06-P01-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN06/P01/E-RUN06-P01-6_mis_pedidos_pagado.png](RUN06/P01/E-RUN06-P01-6_mis_pedidos_pagado.png) |
| E-RUN06-P01-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN06/P01/E-RUN06-P01-7_detalle_pedido.png](RUN06/P01/E-RUN06-P01-7_detalle_pedido.png) |
| E-RUN06-P01-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b12fed61dc290645a6505"}} | [RUN06/P01/E-RUN06-P01-8_bd_pedido.txt](RUN06/P01/E-RUN06-P01-8_bd_pedido.txt) |
| E-RUN06-P01-9 | BD | quesoysabor_payments.pagos {"order_id":"6b0b12fed61dc290645a6505"} | [RUN06/P01/E-RUN06-P01-9_bd_pago.txt](RUN06/P01/E-RUN06-P01-9_bd_pago.txt) |
| E-RUN06-P01-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P01/E-RUN06-P01-10_bd_stock_chanco_despues.txt](RUN06/P01/E-RUN06-P01-10_bd_stock_chanco_despues.txt) |
| E-RUN06-P01-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b12fed61dc290645a6505"} | [RUN06/P01/E-RUN06-P01-11_bd_bandeja_salida.txt](RUN06/P01/E-RUN06-P01-11_bd_bandeja_salida.txt) |
| E-RUN06-P01-12 | CORREO | Correo de boleta bd2dbe419a3540abb25ad995122e5cf0.eml de mensajeria/enviados | [RUN06/P01/E-RUN06-P01-12_correo_boleta.eml](RUN06/P01/E-RUN06-P01-12_correo_boleta.eml) |
| E-RUN06-P01-13 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P01/E-RUN06-P01-13_logs.txt](RUN06/P01/E-RUN06-P01-13_logs.txt) |
| E-RUN06-P01-14 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P01/E-RUN06-P01-14_red_navegador.json](RUN06/P01/E-RUN06-P01-14_red_navegador.json) |
| E-RUN06-P02-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b12f128cecd092234b760"} | [RUN06/P02/E-RUN06-P02-1_bd_pedidos_ana_antes.txt](RUN06/P02/E-RUN06-P02-1_bd_pedidos_ana_antes.txt) |
| E-RUN06-P02-2 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN06/P02/E-RUN06-P02-2_bd_stock_azul_antes.txt](RUN06/P02/E-RUN06-P02-2_bd_stock_azul_antes.txt) |
| E-RUN06-P02-3 | UI | Carrito con 20 Azul Andino (stock 3) | [RUN06/P02/E-RUN06-P02-3_carrito_20_azul.png](RUN06/P02/E-RUN06-P02-3_carrito_20_azul.png) |
| E-RUN06-P02-4 | UI | Mensaje de stock insuficiente | [RUN06/P02/E-RUN06-P02-4_carrito_rechazo_stock.png](RUN06/P02/E-RUN06-P02-4_carrito_rechazo_stock.png) |
| E-RUN06-P02-5 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b12f128cecd092234b760"} | [RUN06/P02/E-RUN06-P02-5_bd_pedidos_ana_despues.txt](RUN06/P02/E-RUN06-P02-5_bd_pedidos_ana_despues.txt) |
| E-RUN06-P02-6 | BD | quesoysabor_inventory.productos {"_id":"azul-andino"} | [RUN06/P02/E-RUN06-P02-6_bd_stock_azul_despues.txt](RUN06/P02/E-RUN06-P02-6_bd_stock_azul_despues.txt) |
| E-RUN06-P02-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P02/E-RUN06-P02-7_red_navegador.json](RUN06/P02/E-RUN06-P02-7_red_navegador.json) |
| E-RUN06-P02-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P02/E-RUN06-P02-8_logs.txt](RUN06/P02/E-RUN06-P02-8_logs.txt) |
| E-RUN06-P03-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P03/E-RUN06-P03-1_bd_stock_chanco_antes.txt](RUN06/P03/E-RUN06-P03-1_bd_stock_chanco_antes.txt) |
| E-RUN06-P03-2 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03-feec27dd-c715-4ff9-8cc3-d299f93053d6"} | [RUN06/P03/E-RUN06-P03-2_bd_pedidos_con_la_clave.txt](RUN06/P03/E-RUN06-P03-2_bd_pedidos_con_la_clave.txt) |
| E-RUN06-P03-3 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P03/E-RUN06-P03-3_bd_stock_chanco_despues.txt](RUN06/P03/E-RUN06-P03-3_bd_stock_chanco_despues.txt) |
| E-RUN06-P03-4 | BD | quesoysabor_orders.pedidos {"idempotency_key":"p03b-c23bda3b-adc1-4f6e-889f-1d7a512cf507"} | [RUN06/P03/E-RUN06-P03-4_bd_pedidos_clave_simultanea.txt](RUN06/P03/E-RUN06-P03-4_bd_pedidos_clave_simultanea.txt) |
| E-RUN06-P03-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P03/E-RUN06-P03-5_logs.txt](RUN06/P03/E-RUN06-P03-5_logs.txt) |
| E-RUN06-P03-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P03/E-RUN06-P03-6_api_suite.json](RUN06/P03/E-RUN06-P03-6_api_suite.json) |
| E-RUN06-P04-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN06/P04/E-RUN06-P04-1_mis_pedidos_pendiente.png](RUN06/P04/E-RUN06-P04-1_mis_pedidos_pendiente.png) |
| E-RUN06-P04-2 | UI | Pasarela simulada antes de rechazar | [RUN06/P04/E-RUN06-P04-2_pasarela.png](RUN06/P04/E-RUN06-P04-2_pasarela.png) |
| E-RUN06-P04-3 | UI | Aviso de pago rechazado y pedido aún pendiente | [RUN06/P04/E-RUN06-P04-3_pago_rechazado.png](RUN06/P04/E-RUN06-P04-3_pago_rechazado.png) |
| E-RUN06-P04-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b130dd61dc290645a6509"}} | [RUN06/P04/E-RUN06-P04-4_bd_pedido.txt](RUN06/P04/E-RUN06-P04-4_bd_pedido.txt) |
| E-RUN06-P04-5 | BD | quesoysabor_payments.pagos {"order_id":"6b0b130dd61dc290645a6509"} | [RUN06/P04/E-RUN06-P04-5_bd_pago.txt](RUN06/P04/E-RUN06-P04-5_bd_pago.txt) |
| E-RUN06-P04-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P04/E-RUN06-P04-6_red_navegador.json](RUN06/P04/E-RUN06-P04-6_red_navegador.json) |
| E-RUN06-P04-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P04/E-RUN06-P04-7_api_suite.json](RUN06/P04/E-RUN06-P04-7_api_suite.json) |
| E-RUN06-P04-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P04/E-RUN06-P04-8_logs.txt](RUN06/P04/E-RUN06-P04-8_logs.txt) |
| E-RUN06-P05-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN06/P05/E-RUN06-P05-1_mis_pedidos_pendiente.png](RUN06/P05/E-RUN06-P05-1_mis_pedidos_pendiente.png) |
| E-RUN06-P05-2 | UI | Pasarela con "Enviar el aviso dos veces" marcado | [RUN06/P05/E-RUN06-P05-2_pasarela_duplicar.png](RUN06/P05/E-RUN06-P05-2_pasarela_duplicar.png) |
| E-RUN06-P05-3 | UI | Pago confirmado y pedido pagado | [RUN06/P05/E-RUN06-P05-3_pago_confirmado.png](RUN06/P05/E-RUN06-P05-3_pago_confirmado.png) |
| E-RUN06-P05-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1310d61dc290645a650a"}} | [RUN06/P05/E-RUN06-P05-4_bd_pedido.txt](RUN06/P05/E-RUN06-P05-4_bd_pedido.txt) |
| E-RUN06-P05-5 | BD | quesoysabor_payments.pagos {"order_id":"6b0b1310d61dc290645a650a"} | [RUN06/P05/E-RUN06-P05-5_bd_pago.txt](RUN06/P05/E-RUN06-P05-5_bd_pago.txt) |
| E-RUN06-P05-6 | BD | quesoysabor_payments.eventos_pasarela {"evento_id":"48330002-e11d-4399-bee7-3713152bcaeb"} | [RUN06/P05/E-RUN06-P05-6_bd_eventos_pasarela.txt](RUN06/P05/E-RUN06-P05-6_bd_eventos_pasarela.txt) |
| E-RUN06-P05-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P05/E-RUN06-P05-7_logs.txt](RUN06/P05/E-RUN06-P05-7_logs.txt) |
| E-RUN06-P05-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P05/E-RUN06-P05-8_red_navegador.json](RUN06/P05/E-RUN06-P05-8_red_navegador.json) |
| E-RUN06-P05-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P05/E-RUN06-P05-9_api_suite.json](RUN06/P05/E-RUN06-P05-9_api_suite.json) |
| E-RUN06-P06-1 | UI | Mis pedidos con el pedido pendiente de pago | [RUN06/P06/E-RUN06-P06-1_mis_pedidos_pendiente.png](RUN06/P06/E-RUN06-P06-1_mis_pedidos_pendiente.png) |
| E-RUN06-P06-2 | UI | Pasarela abierta con el monto alterado en la URL | [RUN06/P06/E-RUN06-P06-2_pasarela_monto_alterado.png](RUN06/P06/E-RUN06-P06-2_pasarela_monto_alterado.png) |
| E-RUN06-P06-3 | UI | Aviso de error y pedido aún pendiente | [RUN06/P06/E-RUN06-P06-3_pago_error.png](RUN06/P06/E-RUN06-P06-3_pago_error.png) |
| E-RUN06-P06-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1316d61dc290645a650b"}} | [RUN06/P06/E-RUN06-P06-4_bd_pedido.txt](RUN06/P06/E-RUN06-P06-4_bd_pedido.txt) |
| E-RUN06-P06-5 | BD | quesoysabor_payments.pagos {"order_id":"6b0b1316d61dc290645a650b"} | [RUN06/P06/E-RUN06-P06-5_bd_pago.txt](RUN06/P06/E-RUN06-P06-5_bd_pago.txt) |
| E-RUN06-P06-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P06/E-RUN06-P06-6_logs.txt](RUN06/P06/E-RUN06-P06-6_logs.txt) |
| E-RUN06-P06-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P06/E-RUN06-P06-7_red_navegador.json](RUN06/P06/E-RUN06-P06-7_red_navegador.json) |
| E-RUN06-P06-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P06/E-RUN06-P06-8_api_suite.json](RUN06/P06/E-RUN06-P06-8_api_suite.json) |
| E-RUN06-P07-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN06/P07/E-RUN06-P07-1_bd_stock_quesillo_inicial.txt](RUN06/P07/E-RUN06-P07-1_bd_stock_quesillo_inicial.txt) |
| E-RUN06-P07-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1319d61dc290645a650c"}} | [RUN06/P07/E-RUN06-P07-2_bd_pedido_precondicion.txt](RUN06/P07/E-RUN06-P07-2_bd_pedido_precondicion.txt) |
| E-RUN06-P07-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN06/P07/E-RUN06-P07-3_mis_pedidos_pagado.png](RUN06/P07/E-RUN06-P07-3_mis_pedidos_pagado.png) |
| E-RUN06-P07-4 | UI | Pedido anulado en Mis pedidos | [RUN06/P07/E-RUN06-P07-4_pedido_anulado.png](RUN06/P07/E-RUN06-P07-4_pedido_anulado.png) |
| E-RUN06-P07-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1319d61dc290645a650c"}} | [RUN06/P07/E-RUN06-P07-5_bd_pedido.txt](RUN06/P07/E-RUN06-P07-5_bd_pedido.txt) |
| E-RUN06-P07-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN06/P07/E-RUN06-P07-6_bd_stock_quesillo_final.txt](RUN06/P07/E-RUN06-P07-6_bd_stock_quesillo_final.txt) |
| E-RUN06-P07-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P07/E-RUN06-P07-7_red_navegador.json](RUN06/P07/E-RUN06-P07-7_red_navegador.json) |
| E-RUN06-P07-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P07/E-RUN06-P07-8_api_suite.json](RUN06/P07/E-RUN06-P07-8_api_suite.json) |
| E-RUN06-P07-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P07/E-RUN06-P07-9_logs.txt](RUN06/P07/E-RUN06-P07-9_logs.txt) |
| E-RUN06-P08-1 | UI | Mis pedidos abierto con el pedido pagado (la página no se recarga) | [RUN06/P08/E-RUN06-P08-1_mis_pedidos_antes.png](RUN06/P08/E-RUN06-P08-1_mis_pedidos_antes.png) |
| E-RUN06-P08-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b131dd61dc290645a650d"}} | [RUN06/P08/E-RUN06-P08-2_bd_pedido_antes.txt](RUN06/P08/E-RUN06-P08-2_bd_pedido_antes.txt) |
| E-RUN06-P08-3 | UI | Mensaje de rechazo y pedido en preparación | [RUN06/P08/E-RUN06-P08-3_anular_rechazado.png](RUN06/P08/E-RUN06-P08-3_anular_rechazado.png) |
| E-RUN06-P08-4 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b131dd61dc290645a650d"}} | [RUN06/P08/E-RUN06-P08-4_bd_pedido_despues.txt](RUN06/P08/E-RUN06-P08-4_bd_pedido_despues.txt) |
| E-RUN06-P08-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P08/E-RUN06-P08-5_red_navegador.json](RUN06/P08/E-RUN06-P08-5_red_navegador.json) |
| E-RUN06-P08-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P08/E-RUN06-P08-6_api_suite.json](RUN06/P08/E-RUN06-P08-6_api_suite.json) |
| E-RUN06-P08-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P08/E-RUN06-P08-7_logs.txt](RUN06/P08/E-RUN06-P08-7_logs.txt) |
| E-RUN06-P09-1 | UI | Cola de pedidos pagados en despacho | [RUN06/P09/E-RUN06-P09-1_despacho_pagados.png](RUN06/P09/E-RUN06-P09-1_despacho_pagados.png) |
| E-RUN06-P09-2 | UI | Mensaje de rechazo del salto de estado | [RUN06/P09/E-RUN06-P09-2_salto_rechazado.png](RUN06/P09/E-RUN06-P09-2_salto_rechazado.png) |
| E-RUN06-P09-3 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1320d61dc290645a650e"}} | [RUN06/P09/E-RUN06-P09-3_bd_tras_salto.txt](RUN06/P09/E-RUN06-P09-3_bd_tras_salto.txt) |
| E-RUN06-P09-4 | UI | Pedido avanzado a EN_PREPARACION | [RUN06/P09/E-RUN06-P09-4_avance_en_preparacion.png](RUN06/P09/E-RUN06-P09-4_avance_en_preparacion.png) |
| E-RUN06-P09-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1320d61dc290645a650e"}} | [RUN06/P09/E-RUN06-P09-5_bd_en_preparacion.txt](RUN06/P09/E-RUN06-P09-5_bd_en_preparacion.txt) |
| E-RUN06-P09-6 | UI | Pedido avanzado a EN_REPARTO | [RUN06/P09/E-RUN06-P09-6_avance_en_reparto.png](RUN06/P09/E-RUN06-P09-6_avance_en_reparto.png) |
| E-RUN06-P09-7 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1320d61dc290645a650e"}} | [RUN06/P09/E-RUN06-P09-7_bd_en_reparto.txt](RUN06/P09/E-RUN06-P09-7_bd_en_reparto.txt) |
| E-RUN06-P09-8 | UI | Pedido avanzado a ENTREGADO | [RUN06/P09/E-RUN06-P09-8_avance_entregado.png](RUN06/P09/E-RUN06-P09-8_avance_entregado.png) |
| E-RUN06-P09-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1320d61dc290645a650e"}} | [RUN06/P09/E-RUN06-P09-9_bd_entregado.txt](RUN06/P09/E-RUN06-P09-9_bd_entregado.txt) |
| E-RUN06-P09-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P09/E-RUN06-P09-10_logs.txt](RUN06/P09/E-RUN06-P09-10_logs.txt) |
| E-RUN06-P09-11 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P09/E-RUN06-P09-11_red_navegador.json](RUN06/P09/E-RUN06-P09-11_red_navegador.json) |
| E-RUN06-P09-12 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P09/E-RUN06-P09-12_api_suite.json](RUN06/P09/E-RUN06-P09-12_api_suite.json) |
| E-RUN06-P10-1 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P10/E-RUN06-P10-1_bd_perfil_antes.txt](RUN06/P10/E-RUN06-P10-1_bd_perfil_antes.txt) |
| E-RUN06-P10-2 | UI | Perfil con comuna Ñuñoa y teléfono +56933334444 antes de guardar | [RUN06/P10/E-RUN06-P10-2_perfil_editado.png](RUN06/P10/E-RUN06-P10-2_perfil_editado.png) |
| E-RUN06-P10-3 | UI | Aviso "Perfil guardado." | [RUN06/P10/E-RUN06-P10-3_perfil_guardado.png](RUN06/P10/E-RUN06-P10-3_perfil_guardado.png) |
| E-RUN06-P10-4 | UI | Perfil después de recargar la página | [RUN06/P10/E-RUN06-P10-4_perfil_recargado.png](RUN06/P10/E-RUN06-P10-4_perfil_recargado.png) |
| E-RUN06-P10-5 | UI | Perfil después de cerrar sesión | [RUN06/P10/E-RUN06-P10-5_sesion_cerrada.png](RUN06/P10/E-RUN06-P10-5_sesion_cerrada.png) |
| E-RUN06-P10-6 | UI | Perfil en una sesión nueva | [RUN06/P10/E-RUN06-P10-6_perfil_sesion_nueva.png](RUN06/P10/E-RUN06-P10-6_perfil_sesion_nueva.png) |
| E-RUN06-P10-7 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P10/E-RUN06-P10-7_bd_perfil_despues.txt](RUN06/P10/E-RUN06-P10-7_bd_perfil_despues.txt) |
| E-RUN06-P10-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P10/E-RUN06-P10-8_red_navegador.json](RUN06/P10/E-RUN06-P10-8_red_navegador.json) |
| E-RUN06-P10-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P10/E-RUN06-P10-9_logs.txt](RUN06/P10/E-RUN06-P10-9_logs.txt) |
| E-RUN06-P11-1 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P11/E-RUN06-P11-1_bd_perfil_antes.txt](RUN06/P11/E-RUN06-P11-1_bd_perfil_antes.txt) |
| E-RUN06-P11-2 | UI | Perfil con RUT 11111111-2 antes de guardar | [RUN06/P11/E-RUN06-P11-2_rut_invalido.png](RUN06/P11/E-RUN06-P11-2_rut_invalido.png) |
| E-RUN06-P11-3 | UI | Mensaje de RUT inválido | [RUN06/P11/E-RUN06-P11-3_rut_rechazado.png](RUN06/P11/E-RUN06-P11-3_rut_rechazado.png) |
| E-RUN06-P11-4 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P11/E-RUN06-P11-4_bd_perfil_despues.txt](RUN06/P11/E-RUN06-P11-4_bd_perfil_despues.txt) |
| E-RUN06-P11-5 | UI | Perfil recargado con el RUT original | [RUN06/P11/E-RUN06-P11-5_perfil_recargado.png](RUN06/P11/E-RUN06-P11-5_perfil_recargado.png) |
| E-RUN06-P11-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P11/E-RUN06-P11-6_red_navegador.json](RUN06/P11/E-RUN06-P11-6_red_navegador.json) |
| E-RUN06-P11-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P11/E-RUN06-P11-7_logs.txt](RUN06/P11/E-RUN06-P11-7_logs.txt) |
| E-RUN06-P12-1 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P12/E-RUN06-P12-1_admin_como_cliente.png](RUN06/P12/E-RUN06-P12-1_admin_como_cliente.png) |
| E-RUN06-P12-2 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P12/E-RUN06-P12-2_despacho_como_cliente.png](RUN06/P12/E-RUN06-P12-2_despacho_como_cliente.png) |
| E-RUN06-P12-3 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P12/E-RUN06-P12-3_caja_como_cliente.png](RUN06/P12/E-RUN06-P12-3_caja_como_cliente.png) |
| E-RUN06-P12-4 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P12/E-RUN06-P12-4_reportes_como_cliente.png](RUN06/P12/E-RUN06-P12-4_reportes_como_cliente.png) |
| E-RUN06-P12-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P12/E-RUN06-P12-5_logs.txt](RUN06/P12/E-RUN06-P12-5_logs.txt) |
| E-RUN06-P12-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P12/E-RUN06-P12-6_red_navegador.json](RUN06/P12/E-RUN06-P12-6_red_navegador.json) |
| E-RUN06-P13-1 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1320d61dc290645a650e"}} | [RUN06/P13/E-RUN06-P13-1_bd_pedido_de_ana.txt](RUN06/P13/E-RUN06-P13-1_bd_pedido_de_ana.txt) |
| E-RUN06-P13-2 | UI | Mis pedidos de pedro: no aparece el pedido de ana | [RUN06/P13/E-RUN06-P13-2_mis_pedidos_pedro.png](RUN06/P13/E-RUN06-P13-2_mis_pedidos_pedro.png) |
| E-RUN06-P13-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P13/E-RUN06-P13-3_logs.txt](RUN06/P13/E-RUN06-P13-3_logs.txt) |
| E-RUN06-P13-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P13/E-RUN06-P13-4_red_navegador.json](RUN06/P13/E-RUN06-P13-4_red_navegador.json) |
| E-RUN06-P14-1 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P14/E-RUN06-P14-1_bd_perfil_antes.txt](RUN06/P14/E-RUN06-P14-1_bd_perfil_antes.txt) |
| E-RUN06-P14-2 | UI | Perfil con un teléfono nuevo, todavía sin guardar | [RUN06/P14/E-RUN06-P14-2_perfil_editado.png](RUN06/P14/E-RUN06-P14-2_perfil_editado.png) |
| E-RUN06-P14-3 | UI | Modal de login con el aviso de sesión expirada | [RUN06/P14/E-RUN06-P14-3_sesion_expirada.png](RUN06/P14/E-RUN06-P14-3_sesion_expirada.png) |
| E-RUN06-P14-4 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P14/E-RUN06-P14-4_bd_perfil_despues.txt](RUN06/P14/E-RUN06-P14-4_bd_perfil_despues.txt) |
| E-RUN06-P14-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P14/E-RUN06-P14-5_red_navegador.json](RUN06/P14/E-RUN06-P14-5_red_navegador.json) |
| E-RUN06-P14-6 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P14/E-RUN06-P14-6_api_suite.json](RUN06/P14/E-RUN06-P14-6_api_suite.json) |
| E-RUN06-P14-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P14/E-RUN06-P14-7_logs.txt](RUN06/P14/E-RUN06-P14-7_logs.txt) |
| E-RUN06-P15-1 | LOG | Salida del script de acceso directo a inventory | [RUN06/P15/E-RUN06-P15-1_salida_probar_acceso_directo.txt](RUN06/P15/E-RUN06-P15-1_salida_probar_acceso_directo.txt) |
| E-RUN06-P15-2 | LOG | Líneas de rechazo en el log de inventory durante la prueba | [RUN06/P15/E-RUN06-P15-2_log_inventory_rechazo.txt](RUN06/P15/E-RUN06-P15-2_log_inventory_rechazo.txt) |
| E-RUN06-P15-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P15/E-RUN06-P15-3_logs.txt](RUN06/P15/E-RUN06-P15-3_logs.txt) |
| E-RUN06-P16-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN06/P16/E-RUN06-P16-1_bd_productos_activos.txt](RUN06/P16/E-RUN06-P16-1_bd_productos_activos.txt) |
| E-RUN06-P16-2 | UI | Catálogo como visitante | [RUN06/P16/E-RUN06-P16-2_catalogo.png](RUN06/P16/E-RUN06-P16-2_catalogo.png) |
| E-RUN06-P16-3 | UI | Ofertas como visitante | [RUN06/P16/E-RUN06-P16-3_ofertas.png](RUN06/P16/E-RUN06-P16-3_ofertas.png) |
| E-RUN06-P16-4 | UI | Resultado de buscar «chanco» desde el header | [RUN06/P16/E-RUN06-P16-4_busqueda_chanco.png](RUN06/P16/E-RUN06-P16-4_busqueda_chanco.png) |
| E-RUN06-P16-5 | UI | Destacados de Inicio cargados desde el inventario | [RUN06/P16/E-RUN06-P16-5_destacados_inicio.png](RUN06/P16/E-RUN06-P16-5_destacados_inicio.png) |
| E-RUN06-P16-6 | UI | Formulario de Contacto después de apretar Escribir el correo | [RUN06/P16/E-RUN06-P16-6_contacto_mailto.png](RUN06/P16/E-RUN06-P16-6_contacto_mailto.png) |
| E-RUN06-P16-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P16/E-RUN06-P16-7_red_navegador.json](RUN06/P16/E-RUN06-P16-7_red_navegador.json) |
| E-RUN06-P16-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P16/E-RUN06-P16-8_logs.txt](RUN06/P16/E-RUN06-P16-8_logs.txt) |
| E-RUN06-P17-1 | UI | Cuenta creada y sesión iniciada como Camila | [RUN06/P17/E-RUN06-P17-1_registro_camila.png](RUN06/P17/E-RUN06-P17-1_registro_camila.png) |
| E-RUN06-P17-2 | BD | quesoysabor_auth.usuarios: solo si el hash tiene formato pbkdf2$ (el hash no se extrae) | [RUN06/P17/E-RUN06-P17-2_bd_hash_camila.txt](RUN06/P17/E-RUN06-P17-2_bd_hash_camila.txt) |
| E-RUN06-P17-3 | UI | Mensaje de correo inexistente en el registro | [RUN06/P17/E-RUN06-P17-3_registro_rechazado.png](RUN06/P17/E-RUN06-P17-3_registro_rechazado.png) |
| E-RUN06-P17-4 | BD | quesoysabor_auth.usuarios {"email":"noexiste@correo.cl"} | [RUN06/P17/E-RUN06-P17-4_bd_noexiste.txt](RUN06/P17/E-RUN06-P17-4_bd_noexiste.txt) |
| E-RUN06-P17-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P17/E-RUN06-P17-5_red_navegador.json](RUN06/P17/E-RUN06-P17-5_red_navegador.json) |
| E-RUN06-P17-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P17/E-RUN06-P17-6_logs.txt](RUN06/P17/E-RUN06-P17-6_logs.txt) |
| E-RUN06-P18-1 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN06/P18/E-RUN06-P18-1_bd_especiado_antes.txt](RUN06/P18/E-RUN06-P18-1_bd_especiado_antes.txt) |
| E-RUN06-P18-2 | UI | Edición de Especiado con stock 10 | [RUN06/P18/E-RUN06-P18-2_editar_stock.png](RUN06/P18/E-RUN06-P18-2_editar_stock.png) |
| E-RUN06-P18-3 | UI | Tabla de administración con el stock nuevo | [RUN06/P18/E-RUN06-P18-3_stock_actualizado.png](RUN06/P18/E-RUN06-P18-3_stock_actualizado.png) |
| E-RUN06-P18-4 | UI | Catálogo público con Especiado disponible | [RUN06/P18/E-RUN06-P18-4_catalogo_disponible.png](RUN06/P18/E-RUN06-P18-4_catalogo_disponible.png) |
| E-RUN06-P18-5 | BD | quesoysabor_inventory.productos {"_id":"especiado-hierbas"} | [RUN06/P18/E-RUN06-P18-5_bd_especiado_despues.txt](RUN06/P18/E-RUN06-P18-5_bd_especiado_despues.txt) |
| E-RUN06-P18-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P18/E-RUN06-P18-6_red_navegador.json](RUN06/P18/E-RUN06-P18-6_red_navegador.json) |
| E-RUN06-P18-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P18/E-RUN06-P18-7_logs.txt](RUN06/P18/E-RUN06-P18-7_logs.txt) |
| E-RUN06-P19-1 | UI | Cuenta de despacho creada por el admin | [RUN06/P19/E-RUN06-P19-1_usuario_creado.png](RUN06/P19/E-RUN06-P19-1_usuario_creado.png) |
| E-RUN06-P19-2 | UI | Sesión del usuario nuevo en Despacho | [RUN06/P19/E-RUN06-P19-2_despacho_nuevo_entra.png](RUN06/P19/E-RUN06-P19-2_despacho_nuevo_entra.png) |
| E-RUN06-P19-3 | BD | Sesiones vigentes del usuario 6b0b13400e690d5a49223d54 en quesoysabor_auth.sesiones (sin token_hash) | [RUN06/P19/E-RUN06-P19-3_bd_sesiones_antes.txt](RUN06/P19/E-RUN06-P19-3_bd_sesiones_antes.txt) |
| E-RUN06-P19-4 | UI | Cuenta desactivada en administración | [RUN06/P19/E-RUN06-P19-4_usuario_desactivado.png](RUN06/P19/E-RUN06-P19-4_usuario_desactivado.png) |
| E-RUN06-P19-5 | BD | quesoysabor_auth.usuarios {"email":"despacho2@quesoysabor.cl"} | [RUN06/P19/E-RUN06-P19-5_bd_usuario.txt](RUN06/P19/E-RUN06-P19-5_bd_usuario.txt) |
| E-RUN06-P19-6 | BD | Sesiones vigentes del usuario 6b0b13400e690d5a49223d54 después de desactivarlo | [RUN06/P19/E-RUN06-P19-6_bd_sesiones_despues.txt](RUN06/P19/E-RUN06-P19-6_bd_sesiones_despues.txt) |
| E-RUN06-P19-7 | UI | La sesión del usuario desactivado expira y se pide entrar de nuevo | [RUN06/P19/E-RUN06-P19-7_token_revocado.png](RUN06/P19/E-RUN06-P19-7_token_revocado.png) |
| E-RUN06-P19-8 | UI | Login rechazado del usuario desactivado | [RUN06/P19/E-RUN06-P19-8_login_rechazado.png](RUN06/P19/E-RUN06-P19-8_login_rechazado.png) |
| E-RUN06-P19-9 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P19/E-RUN06-P19-9_red_navegador.json](RUN06/P19/E-RUN06-P19-9_red_navegador.json) |
| E-RUN06-P19-10 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P19/E-RUN06-P19-10_logs.txt](RUN06/P19/E-RUN06-P19-10_logs.txt) |
| E-RUN06-P20-1 | UI | Formulario de registro de cliente en el local | [RUN06/P20/E-RUN06-P20-1_formulario_cliente.png](RUN06/P20/E-RUN06-P20-1_formulario_cliente.png) |
| E-RUN06-P20-2 | UI | Lista de clientes con el RUT enmascarado | [RUN06/P20/E-RUN06-P20-2_cliente_en_lista.png](RUN06/P20/E-RUN06-P20-2_cliente_en_lista.png) |
| E-RUN06-P20-3 | BD | quesoysabor_clients.clientes {"email":"marta@correo.cl"} | [RUN06/P20/E-RUN06-P20-3_bd_cliente.txt](RUN06/P20/E-RUN06-P20-3_bd_cliente.txt) |
| E-RUN06-P20-4 | BD | quesoysabor_auth.usuarios de marta (formato del hash, sin extraerlo) | [RUN06/P20/E-RUN06-P20-4_bd_usuario.txt](RUN06/P20/E-RUN06-P20-4_bd_usuario.txt) |
| E-RUN06-P20-5 | UI | Sesión iniciada con la cuenta creada en el local | [RUN06/P20/E-RUN06-P20-5_cliente_inicia_sesion.png](RUN06/P20/E-RUN06-P20-5_cliente_inicia_sesion.png) |
| E-RUN06-P20-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P20/E-RUN06-P20-6_red_navegador.json](RUN06/P20/E-RUN06-P20-6_red_navegador.json) |
| E-RUN06-P20-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P20/E-RUN06-P20-7_logs.txt](RUN06/P20/E-RUN06-P20-7_logs.txt) |
| E-RUN06-P21-1 | BD | quesoysabor_orders.pedidos {"boleta":{"$ne":null}} | [RUN06/P21/E-RUN06-P21-1_bd_pedidos_con_boleta.txt](RUN06/P21/E-RUN06-P21-1_bd_pedidos_con_boleta.txt) |
| E-RUN06-P21-2 | UI | Caja del día vista por el cajero | [RUN06/P21/E-RUN06-P21-2_caja_del_dia.png](RUN06/P21/E-RUN06-P21-2_caja_del_dia.png) |
| E-RUN06-P21-3 | UI | Aviso de boleta reenviada | [RUN06/P21/E-RUN06-P21-3_boleta_reenviada.png](RUN06/P21/E-RUN06-P21-3_boleta_reenviada.png) |
| E-RUN06-P21-4 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b12fed61dc290645a6505","tipo":"pedido_pagado"} | [RUN06/P21/E-RUN06-P21-4_bd_bandeja_salida.txt](RUN06/P21/E-RUN06-P21-4_bd_bandeja_salida.txt) |
| E-RUN06-P21-5 | CORREO | Correo reenviado db3fd71c9daf42cfb0028660ce8c09d1.eml | [RUN06/P21/E-RUN06-P21-5_correo_reenviado.eml](RUN06/P21/E-RUN06-P21-5_correo_reenviado.eml) |
| E-RUN06-P21-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P21/E-RUN06-P21-6_red_navegador.json](RUN06/P21/E-RUN06-P21-6_red_navegador.json) |
| E-RUN06-P21-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P21/E-RUN06-P21-7_logs.txt](RUN06/P21/E-RUN06-P21-7_logs.txt) |
| E-RUN06-P22-1 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN06/P22/E-RUN06-P22-1_bd_pedidos_pagados.txt](RUN06/P22/E-RUN06-P22-1_bd_pedidos_pagados.txt) |
| E-RUN06-P22-2 | BD | quesoysabor_inventory.productos {"stock":{"$lte":5}} | [RUN06/P22/E-RUN06-P22-2_bd_bajo_stock.txt](RUN06/P22/E-RUN06-P22-2_bd_bajo_stock.txt) |
| E-RUN06-P22-3 | UI | Reportes del período y panel de bajo stock | [RUN06/P22/E-RUN06-P22-3_reportes_periodo.png](RUN06/P22/E-RUN06-P22-3_reportes_periodo.png) |
| E-RUN06-P22-4 | UI | Error 400 del backend visible con desde mayor que hasta | [RUN06/P22/E-RUN06-P22-4_reportes_rango_invalido.png](RUN06/P22/E-RUN06-P22-4_reportes_rango_invalido.png) |
| E-RUN06-P22-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P22/E-RUN06-P22-5_red_navegador.json](RUN06/P22/E-RUN06-P22-5_red_navegador.json) |
| E-RUN06-P22-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P22/E-RUN06-P22-6_logs.txt](RUN06/P22/E-RUN06-P22-6_logs.txt) |
| E-RUN06-P23-1 | UI | Mis pedidos cargado por GraphQL | [RUN06/P23/E-RUN06-P23-1_mis_pedidos_graphql.png](RUN06/P23/E-RUN06-P23-1_mis_pedidos_graphql.png) |
| E-RUN06-P23-2 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P23/E-RUN06-P23-2_logs.txt](RUN06/P23/E-RUN06-P23-2_logs.txt) |
| E-RUN06-P23-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P23/E-RUN06-P23-3_red_navegador.json](RUN06/P23/E-RUN06-P23-3_red_navegador.json) |
| E-RUN06-P24-1 | UI | Catálogo con inventory detenido | [RUN06/P24/E-RUN06-P24-1_catalogo_inventory_caido.png](RUN06/P24/E-RUN06-P24-1_catalogo_inventory_caido.png) |
| E-RUN06-P24-2 | UI | Mis pedidos con aviso de datos incompletos | [RUN06/P24/E-RUN06-P24-2_pedidos_inventory_caido.png](RUN06/P24/E-RUN06-P24-2_pedidos_inventory_caido.png) |
| E-RUN06-P24-3 | UI | Catálogo después de levantar inventory | [RUN06/P24/E-RUN06-P24-3_catalogo_recuperado.png](RUN06/P24/E-RUN06-P24-3_catalogo_recuperado.png) |
| E-RUN06-P24-4 | UI | Mis pedidos después de levantar inventory | [RUN06/P24/E-RUN06-P24-4_pedidos_recuperado.png](RUN06/P24/E-RUN06-P24-4_pedidos_recuperado.png) |
| E-RUN06-P24-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P24/E-RUN06-P24-5_logs.txt](RUN06/P24/E-RUN06-P24-5_logs.txt) |
| E-RUN06-P24-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P24/E-RUN06-P24-6_red_navegador.json](RUN06/P24/E-RUN06-P24-6_red_navegador.json) |
| E-RUN06-P24-7 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P24/E-RUN06-P24-7_api_suite.json](RUN06/P24/E-RUN06-P24-7_api_suite.json) |
| E-RUN06-P25-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN06/P25/E-RUN06-P25-1_bd_pagados_orden_llegada.txt](RUN06/P25/E-RUN06-P25-1_bd_pagados_orden_llegada.txt) |
| E-RUN06-P25-2 | UI | Despacho con el filtro Pagados | [RUN06/P25/E-RUN06-P25-2_despacho_pagados.png](RUN06/P25/E-RUN06-P25-2_despacho_pagados.png) |
| E-RUN06-P25-3 | UI | Documento HTML de órdenes de despacho tal como lo abrió el navegador | [RUN06/P25/E-RUN06-P25-3_documento_ordenes.html](RUN06/P25/E-RUN06-P25-3_documento_ordenes.html) |
| E-RUN06-P25-4 | UI | Ventana de órdenes para imprimir | [RUN06/P25/E-RUN06-P25-4_ordenes_imprimir.png](RUN06/P25/E-RUN06-P25-4_ordenes_imprimir.png) |
| E-RUN06-P25-5 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P25/E-RUN06-P25-5_red_navegador.json](RUN06/P25/E-RUN06-P25-5_red_navegador.json) |
| E-RUN06-P25-6 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P25/E-RUN06-P25-6_logs.txt](RUN06/P25/E-RUN06-P25-6_logs.txt) |
| E-RUN06-P26-1 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P26/E-RUN06-P26-1_P01m_bd_stock_chanco_antes.txt](RUN06/P26/E-RUN06-P26-1_P01m_bd_stock_chanco_antes.txt) |
| E-RUN06-P26-2 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN06/P26/E-RUN06-P26-2_P01m_catalogo_2_chanco.png](RUN06/P26/E-RUN06-P26-2_P01m_catalogo_2_chanco.png) |
| E-RUN06-P26-3 | UI | Carrito con modalidad Despacho antes de pagar | [RUN06/P26/E-RUN06-P26-3_P01m_carrito_despacho.png](RUN06/P26/E-RUN06-P26-3_P01m_carrito_despacho.png) |
| E-RUN06-P26-4 | UI | Aviso de pedido creado con el total del servidor | [RUN06/P26/E-RUN06-P26-4_P01m_carrito_pedido_creado.png](RUN06/P26/E-RUN06-P26-4_P01m_carrito_pedido_creado.png) |
| E-RUN06-P26-5 | UI | Pasarela simulada con el monto del pedido | [RUN06/P26/E-RUN06-P26-5_P01m_pasarela.png](RUN06/P26/E-RUN06-P26-5_P01m_pasarela.png) |
| E-RUN06-P26-6 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN06/P26/E-RUN06-P26-6_P01m_mis_pedidos_pagado.png](RUN06/P26/E-RUN06-P26-6_P01m_mis_pedidos_pagado.png) |
| E-RUN06-P26-7 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN06/P26/E-RUN06-P26-7_P01m_detalle_pedido.png](RUN06/P26/E-RUN06-P26-7_P01m_detalle_pedido.png) |
| E-RUN06-P26-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1368d61dc290645a650f"}} | [RUN06/P26/E-RUN06-P26-8_P01m_bd_pedido.txt](RUN06/P26/E-RUN06-P26-8_P01m_bd_pedido.txt) |
| E-RUN06-P26-9 | BD | quesoysabor_payments.pagos {"order_id":"6b0b1368d61dc290645a650f"} | [RUN06/P26/E-RUN06-P26-9_P01m_bd_pago.txt](RUN06/P26/E-RUN06-P26-9_P01m_bd_pago.txt) |
| E-RUN06-P26-10 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P26/E-RUN06-P26-10_P01m_bd_stock_chanco_despues.txt](RUN06/P26/E-RUN06-P26-10_P01m_bd_stock_chanco_despues.txt) |
| E-RUN06-P26-11 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b1368d61dc290645a650f"} | [RUN06/P26/E-RUN06-P26-11_P01m_bd_bandeja_salida.txt](RUN06/P26/E-RUN06-P26-11_P01m_bd_bandeja_salida.txt) |
| E-RUN06-P26-12 | CORREO | Correo de boleta c0bf696dc07c43f7a0f43ba79cfe287e.eml de mensajeria/enviados | [RUN06/P26/E-RUN06-P26-12_P01m_correo_boleta.eml](RUN06/P26/E-RUN06-P26-12_P01m_correo_boleta.eml) |
| E-RUN06-P26-13 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P26/E-RUN06-P26-13_P10m_bd_perfil_antes.txt](RUN06/P26/E-RUN06-P26-13_P10m_bd_perfil_antes.txt) |
| E-RUN06-P26-14 | UI | Perfil con comuna Providencia y teléfono +56955556666 antes de guardar | [RUN06/P26/E-RUN06-P26-14_P10m_perfil_editado.png](RUN06/P26/E-RUN06-P26-14_P10m_perfil_editado.png) |
| E-RUN06-P26-15 | UI | Aviso "Perfil guardado." | [RUN06/P26/E-RUN06-P26-15_P10m_perfil_guardado.png](RUN06/P26/E-RUN06-P26-15_P10m_perfil_guardado.png) |
| E-RUN06-P26-16 | UI | Perfil después de recargar la página | [RUN06/P26/E-RUN06-P26-16_P10m_perfil_recargado.png](RUN06/P26/E-RUN06-P26-16_P10m_perfil_recargado.png) |
| E-RUN06-P26-17 | UI | Perfil después de cerrar sesión | [RUN06/P26/E-RUN06-P26-17_P10m_sesion_cerrada.png](RUN06/P26/E-RUN06-P26-17_P10m_sesion_cerrada.png) |
| E-RUN06-P26-18 | UI | Perfil en una sesión nueva | [RUN06/P26/E-RUN06-P26-18_P10m_perfil_sesion_nueva.png](RUN06/P26/E-RUN06-P26-18_P10m_perfil_sesion_nueva.png) |
| E-RUN06-P26-19 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b760"} | [RUN06/P26/E-RUN06-P26-19_P10m_bd_perfil_despues.txt](RUN06/P26/E-RUN06-P26-19_P10m_bd_perfil_despues.txt) |
| E-RUN06-P26-20 | UI | admin.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P26/E-RUN06-P26-20_P12m_admin_como_cliente.png](RUN06/P26/E-RUN06-P26-20_P12m_admin_como_cliente.png) |
| E-RUN06-P26-21 | UI | despacho.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P26/E-RUN06-P26-21_P12m_despacho_como_cliente.png](RUN06/P26/E-RUN06-P26-21_P12m_despacho_como_cliente.png) |
| E-RUN06-P26-22 | UI | caja.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P26/E-RUN06-P26-22_P12m_caja_como_cliente.png](RUN06/P26/E-RUN06-P26-22_P12m_caja_como_cliente.png) |
| E-RUN06-P26-23 | UI | reportes.php abierto a mano con la cuenta de ana (cliente) | [RUN06/P26/E-RUN06-P26-23_P12m_reportes_como_cliente.png](RUN06/P26/E-RUN06-P26-23_P12m_reportes_como_cliente.png) |
| E-RUN06-P26-24 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P26/E-RUN06-P26-24_logs.txt](RUN06/P26/E-RUN06-P26-24_logs.txt) |
| E-RUN06-P26-25 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P26/E-RUN06-P26-25_red_navegador.json](RUN06/P26/E-RUN06-P26-25_red_navegador.json) |
| E-RUN06-P27-1 | UI | Login rechazado: correo existente con contraseña equivocada | [RUN06/P27/E-RUN06-P27-1_ana_clave_incorrecta.png](RUN06/P27/E-RUN06-P27-1_ana_clave_incorrecta.png) |
| E-RUN06-P27-2 | UI | Login rechazado: correo que no existe | [RUN06/P27/E-RUN06-P27-2_correo_inexistente.png](RUN06/P27/E-RUN06-P27-2_correo_inexistente.png) |
| E-RUN06-P27-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P27/E-RUN06-P27-3_logs.txt](RUN06/P27/E-RUN06-P27-3_logs.txt) |
| E-RUN06-P27-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P27/E-RUN06-P27-4_red_navegador.json](RUN06/P27/E-RUN06-P27-4_red_navegador.json) |
| E-RUN06-P28-1 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN06/P28/E-RUN06-P28-1_bd_stock_crema_inicial.txt](RUN06/P28/E-RUN06-P28-1_bd_stock_crema_inicial.txt) |
| E-RUN06-P28-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1377d61dc290645a6510"}} | [RUN06/P28/E-RUN06-P28-2_bd_pedido_precondicion.txt](RUN06/P28/E-RUN06-P28-2_bd_pedido_precondicion.txt) |
| E-RUN06-P28-3 | UI | Mis pedidos con el pedido pendiente y el botón Anular | [RUN06/P28/E-RUN06-P28-3_mis_pedidos_pendiente.png](RUN06/P28/E-RUN06-P28-3_mis_pedidos_pendiente.png) |
| E-RUN06-P28-4 | UI | Pedido pendiente anulado en Mis pedidos | [RUN06/P28/E-RUN06-P28-4_pedido_anulado.png](RUN06/P28/E-RUN06-P28-4_pedido_anulado.png) |
| E-RUN06-P28-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b1377d61dc290645a6510"}} | [RUN06/P28/E-RUN06-P28-5_bd_pedido.txt](RUN06/P28/E-RUN06-P28-5_bd_pedido.txt) |
| E-RUN06-P28-6 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN06/P28/E-RUN06-P28-6_bd_stock_crema_final.txt](RUN06/P28/E-RUN06-P28-6_bd_stock_crema_final.txt) |
| E-RUN06-P28-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P28/E-RUN06-P28-7_red_navegador.json](RUN06/P28/E-RUN06-P28-7_red_navegador.json) |
| E-RUN06-P28-8 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P28/E-RUN06-P28-8_api_suite.json](RUN06/P28/E-RUN06-P28-8_api_suite.json) |
| E-RUN06-P28-9 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P28/E-RUN06-P28-9_logs.txt](RUN06/P28/E-RUN06-P28-9_logs.txt) |
| E-RUN06-P29-1 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN06/P29/E-RUN06-P29-1_bd_pagados_orden_llegada.txt](RUN06/P29/E-RUN06-P29-1_bd_pagados_orden_llegada.txt) |
| E-RUN06-P29-2 | UI | Cola de despacho con el filtro Pagados | [RUN06/P29/E-RUN06-P29-2_cola_despacho.png](RUN06/P29/E-RUN06-P29-2_cola_despacho.png) |
| E-RUN06-P29-3 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P29/E-RUN06-P29-3_red_navegador.json](RUN06/P29/E-RUN06-P29-3_red_navegador.json) |
| E-RUN06-P29-4 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P29/E-RUN06-P29-4_logs.txt](RUN06/P29/E-RUN06-P29-4_logs.txt) |
| E-RUN06-P30-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN06/P30/E-RUN06-P30-1_bd_quesillo_antes.txt](RUN06/P30/E-RUN06-P30-1_bd_quesillo_antes.txt) |
| E-RUN06-P30-2 | UI | Edición de Quesillo Fresco con precio 4.190 | [RUN06/P30/E-RUN06-P30-2_editar_precio.png](RUN06/P30/E-RUN06-P30-2_editar_precio.png) |
| E-RUN06-P30-3 | UI | Tabla de administración con el precio nuevo | [RUN06/P30/E-RUN06-P30-3_precio_actualizado.png](RUN06/P30/E-RUN06-P30-3_precio_actualizado.png) |
| E-RUN06-P30-4 | UI | Catálogo público con el precio nuevo | [RUN06/P30/E-RUN06-P30-4_catalogo_precio_nuevo.png](RUN06/P30/E-RUN06-P30-4_catalogo_precio_nuevo.png) |
| E-RUN06-P30-5 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN06/P30/E-RUN06-P30-5_bd_quesillo_despues.txt](RUN06/P30/E-RUN06-P30-5_bd_quesillo_despues.txt) |
| E-RUN06-P30-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P30/E-RUN06-P30-6_red_navegador.json](RUN06/P30/E-RUN06-P30-6_red_navegador.json) |
| E-RUN06-P30-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P30/E-RUN06-P30-7_logs.txt](RUN06/P30/E-RUN06-P30-7_logs.txt) |
| E-RUN06-P31-1 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN06/P31/E-RUN06-P31-1_bd_stock_reserva_antes.txt](RUN06/P31/E-RUN06-P31-1_bd_stock_reserva_antes.txt) |
| E-RUN06-P31-2 | UI | Carrito con orders detenido | [RUN06/P31/E-RUN06-P31-2_carrito_orders_caido.png](RUN06/P31/E-RUN06-P31-2_carrito_orders_caido.png) |
| E-RUN06-P31-3 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN06/P31/E-RUN06-P31-3_bd_stock_reserva_con_orders_caido.txt](RUN06/P31/E-RUN06-P31-3_bd_stock_reserva_con_orders_caido.txt) |
| E-RUN06-P31-4 | UI | Compra terminada después de levantar orders | [RUN06/P31/E-RUN06-P31-4_compra_recuperada.png](RUN06/P31/E-RUN06-P31-4_compra_recuperada.png) |
| E-RUN06-P31-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b138d9c402039a98e9216"}} | [RUN06/P31/E-RUN06-P31-5_bd_pedido.txt](RUN06/P31/E-RUN06-P31-5_bd_pedido.txt) |
| E-RUN06-P31-6 | BD | quesoysabor_inventory.productos {"_id":"reserva-cabra"} | [RUN06/P31/E-RUN06-P31-6_bd_stock_reserva_despues.txt](RUN06/P31/E-RUN06-P31-6_bd_stock_reserva_despues.txt) |
| E-RUN06-P31-7 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P31/E-RUN06-P31-7_logs.txt](RUN06/P31/E-RUN06-P31-7_logs.txt) |
| E-RUN06-P31-8 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P31/E-RUN06-P31-8_red_navegador.json](RUN06/P31/E-RUN06-P31-8_red_navegador.json) |
| E-RUN06-P31-9 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P31/E-RUN06-P31-9_api_suite.json](RUN06/P31/E-RUN06-P31-9_api_suite.json) |
| E-RUN06-P32-1 | UI | Mis pedidos con GraphQL detenido | [RUN06/P32/E-RUN06-P32-1_pedidos_graphql_caido.png](RUN06/P32/E-RUN06-P32-1_pedidos_graphql_caido.png) |
| E-RUN06-P32-2 | UI | Mis pedidos después de levantar GraphQL | [RUN06/P32/E-RUN06-P32-2_pedidos_recuperado.png](RUN06/P32/E-RUN06-P32-2_pedidos_recuperado.png) |
| E-RUN06-P32-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P32/E-RUN06-P32-3_logs.txt](RUN06/P32/E-RUN06-P32-3_logs.txt) |
| E-RUN06-P32-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P32/E-RUN06-P32-4_red_navegador.json](RUN06/P32/E-RUN06-P32-4_red_navegador.json) |
| E-RUN06-P32-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P32/E-RUN06-P32-5_api_suite.json](RUN06/P32/E-RUN06-P32-5_api_suite.json) |
| E-RUN06-P33-1 | UI | Catálogo con inventory en pausa (respuesta demorada) | [RUN06/P33/E-RUN06-P33-1_catalogo_inventory_en_pausa.png](RUN06/P33/E-RUN06-P33-1_catalogo_inventory_en_pausa.png) |
| E-RUN06-P33-2 | UI | Catálogo después de reanudar inventory | [RUN06/P33/E-RUN06-P33-2_catalogo_recuperado.png](RUN06/P33/E-RUN06-P33-2_catalogo_recuperado.png) |
| E-RUN06-P33-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P33/E-RUN06-P33-3_logs.txt](RUN06/P33/E-RUN06-P33-3_logs.txt) |
| E-RUN06-P33-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P33/E-RUN06-P33-4_red_navegador.json](RUN06/P33/E-RUN06-P33-4_red_navegador.json) |
| E-RUN06-P33-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P33/E-RUN06-P33-5_api_suite.json](RUN06/P33/E-RUN06-P33-5_api_suite.json) |
| E-RUN06-P34-1 | UI | Reportes con analytics detenido | [RUN06/P34/E-RUN06-P34-1_reportes_analytics_caido.png](RUN06/P34/E-RUN06-P34-1_reportes_analytics_caido.png) |
| E-RUN06-P34-2 | UI | Reportes después de levantar analytics | [RUN06/P34/E-RUN06-P34-2_reportes_recuperado.png](RUN06/P34/E-RUN06-P34-2_reportes_recuperado.png) |
| E-RUN06-P34-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P34/E-RUN06-P34-3_logs.txt](RUN06/P34/E-RUN06-P34-3_logs.txt) |
| E-RUN06-P34-4 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P34/E-RUN06-P34-4_red_navegador.json](RUN06/P34/E-RUN06-P34-4_red_navegador.json) |
| E-RUN06-P34-5 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P34/E-RUN06-P34-5_api_suite.json](RUN06/P34/E-RUN06-P34-5_api_suite.json) |
| E-RUN06-P35-1 | LOG | Códigos HTTP de lecturas de Vault por contenedor | [RUN06/P35/E-RUN06-P35-1_lecturas_vault.json](RUN06/P35/E-RUN06-P35-1_lecturas_vault.json) |
| E-RUN06-P35-2 | LOG | Líneas [secret-manager] del arranque del gateway | [RUN06/P35/E-RUN06-P35-2_log_gateway_secret_manager.txt](RUN06/P35/E-RUN06-P35-2_log_gateway_secret_manager.txt) |
| E-RUN06-P35-3 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P35/E-RUN06-P35-3_logs.txt](RUN06/P35/E-RUN06-P35-3_logs.txt) |
| E-RUN06-P36-1 | BD | quesoysabor_inventory.productos {"_id":"mantecoso-anejo"} | [RUN06/P36/E-RUN06-P36-1_bd_stock_mantecoso_antes.txt](RUN06/P36/E-RUN06-P36-1_bd_stock_mantecoso_antes.txt) |
| E-RUN06-P36-2 | UI | Carrito de un visitante con un producto | [RUN06/P36/E-RUN06-P36-2_carrito_sin_sesion.png](RUN06/P36/E-RUN06-P36-2_carrito_sin_sesion.png) |
| E-RUN06-P36-3 | BD | quesoysabor_inventory.productos {"_id":"mantecoso-anejo"} | [RUN06/P36/E-RUN06-P36-3_bd_stock_mantecoso_despues.txt](RUN06/P36/E-RUN06-P36-3_bd_stock_mantecoso_despues.txt) |
| E-RUN06-P36-4 | BD | Cantidad de documentos en quesoysabor_orders.pedidos antes y después | [RUN06/P36/E-RUN06-P36-4_bd_cantidad_pedidos.txt](RUN06/P36/E-RUN06-P36-4_bd_cantidad_pedidos.txt) |
| E-RUN06-P36-5 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P36/E-RUN06-P36-5_logs.txt](RUN06/P36/E-RUN06-P36-5_logs.txt) |
| E-RUN06-P36-6 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P36/E-RUN06-P36-6_red_navegador.json](RUN06/P36/E-RUN06-P36-6_red_navegador.json) |
| E-RUN06-P37-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b13be0e690d5a49223d5c"} | [RUN06/P37/E-RUN06-P37-1_bd_pedidos_luis.txt](RUN06/P37/E-RUN06-P37-1_bd_pedidos_luis.txt) |
| E-RUN06-P37-2 | UI | Mis pedidos de un cliente recién registrado | [RUN06/P37/E-RUN06-P37-2_mis_pedidos_vacio.png](RUN06/P37/E-RUN06-P37-2_mis_pedidos_vacio.png) |
| E-RUN06-P37-3 | BD | quesoysabor_orders.pedidos {"estado":"LISTO_RETIRO"} | [RUN06/P37/E-RUN06-P37-3_bd_pedidos_listo_retiro.txt](RUN06/P37/E-RUN06-P37-3_bd_pedidos_listo_retiro.txt) |
| E-RUN06-P37-4 | UI | Despacho con el filtro Listos para retiro, sin pedidos | [RUN06/P37/E-RUN06-P37-4_despacho_vacio.png](RUN06/P37/E-RUN06-P37-4_despacho_vacio.png) |
| E-RUN06-P37-5 | BD | quesoysabor_orders.pedidos {"estado":{"$in":["PAGADO","EN_PREPARACION","EN_REPARTO","LISTO_RETIRO","ENTREGADO"]}} | [RUN06/P37/E-RUN06-P37-5_bd_pagados_enero.txt](RUN06/P37/E-RUN06-P37-5_bd_pagados_enero.txt) |
| E-RUN06-P37-6 | UI | Reportes de enero de 2026, sin ventas | [RUN06/P37/E-RUN06-P37-6_reportes_sin_ventas.png](RUN06/P37/E-RUN06-P37-6_reportes_sin_ventas.png) |
| E-RUN06-P37-7 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P37/E-RUN06-P37-7_red_navegador.json](RUN06/P37/E-RUN06-P37-7_red_navegador.json) |
| E-RUN06-P37-8 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P37/E-RUN06-P37-8_logs.txt](RUN06/P37/E-RUN06-P37-8_logs.txt) |
| E-RUN06-P38-1 | BD | quesoysabor_orders.pedidos {"user_id":"6b0b12f128cecd092234b761"} | [RUN06/P38/E-RUN06-P38-1_bd_pedidos_pedro_antes.txt](RUN06/P38/E-RUN06-P38-1_bd_pedidos_pedro_antes.txt) |
| E-RUN06-P38-2 | BD | quesoysabor_inventory.productos {"_id":"manchego-reserva"} | [RUN06/P38/E-RUN06-P38-2_bd_stock_manchego_antes.txt](RUN06/P38/E-RUN06-P38-2_bd_stock_manchego_antes.txt) |
| E-RUN06-P38-3 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b761"} | [RUN06/P38/E-RUN06-P38-3_bd_perfil_pedro_antes.txt](RUN06/P38/E-RUN06-P38-3_bd_perfil_pedro_antes.txt) |
| E-RUN06-P38-4 | UI | Despacho rechazado: perfil sin dirección | [RUN06/P38/E-RUN06-P38-4_despacho_sin_perfil.png](RUN06/P38/E-RUN06-P38-4_despacho_sin_perfil.png) |
| E-RUN06-P38-5 | UI | Perfil de pedro con comuna Maipú | [RUN06/P38/E-RUN06-P38-5_perfil_maipu.png](RUN06/P38/E-RUN06-P38-5_perfil_maipu.png) |
| E-RUN06-P38-6 | UI | Despacho rechazado: comuna fuera del radio | [RUN06/P38/E-RUN06-P38-6_despacho_fuera_radio.png](RUN06/P38/E-RUN06-P38-6_despacho_fuera_radio.png) |
| E-RUN06-P38-7 | BD | quesoysabor_inventory.productos {"_id":"manchego-reserva"} | [RUN06/P38/E-RUN06-P38-7_bd_stock_manchego_tras_rechazos.txt](RUN06/P38/E-RUN06-P38-7_bd_stock_manchego_tras_rechazos.txt) |
| E-RUN06-P38-8 | UI | Pedido con Retiro pagado | [RUN06/P38/E-RUN06-P38-8_retiro_pagado.png](RUN06/P38/E-RUN06-P38-8_retiro_pagado.png) |
| E-RUN06-P38-9 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13ca9c402039a98e9217"}} | [RUN06/P38/E-RUN06-P38-9_bd_pedido_retiro.txt](RUN06/P38/E-RUN06-P38-9_bd_pedido_retiro.txt) |
| E-RUN06-P38-10 | BD | quesoysabor_inventory.productos {"_id":"manchego-reserva"} | [RUN06/P38/E-RUN06-P38-10_bd_stock_manchego_despues.txt](RUN06/P38/E-RUN06-P38-10_bd_stock_manchego_despues.txt) |
| E-RUN06-P38-11 | BD | quesoysabor_clients.clientes {"_id":"6b0b12f128cecd092234b761"} | [RUN06/P38/E-RUN06-P38-11_bd_perfil_pedro_despues.txt](RUN06/P38/E-RUN06-P38-11_bd_perfil_pedro_despues.txt) |
| E-RUN06-P38-12 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P38/E-RUN06-P38-12_logs.txt](RUN06/P38/E-RUN06-P38-12_logs.txt) |
| E-RUN06-P38-13 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P38/E-RUN06-P38-13_red_navegador.json](RUN06/P38/E-RUN06-P38-13_red_navegador.json) |
| E-RUN06-P39-1 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN06/P39/E-RUN06-P39-1_bd_stock_quesillo_inicial.txt](RUN06/P39/E-RUN06-P39-1_bd_stock_quesillo_inicial.txt) |
| E-RUN06-P39-2 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13ce9c402039a98e9218"}} | [RUN06/P39/E-RUN06-P39-2_bd_pedido_precondicion.txt](RUN06/P39/E-RUN06-P39-2_bd_pedido_precondicion.txt) |
| E-RUN06-P39-3 | UI | Mis pedidos con el pedido pagado y el botón Anular | [RUN06/P39/E-RUN06-P39-3_mis_pedidos_pagado.png](RUN06/P39/E-RUN06-P39-3_mis_pedidos_pagado.png) |
| E-RUN06-P39-4 | UI | Pedido anulado en Mis pedidos | [RUN06/P39/E-RUN06-P39-4_pedido_anulado.png](RUN06/P39/E-RUN06-P39-4_pedido_anulado.png) |
| E-RUN06-P39-5 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13ce9c402039a98e9218"}} | [RUN06/P39/E-RUN06-P39-5_bd_pedido.txt](RUN06/P39/E-RUN06-P39-5_bd_pedido.txt) |
| E-RUN06-P39-6 | BD | quesoysabor_inventory.productos {"_id":"quesillo-fresco"} | [RUN06/P39/E-RUN06-P39-6_bd_stock_quesillo_final.txt](RUN06/P39/E-RUN06-P39-6_bd_stock_quesillo_final.txt) |
| E-RUN06-P39-7 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN06/P39/E-RUN06-P39-7_bd_stock_crema_inicial.txt](RUN06/P39/E-RUN06-P39-7_bd_stock_crema_inicial.txt) |
| E-RUN06-P39-8 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13d29c402039a98e9219"}} | [RUN06/P39/E-RUN06-P39-8_bd_pedido_precondicion.txt](RUN06/P39/E-RUN06-P39-8_bd_pedido_precondicion.txt) |
| E-RUN06-P39-9 | UI | Mis pedidos con el pedido pendiente y el botón Anular | [RUN06/P39/E-RUN06-P39-9_mis_pedidos_pendiente.png](RUN06/P39/E-RUN06-P39-9_mis_pedidos_pendiente.png) |
| E-RUN06-P39-10 | UI | Pedido pendiente anulado en Mis pedidos | [RUN06/P39/E-RUN06-P39-10_pedido_anulado.png](RUN06/P39/E-RUN06-P39-10_pedido_anulado.png) |
| E-RUN06-P39-11 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13d29c402039a98e9219"}} | [RUN06/P39/E-RUN06-P39-11_bd_pedido.txt](RUN06/P39/E-RUN06-P39-11_bd_pedido.txt) |
| E-RUN06-P39-12 | BD | quesoysabor_inventory.productos {"_id":"crema-natural"} | [RUN06/P39/E-RUN06-P39-12_bd_stock_crema_final.txt](RUN06/P39/E-RUN06-P39-12_bd_stock_crema_final.txt) |
| E-RUN06-P39-13 | UI | Cola de pedidos pagados en despacho | [RUN06/P39/E-RUN06-P39-13_despacho_pagados.png](RUN06/P39/E-RUN06-P39-13_despacho_pagados.png) |
| E-RUN06-P39-14 | UI | Mensaje de rechazo del salto de estado | [RUN06/P39/E-RUN06-P39-14_salto_rechazado.png](RUN06/P39/E-RUN06-P39-14_salto_rechazado.png) |
| E-RUN06-P39-15 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13d69c402039a98e921a"}} | [RUN06/P39/E-RUN06-P39-15_bd_tras_salto.txt](RUN06/P39/E-RUN06-P39-15_bd_tras_salto.txt) |
| E-RUN06-P39-16 | UI | Pedido avanzado a EN_PREPARACION | [RUN06/P39/E-RUN06-P39-16_avance_en_preparacion.png](RUN06/P39/E-RUN06-P39-16_avance_en_preparacion.png) |
| E-RUN06-P39-17 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13d69c402039a98e921a"}} | [RUN06/P39/E-RUN06-P39-17_bd_en_preparacion.txt](RUN06/P39/E-RUN06-P39-17_bd_en_preparacion.txt) |
| E-RUN06-P39-18 | UI | Pedido avanzado a EN_REPARTO | [RUN06/P39/E-RUN06-P39-18_avance_en_reparto.png](RUN06/P39/E-RUN06-P39-18_avance_en_reparto.png) |
| E-RUN06-P39-19 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13d69c402039a98e921a"}} | [RUN06/P39/E-RUN06-P39-19_bd_en_reparto.txt](RUN06/P39/E-RUN06-P39-19_bd_en_reparto.txt) |
| E-RUN06-P39-20 | UI | Pedido avanzado a ENTREGADO | [RUN06/P39/E-RUN06-P39-20_avance_entregado.png](RUN06/P39/E-RUN06-P39-20_avance_entregado.png) |
| E-RUN06-P39-21 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13d69c402039a98e921a"}} | [RUN06/P39/E-RUN06-P39-21_bd_entregado.txt](RUN06/P39/E-RUN06-P39-21_bd_entregado.txt) |
| E-RUN06-P39-22 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P39/E-RUN06-P39-22_logs.txt](RUN06/P39/E-RUN06-P39-22_logs.txt) |
| E-RUN06-P39-23 | BD | quesoysabor_orders.pedidos {"estado":"PAGADO"} | [RUN06/P39/E-RUN06-P39-23_bd_pagados_orden_llegada.txt](RUN06/P39/E-RUN06-P39-23_bd_pagados_orden_llegada.txt) |
| E-RUN06-P39-24 | UI | Cola de despacho con el filtro Pagados | [RUN06/P39/E-RUN06-P39-24_cola_despacho.png](RUN06/P39/E-RUN06-P39-24_cola_despacho.png) |
| E-RUN06-P39-25 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P39/E-RUN06-P39-25_logs.txt](RUN06/P39/E-RUN06-P39-25_logs.txt) |
| E-RUN06-P39-26 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P39/E-RUN06-P39-26_red_navegador.json](RUN06/P39/E-RUN06-P39-26_red_navegador.json) |
| E-RUN06-P39-27 | RED | Llamadas directas de la suite al gateway, solo para preparar datos o verificar (depuradas) | [RUN06/P39/E-RUN06-P39-27_api_suite.json](RUN06/P39/E-RUN06-P39-27_api_suite.json) |
| E-RUN06-P40-1 | BD | quesoysabor_inventory.productos {"activo":true} | [RUN06/P40/E-RUN06-P40-1_bd_productos_activos.txt](RUN06/P40/E-RUN06-P40-1_bd_productos_activos.txt) |
| E-RUN06-P40-2 | UI | Catálogo como visitante | [RUN06/P40/E-RUN06-P40-2_catalogo.png](RUN06/P40/E-RUN06-P40-2_catalogo.png) |
| E-RUN06-P40-3 | UI | Ofertas como visitante | [RUN06/P40/E-RUN06-P40-3_ofertas.png](RUN06/P40/E-RUN06-P40-3_ofertas.png) |
| E-RUN06-P40-4 | UI | Resultado de buscar «chanco» desde el header | [RUN06/P40/E-RUN06-P40-4_busqueda_chanco.png](RUN06/P40/E-RUN06-P40-4_busqueda_chanco.png) |
| E-RUN06-P40-5 | UI | Destacados de Inicio cargados desde el inventario | [RUN06/P40/E-RUN06-P40-5_destacados_inicio.png](RUN06/P40/E-RUN06-P40-5_destacados_inicio.png) |
| E-RUN06-P40-6 | UI | Formulario de Contacto después de apretar Escribir el correo | [RUN06/P40/E-RUN06-P40-6_contacto_mailto.png](RUN06/P40/E-RUN06-P40-6_contacto_mailto.png) |
| E-RUN06-P40-7 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P40/E-RUN06-P40-7_P01t_bd_stock_chanco_antes.txt](RUN06/P40/E-RUN06-P40-7_P01t_bd_stock_chanco_antes.txt) |
| E-RUN06-P40-8 | UI | Catálogo con 2 Chanco Ahumado en el carro | [RUN06/P40/E-RUN06-P40-8_P01t_catalogo_2_chanco.png](RUN06/P40/E-RUN06-P40-8_P01t_catalogo_2_chanco.png) |
| E-RUN06-P40-9 | UI | Carrito con modalidad Despacho antes de pagar | [RUN06/P40/E-RUN06-P40-9_P01t_carrito_despacho.png](RUN06/P40/E-RUN06-P40-9_P01t_carrito_despacho.png) |
| E-RUN06-P40-10 | UI | Aviso de pedido creado con el total del servidor | [RUN06/P40/E-RUN06-P40-10_P01t_carrito_pedido_creado.png](RUN06/P40/E-RUN06-P40-10_P01t_carrito_pedido_creado.png) |
| E-RUN06-P40-11 | UI | Pasarela simulada con el monto del pedido | [RUN06/P40/E-RUN06-P40-11_P01t_pasarela.png](RUN06/P40/E-RUN06-P40-11_P01t_pasarela.png) |
| E-RUN06-P40-12 | UI | Mis pedidos con el pedido pagado y su boleta | [RUN06/P40/E-RUN06-P40-12_P01t_mis_pedidos_pagado.png](RUN06/P40/E-RUN06-P40-12_P01t_mis_pedidos_pagado.png) |
| E-RUN06-P40-13 | UI | Detalle del pedido (resumenPedido por GraphQL: orders + inventory) | [RUN06/P40/E-RUN06-P40-13_P01t_detalle_pedido.png](RUN06/P40/E-RUN06-P40-13_P01t_detalle_pedido.png) |
| E-RUN06-P40-14 | BD | quesoysabor_orders.pedidos {"_id":{"$oid":"6b0b13e19c402039a98e921b"}} | [RUN06/P40/E-RUN06-P40-14_P01t_bd_pedido.txt](RUN06/P40/E-RUN06-P40-14_P01t_bd_pedido.txt) |
| E-RUN06-P40-15 | BD | quesoysabor_payments.pagos {"order_id":"6b0b13e19c402039a98e921b"} | [RUN06/P40/E-RUN06-P40-15_P01t_bd_pago.txt](RUN06/P40/E-RUN06-P40-15_P01t_bd_pago.txt) |
| E-RUN06-P40-16 | BD | quesoysabor_inventory.productos {"_id":"chanco-ahumado"} | [RUN06/P40/E-RUN06-P40-16_P01t_bd_stock_chanco_despues.txt](RUN06/P40/E-RUN06-P40-16_P01t_bd_stock_chanco_despues.txt) |
| E-RUN06-P40-17 | BD | quesoysabor_notifications.bandeja_salida {"order_id":"6b0b13e19c402039a98e921b"} | [RUN06/P40/E-RUN06-P40-17_P01t_bd_bandeja_salida.txt](RUN06/P40/E-RUN06-P40-17_P01t_bd_bandeja_salida.txt) |
| E-RUN06-P40-18 | CORREO | Correo de boleta 6400e305e8774e59b7a55fc50c9b21d8.eml de mensajeria/enviados | [RUN06/P40/E-RUN06-P40-18_P01t_correo_boleta.eml](RUN06/P40/E-RUN06-P40-18_P01t_correo_boleta.eml) |
| E-RUN06-P40-19 | LOG | Logs de los contenedores filtrados por X-Request-Id de la prueba | [RUN06/P40/E-RUN06-P40-19_logs.txt](RUN06/P40/E-RUN06-P40-19_logs.txt) |
| E-RUN06-P40-20 | RED | Solicitudes del navegador al gateway y a la pasarela (depuradas: sin Authorization, tokens, cookies ni contraseñas) | [RUN06/P40/E-RUN06-P40-20_red_navegador.json](RUN06/P40/E-RUN06-P40-20_red_navegador.json) |

## CARGA01 (fuera de la suite Playwright)

| Evidencia | Ruta |
|---|---|
| E-CARGA01-1 | [CARGA01/E-CARGA01-1_salida_prueba_carga.txt](CARGA01/E-CARGA01-1_salida_prueba_carga.txt) |

## CARGA02 (fuera de la suite Playwright)

| Evidencia | Ruta |
|---|---|
| E-CARGA02-1 | [CARGA02/E-CARGA02-1_salida_prueba_carga.txt](CARGA02/E-CARGA02-1_salida_prueba_carga.txt) |
