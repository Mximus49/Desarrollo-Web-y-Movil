// Despacho: lista los pedidos por estado (GET /api/admin/orders) y los avanza de a un paso
// (PATCH /api/admin/orders/{id}/estado). El backend valida la transicion; esta tabla solo arma el boton.
(function () {
  var SIGUIENTE = {
    DESPACHO: { PAGADO: 'EN_PREPARACION', EN_PREPARACION: 'EN_REPARTO', EN_REPARTO: 'ENTREGADO' },
    RETIRO: { PAGADO: 'EN_PREPARACION', EN_PREPARACION: 'LISTO_RETIRO', LISTO_RETIRO: 'ENTREGADO' }
  };
  var IMPRIMIBLES = ['PAGADO', 'EN_PREPARACION'];
  var estadoActual = 'PAGADO';
  var e = QYS.escapar;

  function aviso(texto, tipo) {
    var el = document.getElementById('despacho-aviso');
    el.textContent = texto;
    el.className = 'alert alert-' + tipo;
  }

  function tarjeta(p) {
    var cliente = p.cliente || {};
    var destino = p.modalidad === 'RETIRO'
      ? 'Retiro en ' + e(p.local_retiro || '-')
      : 'Despacho a ' + e(p.direccion_entrega || '-');
    var sig = (SIGUIENTE[p.modalidad] || {})[p.estado];
    var boton = sig
      ? '<button type="button" class="btn btn-primary btn-sm w-100" data-avanzar="' + e(p.id) + '" data-estado="' + e(sig) + '">Avanzar a ' + e(QYS.estado(sig)) + '</button>'
      : '';
    var items = (p.items || []).map(function (i) {
      return '<li>' + e(i.cantidad) + ' x ' + e(i.nombre) + '</li>';
    }).join('');
    return '<div class="col-12 col-md-6 col-xl-4"><div class="border rounded p-3 h-100 d-flex flex-column">' +
      '<div class="d-flex justify-content-between gap-2 mb-1">' +
        '<strong title="' + e(p.id) + '">#' + e(String(p.id).slice(-6)) + '</strong>' +
        '<span class="badge bg-secondary">' + (p.modalidad === 'RETIRO' ? 'Retiro' : 'Despacho') + '</span>' +
      '</div>' +
      '<div class="small text-muted mb-2">' + e(QYS.fecha(p.creado)) + '</div>' +
      '<div class="small mb-1">' + destino + '</div>' +
      '<div class="small mb-2">Cliente: ' + e(cliente.nombre || '-') + (cliente.telefono ? ' · ' + e(cliente.telefono) : '') + '</div>' +
      '<ul class="small ps-3 mb-2">' + items + '</ul>' +
      '<div class="small mb-3">Total ' + QYS.dinero(p.total) + '</div>' +
      '<div class="mt-auto">' + boton + '</div>' +
      '</div></div>';
  }

  async function cargar() {
    document.querySelectorAll('#filtro-estado [data-estado]').forEach(function (b) {
      var activo = b.dataset.estado === estadoActual;
      b.classList.toggle('btn-secondary', activo);
      b.classList.toggle('btn-outline-secondary', !activo);
      b.setAttribute('aria-pressed', activo);
    });
    var imprimir = document.getElementById('btn-imprimir');
    imprimir.disabled = IMPRIMIBLES.indexOf(estadoActual) === -1;
    imprimir.title = imprimir.disabled ? 'Solo se imprimen pedidos pagados o en preparación' : '';

    var lista = document.getElementById('lista-despacho');
    try {
      var pedidos = await QYS.api('/api/admin/orders?estado=' + encodeURIComponent(estadoActual));
      lista.innerHTML = pedidos.map(tarjeta).join('');
      document.getElementById('despacho-vacio').classList.toggle('d-none', pedidos.length > 0);
    } catch (err) {
      lista.innerHTML = '';
      aviso(err.message, err.status === 403 ? 'warning' : 'danger');
      if (err.status === 403) QYS.soloAviso('despacho-aviso');
    }
  }

  async function avanzar(boton) {
    boton.disabled = true;
    try {
      await QYS.api('/api/admin/orders/' + encodeURIComponent(boton.dataset.avanzar) + '/estado', {
        method: 'PATCH', body: { estado: boton.dataset.estado }
      });
      aviso('Pedido #' + boton.dataset.avanzar.slice(-6) + ' pasó a ' + QYS.estado(boton.dataset.estado).toLowerCase() + '.', 'success');
    } catch (err) {
      // 409: otro usuario ya lo movio; se recarga para mostrar el estado real
      aviso('No se pudo cambiar el estado: ' + err.message, err.status === 409 ? 'warning' : 'danger');
    }
    cargar();
  }

  // El HTML de impresion viene del backend con el token, por eso se abre como Blob y no con un enlace directo
  async function imprimir() {
    // La ventana se abre antes del await para que el navegador no la bloquee como popup
    var ventana = window.open('', '_blank');
    try {
      var html = await QYS.api('/api/admin/orders/imprimir?estado=' + encodeURIComponent(estadoActual), { texto: true });
      var url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      if (ventana) {
        ventana.location.href = url;
      } else {
        aviso('El navegador bloqueó la ventana nueva. ', 'warning');
        var a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.className = 'alert-link';
        a.textContent = 'Abrir órdenes para imprimir';
        document.getElementById('despacho-aviso').appendChild(a);
      }
    } catch (err) {
      if (ventana) ventana.close();
      aviso('No se pudieron generar las órdenes: ' + err.message, 'danger');
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var usuario = await QYS.listo;
    if (!usuario) {
      aviso('Inicia sesión con una cuenta de despacho o administración.', 'info');
      return;
    }
    document.getElementById('filtro-estado').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-estado]');
      if (!b) return;
      estadoActual = b.dataset.estado;
      document.getElementById('despacho-aviso').classList.add('d-none');
      cargar();
    });
    document.getElementById('lista-despacho').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-avanzar]');
      if (b) avanzar(b);
    });
    document.getElementById('btn-imprimir').addEventListener('click', imprimir);
    cargar();
  });
})();
