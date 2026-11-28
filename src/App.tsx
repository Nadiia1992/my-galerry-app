import React, { useState, useEffect } from "react";
import type { Painting } from "./type";
import PaintingList from "./components/PaintingList";
import "./App.css";

const App: React.FC = () => {
  const [paintings, setPaintings] = useState<Painting[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPictures = async () => {
      try {
        const res = await fetch("/pictures.json");
        if (!res.ok) throw new Error("Помилка завантаження JSON");

        const data: Painting[] = await res.json();
        setPaintings(data);
      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    }

    loadPictures();
  }, [])

  return (
    <div className="app">
      <h1>Картинна галерея</h1>

      {loading && <div className="status">Завантаження…</div>}
      {error && <div className="error">{error}</div>}
      {paintings && <PaintingList paintings={paintings} />}
    </div>
  );
}

export default App;