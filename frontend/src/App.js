// src/App.js
import React, { useState } from "react";
import Login from "./components/login";
import UserList from "./components/userList";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      <header style={{ padding: 10, borderBottom: "1px solid #ddd" }}>
        <h1>Usuarios App</h1>
        {user && (
          <div>
            <span>Hola, {user.nombre}</span>
            <button
              onClick={() => {
                setUser(null);
                // optional: clear localStorage if used
              }}
              style={{ marginLeft: 10 }}
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </header>

      <main>
        {!user ? <Login onLogin={(u) => setUser(u)} /> : <UserList />}
      </main>
    </div>
  );
}

export default App;

