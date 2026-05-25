import { useState, useRef, useCallback } from 'react';
import MovieCard from './components/MovieCard';
import { searchWithDetails } from './services/api';
import './styles/App.css';

const OMDB_KEY = import.meta.env.VITE_OMDB_API_KEY;

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-poster" />
      <div className="skeleton-info">
        <div className="skeleton-line" style={{ height: 14, width: '80%' }} />
        <div className="skeleton-line" style={{ height: 11, width: '40%' }} />
      </div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  const [lastQuery, setLastQuery] = useState('');
  const inputRef = useRef(null);

  const handleSearch = useCallback(async (e) => {
    e?.preventDefault();
    const term = query.trim();
    if (!term) return;

    setLoading(true);
    setError(null);
    setMovies([]);
    setSearched(true);
    setLastQuery(term);

    try {
      const results = await searchWithDetails(term);
      setMovies(results);
    } catch (err) {
      setError(err.message || 'Erro ao buscar filmes.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  const handleRetry = () => {
    handleSearch();
  };

  const noApiKey = !OMDB_KEY || OMDB_KEY === 'sua_chave_aqui';

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <a href="/" className="header__logo">
          CINE<span>BUSCA</span>
        </a>
        <span className="header__tagline">Powered by OMDb API</span>
      </header>

      {/* ── Hero / Search ── */}
      <section className="hero">
        <span className="hero__eyebrow">Catálogo de Filmes</span>
        <h1 className="hero__title">
          BUSQUE<br /><span>FILMES</span>
        </h1>
        <p className="hero__subtitle">
          Explore milhares de títulos. Digite o nome de qualquer filme e descubra tudo sobre ele.
        </p>

        <form className="search-form" onSubmit={handleSearch}>
          <svg className="search-form__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            className="search-form__input"
            type="text"
            placeholder="Ex: Inception, The Dark Knight, Interstellar..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button
            type="submit"
            className="search-form__btn"
            disabled={loading || !query.trim()}
          >
            {loading ? (
              <div className="btn-spinner" />
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <span className="btn-text">Buscar</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* ── API Key Notice ── */}
      {noApiKey && (
        <div className="api-notice" style={{ marginBottom: 0, marginTop: 0 }}>
          <svg className="api-notice__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="api-notice__text">
            <strong>Chave da API necessária:</strong> Crie um arquivo <code>.env</code> na raiz do projeto com{' '}
            <code>VITE_OMDB_API_KEY=sua_chave</code>. Obtenha sua chave gratuita em{' '}
            <a href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noreferrer">
              omdbapi.com/apikey.aspx
            </a>.
          </p>
        </div>
      )}

      {/* ── Main Content ── */}
      <main className="main">

        {/* Loading skeletons */}
        {loading && (
          <>
            <div className="results-header" style={{ animation: 'none', opacity: 0.4 }}>
              <span className="results-header__title">Buscando...</span>
            </div>
            <div className="movies-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="error-state">
            <div className="error-state__code">404</div>
            <p className="error-state__msg">
              {error === 'Movie not found!'
                ? `Nenhum filme encontrado para "${lastQuery}". Tente outro título.`
                : error}
            </p>
            <button className="error-state__retry" onClick={handleRetry}>
              Tentar novamente
            </button>
          </div>
        )}

        {/* Results */}
        {!loading && !error && movies.length > 0 && (
          <>
            <div className="results-header">
              <h2 className="results-header__title">Resultados</h2>
              <span className="results-header__count">
                {movies.length} filme{movies.length !== 1 ? 's' : ''} para{' '}
                <em className="results-header__query">"{lastQuery}"</em>
              </span>
            </div>
            <div className="movies-grid">
              {movies.map((movie, i) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  style={{ animationDelay: `${i * 60}ms` }}
                />
              ))}
            </div>
          </>
        )}

        {/* Empty / Initial state */}
        {!loading && !error && movies.length === 0 && (
          <div className="empty-state">
            <svg className="empty-state__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="3" />
              <path d="m9 9 6 6M15 9l-6 6" />
            </svg>
            <h3 className="empty-state__title">
              {searched ? 'Nenhum resultado' : 'Sua tela de filmes'}
            </h3>
            <p className="empty-state__sub">
              {searched
                ? `Não encontramos filmes para "${lastQuery}". Tente outro título.`
                : 'Pesquise pelo nome de qualquer filme acima para começar.'}
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        Desenvolvido com <span>♥</span> • Dados fornecidos pela{' '}
        <a href="https://www.omdbapi.com" target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
          OMDb API
        </a>
      </footer>
    </div>
  );
}
