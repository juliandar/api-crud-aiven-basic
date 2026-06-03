const express = require('express');

const router = express.Router();

const controlador =
    require('../controllers/grupos.controller');

// GET /api/grupos
router.get('/', controlador.obtenerTodos);

module.exports = router;