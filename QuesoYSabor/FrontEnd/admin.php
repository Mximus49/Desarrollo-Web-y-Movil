<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <link rel="icon" href="data:,">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Queso Y Sabor - Administración</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="index.css" rel="stylesheet">
</head>
<body data-requiere-sesion>

<header class="topbar">
  <div class="logo">Queso Y Sabor <span>desde 1978</span></div>
  <form class="search" action="catalogo.php" method="get" role="search">
    <button type="submit" class="search-btn" aria-label="Buscar en el catálogo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
    <input type="search" name="q" maxlength="100" placeholder="Buscar quesos, quesillos, tablas…" aria-label="Buscar en el catálogo">
  </form>
  <div class="d-flex align-items-center gap-2" id="auth-invitado">
    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#loginModal">Iniciar sesión</button>
    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#RegisterModal">Registrarse</button>
  </div>
  <div class="d-none align-items-center gap-2" id="auth-usuario">
    <span class="small" id="saludo"></span>
    <button type="button" class="btn btn-outline-secondary btn-sm" id="btn-logout">Cerrar sesión</button>
  </div>
</header>

  <div class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="loginModalLabel">Iniciar Sesión</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
        </div>
        <form id="login-form">
          <div class="modal-body">
            <div class="alert alert-danger d-none" id="login-error" role="alert"></div>
            <div class="mb-3">
              <label for="login-email" class="form-label">Correo electrónico</label>
              <input type="email" class="form-control" id="login-email" placeholder="nombre@ejemplo.cl" autocomplete="username" required>
            </div>
            <div class="mb-3">
              <label for="login-password" class="form-label">Contraseña</label>
              <input type="password" class="form-control" id="login-password" placeholder="Tu contraseña" autocomplete="current-password" required>
            </div>
            <div class="form-check">
              <input type="checkbox" class="form-check-input" id="recordarme">
              <label class="form-check-label small" for="recordarme">Recordarme</label>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button type="submit" class="btn btn-primary">Ingresar</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <div class="modal fade" id="RegisterModal" tabindex="-1" aria-labelledby="registerModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="registerModalLabel">Registro</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
        </div>
        <form id="register-form">
          <div class="modal-body">
            <div class="alert alert-danger d-none" id="register-error" role="alert"></div>
            <div class="mb-3">
              <label for="reg-email" class="form-label">Correo electrónico</label>
              <input type="email" class="form-control" id="reg-email" placeholder="nombre@ejemplo.cl" autocomplete="email" required>
            </div>
            <div class="mb-3">
              <label for="reg-nombre" class="form-label">Nombre</label>
              <input type="text" class="form-control" id="reg-nombre" placeholder="Tu nombre" maxlength="80" autocomplete="name" required>
            </div>
            <div class="mb-3">
              <label for="reg-password" class="form-label">Contraseña</label>
              <input type="password" class="form-control" id="reg-password" placeholder="Mínimo 8 caracteres, con letras y números" minlength="8" autocomplete="new-password" required>
            </div>
            <div class="mb-3">
              <label for="reg-password2" class="form-label">Repita la contraseña</label>
              <input type="password" class="form-control" id="reg-password2" placeholder="Tu contraseña" minlength="8" autocomplete="new-password" required>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button type="submit" class="btn btn-primary">Registrarse</button>
          </div>
        </form>
      </div>
    </div>
  </div>

<nav class="mainnav">
  <ul>
    <li><a href="index.php">Inicio</a></li>
    <li><a href="catalogo.php">Catálogo</a></li>
    <li><a href="Ofertas.php">Ofertas</a></li>
    <li><a href="Locales.php">Locales</a></li>
    <li><a href="Contacto.php">Contacto</a></li>
    <li class="d-none" data-rol="cliente"><a href="pedidos.php">Mis pedidos</a></li>
    <li class="d-none" data-rol="cliente"><a href="perfil.php">Mi perfil</a></li>
    <li class="d-none" data-rol="despacho admin"><a href="despacho.php">Despacho</a></li>
    <li class="d-none" data-rol="cajero admin dueno"><a href="caja.php">Caja</a></li>
    <li class="d-none" data-rol="admin dueno"><a href="reportes.php">Reportes</a></li>
    <li class="d-none active" data-rol="admin"><a href="admin.php">Administración</a></li>
    <li class="nav-right">
      <a href="Carrito.php">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <span>Carrito</span>
        <span class="cart-count"></span>
      </a>
    </li>
  </ul>
