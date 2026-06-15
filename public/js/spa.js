var createApp = Vue.createApp;

function ciudadVacia() {
  return {
    NOMBRE: '',
    HABITANTES: '',
    PAIS: '',
    IMAGEN: ''
  };
}

createApp({
  data: function () {
    return {
      vista: '',
      ciudades: [],
      formulario: ciudadVacia(),
      ciudadId: null,
      error: ''
    };
  },

  mounted: function () {
    window.addEventListener('hashchange', this.actualizarRuta);
    this.actualizarRuta();
  },

  beforeUnmount: function () {
    window.removeEventListener('hashchange', this.actualizarRuta);
  },

  methods: {
    navegar: function (ruta) {
      window.location.hash = '#/' + ruta;
    },

    actualizarRuta: function () {
      var ruta = window.location.hash.replace(/^#\/?/, '');
      var modificar = ruta.match(/^ciudades\/modificar\/(\d+)$/);

      this.error = '';

      if (!ruta) {
        this.navegar('ciudades');
      } else if (ruta === 'ciudades') {
        this.vista = 'ciudades';
        this.cargarCiudades();
      } else if (ruta === 'ciudades/nueva') {
        this.vista = 'nueva-ciudad';
        this.formulario = ciudadVacia();
      } else if (modificar) {
        this.vista = 'modificar-ciudad';
        this.ciudadId = modificar[1];
        this.cargarCiudad();
      } else {
        this.navegar('ciudades');
      }
    },

    pedirJson: function (url, opciones) {
      return fetch(url, opciones).then(function (respuesta) {
        return respuesta.json().then(function (datos) {
          if (!respuesta.ok) {
            throw new Error(datos.error || 'Ha ocurrido un error');
          }

          return datos;
        });
      });
    },

    cargarCiudades: function () {
      var app = this;

      this.pedirJson('/api/ciudades')
        .then(function (datos) {
          app.ciudades = datos;
        })
        .catch(function (error) {
          app.error = 'No se han podido cargar las ciudades: ' + error.message;
        });
    },

    cargarCiudad: function () {
      var app = this;

      this.pedirJson('/api/ciudades/' + this.ciudadId)
        .then(function (datos) {
          app.formulario = datos;
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    guardarNuevaCiudad: function () {
      var app = this;

      this.pedirJson('/api/ciudades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(this.formulario)
      })
        .then(function () {
          app.navegar('ciudades');
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    guardarCambios: function () {
      var app = this;

      this.pedirJson('/api/ciudades/' + this.ciudadId, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(this.formulario)
      })
        .then(function () {
          app.navegar('ciudades');
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    modificarCiudad: function (id) {
      this.navegar('ciudades/modificar/' + id);
    },

    eliminarCiudad: function (id) {
      var app = this;

      if (!confirm('¿Seguro que quieres eliminar esta ciudad?')) {
        return;
      }

      this.pedirJson('/api/ciudades/' + id, {
        method: 'DELETE'
      })
        .then(function () {
          app.cargarCiudades();
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    imagenCiudad: function (imagen) {
      if (!imagen) {
        return 'images/default.svg';
      }

      if (imagen.startsWith('http')) {
        return imagen;
      }

      return 'images/' + imagen;
    },

    usarImagenPorDefecto: function (evento) {
      evento.target.src = 'images/default.svg';
    }
  }
}).mount('#app');
