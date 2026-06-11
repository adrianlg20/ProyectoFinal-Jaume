var express = require('express');
var db = require('../db');

var router = express.Router();

function consultaCiudades() {
  return db('CIUDAD').select(
    'ID',
    'NOMBRE',
    'HABITANTES',
    'PAIS',
    'IMAGEN'
  );
}

function validarCiudad(ciudad) {
  if (typeof ciudad.NOMBRE !== 'string' || ciudad.NOMBRE.trim() === '') {
    return 'El NOMBRE es obligatorio';
  }

  if (
    ciudad.HABITANTES === '' ||
    ciudad.HABITANTES === null ||
    ciudad.HABITANTES === undefined ||
    isNaN(Number(ciudad.HABITANTES))
  ) {
    return 'Los HABITANTES deben ser un número';
  }

  if (typeof ciudad.PAIS !== 'string' || ciudad.PAIS.trim() === '') {
    return 'El PAIS es obligatorio';
  }

  return null;
}

function prepararCiudad(ciudad) {
  return {
    NOMBRE: ciudad.NOMBRE,
    HABITANTES: Number(ciudad.HABITANTES),
    PAIS: ciudad.PAIS,
    IMAGEN: ciudad.IMAGEN || ''
  };
}

router.get('/', function (req, res) {
  consultaCiudades()
    .then(function (ciudades) {
      res.json(ciudades);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.get('/:id', function (req, res) {
  consultaCiudades()
    .where('ID', req.params.id)
    .first()
    .then(function (ciudad) {
      if (!ciudad) {
        return res.status(404).json({ error: 'Ciudad no encontrada' });
      }

      res.json(ciudad);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.post('/', function (req, res) {
  var errorValidacion = validarCiudad(req.body);

  if (errorValidacion) {
    return res.status(400).json({ error: errorValidacion });
  }

  db('CIUDAD')
    .insert(prepararCiudad(req.body))
    .then(function (ids) {
      return consultaCiudades().where('ID', ids[0]).first();
    })
    .then(function (ciudad) {
      res.status(201).json(ciudad);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.put('/:id', function (req, res) {
  var errorValidacion = validarCiudad(req.body);

  if (errorValidacion) {
    return res.status(400).json({ error: errorValidacion });
  }

  db('CIUDAD')
    .where('ID', req.params.id)
    .update(prepararCiudad(req.body))
    .then(function (numFilas) {
      if (numFilas === 0) {
        return null;
      }

      return consultaCiudades().where('ID', req.params.id).first();
    })
    .then(function (ciudad) {
      if (!ciudad) {
        return res.status(404).json({ error: 'Ciudad no encontrada' });
      }

      res.json(ciudad);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.delete('/:id', function (req, res) {
  db('CIUDAD')
    .where('ID', req.params.id)
    .del()
    .then(function (numFilas) {
      if (numFilas === 0) {
        return res.status(404).json({ error: 'Ciudad no encontrada' });
      }

      res.json({ mensaje: 'Ciudad eliminada correctamente' });
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

module.exports = router;
