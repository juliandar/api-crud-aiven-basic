const mysql = require('mysql2');

const pool = mysql.createPool({
    host: '..',
    port: 21849,
    user: 'avnadmin',
    password: '...',
    database: 'fundadores2026',

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = pool.promise();