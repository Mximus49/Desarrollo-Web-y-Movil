// Cliente del API Gateway de Queso & Sabor.
// Todas las llamadas del frontend pasan por aqui: se van al gateway (nunca directo a un backend)
// y llevan el token de sesion en la cabecera Authorization: Bearer <token>.
var QYS = (function () {
  var API_URL = 'https://localhost:8000';
  var PASARELA_URL = 'https://localhost:8400/pagar';
  var VOLVER_URL = 'http://localhost:8080/pedidos.php';
  var CLAVE_TOKEN = 'qys_token';
  var MSG_EXPIRADA = 'Tu sesión expiró, vuelve a iniciar sesión.';
  // Rutas donde un 401 no significa sesion vencida
  var SIN_AVISO_401 = ['/api/auth/login', '/api/auth/logout'];
  var usuario = null;
  var publico = {};

  function token() {
    return sessionStorage.getItem(CLAVE_TOKEN) || localStorage.getItem(CLAVE_TOKEN);
  }

  function guardarToken(valor, recordar) {
    borrarToken();
    (recordar ? localStorage : sessionStorage).setItem(CLAVE_TOKEN, valor);
  }

  function borrarToken() {
    sessionStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_TOKEN);
  }

  // Convierte la respuesta de error del backend en un texto legible
  function textoError(cuerpo, status) {
    if (cuerpo && Array.isArray(cuerpo.errors)) return mensajesGraphql(cuerpo.errors);
    var detalle = cuerpo && cuerpo.detail;
    if (Array.isArray(detalle)) {
      return detalle.map(function (e) {
        var campo = e.loc ? e.loc[e.loc.length - 1] + ': ' : '';
        return campo + e.msg;
      }).join('. ');
    }
    return detalle || ('Error ' + status);
  }

  // GraphQL repite el mismo error por cada campo afectado (por ejemplo una vez por linea del pedido):
  // cada mensaje distinto se muestra una sola vez
  function mensajesGraphql(errores, separador) {
    return errores.map(function (e) { return e.message; })
      .filter(function (m, i, todos) { return todos.indexOf(m) === i; })
      .join(separador || '. ');
  }

  // El token ya no sirve: se borra, se repinta el header y se pide entrar de nuevo
  function sesionExpirada() {
    borrarToken();
    usuario = null;
    pintarSesion();
    avisoError('login-error', MSG_EXPIRADA);
    var modal = document.getElementById('loginModal');
    if (modal && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modal).show();
  }

  // opciones: method, body (se manda como JSON), headers extra y texto (true para leer HTML u otro texto)
  async function api(ruta, opciones) {
    opciones = opciones || {};
    var headers = Object.assign({}, opciones.headers);
    if (opciones.body !== undefined) headers['Content-Type'] = 'application/json';
    var t = token();
    if (t) headers['Authorization'] = 'Bearer ' + t;

    var respuesta;
    try {
      respuesta = await fetch(API_URL + ruta, {
        method: opciones.method || 'GET',
        headers: headers,
        body: opciones.body !== undefined ? JSON.stringify(opciones.body) : undefined
      });
    } catch (e) {
      throw new Error('No se pudo conectar con el API Gateway (' + API_URL + '). Revise que el módulo esté levantado y que el certificado sea de confianza.');
    }
    var requestId = respuesta.headers.get('X-Request-Id');
    var texto = await respuesta.text();
    if (!respuesta.ok) {
      var cuerpo = null;
      try { cuerpo = JSON.parse(texto); } catch (e) { cuerpo = null; }
      var vencida = respuesta.status === 401 && t && SIN_AVISO_401.indexOf(ruta) === -1;
      var mensaje = vencida ? MSG_EXPIRADA : textoError(cuerpo, respuesta.status);
      // El codigo permite buscar la misma solicitud en los logs del gateway y de los servicios
      if (requestId) mensaje += ' Código de seguimiento: ' + requestId;
      var error = new Error(mensaje);
      error.status = respuesta.status;
      error.requestId = requestId;
      error.cuerpo = cuerpo;
      if (vencida) sesionExpirada();
      throw error;
    }
    publico.ultimoRequestId = requestId;
    if (opciones.texto) return texto;
    return texto ? JSON.parse(texto) : null;
  }

  // Devuelve {data, errors}. Si no vino nada de data lanza error; si vino data con errors
  // (error parcial) la pagina debe avisar que los datos estan incompletos.
  async function graphql(query, variables) {
    var r = await api('/api/graphql', { method: 'POST', body: { query: query, variables: variables || {} } });
    if (!r || !r.data) {
      var e = new Error(r && r.errors ? mensajesGraphql(r.errors) : 'Respuesta vacía de GraphQL');
      if (publico.ultimoRequestId) e.message += ' Código de seguimiento: ' + publico.ultimoRequestId;
      throw e;
    }
    return { data: r.data, errors: r.errors || null, requestId: publico.ultimoRequestId };
  }

  // Pide (o reutiliza) el pago del pedido y manda el navegador a la pasarela.
  // El pedido no se marca pagado aqui: lo confirma el backend por webhook.
  async function irAPagar(orderId) {
    var pago = await api('/api/payments', { method: 'POST', body: { order_id: orderId } });
    location.href = PASARELA_URL +
      '?payment_id=' + encodeURIComponent(pago.payment_id) +
      '&monto=' + encodeURIComponent(pago.monto) +
      '&order_id=' + encodeURIComponent(pago.order_id) +
      '&volver=' + encodeURIComponent(VOLVER_URL);
  }

  var ESTADOS = {
    PENDIENTE_PAGO: 'Pendiente de pago', PAGADO: 'Pagado', EN_PREPARACION: 'En preparación',
    EN_REPARTO: 'En reparto', LISTO_RETIRO: 'Listo para retiro', ENTREGADO: 'Entregado', ANULADO: 'Anulado'
  };

  function estado(e) { return ESTADOS[e] || e; }

  // Mongo devuelve las fechas UTC sin zona; sin la Z el navegador las tomaria como hora local
  function fecha(iso) {
    if (!iso) return '';
    var s = String(iso);
    if (!/([zZ]|[+-]\d\d:\d\d)$/.test(s)) s += 'Z';
    var d = new Date(s);
    return isNaN(d) ? String(iso) : d.toLocaleString('es-CL');
  }

  // Fecha local en formato YYYY-MM-DD, para los input type=date
  function hoy() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function escapar(texto) {
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function dinero(n) {
    return '$' + Number(n).toLocaleString('es-CL');
  }

  function mostrar(el, visible) {
    if (!el) return;
    el.classList.toggle('d-none', !visible);
    el.classList.toggle('d-flex', visible);
  }

  // Muestra en el header quien inicio sesion y deja ver solo las pestanas de su rol
  function pintarSesion() {
    mostrar(document.getElementById('auth-invitado'), !usuario);
    mostrar(document.getElementById('auth-usuario'), !!usuario);
    var saludo = document.getElementById('saludo');
    if (saludo) saludo.textContent = usuario ? 'Hola, ' + usuario.nombre : '';
    // data-rol acepta varios roles separados por espacio, basta con tener uno
    document.querySelectorAll('[data-rol]').forEach(function (li) {
      li.classList.toggle('d-none', !tieneRol(li.getAttribute('data-rol').split(/\s+/)));
    });
  }

  function tieneRol(roles) {
    return !!usuario && roles.some(function (r) { return usuario.roles.indexOf(r) !== -1; });
  }

  // Pregunta al gateway quien es el dueno del token guardado
  async function cargarSesion() {
    if (!token()) {
      usuario = null;
    } else {
      try {
        usuario = await api('/api/auth/me');
      } catch (e) {
        usuario = null;  // si fue 401, api() ya borro el token y aviso
      }
    }
    pintarSesion();
    return usuario;
  }

  // Cuando el gateway niega la pagina (403) se deja en <main> solo el titulo y el aviso,
  // sin formularios ni tablas vacias que sugieran que se puede operar
  function soloAviso(idAviso) {
    var aviso = document.getElementById(idAviso);
    var main = aviso && aviso.closest('main');
    if (!main) return;
    Array.prototype.forEach.call(main.children, function (el) {
      if (el !== aviso && !el.querySelector('h1')) el.classList.add('d-none');
    });
  }

  function avisoError(id, mensaje) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = mensaje || '';
    el.classList.toggle('d-none', !mensaje);
  }

  function cerrarModal(id) {
    var el = document.getElementById(id);
    if (el && window.bootstrap) bootstrap.Modal.getOrCreateInstance(el).hide();
  }

  async function iniciarSesion(email, password, recordar) {
    var datos = await api('/api/auth/login', { method: 'POST', body: { email: email, password: password } });
    guardarToken(datos.access_token, recordar);
    return cargarSesion();
  }

  function conectarFormularios() {
    var login = document.getElementById('login-form');
    if (login) {
      login.addEventListener('submit', async function (e) {
        e.preventDefault();
        avisoError('login-error', '');
        try {
          await iniciarSesion(
            document.getElementById('login-email').value.trim(),
            document.getElementById('login-password').value,
            document.getElementById('recordarme').checked
          );
          login.reset();
          cerrarModal('loginModal');
          if (document.body.hasAttribute('data-requiere-sesion')) location.reload();
        } catch (err) {
          avisoError('login-error', err.message);
        }
      });
    }

    var registro = document.getElementById('register-form');
    if (registro) {
      registro.addEventListener('submit', async function (e) {
        e.preventDefault();
        avisoError('register-error', '');
        var email = document.getElementById('reg-email').value.trim();
        var password = document.getElementById('reg-password').value;
        if (password !== document.getElementById('reg-password2').value) {
          avisoError('register-error', 'Las contraseñas no coinciden.');
          return;
        }
        try {
          await api('/api/auth/register', {
            method: 'POST',
            body: { email: email, nombre: document.getElementById('reg-nombre').value.trim(), password: password }
          });
          // La cuenta ya existe: se inicia sesion con los mismos datos
          await iniciarSesion(email, password, false);
          registro.reset();
          cerrarModal('RegisterModal');
        } catch (err) {
          avisoError('register-error', err.message);
        }
      });
    }

    var salir = document.getElementById('btn-logout');
    if (salir) {
      salir.addEventListener('click', async function () {
        try { await api('/api/auth/logout', { method: 'POST' }); } catch (e) { /* el token ya no servia */ }
        borrarToken();
        usuario = null;
        pintarSesion();
        if (document.body.hasAttribute('data-requiere-sesion')) location.reload();
      });
    }
  }

  // Promesa que resuelve con el usuario (o null) apenas se revisa la sesion al cargar la pagina
  var listo = new Promise(function (resolver) {
    document.addEventListener('DOMContentLoaded', function () {
      conectarFormularios();
      cargarSesion().then(resolver);
    });
  });

  return Object.assign(publico, {
    api: api,
    graphql: graphql,
    irAPagar: irAPagar,
    listo: listo,
    escapar: escapar,
    dinero: dinero,
    estado: estado,
    fecha: fecha,
    hoy: hoy,
    mensajes: mensajesGraphql,
    soloAviso: soloAviso,
    tieneRol: function (roles) { return tieneRol(roles.split(/\s+/)); },
    ultimoRequestId: null,
    usuario: function () { return usuario; }
  });
})();
