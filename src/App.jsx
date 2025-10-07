import React, { useState } from "react";

/**
 * Componente sencillo: contador + lista mínima
 * Guarda estado local y muestra cómo manejar eventos.
 */

export default function App() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(["Elemento 1", "Elemento 2"]);

  function addItem() {
    setItems((prev) => [...prev, `Elemento ${prev.length + 1}`]);
  }

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Mi App Sencilla</h1>

      <section style={styles.card}>
        <h2>Contador</h2>
        <p style={styles.count}>{count}</p>
        <div>
          <button onClick={() => setCount((c) => c - 1)} style={styles.btn}>
            -1
          </button>
          <button onClick={() => setCount((c) => c + 1)} style={styles.btn}>
            +1
          </button>
          <button onClick={() => setCount(0)} style={styles.btn}>
            Reiniciar
          </button>
        </div>
      </section>

      <section style={styles.card}>
        <h2>Lista de items</h2>
        <ul>
          {items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
        <button onClick={addItem} style={styles.btn}>
          Agregar item
        </button>
      </section>

      <footer style={styles.footer}>
        <small>Hecho con ❤️ — ejemplo minimal</small>
      </footer>
    </main>
  );
}

const styles = {
  container: {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    padding: 24,
    maxWidth: 800,
    margin: "0 auto",
    color: "#111",
  },
  title: { marginBottom: 8 },
  card: {
    background: "#f7f7f8",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  count: { fontSize: 28, fontWeight: 600, margin: "8px 0" },
  btn: {
    marginRight: 8,
    padding: "6px 12px",
    borderRadius: 6,
    border: "1px solid #ddd",
    cursor: "pointer",
    background: "white",
  },
  footer: { marginTop: 24, textAlign: "center", color: "#666" },
};
