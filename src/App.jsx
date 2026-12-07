import { useEffect, useState } from 'react';
import api from './services/api';
import FilmCard from './components/FilmCard';
import './App.css';

function App() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchFilms() {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get('/films');
        setFilms(response.data);
      } catch (err) {
        console.error('Erro ao buscar filmes:', err);
        setError('Não foi possível carregar os filmes. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    }

    fetchFilms();
  }, []);

  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Filmes do Studio Ghibli</h1>
        <p>Explore o catálogo de animações do Studio Ghibli.</p>

        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar filme pelo título..."
            aria-label="Buscar filme pelo título"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </header>

      <main className="app-main">
        {loading && <p className="status-message">Carregando filmes...</p>}

        {error && <p className="status-message error-message">{error}</p>}

        {!loading && !error && filteredFilms.length === 0 && (
          <p className="status-message">
            Nenhum filme encontrado para a busca informada.
          </p>
        )}

        {!loading && !error && filteredFilms.length > 0 && (
          <section className="films-grid">
            {filteredFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
