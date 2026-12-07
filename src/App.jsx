import { useState } from 'react';
import './App.css';

function App() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Filmes do Studio Ghibli</h1>
        <p>Explore o catálogo de animações do Studio Ghibli.</p>
      </header>

      <main className="app-main"></main>
    </div>
  );
}

export default App;
