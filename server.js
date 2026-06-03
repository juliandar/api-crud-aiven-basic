// Framework principal
const express = require('express');

// Permite peticiones desde otros dominios
const cors = require('cors');

const app = express();

// Middleware para recibir JSON
app.use(express.json());

// Middleware CORS
app.use(cors());

// Importar rutas
const estudiantesRoutes = require('./routes/estudiantes.routes');
const gruposRoutes = require('./routes/grupos.routes');
const tipoDocumentoRoutes = require('./routes/tipodocumento.routes');

// Registrar rutas
app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/grupos', gruposRoutes);
app.use('/api/tipos_documento', tipoDocumentoRoutes);

// Puerto del servidor
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});