</nav>

<main class="container my-5 d-block">
  <div class="page-title mb-4">
    <h1>Administración</h1>
    <p>Inventario, personal y clientes. Cada acción pasa por el API Gateway, que exige el rol de administrador.</p>
  </div>

  <div class="alert d-none" id="admin-aviso" role="alert"></div>

  <section class="mb-5">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h4 mb-0">Inventario</h2>
      <button type="button" class="btn btn-primary btn-sm" id="btn-nuevo">Nuevo producto</button>
    </div>

    <form id="producto-form" class="row g-2 align-items-end border rounded p-3 mb-3 d-none">
      <div class="col-md-2">
        <label for="f-id" class="form-label small">Código</label>
        <input type="text" class="form-control form-control-sm" id="f-id" placeholder="queso-nuevo" pattern="[a-z0-9\-]{3,64}" required>
      </div>
      <div class="col-md-3">
        <label for="f-nombre" class="form-label small">Nombre</label>
        <input type="text" class="form-control form-control-sm" id="f-nombre" maxlength="120" required>
      </div>
      <div class="col-md-2">
        <label for="f-categoria" class="form-label small">Categoría</label>
        <select class="form-select form-select-sm" id="f-categoria">
          <option value="madurado">Madurado</option>
          <option value="fresco">Fresco</option>
          <option value="especial">Especial</option>
        </select>
      </div>
      <div class="col-md-1">
        <label for="f-precio" class="form-label small">Precio</label>
        <input type="number" class="form-control form-control-sm" id="f-precio" min="1" required>
      </div>
      <div class="col-md-1">
        <label for="f-oferta" class="form-label small">Oferta %</label>
        <input type="number" class="form-control form-control-sm" id="f-oferta" min="0" max="90" value="0">
      </div>
      <div class="col-md-1">
        <label for="f-stock" class="form-label small">Stock</label>
        <input type="number" class="form-control form-control-sm" id="f-stock" min="0" required>
      </div>
      <div class="col-md-2 d-flex gap-2">
        <button type="submit" class="btn btn-primary btn-sm">Guardar</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancelar">Cancelar</button>
      </div>
    </form>

    <div class="table-responsive">
      <table class="table table-sm align-middle">
        <thead>
          <tr><th>Código</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Oferta</th><th>Precio final</th><th>Stock</th><th>Estado</th><th></th></tr>
        </thead>
        <tbody id="tabla-productos"></tbody>
      </table>
    </div>
  </section>

  <section class="mb-5">
    <h2 class="h4 mb-3">Usuarios registrados</h2>
    <div class="alert d-none" id="usuario-aviso" role="alert"></div>

    <form id="usuario-form" class="row g-2 align-items-end border rounded p-3 mb-3">
      <div class="col-12"><strong class="small">Nueva cuenta del personal</strong></div>
      <div class="col-12 col-md-3">
        <label for="u-email" class="form-label small">Correo</label>
        <input type="email" class="form-control form-control-sm" id="u-email" maxlength="254" autocomplete="off" required>
      </div>
      <div class="col-12 col-md-3">
        <label for="u-nombre" class="form-label small">Nombre</label>
        <input type="text" class="form-control form-control-sm" id="u-nombre" maxlength="80" required>
      </div>
      <div class="col-12 col-md-2">
        <label for="u-password" class="form-label small">Contraseña</label>
        <input type="password" class="form-control form-control-sm" id="u-password" minlength="8" maxlength="128"
               pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" title="Mínimo 8 caracteres, con letras y números" autocomplete="new-password" required>
      </div>
      <div class="col-12 col-md-2">
        <label for="u-rol" class="form-label small">Rol</label>
        <select class="form-select form-select-sm" id="u-rol">
          <option value="despacho">Despacho</option>
          <option value="cajero">Cajero</option>
          <option value="dueno">Dueño</option>
          <option value="admin">Administrador</option>
        </select>
      </div>
      <div class="col-12 col-md-2">
        <button type="submit" class="btn btn-primary btn-sm w-100">Crear usuario</button>
      </div>
    </form>

    <div class="table-responsive">
      <table class="table table-sm align-middle">
        <thead><tr><th>Correo</th><th>Nombre</th><th>Roles</th><th>Estado</th><th></th></tr></thead>
        <tbody id="tabla-usuarios"></tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 class="h4 mb-3">Clientes</h2>
    <div class="alert d-none" id="cliente-aviso" role="alert"></div>

    <form id="cliente-form" class="row g-2 align-items-end border rounded p-3 mb-3">
      <div class="col-12"><strong class="small">Registro presencial en el local</strong></div>
      <div class="col-12 col-md-4">
        <label for="c-email" class="form-label small">Correo</label>
        <input type="email" class="form-control form-control-sm" id="c-email" maxlength="254" autocomplete="off" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-password" class="form-label small">Contraseña (la elige el cliente)</label>
        <input type="password" class="form-control form-control-sm" id="c-password" minlength="8" maxlength="128"
               pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" title="Mínimo 8 caracteres, con letras y números" autocomplete="new-password" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-nombre" class="form-label small">Nombre</label>
        <input type="text" class="form-control form-control-sm" id="c-nombre" maxlength="80" required>
      </div>
      <div class="col-12 col-md-3">
        <label for="c-rut" class="form-label small">RUT (opcional)</label>
        <input type="text" class="form-control form-control-sm" id="c-rut" placeholder="12345678-5" pattern="\d{7,8}-[\dkK]">
      </div>
      <div class="col-12 col-md-3">
        <label for="c-telefono" class="form-label small">Teléfono</label>
        <input type="text" class="form-control form-control-sm" id="c-telefono" placeholder="+56912345678" pattern="\+569\d{8}" required>
      </div>
      <div class="col-12 col-md-6">
        <label for="c-direccion" class="form-label small">Dirección</label>
        <input type="text" class="form-control form-control-sm" id="c-direccion" minlength="5" maxlength="200" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-comuna" class="form-label small">Comuna</label>
        <input type="text" class="form-control form-control-sm" id="c-comuna" maxlength="60" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-provincia" class="form-label small">Provincia</label>
        <input type="text" class="form-control form-control-sm" id="c-provincia" maxlength="60" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-region" class="form-label small">Región</label>
        <input type="text" class="form-control form-control-sm" id="c-region" maxlength="60" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-fecha_nacimiento" class="form-label small">Fecha de nacimiento</label>
        <input type="date" class="form-control form-control-sm" id="c-fecha_nacimiento" required>
      </div>
      <div class="col-12 col-md-4">
        <label for="c-sexo" class="form-label small">Sexo</label>
        <select class="form-select form-select-sm" id="c-sexo" required>
          <option value="F">Femenino</option>
          <option value="M">Masculino</option>
          <option value="Otro">Otro</option>
          <option value="No informa">Prefiere no informar</option>
        </select>
      </div>
      <div class="col-12 col-md-4">
        <button type="submit" class="btn btn-primary btn-sm w-100">Registrar cliente</button>
      </div>
    </form>

    <div class="table-responsive">
      <table class="table table-sm align-middle">
        <thead><tr><th>Correo</th><th>Nombre</th><th>RUT</th><th>Comuna</th></tr></thead>
        <tbody id="tabla-clientes"></tbody>
      </table>
    </div>
  </section>
</main>


<footer>
  <div>
    <h3>Queso Y Sabor</h3>
    <p class="desc">Afinamos y distribuimos quesos artesanales del sur de Chile desde 1978, directo de la cava a tu mesa.</p>
  </div>
  <div>
    <h3>Contacto</h3>
    <ul>
      <li><a href="Contacto.php">contacto@quesoysabor.cl</a></li>
      <li><a href="Contacto.php">+56 9 1234 5678</a></li>
      <li><a href="Locales.php">Nuestros locales</a></li>
    </ul>
  </div>
  <div>
    <h3>Nosotros</h3>
    <ul>
      <li><a href="#">Nuestra historia</a></li>
      <li><a href="#">Productores</a></li>
      <li><a href="#">Trabaja con nosotros</a></li>
    </ul>
  </div>
  <div class="foot-bottom">© 2026 Queso Y Sabor. Todos los derechos reservados.</div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="api.js"></script>
<script src="app.js"></script>
<script src="admin.js"></script>
</body>
</html>