const express = require('express');

const router = express.Router();

const controlador =
    require('../controllers/estudiantes.controller');


// Obtener todos
router.get('/', controlador.obtenerTodos);

// Obtener por id
router.get('/:id', controlador.obtenerPorId);

// Crear
router.post('/', controlador.crear);

// Actualizar
router.put('/:id', controlador.actualizar);

// Eliminar
router.delete('/:id', controlador.eliminar);

module.exports = router;