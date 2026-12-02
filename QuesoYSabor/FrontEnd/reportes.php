<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <link rel="icon" href="data:,">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Queso Y Sabor - Reportes</title>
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
    <li class="d-none active" data-rol="admin dueno"><a href="reportes.php">Reportes</a></li>
    <li class="d-none" data-rol="admin"><a href="admin.php">Administración</a></li>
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
    <h1>Reportes</h1>
    <p>Ventas pagadas por rango de fechas y productos que se están quedando sin stock.</p>
  </div>

  <form id="reporte-form" class="row g-2 align-items-end mb-4">
    <div class="col-12 col-sm-auto">
      <label for="r-desde" class="form-label small">Desde</label>
      <input type="date" class="form-control" id="r-desde">
    </div>
    <div class="col-12 col-sm-auto">
      <label for="r-hasta" class="form-label small">Hasta</label>
      <input type="date" class="form-control" id="r-hasta">
    </div>
    <div class="col-12 col-sm-auto">
      <button type="submit" class="btn btn-primary w-100">Consultar</button>
    </div>
  </form>

  <div class="alert d-none" id="reporte-aviso" role="alert"></div>

  <div class="row g-3 mb-4">
    <div class="col-12 col-md-4"><div class="border rounded p-3 h-100"><div class="small text-muted">Pedidos pagados</div><div class="fs-4" id="r-pedidos">-</div></div></div>
    <div class="col-6 col-md-4"><div class="border rounded p-3 h-100"><div class="small text-muted">Total vendido</div><div class="fs-4" id="r-total">-</div></div></div>
    <div class="col-6 col-md-4"><div class="border rounded p-3 h-100"><div class="small text-muted">Ticket promedio</div><div class="fs-4" id="r-ticket">-</div></div></div>
  </div>

  <div class="row g-4 mb-5">
    <section class="col-12 col-lg-6">
      <h2 class="h5 mb-3">Ventas por día</h2>
      <div class="table-responsive">
        <table class="table table-sm align-middle">
          <thead><tr><th>Fecha</th><th class="text-end">Total</th><th style="width:40%"></th></tr></thead>
          <tbody id="tabla-dias"></tbody>
        </table>
      </div>
    </section>
    <section class="col-12 col-lg-6">
      <h2 class="h5 mb-3">Productos más vendidos</h2>
      <div class="table-responsive">
        <table class="table table-sm align-middle">
          <thead><tr><th>Producto</th><th class="text-end">Unidades</th><th class="text-end">Monto</th></tr></thead>
          <tbody id="tabla-top"></tbody>
        </table>
      </div>
    </section>
  </div>

  <section>
    <h2 class="h4 mb-1">Panel general</h2>
    <p class="small text-muted">Consulta GraphQL que junta ventas históricas (analytics) y stock (inventory).</p>
    <form id="panel-form" class="row g-2 align-items-end mb-3">
      <div class="col-12 col-sm-auto">
        <label for="umbral" class="form-label small">Stock igual o menor a</label>
        <input type="number" class="form-control" id="umbral" min="0" max="1000" value="5">
      </div>
      <div class="col-12 col-sm-auto">
        <button type="submit" class="btn btn-outline-secondary w-100">Actualizar panel</button>
      </div>
    </form>
    <div class="alert d-none" id="panel-aviso" role="alert"></div>
    <p class="small mb-2" id="panel-ventas"></p>
    <div class="table-responsive">
      <table class="table table-sm align-middle">
        <thead><tr><th>Código</th><th>Producto</th><th>Categoría</th><th class="text-end">Stock</th><th>Disponible</th></tr></thead>
        <tbody id="tabla-stock"></tbody>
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
<script src="reportes.js"></script>
</body>
</html>