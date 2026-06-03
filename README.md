# Ciudades del mundo API

Proyecto sencillo de ciudades para practicar una API con Express, Knex y SQLite, y consumirla con Vue.js en el frontend.

## Funcionalidades

- Ver una lista de ciudades.
- Crear, modificar y eliminar ciudades.

## Instalación

Instala las dependencias de Node.js:

```sh
npm install
```

## Base de datos

La base de datos es el archivo `ciudades.sqlite`.

El comando `npm run setup-db` crea la tabla `CIUDAD` e inserta cinco ciudades de ejemplo:

- Madrid
- Barcelona
- París
- Roma
- Londres

Para ejecutar este comando:

```sh
npm run setup-db
```

## Ejecución

Inicia el servidor en el puerto 3000:

```sh
npm start
```

## Vistas

- Lista de ciudades:
  http://localhost:3000/#/ciudades
- Nueva ciudad:
  http://localhost:3000/#/ciudades/nueva
- Modificar ciudad:
  http://localhost:3000/#/ciudades/modificar/1

## API

| Método | Ruta | Acción |
| --- | --- | --- |
| GET | `/api/ciudades` | Lista de ciudades |
| GET | `/api/ciudades/:id` | Datos de una ciudad |
| POST | `/api/ciudades` | Crear una ciudad |
| PUT | `/api/ciudades/:id` | Modificar una ciudad |
| DELETE | `/api/ciudades/:id` | Eliminar una ciudad |
