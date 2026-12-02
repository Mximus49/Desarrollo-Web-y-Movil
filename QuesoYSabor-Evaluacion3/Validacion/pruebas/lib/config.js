// Datos fijos del entorno de prueba y de las fichas del plan (Validacion/PLAN.md, protocolo v1.0).
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..', '..');
const BACKEND = path.join(RAIZ, 'BackEnd');

const RUN_ID = process.env.RUN_ID || 'RUN-SIN-ID';
// Las corridas de desarrollo de la suite van a otra carpeta para no mezclarse con las ejecuciones del protocolo
const EVIDENCIAS = process.env.EVIDENCIAS_DIR || path.join(RAIZ, 'Validacion', 'evidencias');

const FRONTEND = 'http://localhost:8080';
const GATEWAY = 'https://localhost:8000';
const PASARELA = 'https://localhost:8400';
const ENVIADOS = path.join(BACKEND, 'mensajeria', 'enviados');

const ESCRITORIO = { width: 1366, height: 768 };
const MOVIL = { width: 390, height: 844 };
const TABLET = { width: 768, height: 1024 };

// Cuentas ficticias de datos_prueba.py. Las contrasenas se depuran de toda evidencia (ver depurar.js).
const CUENTAS = {
  ana: { email: 'ana@quesoysabor.cl', password: 'Ana12345', nombre: 'Ana Rojas' },
  pedro: { email: 'pedro@quesoysabor.cl', password: 'Pedro12345', nombre: 'Pedro Soto' },
  admin: { email: 'admin@quesoysabor.cl', password: 'Admin12345', nombre: 'Administrador' },
  despacho: { email: 'despacho@quesoysabor.cl', password: 'Despacho12345', nombre: 'Encargado Despacho' },
  cajero: { email: 'cajero@quesoysabor.cl', password: 'Cajero12345', nombre: 'Cajero Virtual' },
  dueno: { email: 'dueno@quesoysabor.cl', password: 'Dueno12345', nombre: 'Dueno Queso y Sabor' }
};

// Cuentas que crean las pruebas P17, P19, P20 y P37 (tambien ficticias)
const NUEVAS = {
  camila: { email: 'camila@correo.cl', password: 'Camila12345', nombre: 'Camila Prueba' },
  noexiste: { email: 'noexiste@correo.cl', password: 'Noexiste12345', nombre: 'No Existe' },
  despacho2: { email: 'despacho2@quesoysabor.cl', password: 'Despacho2Prueba', nombre: 'Despacho Temporal' },
  marta: { email: 'marta@correo.cl', password: 'Marta12345', nombre: 'Marta Local' },
  luis: { email: 'luis@correo.cl', password: 'Luis123456', nombre: 'Luis Nuevo' }
};

const CONTENEDORES = ['qys-gateway', 'qys-auth', 'qys-clients', 'qys-inventory', 'qys-orders', 'qys-payments',
  'qys-analytics', 'qys-graphql', 'qys-notifications', 'qys-mensajeria', 'qys-pasarela'];

