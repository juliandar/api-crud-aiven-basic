const express = require('express');

const router = express.Router();

const controlador =
    require('../controllers/tipodocumento.controller');

// GET /api/tipos-documento
router.get('/', controlador.obtenerTodos);

module.exports = router;