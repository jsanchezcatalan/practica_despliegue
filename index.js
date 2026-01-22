require('dotenv').config();
const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(express.json()); // Necesario para leer JSON en los POST

const port = process.env.PORT || 3000;

// --- CONFIGURACIÓN DE SEQUELIZE ---
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql'
    }
);

// --- MODELO (TABLA) ---
// Define la estructura de los datos para cumplir con Sequelize
const Usuario = sequelize.define('Usuario', {
    nombre: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING }
});

// --- RUTAS ---
// Ruta GET: Prueba básica
app.get('/', (req, res) => {
    res.json({ mensaje: '¡API funcionando correctamente en el servidor!' });
});

// Ruta POST: Para crear datos (Persistencia)
app.post('/usuarios', async (req, res) => {
    try {
        const nuevoUsuario = await Usuario.create(req.body);
        res.status(201).json(nuevoUsuario);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Ruta GET: Para leer datos guardados
app.get('/usuarios', async (req, res) => {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
});

// --- ARRANQUE ---
app.listen(port, async () => {
    console.log(`Servidor escuchando en puerto ${port}`);
    try {
        // force: false asegura que NO borre los datos si reinicias
        await sequelize.sync({ force: false }); 
        console.log('Conectado a MySQL y tablas sincronizadas.');
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error);
    }
});