// Mi perfil: lee y guarda los datos del cliente (GET y PUT /api/clients/me por el API Gateway).
// El backend toma el usuario del token validado, nunca de lo que mande el navegador.
(function () {
  var CAMPOS = ['nombre', 'rut', 'telefono', 'direccion', 'comuna', 'provincia', 'region', 'fecha_nacimiento', 'sexo'];

  function aviso(texto, tipo) {
    var el = document.getElementById('perfil-aviso');
    el.textContent = texto;
    el.className = 'alert alert-' + tipo;
  }

  function llenar(perfil) {
    document.getElementById('p-email').value = perfil.email || '';
    CAMPOS.forEach(function (c) {
      document.getElementById('p-' + c).value = perfil[c] || '';
    });
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var usuario = await QYS.listo;
    if (!usuario) {
      aviso('Inicia sesión con una cuenta de cliente para ver tu perfil.', 'info');
      return;
    }
    var form = document.getElementById('perfil-form');
    try {
      llenar(await QYS.api('/api/clients/me'));
      form.classList.remove('d-none');
    } catch (e) {
      aviso(e.message, 'danger');
      return;
    }

    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var datos = {};
      CAMPOS.forEach(function (c) {
        var valor = document.getElementById('p-' + c).value.trim();
        if (valor) datos[c] = valor;
      });
      try {
        llenar(await QYS.api('/api/clients/me', { method: 'PUT', body: datos }));
        aviso('Perfil guardado.', 'success');
      } catch (e) {
        aviso(e.message, 'danger');
      }
    });
  });
})();
