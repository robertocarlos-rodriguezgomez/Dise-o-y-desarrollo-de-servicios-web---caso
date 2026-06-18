const app = require('./app');

const port = 3000;

// Inicia el servidor HTTP y deja la API lista para recibir peticiones.
app.listen(port, () => {
  console.log(`Servidor ejecutandose en http://localhost:${port}`);
});
