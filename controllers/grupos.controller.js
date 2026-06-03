const db = require('../config/database');

// Obtener todos los grupos
const obtenerTodos = async (req, res) => {

    try {

        const [rows] = await db.query(
            'SELECT * FROM grupos'
        );

        res.json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error del servidor'
        });

    }

};

module.exports = {
    obtenerTodos
};