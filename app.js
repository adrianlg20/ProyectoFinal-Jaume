var express = require('express');
var path = require('path');

var indexRouter = require('./routes/index');
var ciudadesRouter = require('./routes/ciudades');

var app = express();
var port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api/ciudades', ciudadesRouter);

app.listen(port, function () {
  console.log('Servidor funcionando en http://localhost:' + port);
});
