const { Pool } = require('pg');
require('dotenv').config();

// Configuración de la conexión usando variables de entorno
const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
    allowExitOnIdle: true
});

// Requerimiento 3: Obtener registros de la tabla 'posts' [cite: 50]
const obtenerPosts = async () => {
    const { rows } = await pool.query("SELECT * FROM posts");
    return rows;
};

// Requerimiento 4: Almacenar nuevo registro en la tabla 'posts' [cite: 51]
const agregarPost = async (titulo, img, descripcion) => {
    const query = "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4) RETURNING *";
    // Según el material de apoyo, los likes inician en 0 [cite: 29]
    const values = [titulo, img, descripcion, 0]; 
    const { rows } = await pool.query(query, values);
    return rows[0];
};

module.exports = { obtenerPosts, agregarPost };