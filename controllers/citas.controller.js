// controllers/citas.controller.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '../data/citas.db.json');

// Utilidades simples
const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

// GET /citas (listar con filtros opcionales)
export const listarCitas = (req, res) => {
  const { cliente, estado, fecha } = req.query;
  let citas = readDB();

  if (cliente) citas = citas.filter(c => c.cliente.toLowerCase().includes(cliente.toLowerCase()));
  if (estado) citas = citas.filter(c => c.estado === estado);
  if (fecha) citas = citas.filter(c => c.fecha === fecha);

  res.json({ total: citas.length, data: citas });
};

// GET /citas/:id (detallar)
export const obtenerCita = (req, res) => {
  const { id } = req.params;
  const citas = readDB();
  const cita = citas.find(c => c.id === id);
  if (!cita) return res.status(404).json({ error: 'Cita no encontrada' });
  res.json(cita);
};

// POST /citas (crear)
export const crearCita = (req, res) => {
  const { cliente, especialidad, fecha, hora, sede } = req.body;

  // Validación mínima
  if (!cliente || !especialidad || !fecha || !hora) {
    return res.status(400).json({ error: 'cliente, especialidad, fecha y hora son obligatorios' });
  }

  const citas = readDB();
  const nueva = {
    id: `cita-${String(Date.now())}`,
    cliente,
    servicio: 'AgendamientoMedico',
    especialidad,
    fecha,
    hora,
    estado: 'pendiente',
    sede: sede || 'Sede Central'
  };

  citas.push(nueva);
  writeDB(citas);
  res.status(201).json(nueva);
};

// PUT /citas/:id (actualizar)
export const actualizarCita = (req, res) => {
  const { id } = req.params;
  const { fecha, hora, estado, sede, especialidad } = req.body;

  const citas = readDB();
  const idx = citas.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Cita no encontrada' });

  const actualizada = { ...citas[idx] };
  if (fecha) actualizada.fecha = fecha;
  if (hora) actualizada.hora = hora;
  if (estado) actualizada.estado = estado;
  if (sede) actualizada.sede = sede;
  if (especialidad) actualizada.especialidad = especialidad;

  citas[idx] = actualizada;
  writeDB(citas);
  res.json(actualizada);
};

// DELETE /citas/:id (eliminar)
export const eliminarCita = (req, res) => {
  const { id } = req.params;
  const citas = readDB();
  const exists = citas.some(c => c.id === id);
  if (!exists) return res.status(404).json({ error: 'Cita no encontrada' });

  const restantes = citas.filter(c => c.id !== id);
  writeDB(restantes);
  res.status(204).send();
};