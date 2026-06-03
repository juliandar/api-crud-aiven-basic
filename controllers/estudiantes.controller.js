const db = require('../config/database');


// ===================================
// Obtener todos los estudiantes
// ===================================
const obtenerTodos = async (req, res) => {
    console.log("Entró al controlador estudiantes");
    try {

        // Join para traer información completa
        const [rows] = await db.query(`
            SELECT * FROM estudiantes `);

        res.json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error del servidor'
        });

    }

};


// ===================================
// Obtener estudiante por ID
// ===================================
const obtenerPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.query(
            'SELECT * FROM estudiantes WHERE codEstudiante = ?',
            [id]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                mensaje: 'Estudiante no encontrado'
            });

        }

        res.json(rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error del servidor'
        });

    }

};


// ===================================
// Crear estudiante
// ===================================
const crear = async (req, res) => {

    try {

        const {
            nombre,
            apellido,
            telefono,
            correo,
            nroDocumento,
            codTipoDocumento,
            codGrupo
        } = req.body;

        const [resultado] = await db.query(`
            INSERT INTO estudiantes
            (
                nombre,
                apellido,
                telefono,
                correo,
                nroDocumento,
                codTipoDocumento,
                codGrupo
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
            [
                nombre,
                apellido,
                telefono,
                correo,
                nroDocumento,
                codTipoDocumento,
                codGrupo
            ]);

        res.status(201).json({
            mensaje: 'Estudiante creado',
            id: resultado.insertId
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al crear estudiante'
        });

    }

};


// ===================================
// Actualizar estudiante
// ===================================
const actualizar = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            nombre,
            apellido,
            telefono,
            correo,
            nroDocumento,
            codTipoDocumento,
            codGrupo
        } = req.body;

        const [resultado] = await db.query(`
            UPDATE estudiantes
            SET
                nombre=?,
                apellido=?,
                telefono=?,
                correo=?,
                nroDocumento=?,
                codTipoDocumento=?,
                codGrupo=?
            WHERE codEstudiante=?
        `,
            [
                nombre,
                apellido,
                telefono,
                correo,
                nroDocumento,
                codTipoDocumento,
                codGrupo,
                id
            ]);

        res.json({
            mensaje: 'Estudiante actualizado',
            filasAfectadas: resultado.affectedRows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al actualizar'
        });

    }

};


// ===================================
// Eliminar estudiante
// ===================================
const eliminar = async (req, res) => {

    try {

        const { id } = req.params;

        const [resultado] = await db.query(
            'DELETE FROM estudiantes WHERE codEstudiante = ?',
            [id]
        );

        res.json({
            mensaje: 'Estudiante eliminado',
            filasAfectadas: resultado.affectedRows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al eliminar'
        });

    }

};

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};