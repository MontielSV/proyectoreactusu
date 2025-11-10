// src/components/UserList.js
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", contrasena: "" });
  const [editId, setEditId] = useState(null);
  const API = "http://localhost:5001/api/usuarios";

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err.response || err.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, form);
      } else {
        await axios.post(API, form);
      }
      setForm({ nombre: "", email: "", telefono: "", contrasena: "" });
      setEditId(null);
      fetchUsers();
    } catch (err) {
      console.error("Error saving user:", err.response || err.message);
      alert(err.response?.data?.error || "Error al guardar usuario");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar usuario?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err.response || err.message);
      alert("Error al eliminar usuario");
    }
  };

  const handleEdit = (u) => {
    setEditId(u.id);
    setForm({ nombre: u.nombre, email: u.email, telefono: u.telefono, contrasena: "" });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Gestión de Usuarios</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Teléfono"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
        />
        <input
          placeholder="Contraseña"
          type="password"
          value={form.contrasena}
          onChange={(e) => setForm({ ...form, contrasena: e.target.value })}
          required={!editId} /* obligatorio sólo al crear */
        />
        <button type="submit">{editId ? "Guardar cambios" : "Crear usuario"}</button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ nombre: "", email: "", telefono: "", contrasena: "" });
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Fecha registro</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.telefono}</td>
              <td>{new Date(u.fecha_registro).toLocaleString()}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Editar</button>{" "}
                <button onClick={() => handleDelete(u.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

