// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Login (usando campo 'contrasena' exactamente como lo tienes en la DB)
router.post('/login', (req, res) => {
  const { email, contrasena } = req.body;

  if (!email || !contrasena) {
    return res.status(400).json({ error: 'Email y contrasena son requeridos' });
  }

  const query = 'SELECT id, nombre, email, telefono, fecha_registro FROM usuarios WHERE email = ? AND contrasena = ? LIMIT 1';
  db.query(query, [email, contrasena], (err, results) => {
    if (err) {
      console.error('Error en login:', err);
      return res.status(500).json({ error: 'Error interno del servidor', details: err.message });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const user = results[0];
    return res.json({ message: 'Login correcto', usuario: user });
  });
});

module.exports = router;


