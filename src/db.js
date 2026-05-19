const mysql = require('mysql2/promise');
require('dotenv').config();


 
const pool = mysql.createPool({
    port: process.env.PORT,
    port: process.env.DB_PORT,
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    queueLimit: 0
});
 
 
module.exports = pool;