// Administracion: inventario (GET, POST, PUT y DELETE /api/admin/products), personal
// (GET, POST y DELETE /api/admin/users) y clientes (GET y POST /api/admin/clients). La pagina no decide quien es admin: si el rol no alcanza, el API Gateway
// responde 403 y aqui solo se muestra el mensaje.
(function () {
  var productos = [];
  var editando = null;

  function aviso(texto, tipo, id) {
    var el = document.getElementById(id || 'admin-aviso');
    el.textContent = texto;
    el.className = 'alert alert-' + tipo;
  }

  function campo(id) { return document.getElementById(id); }

  function filaProducto(p) {
    var e = QYS.escapar;
    var accion = p.activo
      ? '<button class="btn btn-outline-danger btn-sm" data-baja="' + e(p.id) + '">Dar de baja</button>'
      : '<button class="btn btn-outline-success btn-sm" data-reactivar="' + e(p.id) + '">Reactivar</button>';
    return '<tr' + (p.activo ? '' : ' class="text-muted"') + '>' +
      '<td>' + e(p.id) + '</td><td>' + e(p.nombre) + '</td><td>' + e(p.categoria) + '</td>' +
      '<td>' + QYS.dinero(p.precio) + '</td><td>' + e(p.oferta_pct) + '%</td><td>' + QYS.dinero(p.precio_final) + '</td>' +
      '<td>' + e(p.stock) + '</td><td>' + (p.activo ? 'Activo' : 'De baja') + '</td>' +
      '<td class="text-end text-nowrap"><button class="btn btn-outline-secondary btn-sm me-1" data-editar="' + e(p.id) + '">Editar</button>' + accion + '</td></tr>';
  }

  async function cargarProductos() {
    productos = await QYS.api('/api/admin/products');
    campo('tabla-productos').innerHTML = productos.map(filaProducto).join('');
  }

  async function cargarUsuarios() {
    var usuarios = await QYS.api('/api/admin/users');
    var yo = QYS.usuario().user_id;
    campo('tabla-usuarios').innerHTML = usuarios.map(function (u) {
      var e = QYS.escapar;
      // El backend tampoco deja desactivar la propia cuenta; aqui solo se evita mostrar el boton
      var accion = u.user_id === yo ? '<span class="small text-muted">Tu cuenta</span>'
        : u.activo ? '<button class="btn btn-outline-danger btn-sm" data-desactivar="' + e(u.user_id) + '" data-email="' + e(u.email) + '">Desactivar</button>'
          : '';
      return '<tr' + (u.activo ? '' : ' class="text-muted"') + '><td>' + e(u.email) + '</td><td>' + e(u.nombre) + '</td><td>' + e(u.roles.join(', ')) + '</td>' +
        '<td>' + (u.activo ? 'Activo' : 'Desactivado') + '</td><td class="text-end">' + accion + '</td></tr>';
    }).join('');
  }

  async function cargarClientes() {
    var clientes = await QYS.api('/api/admin/clients');
    var e = QYS.escapar;
    campo('tabla-clientes').innerHTML = clientes.length
      ? clientes.map(function (c) {
        return '<tr><td>' + e(c.email) + '</td><td>' + e(c.nombre) + '</td><td>' + e(c.rut || '-') + '</td><td>' + e(c.comuna || '-') + '</td></tr>';
      }).join('')
      : '<tr><td colspan="4" class="text-muted">Sin clientes registrados.</td></tr>';
  }

  // Ejecuta una accion de una seccion y muestra el resultado en el aviso de esa seccion
  async function enSeccion(idAviso, accion, mensaje, recargar) {
    try {
      await accion();
      aviso(mensaje, 'success', idAviso);
      await recargar();
      return true;
    } catch (e) {
      aviso(e.message, 'danger', idAviso);
      return false;
    }
  }

  var CAMPOS_CLIENTE = ['email', 'password', 'nombre', 'rut', 'telefono', 'direccion', 'comuna', 'provincia', 'region', 'fecha_nacimiento', 'sexo'];

  function conectarPersonalYClientes() {
    campo('usuario-form').addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var form = ev.target;
      var datos = {
        email: campo('u-email').value.trim(),
        nombre: campo('u-nombre').value.trim(),
        password: campo('u-password').value,
        roles: [campo('u-rol').value]
      };
      var ok = await enSeccion('usuario-aviso', function () {
        return QYS.api('/api/admin/users', { method: 'POST', body: datos });
      }, 'Cuenta de ' + datos.email + ' creada con rol ' + datos.roles[0] + '.', cargarUsuarios);
      if (ok) form.reset();
    });

    campo('tabla-usuarios').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-desactivar]');
      if (!b || !confirm('¿Desactivar la cuenta ' + b.dataset.email + '? Se cerrarán sus sesiones.')) return;
      b.disabled = true;
      enSeccion('usuario-aviso', function () {
        return QYS.api('/api/admin/users/' + encodeURIComponent(b.dataset.desactivar), { method: 'DELETE' });
      }, 'Cuenta ' + b.dataset.email + ' desactivada.', cargarUsuarios).then(function (ok) { if (!ok) b.disabled = false; });
    });

    campo('cliente-form').addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var form = ev.target;
      var datos = {};
      CAMPOS_CLIENTE.forEach(function (c) {
        var valor = campo('c-' + c).value;
        if (c !== 'password') valor = valor.trim();
        if (valor) datos[c] = valor;
      });
      var ok = await enSeccion('cliente-aviso', function () {
        return QYS.api('/api/admin/clients', { method: 'POST', body: datos });
      }, 'Cliente ' + datos.email + ' registrado. Ya puede iniciar sesión con su correo y contraseña.', function () {
        return Promise.all([cargarClientes(), cargarUsuarios()]);
      });
      if (ok) form.reset();
    });
  }

  function abrirFormulario(p) {
    editando = p ? p.id : null;
    campo('f-id').value = p ? p.id : '';
    campo('f-id').disabled = !!p;
    campo('f-nombre').value = p ? p.nombre : '';
    campo('f-categoria').value = p ? p.categoria : 'madurado';
    campo('f-precio').value = p ? p.precio : '';
    campo('f-oferta').value = p ? p.oferta_pct : 0;
    campo('f-stock').value = p ? p.stock : '';
    campo('producto-form').classList.remove('d-none');
  }

  function datosFormulario(activo) {
    return {
      nombre: campo('f-nombre').value.trim(),
      categoria: campo('f-categoria').value,
      precio: parseInt(campo('f-precio').value, 10),
      oferta_pct: parseInt(campo('f-oferta').value || '0', 10),
      stock: parseInt(campo('f-stock').value, 10),
      activo: activo
    };
  }

  async function ejecutar(accion, mensaje) {
    try {
      await accion();
      await cargarProductos();
      aviso(mensaje, 'success');
    } catch (e) {
      aviso(e.message, 'danger');
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var usuario = await QYS.listo;
    if (!usuario) {
      aviso('Inicia sesión con la cuenta de administrador para ver esta página.', 'info');
      return;
    }
    try {
      await Promise.all([cargarProductos(), cargarUsuarios(), cargarClientes()]);
    } catch (e) {
      aviso(e.message, e.status === 403 ? 'warning' : 'danger');
      if (e.status === 403) QYS.soloAviso('admin-aviso');
      return;
    }

    conectarPersonalYClientes();
    campo('btn-nuevo').addEventListener('click', function () { abrirFormulario(null); });
    campo('btn-cancelar').addEventListener('click', function () { campo('producto-form').classList.add('d-none'); });

    campo('producto-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (editando) {
        var actual = productos.filter(function (p) { return p.id === editando; })[0];
        var datos = datosFormulario(actual ? actual.activo : true);
        datos.descripcion = actual ? actual.descripcion || '' : '';  // el PUT reemplaza todo el producto
        ejecutar(function () {
          return QYS.api('/api/admin/products/' + encodeURIComponent(editando), { method: 'PUT', body: datos });
        }, 'Producto actualizado.');
      } else {
        var nuevo = datosFormulario(true);
        nuevo.id = campo('f-id').value.trim();
        ejecutar(function () {
          return QYS.api('/api/admin/products', { method: 'POST', body: nuevo });
        }, 'Producto creado.');
      }
      campo('producto-form').classList.add('d-none');
    });

    campo('tabla-productos').addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      var p = productos.filter(function (x) { return x.id === (b.dataset.editar || b.dataset.baja || b.dataset.reactivar); })[0];
      if (!p) return;
      if (b.dataset.editar) abrirFormulario(p);
      if (b.dataset.baja) {
        ejecutar(function () {
          return QYS.api('/api/admin/products/' + encodeURIComponent(p.id), { method: 'DELETE' });
        }, p.nombre + ' quedó dado de baja.');
      }
      if (b.dataset.reactivar) {
        ejecutar(function () {
          return QYS.api('/api/admin/products/' + encodeURIComponent(p.id), {
            method: 'PUT',
            body: { nombre: p.nombre, categoria: p.categoria, descripcion: p.descripcion || '', precio: p.precio, oferta_pct: p.oferta_pct, stock: p.stock, activo: true }
          });
        }, p.nombre + ' quedó activo otra vez.');
      }
    });
  });
})();
