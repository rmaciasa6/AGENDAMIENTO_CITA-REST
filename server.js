// server.js
import express from 'express';
import citasRouter from './routes/citas.routes.js';

const app = express();

// Configuración
app.use(express.json()); // Parseo de JSON

// Nombre del servicio y endpoint principal
const SERVICE_NAME = 'AgendamientoMedico';
const API_PREFIX = '/api/v1';

// Rutas
app.use(`${API_PREFIX}/citas`, citasRouter);

// Endpoint raíz informativo
app.get('/', (req, res) => {
  res.json({
    servicio: SERVICE_NAME,
    version: '1.0.0',
    endpoints: [
      `${API_PREFIX}/citas`,
      `${API_PREFIX}/citas/:id`
    ]
  });
});

// Arranque del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servicio ${SERVICE_NAME} ejecutándose en http://localhost:${PORT}`);
});