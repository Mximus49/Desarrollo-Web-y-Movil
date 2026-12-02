// Pago del carrito: crea el pedido en orders (POST /api/orders), pide el pago (POST /api/payments)
// y lleva al cliente a la pasarela. Los precios y el total los pone el servidor, no el carrito local.
(function () {
  var CLAVE_INTENTO = 'qys_checkout';
  var procesando = false;

  function campo(id) { return document.getElementById(id); }

  // enlace opcional {href, texto} para mandar al usuario a resolver el problema
  function aviso(texto, tipo, enlace) {
    var el = campo('checkout-aviso');
    el.className = 'alert small mt-2 mb-0 alert-' + tipo;
    el.textContent = texto + ' ';
    if (enlace) {
      var a = document.createElement('a');
      a.href = enlace.href;
      a.className = 'alert-link';
      a.textContent = enlace.texto;
      el.appendChild(a);
    }
  }

  var IR_PERFIL = { href: 'perfil.php', texto: 'Completar mi perfil' };

  function modalidad() {
    return document.querySelector('input[name="modalidad"]:checked').value;
  }

  function cambiarModalidad() {
    var retiro = modalidad() === 'RETIRO';
    campo('retiro-info').classList.toggle('d-none', !retiro);
    campo('despacho-info').classList.toggle('d-none', retiro);
  }

  async function cargarDireccion() {
    var info = campo('despacho-info');
    try {
      var perfil = await QYS.api('/api/clients/me');
      if (perfil.direccion && perfil.comuna) {
        info.innerHTML = 'Se despacha a: <strong>' + QYS.escapar(perfil.direccion + ', ' + perfil.comuna) + '</strong>' +
          '<br><span class="text-muted">Despacho solo a Providencia, Ñuñoa, Las Condes y Santiago. <a href="perfil.php">Cambiar</a></span>';
      } else {
        info.innerHTML = 'Para despacho falta tu dirección o comuna. <a href="perfil.php">Completar mi perfil</a> o elige retiro en local.';
      }
    } catch (e) {
      info.textContent = 'No se pudo leer tu dirección: ' + e.message;
    }
  }

  function cuerpoPedido(carro) {
    var cuerpo = {
      items: carro.map(function (i) { return { product_id: i.id, cantidad: i.qty }; }),
      modalidad: modalidad()
    };
    if (cuerpo.modalidad === 'RETIRO') cuerpo.local_retiro = campo('local-retiro').value;
    return cuerpo;
  }

  // Misma clave mientras el pedido sea el mismo: un doble clic o un reintento despues de un corte
  // le devuelve al backend la misma clave y este responde el pedido ya creado en vez de otro.
  function claveIntento(cuerpo) {
    var firma = JSON.stringify(cuerpo);
    var guardado = null;
    try { guardado = JSON.parse(sessionStorage.getItem(CLAVE_INTENTO)); } catch (e) { guardado = null; }
    if (guardado && guardado.firma === firma) return guardado.clave;
    var clave = crypto.randomUUID();
    sessionStorage.setItem(CLAVE_INTENTO, JSON.stringify({ clave: clave, firma: firma }));
    return clave;
  }

  function mensajeError(e) {
    if (e.status === 400) return 'No se pudo crear el pedido: ' + e.message;
    if (e.status === 404 || e.status === 409) {
      return 'Algún producto ya no existe o no tiene stock suficiente. Ajusta el carrito y vuelve a intentar. Detalle: ' + e.message;
    }
    if (e.status === 403) return 'Solo las cuentas de cliente pueden comprar. ' + e.message;
    if (e.status >= 500) {
      return 'El servicio no está disponible en este momento. Intenta de nuevo en unos minutos; reintentar no duplica el pedido. ' + e.message;
    }
    return e.message;
  }

  function liberar() {
    procesando = false;
    var boton = campo('btn-pay');
    boton.textContent = 'Pagar';
    boton.disabled = window.Carrito.leer().length === 0;
  }

  async function pagar() {
    if (procesando) return;
    var carro = window.Carrito.leer();
    if (carro.length === 0) return aviso('Tu carrito está vacío.', 'warning');
    if (carro.length > 30) return aviso('Un pedido puede tener hasta 30 productos distintos.', 'warning');
    if (carro.some(function (i) { return i.qty > 20; })) return aviso('Máximo 20 unidades por producto.', 'warning');
    // Si el perfil no tiene direccion o la comuna esta fuera del radio, decide orders: su 400 se muestra
    // con el codigo de seguimiento y el enlace al perfil (abajo, en el catch)

    var cuerpo = cuerpoPedido(carro);
    var totalLocal = carro.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    var boton = campo('btn-pay');
    procesando = true;
    boton.disabled = true;
    boton.textContent = 'Procesando…';
    campo('checkout-aviso').classList.add('d-none');

    var pedido;
    try {
      pedido = await QYS.api('/api/orders', { method: 'POST', body: cuerpo, headers: { 'Idempotency-Key': claveIntento(cuerpo) } });
    } catch (e) {
      // Un 4xx significa que el backend rechazo el pedido y no creo nada: el proximo intento usa otra clave.
      // Si fue un corte o un 5xx se conserva la clave, por si el pedido alcanzo a crearse.
      if (e.status >= 400 && e.status < 500) sessionStorage.removeItem(CLAVE_INTENTO);
      aviso(mensajeError(e), 'danger', e.status === 400 && cuerpo.modalidad === 'DESPACHO' ? IR_PERFIL : null);
      liberar();
      return;
    }

    sessionStorage.removeItem(CLAVE_INTENTO);
    window.Carrito.vaciar();
    var nota = pedido.total !== totalLocal ? ' Los precios se actualizaron respecto de tu carrito.' : '';
    aviso('Pedido creado. Total confirmado por el servidor: ' + QYS.dinero(pedido.total) + '.' + nota + ' Te llevamos a la pasarela de pago…', 'success');
    boton.disabled = true;

    // Pausa corta para que alcance a leer el total antes de salir de la pagina
    await new Promise(function (r) { setTimeout(r, 1500); });
    try {
      await QYS.irAPagar(pedido.id);
    } catch (e) {
      aviso('Tu pedido quedó creado pero no se pudo iniciar el pago: ' + e.message + ' Puedes pagarlo desde Mis pedidos.', 'warning',
        { href: 'pedidos.php', texto: 'Ir a Mis pedidos' });
      liberar();
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var boton = campo('btn-pay');
    boton.addEventListener('click', pagar);
    document.querySelectorAll('input[name="modalidad"]').forEach(function (r) {
      r.addEventListener('change', cambiarModalidad);
    });

    var usuario = await QYS.listo;
    if (!usuario) {
      boton.classList.add('d-none');
      campo('checkout-login').classList.remove('d-none');
      return;
    }
    if (usuario.roles.indexOf('cliente') === -1) {
      boton.classList.add('d-none');
      aviso('Solo las cuentas de cliente pueden comprar. Entraste con una cuenta del personal.', 'info');
      return;
    }
    campo('checkout-opciones').classList.remove('d-none');
    cambiarModalidad();
    cargarDireccion();
  });
})();
