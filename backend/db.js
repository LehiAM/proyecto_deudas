const { Pool } = require('pg');

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    user: 'lehiam',
    password: 'lehiam95',
    database: 'control_deudas'
});

module.exports = pool;