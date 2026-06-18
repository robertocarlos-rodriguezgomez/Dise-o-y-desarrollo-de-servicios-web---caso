const express = require('express');
const path = require('path');
const authRoutes = require('./routes/auth.routes');

const app = express();

// Permite que Express interprete automaticamente cuerpos de peticiones en formato JSON.
app.use(express.json());

// Sirve los archivos HTML, CSS y JavaScript de la interfaz web.
app.use(express.static(path.join(__dirname, '../public')));

// Agrupa las rutas relacionadas con autenticacion bajo el prefijo /api/auth.
app.use('/api/auth', authRoutes);

// Middleware para responder de forma clara cuando se consulta una ruta inexistente.
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

module.exports = app;
