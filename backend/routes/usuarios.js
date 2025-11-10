// backend/routes/usuarios.js
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Listar todos
router.get('/', (req, res) => {
  db.query('SELECT id, nombre, email, telefono, fecha_registro FROM usuarios ORDER BY id DESC', (err, results) => {
    if (err) {
      console.error('Error al obtener usuarios:', err);
      return res.status(500).json({ error: 'Error al obtener usuarios', details: err.message });
    }
    res.json(results);
  });
});

// Obtener por id
router.get('/:id', (req, res) => {
  db.query('SELECT id, nombre, email, telefono, fecha_registro FROM usuarios WHERE id = ?', [req.params.id], (err, results) => {
    if (err) {
      console.error('Error al obtener usuario:', err);
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(results[0]);
  });
});

// Crear (recibe contrasena en texto plano según tu diseño actual)
router.post('/', (req, res) => {
  const { nombre, email, telefono, contrasena } = req.body;
  if (!nombre || !email || !contrasena) {
    return res.status(400).json({ error: 'nombre, email y contrasena son requeridos' });
  }

  const q = 'INSERT INTO usuarios (nombre, email, telefono, contrasena) VALUES (?, ?, ?, ?)';
  db.query(q, [nombre, email, telefono || null, contrasena], (err, result) => {
    if (err) {
      console.error('Error al crear usuario:', err);
      return res.status(500).json({ error: 'Error al crear usuario', details: err.message });
    }
    res.json({ message: 'Usuario creado', id: result.insertId });
  });
});

// Actualizar
router.put('/:id', (req, res) => {
  const { nombre, email, telefono, contrasena } = req.body;
  const q = 'UPDATE usuarios SET nombre = ?, email = ?, telefono = ?, contrasena = ? WHERE id = ?';
  db.query(q, [nombre, email, telefono || null, contrasena || '', req.params.id], (err, result) => {
    if (err) {
      console.error('Error al actualizar usuario:', err);
      return res.status(500).json({ error: 'Error al actualizar usuario', details: err.message });
    }
    res.json({ message: 'Usuario actualizado' });
  });
});

// Eliminar
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM usuarios WHERE id = ?', [req.params.id], (err, result) => {
    if (err) {
      console.error('Error al eliminar usuario:', err);
      return res.status(500).json({ error: 'Error al eliminar usuario', details: err.message });
    }
    res.json({ message: 'Usuario eliminado' });
  });
});

module.exports = router;