// Resumen de cada ficha del plan: flujo, criterio, escenario y resultado esperado tal como estan en PLAN.md
const FICHAS = {
  P01: { flujo: 'F05, F06, F07, F08 (RC1)', ca: ['CA05', 'CA06', 'CA07', 'CA08'], escenario: 'Éxito: compra completa',
    esperado: 'Pedido PAGADO con total 8.780 y boleta; stock de chanco-ahumado 35 a 33; pago APROBADO; correo de boleta' },
  P02: { flujo: 'F05 (RC1)', ca: ['CA05'], escenario: 'Rechazo: más que el stock',
    esperado: '409 "Sin stock suficiente", mensaje en pantalla, sin pedido nuevo y stock sin cambio' },
  P03: { flujo: 'F05 (RC1)', ca: ['CA05'], escenario: 'Límite: reintento con la misma Idempotency-Key',
    esperado: 'El mismo id de pedido las dos veces; stock descontado una sola vez' },
  P04: { flujo: 'F06 (RC1)', ca: ['CA06'], escenario: 'Rechazo en la pasarela',
    esperado: 'Pedido sigue PENDIENTE_PAGO, pago RECHAZADO, la interfaz lo informa' },
  P05: { flujo: 'F06 (RC1)', ca: ['CA06'], escenario: 'Límite: aviso duplicado',
    esperado: 'Primer aviso procesado, segundo marcado duplicado; un solo folio de boleta' },
  P06: { flujo: 'F06 (RC1)', ca: ['CA06'], escenario: 'Rechazo: monto alterado',
    esperado: 'Vuelve con pago=ERROR; pedido sigue PENDIENTE_PAGO' },
  P07: { flujo: 'F09 (RC2)', ca: ['CA09'], escenario: 'Éxito: anular pedido pagado',
    esperado: 'Pedido ANULADO con motivo y reembolso pendiente; stock devuelto' },
  P08: { flujo: 'F09 (RC2)', ca: ['CA09'], escenario: 'Rechazo: anular en preparación',
    esperado: '409 y mensaje; pedido sin cambio' },
  P09: { flujo: 'F10 (RC2)', ca: ['CA10'], escenario: 'Éxito y rechazo: avance de despacho',
    esperado: 'El salto responde 409; el avance llega a ENTREGADO en orden' },
  P10: { flujo: 'F04 (RC3)', ca: ['CA04'], escenario: 'Éxito y persistencia del perfil',
    esperado: 'Los datos nuevos aparecen tras recargar y en la sesión nueva, iguales a la base' },
  P11: { flujo: 'F04 (RC3)', ca: ['CA04'], escenario: 'Rechazo: RUT inválido',
    esperado: '422 RUT inválido; base sin cambio' },
  P12: { flujo: 'F17 (RC3)', ca: ['CA17'], escenario: 'Rol sin permiso',
    esperado: '403 en las llamadas, mensaje en pantalla, log del gateway "no se enruta" y nada en inventory' },
  P13: { flujo: 'F17, F08 (RC3)', ca: ['CA17'], escenario: 'Recurso ajeno',
    esperado: '404 / "Pedido no encontrado" sin datos' },
  P14: { flujo: 'F03, F17 (RC3)', ca: ['CA03', 'CA17'], escenario: 'Sesión revocada',
    esperado: '401, aviso de sesión expirada, modal de login; base sin cambio' },
  P15: { flujo: 'F17 (RC3)', ca: ['CA17'], escenario: 'Acceso directo al backend',
    esperado: '403 de inventory y línea de rechazo en su log' },
  P16: { flujo: 'F01', ca: ['CA01'], escenario: 'Lectura de catálogo y ofertas',
    esperado: '8 productos y 4 ofertas iguales a la base; Especiado agotado. Desde v1.2: la búsqueda pide /api/products?q=chanco y muestra solo Chanco Ahumado; Destacados muestra 3 productos en oferta del inventario; Contacto arma un correo (mailto) y aclara que no se envía nada al servidor' },
  P17: { flujo: 'F02', ca: ['CA02'], escenario: 'Éxito y rechazo de registro',
    esperado: 'Primera cuenta creada con hash; segunda rechazada 422' },
  P18: { flujo: 'F14', ca: ['CA14'], escenario: 'Cambio persistente de stock',
    esperado: 'Catálogo lo muestra disponible; base con stock 10' },
  P19: { flujo: 'F15', ca: ['CA15'], escenario: 'Éxito y revocación de personal',
    esperado: 'Entra con su rol; tras desactivar su token deja de servir y el login responde 403' },
  P20: { flujo: 'F16', ca: ['CA16'], escenario: 'Registro de cliente en el local',
    esperado: 'Aparece con RUT enmascarado y puede iniciar sesión' },
  P21: { flujo: 'F12, F07', ca: ['CA12', 'CA07'], escenario: 'Caja del día y reenvío de boleta',
    esperado: 'Venta con folio y total; nuevo correo' },
  P22: { flujo: 'F13', ca: ['CA13'], escenario: 'Reportes: lectura y rechazo',
    esperado: 'Totales iguales a los pedidos pagados; error 400 visible' },
  P23: { flujo: 'F08', ca: ['CA08'], escenario: 'GraphQL: límites y campos',
    esperado: 'Ambas rechazadas con error; datos permitidos sí llegan' },
  P24: { flujo: 'F18', ca: ['CA18'], escenario: 'Fallo y recuperación de inventory',
    esperado: 'Mensaje de inventario no disponible; Mis pedidos con aviso de datos incompletos; tras levantar, todo normal' },
  P25: { flujo: 'F11', ca: ['CA11'], escenario: 'Imprimir órdenes',
    esperado: 'Documento con los pedidos en orden de llegada' },
  P26: { flujo: 'Responsivo (RC1, RC3)', ca: ['CA05', 'CA04', 'CA17'], escenario: 'P01, P10 y P12 en móvil 390x844 emulado',
    esperado: 'Mismo resultado que en escritorio' },
  // Fichas agregadas en el protocolo v1.1
  P27: { flujo: 'F03 (RC3)', ca: ['CA03'], escenario: 'Rechazo: credenciales incorrectas',
    esperado: '401 en ambos casos con el mismo mensaje "Credenciales incorrectas", que no revela si el correo existe; el header sigue sin sesión' },
  P28: { flujo: 'F09 (RC2)', ca: ['CA09'], escenario: 'Éxito: anular pedido pendiente',
    esperado: 'Pedido ANULADO con su motivo y sin reembolso pendiente; stock devuelto al valor anterior al pedido' },
  P29: { flujo: 'F10 (RC2)', ca: ['CA10'], escenario: 'Lectura: cola de despacho en orden de llegada',
    esperado: 'Las tarjetas aparecen del pedido más antiguo al más nuevo, en el mismo orden que la base ordenada por fecha de creación' },
  P30: { flujo: 'F14', ca: ['CA14'], escenario: 'Cambio persistente de precio',
    esperado: 'Catálogo público muestra $4.190; base con precio 4190' },
  P31: { flujo: 'F18, F05 (RC1)', ca: ['CA18', 'CA05'], escenario: 'Fallo y recuperación de orders',
    esperado: 'Con orders detenido: mensaje comprensible, sin pedido nuevo y sin descuento de stock. Tras levantarlo: la compra termina con el pedido PAGADO y el stock baja una sola vez' },
  P32: { flujo: 'F18, F08', ca: ['CA18', 'CA08'], escenario: 'Fallo y recuperación de GraphQL',
    esperado: 'Mensaje comprensible sin pedidos falsos; tras levantarlo, la lista vuelve sin avisos' },
  P33: { flujo: 'F18, F01', ca: ['CA18', 'CA01'], escenario: 'Respuesta demorada controlada de inventory',
    esperado: 'El gateway corta por tiempo y la interfaz informa que el inventario no está disponible, sin productos falsos; se registra el tiempo de corte observado. Tras reanudar, el catálogo vuelve a mostrar los productos' },
  // Fichas agregadas en el protocolo v1.2
  P34: { flujo: 'F13, F18', ca: ['CA13', 'CA18'], escenario: 'Fallo y recuperación de analítica',
    esperado: 'Reportes muestra un mensaje comprensible con código de seguimiento en vez de totales; el panel GraphQL avisa datos incompletos y marca el histórico como no disponible mientras el bajo stock sí se muestra; tras levantarla, totales y panel sin avisos' },
  P35: { flujo: 'F17', ca: ['CA20'], escenario: 'Aislamiento de secretos',
    esperado: 'payments 200; orders e inventory 403; el gateway registra la lectura de sus claves desde Vault, sin valores. Se guardan solo códigos HTTP y nombres de ruta' },
  P36: { flujo: 'F05, F17', ca: ['CA17', 'CA05'], escenario: 'Compra sin sesión',
    esperado: 'El carrito no muestra Pagar sino un botón para iniciar sesión; la API responde 401; no se crea pedido ni cambia el stock' },
  P37: { flujo: 'F08, F10, F13', ca: ['CA08', 'CA10', 'CA13'], escenario: 'Estados vacíos',
    esperado: 'Mis pedidos muestra que no hay pedidos; Despacho muestra "No hay pedidos en este estado."; Reportes muestra 0 pedidos, $0 y "Sin ventas en el rango."' },
  P38: { flujo: 'F05, F04', ca: ['CA19'], escenario: 'Radio de despacho',
    esperado: 'Primero 400 "Complete su direccion y comuna..." con enlace al perfil; luego 400 "La comuna esta fuera del radio de despacho" con enlace; en ambos casos sin pedido ni descuento de stock; con Retiro el pedido se crea y queda PAGADO' },
  P39: { flujo: 'Responsivo, F09, F10 (RC2)', ca: ['CA09', 'CA10'], escenario: 'RC2 en móvil 390x844 emulado (P07, P28, P09 y P29)',
    esperado: 'Mismo resultado que en escritorio' },
  P40: { flujo: 'Responsivo, F01, F05, F06', ca: ['CA01', 'CA05', 'CA06'], escenario: 'Tablet 768x1024 emulado (P16 y P01)',
    esperado: 'Mismo resultado que en escritorio (en P01 el stock baja exactamente lo comprado)' }
};

module.exports = { RAIZ, BACKEND, RUN_ID, EVIDENCIAS, FRONTEND, GATEWAY, PASARELA, ENVIADOS, ESCRITORIO, MOVIL, TABLET,
  CUENTAS, NUEVAS, CONTENEDORES, FICHAS };
