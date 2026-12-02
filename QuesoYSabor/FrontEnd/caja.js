// Caja: ventas del dia (GET /api/admin/caja) y reenvio de boleta (POST /api/admin/orders/{id}/boleta).
// El dueno puede mirar la caja pero no reenviar boletas, por eso el boton solo aparece a admin y cajero.
(function () {
  var puedeReenviar = false;
  var e = QYS.escapar;

  function aviso(texto, tipo) {
    var el = document.getElementById('caja-aviso');
    el.textContent = texto;
    el.className = 'alert alert-' + tipo;
  }

  function poner(id, texto) { document.getElementById(id).textContent = texto; }

  function fila(v) {
    var anulado = v.estado === 'ANULADO';
    var accion = puedeReenviar
      ? '<td class="text-end"><button type="button" class="btn btn-outline-secondary btn-sm text-nowrap" data-boleta="' + e(v.order_id) + '">Reenviar boleta</button></td>'
      : '';
    return '<tr' + (anulado ? ' class="text-muted"' : '') + '>' +
      '<td>' + e(v.folio) + '</td>' +
      '<td title="' + e(v.order_id) + '">#' + e(String(v.order_id).slice(-6)) + '</td>' +
      '<td>' + e(v.hora) + '</td>' +
      '<td>' + e(QYS.estado(v.estado)) + (anulado ? ' <span class="small">(reembolso pendiente)</span>' : '') + '</td>' +
      '<td class="text-end">' + QYS.dinero(v.total) + '</td>' + accion + '</tr>';
  }

  async function cargar() {
    var fecha = document.getElementById('caja-fecha').value;
    document.getElementById('caja-aviso').classList.add('d-none');
    try {
      var r = await QYS.api('/api/admin/caja?fecha=' + encodeURIComponent(fecha));
      poner('c-caja', r.caja);
      poner('c-operada', 'Operada por ' + r.operada_por + ' · ' + r.fecha);
      poner('c-cantidad', r.cantidad);
      poner('c-total', QYS.dinero(r.total_recaudado));
      poner('c-reembolsos', QYS.dinero(r.reembolsos_pendientes));
      document.getElementById('caja-resumen').classList.remove('d-none');
      document.getElementById('tabla-caja').innerHTML = r.ventas.map(fila).join('');
      document.getElementById('caja-vacio').classList.toggle('d-none', r.ventas.length > 0);
    } catch (err) {
      document.getElementById('caja-resumen').classList.add('d-none');
      document.getElementById('tabla-caja').innerHTML = '';
      aviso(err.message, err.status === 403 ? 'warning' : 'danger');
      if (err.status === 403) QYS.soloAviso('caja-aviso');
    }
  }

  async function reenviar(boton) {
    boton.disabled = true;
    try {
      var r = await QYS.api('/api/admin/orders/' + encodeURIComponent(boton.dataset.boleta) + '/boleta', { method: 'POST' });
      aviso('Boleta folio ' + r.folio + ' reenviada al correo del cliente.', 'success');
    } catch (err) {
      aviso('No se pudo reenviar la boleta: ' + err.message, 'danger');
    }
    boton.disabled = false;
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var usuario = await QYS.listo;
    if (!usuario) {
      aviso('Inicia sesión con una cuenta de caja, administración o dueño.', 'info');
      return;
    }
    puedeReenviar = QYS.tieneRol('admin cajero');
    document.getElementById('col-acciones').classList.toggle('d-none', !puedeReenviar);
    var fecha = document.getElementById('caja-fecha');
    fecha.value = QYS.hoy();
    document.getElementById('caja-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      cargar();
    });
    document.getElementById('tabla-caja').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-boleta]');
      if (b) reenviar(b);
    });
    cargar();
  });
})();
