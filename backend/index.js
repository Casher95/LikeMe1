const express = require('express');
const cors = require('cors'); // Requerimiento 1: Habilitar CORS [cite: 48]
const { obtenerPosts, agregarPost } = require('./consultas');

const app = express();

// Middlewares
app.use(cors()); 
app.use(express.json());

// Requerimiento 3: Ruta GET para devolver registros [cite: 50]
app.get("/posts", async (req, res) => {
    try {
        const posts = await obtenerPosts();
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los datos de la tabla posts" });
    }
});

// Requerimiento 4: Ruta POST para almacenar nuevo registro [cite: 51]
app.post("/posts", async (req, res) => {
    try {
        // El material de apoyo envía 'url', lo guardamos en la columna 'img' [cite: 23, 46]
        const { titulo, url, descripcion } = req.body;
        const nuevoPost = await agregarPost(titulo, url, descripcion);
        res.status(201).json(nuevoPost);
    } catch (error) {
        res.status(500).json({ error: "Error al intentar guardar el post" });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor encendido en el puerto ${PORT}`));