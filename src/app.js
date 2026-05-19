const express = require('express');

const cors = require('cors');

const clienteRoutes = require('./routes/clienteRoutes');

const app = express();


// PERMITE RECIBIR JSON
app.use(express.json());


// CORS
app.use(cors());


// RUTAS
app.use('/clientes', clienteRoutes);


module.exports = app;