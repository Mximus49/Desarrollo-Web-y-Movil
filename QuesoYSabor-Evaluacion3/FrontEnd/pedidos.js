// Mis pedidos: la lista y el detalle salen de GraphQL (misPedidos y resumenPedido), que junta
// orders con inventory. Pagar y anular van por REST. Al volver de la pasarela se consulta
// el estado al backend: el navegador nunca da un pedido por pagado.
(function () {
  var LISTA = 'query MisPedidos($limite: Int) { misPedidos(limite: $limite) { id estado modalidad total creado ' +
    'boleta { folio neto iva total } lineas { nombre cantidad subtotal producto { id disponible } } } }';
  var DETALLE = 'query Detalle($id: ID!) { resumenPedido(id: $id) { id estado modalidad total creado ' +
    'boleta { folio neto iva total } lineas { nombre cantidad precioUnitario subtotal ' +
    'producto { id nombre categoria precioFinal disponible } } } }';
  var COLORES = { PENDIENTE_PAGO: 'bg-warning text-dark', PAGADO: 'bg-success', ANULADO: 'bg-secondary', ENTREGADO: 'bg-dark' };
  var pedidos = [];
  var e = QYS.escapar;

  function aviso(id, texto, tipo) {
    var el = document.getElementById(id);
    el.textContent = texto;
    el.className = 'alert alert-' + tipo;
  }

  function avisoIncompleto(id, errores, requestId) {
    var texto = 'Datos incompletos: parte de la información no se pudo cargar (' +
      QYS.mensajes(errores, '; ') + '). Lo que ves puede estar desactualizado o faltar.';
    if (requestId) texto += ' Código de seguimiento: ' + requestId;
    aviso(id, texto, 'warning');
  }

  function insignia(estado) {
    return '<span class="badge ' + (COLORES[estado] || 'bg-info text-dark') + '">' + e(QYS.estado(estado)) + '</span>';
  }

  function modalidad(m) { return m === 'RETIRO' ? 'Retiro en local' : 'Despacho a domicilio'; }

  function textoBoleta(b) {
    if (!b) return '<span class="text-muted">Boleta: se emite cuando el servidor confirma el pago.</span>';
    return 'Boleta folio ' + e(b.folio) + ': neto ' + QYS.dinero(b.neto) + ', IVA ' + QYS.dinero(b.iva) + ', total ' + QYS.dinero(b.total);
  }

  function lineaCorta(l) {
    var nota = '';
    if (!l.producto) nota = ' <span class="text-warning-emphasis">(sin datos del inventario)</span>';
    else if (!l.producto.disponible) nota = ' <span class="text-muted">(hoy sin stock)</span>';
    return '<li>' + e(l.cantidad) + ' x ' + e(l.nombre) + ' - ' + QYS.dinero(l.subtotal) + nota + '</li>';
  }

  function tarjeta(p) {
    var id = e(p.id);
    var acciones = '<button type="button" class="btn btn-outline-secondary btn-sm" data-detalle="' + id + '">Ver detalle</button>';
    if (p.estado === 'PENDIENTE_PAGO') acciones = '<button type="button" class="btn btn-primary btn-sm" data-pagar="' + id + '">Pagar</button>' + acciones;
    if (p.estado === 'PENDIENTE_PAGO' || p.estado === 'PAGADO') {
      acciones += '<button type="button" class="btn btn-outline-danger btn-sm" data-anular="' + id + '">Anular</button>';
    }
    return '<div class="border rounded p-3 mb-3">' +
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">' +
        '<div><strong title="' + id + '">Pedido #' + e(String(p.id).slice(-6)) + '</strong> <span class="small text-muted">' + e(QYS.fecha(p.creado)) + '</span></div>' +
        insignia(p.estado) +
      '</div>' +
      '<div class="small text-muted mb-2">' + modalidad(p.modalidad) + '</div>' +
      '<ul class="small mb-2 ps-3">' + p.lineas.map(lineaCorta).join('') + '</ul>' +
      '<div class="small mb-2">' + textoBoleta(p.boleta) + '</div>' +
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
        '<strong>Total ' + QYS.dinero(p.total) + '</strong>' +
        '<div class="d-flex flex-wrap gap-2">' + acciones + '</div>' +
      '</div></div>';
  }

  async function cargar() {
    var r;
    try {
      r = await QYS.graphql(LISTA, { limite: 20 });
    } catch (err) {
      aviso('pedidos-aviso', 'No se pudieron cargar tus pedidos: ' + err.message, 'danger');
      return;
    }
    if (r.errors) avisoIncompleto('pedidos-aviso', r.errors, r.requestId);
    else document.getElementById('pedidos-aviso').classList.add('d-none');
    pedidos = r.data.misPedidos || [];
    document.getElementById('lista-pedidos').innerHTML = pedidos.map(tarjeta).join('');
    document.getElementById('pedidos-vacio').classList.toggle('d-none', pedidos.length > 0 || !!r.errors);
  }

  // shortcut: consulta hasta 5 veces cada 2 s por si el webhook llega un poco despues; si tarda mas, el usuario recarga
  async function confirmarPago(orderId) {
    for (var intento = 0; intento < 5; intento++) {
      var pedido;
      try {
        pedido = await QYS.api('/api/orders/' + encodeURIComponent(orderId));
      } catch (err) {
        aviso('pago-aviso', 'No se pudo consultar el estado del pago: ' + err.message, 'danger');
        return;
      }
      if (pedido.estado !== 'PENDIENTE_PAGO') {
        if (pedido.estado === 'ANULADO') aviso('pago-aviso', 'El pedido está anulado.', 'secondary');
        else aviso('pago-aviso', 'Pago confirmado por el servidor. El pedido quedó ' + QYS.estado(pedido.estado).toLowerCase() +
          (pedido.boleta ? ' y se emitió la boleta folio ' + pedido.boleta.folio + '.' : '.'), 'success');
        return;
      }
      await new Promise(function (ok) { setTimeout(ok, 2000); });
    }
    aviso('pago-aviso', 'La pasarela aprobó el pago, pero el servidor todavía no lo confirma. Recarga la página en unos momentos y no vuelvas a pagar mientras tanto.', 'warning');
  }

  async function resultadoPasarela() {
    var params = new URLSearchParams(location.search);
    var pago = params.get('pago');
    if (!pago) return false;
    var orderId = params.get('order_id') || '';
    var detalle = params.get('detalle');
    // Se limpia la URL para que al recargar no se repita el aviso
    history.replaceState(null, '', location.pathname);
    var valido = /^[A-Za-z0-9_-]{1,64}$/.test(orderId);

    if (pago === 'APROBADO' && valido) {
      aviso('pago-aviso', 'La pasarela informó el pago como aprobado. Confirmando con el servidor…', 'info');
      await confirmarPago(orderId);
    } else if (pago === 'RECHAZADO') {
      aviso('pago-aviso', 'La pasarela rechazó el pago' + (detalle ? ': ' + detalle : '') + '. El pedido sigue pendiente; puedes intentar pagarlo de nuevo.', 'warning');
    } else {
      aviso('pago-aviso', 'La pasarela informó un error' + (detalle ? ': ' + detalle : '') + '. Revisa el estado de tu pedido antes de volver a pagar.', 'danger');
    }
    return true;
  }

  async function verDetalle(id) {
    var cuerpo = document.getElementById('detalle-cuerpo');
    cuerpo.innerHTML = '<p class="text-muted">Cargando…</p>';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('detalleModal')).show();
    var r;
    try {
      r = await QYS.graphql(DETALLE, { id: id });
    } catch (err) {
      cuerpo.innerHTML = '<div class="alert alert-danger">' + e(err.message) + '</div>';
      return;
    }
    var p = r.data.resumenPedido;
    var html = '';
    if (r.errors) {
      html += '<div class="alert alert-warning">Datos incompletos: ' + e(QYS.mensajes(r.errors, '; ')) +
        '. Algunos campos pueden faltar.' + (r.requestId ? ' Código de seguimiento: ' + e(r.requestId) : '') + '</div>';
    }
    if (!p) {
      cuerpo.innerHTML = html || '<p>No se encontró el pedido.</p>';
      return;
    }
    var filas = p.lineas.map(function (l) {
      var prod = l.producto
        ? e(l.producto.categoria) + ', hoy ' + QYS.dinero(l.producto.precioFinal) + (l.producto.disponible ? '' : ', sin stock')
        : '<span class="text-warning-emphasis">sin datos del inventario</span>';
      return '<tr><td>' + e(l.nombre) + '<div class="small text-muted">' + prod + '</div></td>' +
        '<td class="text-end">' + e(l.cantidad) + '</td><td class="text-end">' + QYS.dinero(l.precioUnitario) + '</td>' +
        '<td class="text-end">' + QYS.dinero(l.subtotal) + '</td></tr>';
    }).join('');
    html += '<p class="mb-2"><strong>Pedido</strong> ' + e(p.id) + '<br>' + e(QYS.fecha(p.creado)) + ' · ' + modalidad(p.modalidad) + ' · ' + insignia(p.estado) + '</p>' +
      '<div class="table-responsive"><table class="table table-sm align-middle">' +
      '<thead><tr><th>Producto</th><th class="text-end">Cant.</th><th class="text-end">Precio</th><th class="text-end">Subtotal</th></tr></thead>' +
      '<tbody>' + filas + '</tbody>' +
      '<tfoot><tr><th colspan="3" class="text-end">Total</th><th class="text-end">' + QYS.dinero(p.total) + '</th></tr></tfoot></table></div>' +
      '<p class="small mb-0">' + textoBoleta(p.boleta) + '</p>';
    cuerpo.innerHTML = html;
  }

  async function anular(id, boton) {
    var motivo = prompt('¿Por qué quieres anular el pedido? (entre 5 y 300 caracteres)');
    if (motivo === null) return;
    motivo = motivo.trim();
    if (motivo.length < 5 || motivo.length > 300) {
      aviso('pedidos-aviso', 'El motivo debe tener entre 5 y 300 caracteres.', 'warning');
      return;
    }
    boton.disabled = true;
    try {
      var p = await QYS.api('/api/orders/' + encodeURIComponent(id) + '/cancel', { method: 'POST', body: { motivo: motivo } });
      await cargar();
      aviso('pedidos-aviso', 'Pedido #' + String(p.id).slice(-6) + ' anulado. Si ya estaba pagado, el reembolso queda pendiente en caja.', 'success');
    } catch (err) {
      aviso('pedidos-aviso', 'No se pudo anular: ' + err.message, err.status === 409 ? 'warning' : 'danger');
      boton.disabled = false;
      if (err.status === 409) cargar();
    }
  }

  async function pagar(id, boton) {
    boton.disabled = true;
    boton.textContent = 'Abriendo pasarela…';
    try {
      await QYS.irAPagar(id);
    } catch (err) {
      aviso('pedidos-aviso', 'No se pudo iniciar el pago: ' + err.message, err.status === 409 ? 'warning' : 'danger');
      boton.disabled = false;
      boton.textContent = 'Pagar';
      if (err.status === 409) cargar();
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var usuario = await QYS.listo;
    if (!usuario) {
      aviso('pedidos-aviso', 'Inicia sesión con tu cuenta de cliente para ver tus pedidos.', 'info');
      return;
    }
    if (usuario.roles.indexOf('cliente') === -1) {
      aviso('pedidos-aviso', 'Esta página es para cuentas de cliente.', 'info');
      return;
    }

    document.getElementById('lista-pedidos').addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.pagar) pagar(b.dataset.pagar, b);
      if (b.dataset.anular) anular(b.dataset.anular, b);
      if (b.dataset.detalle) verDetalle(b.dataset.detalle);
    });

    cargar();
    // Si se volvio de la pasarela, se recarga la lista con el estado que confirmo el backend
    if (await resultadoPasarela()) cargar();
  });
})();
