const express = require('express');
const app = express();
const libroRoutes = require('./routes/libroRoutes'); // Importar rutas

//recibir datos en formato JSON en las peticiones POST
app.use(express.json());

// Conectar las rutas de libros (/libros)
app.use('/libros', libroRoutes);

module.exports = app;