// routes/citas.routes.js
import { Router } from 'express';
import {
  listarCitas,
  obtenerCita,
  crearCita,
  actualizarCita,
  eliminarCita
} from '../controllers/citas.controller.js';

const router = Router();

// Endpoint principal: /api/v1/citas
router.get('/', listarCitas);        // GET /citas?cliente=&estado=&fecha=
router.get('/:id', obtenerCita);     // GET /citas/:id
router.post('/', crearCita);         // POST /citas
router.put('/:id', actualizarCita);  // PUT /citas/:id
router.delete('/:id', eliminarCita); // DELETE /citas/:id

export default router;

