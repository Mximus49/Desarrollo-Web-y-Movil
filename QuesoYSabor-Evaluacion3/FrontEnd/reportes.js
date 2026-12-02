// Reportes: ventas por rango (GET /api/analytics/ventas) y panel GraphQL (panelAdmin) con
// ventas historicas y productos con poco stock. Si GraphQL trae errores junto con datos se avisa
// que el panel esta incompleto en vez de mostrarlo como si estuviera todo.
(function () {
  var PANEL = 'query Panel($limite: Int) { panelAdmin { ventas { pedidosPagados totalVendido ticketPromedio } ' +
    'productosBajoStock(limite: $limite) { id nombre categoria stock disponible } } }';
  var e = QYS.escapar;

  function aviso(id, texto, tipo) {
    var el = document.getElementById(id);
    el.textContent = texto;
    el.className = 'alert alert-' + tipo;
  }

  function ocultar(id) { document.getElementById(id).classList.add('d-none'); }
  function poner(id, texto) { document.getElementById(id).textContent = texto; }
  function filaVacia(columnas, texto) { return '<tr><td colspan="' + columnas + '" class="text-muted">' + texto + '</td></tr>'; }

  async function cargarVentas() {
    var desde = document.getElementById('r-desde').value;
    var hasta = document.getElementById('r-hasta').value;
    ocultar('reporte-aviso');
    // El rango lo valida analytics: su 400 llega a la pantalla con el codigo de seguimiento
    var params = [];
    if (desde) params.push('desde=' + encodeURIComponent(desde));
    if (hasta) params.push('hasta=' + encodeURIComponent(hasta));
    var r;
    try {
      r = await QYS.api('/api/analytics/ventas' + (params.length ? '?' + params.join('&') : ''));
    } catch (err) {
      aviso('reporte-aviso', err.message, err.status === 403 ? 'warning' : 'danger');
      if (err.status === 403) QYS.soloAviso('reporte-aviso');
      return;
    }
    poner('r-pedidos', r.pedidos_pagados);
    poner('r-total', QYS.dinero(r.total_vendido));
    poner('r-ticket', QYS.dinero(r.ticket_promedio));

    var maximo = Math.max.apply(null, r.ventas_por_dia.map(function (d) { return d.total; }).concat([1]));
    document.getElementById('tabla-dias').innerHTML = r.ventas_por_dia.length
      ? r.ventas_por_dia.map(function (d) {
        var ancho = Math.round(d.total / maximo * 100);
        return '<tr><td>' + e(d.fecha) + '</td><td class="text-end">' + QYS.dinero(d.total) + '</td>' +
          '<td><div class="rounded" style="height:10px;background:var(--gold);width:' + ancho + '%"></div></td></tr>';
      }).join('')
      : filaVacia(3, 'Sin ventas en el rango.');

    document.getElementById('tabla-top').innerHTML = r.productos_mas_vendidos.length
      ? r.productos_mas_vendidos.map(function (p) {
        return '<tr><td>' + e(p.nombre) + '</td><td class="text-end">' + e(p.unidades) + '</td><td class="text-end">' + QYS.dinero(p.monto) + '</td></tr>';
      }).join('')
      : filaVacia(3, 'Sin ventas en el rango.');
  }

  async function cargarPanel() {
    var limite = parseInt(document.getElementById('umbral').value, 10);
    if (isNaN(limite) || limite < 0) limite = 5;
    ocultar('panel-aviso');
    var r;
    try {
      r = await QYS.graphql(PANEL, { limite: limite });
    } catch (err) {
      aviso('panel-aviso', 'No se pudo cargar el panel: ' + err.message, 'danger');
      return;
    }
    var panel = r.data.panelAdmin;
    if (r.errors) {
      var texto = (panel ? 'Datos incompletos: ' : 'No se pudo cargar el panel: ') +
        QYS.mensajes(r.errors, '; ') + '.';
      if (panel) texto += ' Lo que falta aparece como "no disponible".';
      if (r.requestId) texto += ' Código de seguimiento: ' + r.requestId;
      aviso('panel-aviso', texto, panel ? 'warning' : 'danger');
    }
    if (!panel) return;

    var v = panel.ventas;
    poner('panel-ventas', v
      ? 'Histórico: ' + v.pedidosPagados + ' pedidos pagados, ' + QYS.dinero(v.totalVendido) + ' vendidos, ticket promedio ' + QYS.dinero(v.ticketPromedio) + '.'
      : 'Histórico de ventas no disponible.');

    var lista = panel.productosBajoStock;
    document.getElementById('tabla-stock').innerHTML = !lista
      ? filaVacia(5, 'Stock no disponible (el inventario no respondió).')
      : lista.length === 0
        ? filaVacia(5, 'Ningún producto con stock igual o menor a ' + limite + '.')
        : lista.map(function (p) {
          return '<tr><td>' + e(p.id) + '</td><td>' + e(p.nombre) + '</td><td>' + e(p.categoria) + '</td>' +
            '<td class="text-end">' + (p.stock == null ? 'no disponible' : e(p.stock)) + '</td>' +
            '<td>' + (p.disponible ? 'Sí' : 'No') + '</td></tr>';
        }).join('');
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var usuario = await QYS.listo;
    if (!usuario) {
      aviso('reporte-aviso', 'Inicia sesión con una cuenta de administración o dueño.', 'info');
      return;
    }
    var hoy = QYS.hoy();
    document.getElementById('r-desde').value = hoy.slice(0, 8) + '01';
    document.getElementById('r-hasta').value = hoy;
    document.getElementById('reporte-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      cargarVentas();
    });
    document.getElementById('panel-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      cargarPanel();
    });
    cargarVentas();
    cargarPanel();
  });
})();
