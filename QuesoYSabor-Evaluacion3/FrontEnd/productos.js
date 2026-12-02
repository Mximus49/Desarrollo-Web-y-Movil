// Catalogo y ofertas: pide los productos al inventario (GET /api/products por el API Gateway)
// y arma las tarjetas. El precio final y la disponibilidad los calcula el backend.
(function () {
  // Dibujo de cada queso, el mismo que tenian las tarjetas fijas de la Evaluacion 1
  var ARTE = {
    "mantecoso-anejo": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"#E8C471\"/><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"none\" stroke=\"#C79A45\" stroke-width=\"3\"/><circle cx=\"44\" cy=\"46\" r=\"6\" fill=\"#D9B15C\"/><circle cx=\"72\" cy=\"58\" r=\"5\" fill=\"#D9B15C\"/><circle cx=\"56\" cy=\"76\" r=\"5.5\" fill=\"#D9B15C\"/></svg>",
    "chanco-ahumado": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"#B9722F\"/><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"none\" stroke=\"#8B5E34\" stroke-width=\"3\"/><circle cx=\"60\" cy=\"60\" r=\"38\" fill=\"#D89A55\"/><circle cx=\"60\" cy=\"60\" r=\"38\" fill=\"none\" stroke=\"#8B5E34\" stroke-width=\"1.5\"/></svg>",
    "reserva-cabra": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"#F3EFE4\"/><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"none\" stroke=\"#8B5E34\" stroke-width=\"3\"/><path d=\"M26 46q34 -18 68 0\" stroke=\"#5B6B6E\" stroke-width=\"2\" fill=\"none\" opacity=\"0.5\"/><path d=\"M24 62q36 16 72 0\" stroke=\"#5B6B6E\" stroke-width=\"2\" fill=\"none\" opacity=\"0.5\"/></svg>",
    "quesillo-fresco": "<svg viewBox=\"0 0 120 120\"><rect x=\"30\" y=\"34\" width=\"60\" height=\"52\" rx=\"26\" fill=\"#FBF6E8\"/><rect x=\"30\" y=\"34\" width=\"60\" height=\"52\" rx=\"26\" fill=\"none\" stroke=\"#D9CBA3\" stroke-width=\"2\"/><ellipse cx=\"60\" cy=\"34\" rx=\"30\" ry=\"10\" fill=\"#FFFDF6\"/></svg>",
    "crema-natural": "<svg viewBox=\"0 0 120 120\"><rect x=\"34\" y=\"42\" width=\"52\" height=\"44\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#D9CBA3\" stroke-width=\"2\"/><rect x=\"30\" y=\"34\" width=\"60\" height=\"12\" rx=\"4\" fill=\"#C0923C\"/><text x=\"60\" y=\"68\" text-anchor=\"middle\" font-family=\"Fraunces, serif\" font-size=\"12\" fill=\"#8B5E34\">crema</text></svg>",
    "manchego-reserva": "<svg viewBox=\"0 0 120 120\"><path d=\"M30 90 L90 30 L100 96 Z\" fill=\"#F1D38C\"/><path d=\"M30 90 L90 30 L100 96 Z\" fill=\"none\" stroke=\"#8B5E34\" stroke-width=\"3\"/><path d=\"M40 84 q30 -30 55 -46\" stroke=\"#C79A45\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"2 5\"/></svg>",
    "azul-andino": "<svg viewBox=\"0 0 120 120\"><path d=\"M28 92 L92 34 L104 96 Z\" fill=\"#F3EFE4\"/><path d=\"M28 92 L92 34 L104 96 Z\" fill=\"none\" stroke=\"#8B5E34\" stroke-width=\"3\"/><g stroke=\"#5B6B6E\" stroke-width=\"1.6\" opacity=\"0.6\"><path d=\"M46 86 q18 8 8 -26\"/><path d=\"M64 78 q16 12 4 -34\"/><path d=\"M80 70 q12 18 -2 -40\"/></g></svg>",
    "especiado-hierbas": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"#EFE4C1\"/><circle cx=\"60\" cy=\"60\" r=\"54\" fill=\"none\" stroke=\"#8B5E34\" stroke-width=\"3\"/><g fill=\"#6B8E4E\"><circle cx=\"42\" cy=\"46\" r=\"3\"/><circle cx=\"58\" cy=\"38\" r=\"2.5\"/><circle cx=\"76\" cy=\"50\" r=\"3\"/><circle cx=\"50\" cy=\"66\" r=\"2.5\"/><circle cx=\"70\" cy=\"72\" r=\"3\"/><circle cx=\"84\" cy=\"60\" r=\"2.2\"/></g></svg>"
  };
  var ARTE_GENERICO = '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#E8C471"/><circle cx="60" cy="60" r="54" fill="none" stroke="#C79A45" stroke-width="3"/></svg>';

  function insignia(pct) {
    return '<svg class="badge-offer" viewBox="0 0 64 64"><polygon points="32,2 38,14 51,10 47,23 60,28 47,33 51,46 38,42 32,54 26,42 13,46 17,33 4,28 17,23 13,10 26,14" fill="#6E1F2B"/>' +
      '<text x="32" y="30" text-anchor="middle" fill="#F5EEDC" font-family="Fraunces, serif" font-weight="600" font-size="13">-' + pct + '%</text>' +
      '<text x="32" y="42" text-anchor="middle" fill="#E4C580" font-family="Work Sans, sans-serif" font-size="8">OFERTA</text></svg>';
  }

  function tarjeta(p) {
    var oferta = p.oferta_pct > 0;
    var nombre = QYS.escapar(p.nombre);
    var boton = p.disponible
      ? '<button class="btn-add" data-add-to-cart data-id="' + QYS.escapar(p.id) + '" data-name="' + nombre + '" data-price="' + p.precio_final + '">Agregar al carro</button>'
      : '<button class="btn-add" disabled>Agotado</button>';
    return '<div class="product-card-lg" data-category="' + QYS.escapar(p.categoria) + '">' +
      (oferta ? insignia(p.oferta_pct) : '') +
      '<div class="art">' + (ARTE[p.id] || ARTE_GENERICO) + '</div>' +
      '<h4>' + nombre + '</h4>' +
      '<div class="price-row"><span class="price-now">' + QYS.dinero(p.precio_final) + '</span>' +
      (oferta ? '<span class="price-old">' + QYS.dinero(p.precio) + '</span>' : '') + '</div>' +
      boton + '</div>';
  }

  // Inicio: los tres primeros productos en oferta, desde el inventario
  async function destacados(lista) {
    var estado = document.getElementById('estado-destacados');
    try {
      var productos = (await QYS.api('/api/products?en_oferta=true')).slice(0, 3);
      if (!productos.length) { estado.textContent = 'Esta semana no hay productos en oferta.'; return; }
      estado.insertAdjacentHTML('beforebegin', productos.map(function (p) {
        return '<a class="product-card" href="catalogo.php?q=' + encodeURIComponent(p.nombre) + '" data-destacado="' + QYS.escapar(p.id) + '">' +
          '<div class="product-thumb">' + (ARTE[p.id] || ARTE_GENERICO) + '</div>' +
          '<div class="product-info"><div class="name">' + QYS.escapar(p.nombre) + '</div>' +
          '<div class="meta">' + QYS.escapar(p.oferta_pct) + '% de descuento</div></div>' +
          '<div class="product-price">' + QYS.dinero(p.precio_final) + '</div></a>';
      }).join(''));
      estado.remove();
    } catch (e) {
      estado.textContent = 'No se pudieron cargar los destacados: ' + e.message;
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var lista = document.querySelector('[data-destacados]');
    if (lista) return destacados(lista);
    var grilla = document.querySelector('[data-productos]');
    if (!grilla) return;
    var estado = document.getElementById('estado-productos');
    // El buscador del header manda ?q=; el filtro lo hace el inventario
    var q = (new URLSearchParams(location.search).get('q') || '').trim().slice(0, 100);
    var buscador = document.querySelector('.search input[name="q"]');
    if (buscador) buscador.value = q;
    var ruta = grilla.getAttribute('data-productos') === 'ofertas' ? '/api/products?en_oferta=true' : '/api/products';
    if (q) ruta += (ruta.indexOf('?') === -1 ? '?' : '&') + 'q=' + encodeURIComponent(q);
    try {
      var productos = await QYS.api(ruta);
      if (q) {
        grilla.insertAdjacentHTML('beforebegin', '<p class="small text-muted" id="busqueda-aviso">Resultados para «' + QYS.escapar(q) + '»: ' +
          productos.length + '. <a href="' + location.pathname + '">Ver todo</a></p>');
      }
      if (!productos.length && q) {
        estado.textContent = 'No hay productos que coincidan con «' + q + '».';
        return;
      }
      estado.insertAdjacentHTML('beforebegin', productos.map(tarjeta).join(''));
      estado.remove();
    } catch (e) {
      estado.textContent = 'No se pudo cargar el inventario: ' + e.message;
    }
  });
})();
