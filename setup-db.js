var db = require('./db');

db.schema
  .dropTableIfExists('CIUDAD')

  .then(function () {
    return db.schema.createTable('CIUDAD', function (tabla) {
      tabla.increments('ID').primary();
      tabla.string('NOMBRE').notNullable();
      tabla.integer('HABITANTES').notNullable();
      tabla.string('PAIS').notNullable();
      tabla.string('IMAGEN');
    });
  })

  .then(function () {
    return db('CIUDAD').insert([
      {
        ID: 1,
        NOMBRE: 'Madrid',
        HABITANTES: 3280000,
        PAIS: 'España',
        IMAGEN: 'madrid.jpg'
      },
      {
        ID: 2,
        NOMBRE: 'Barcelona',
        HABITANTES: 1660000,
        PAIS: 'España',
        IMAGEN: 'barcelona.jpg'
      },
      {
        ID: 3,
        NOMBRE: 'París',
        HABITANTES: 2140000,
        PAIS: 'Francia',
        IMAGEN: 'paris.jpg'
      },
      {
        ID: 4,
        NOMBRE: 'Roma',
        HABITANTES: 2870000,
        PAIS: 'Italia',
        IMAGEN: 'roma.jpg'
      },
      {
        ID: 5,
        NOMBRE: 'Londres',
        HABITANTES: 8980000,
        PAIS: 'Reino Unido',
        IMAGEN: 'londres.jpg'
      }
    ]);
  })

  .then(function () {
    console.log('Base de datos creada correctamente.');
    return db.destroy();
  })

  .catch(function (error) {
    console.error(error);
    db.destroy();
  });