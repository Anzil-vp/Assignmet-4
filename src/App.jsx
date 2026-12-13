import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from './components/MovieCard';
import Watchlist from './components/Watchlist';
import GenreFilter from './components/GenreFilter';
import Spinner from './components/Spinner';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Fetch movie data once when the component mounts
  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      try {
        const response = await axios.get('/movies.json');

        // Artificial ~1s delay so the loading spinner is clearly visible
        // when serving local static files, which otherwise resolve instantly.
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (isMounted) {
          setMovies(response.data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('Unable to load movies right now. Please try again later.');
          console.error('Error fetching movies:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, []);

  // Add a movie immutably while guarding against duplicate entries
  const handleAddToWatchlist = (movie) => {
    setWatchlist((prev) => {
      const alreadyAdded = prev.some((item) => item.id === movie.id);
      if (alreadyAdded) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  // Remove a movie immutably by id
  const handleRemoveFromWatchlist = (id) => {
    setWatchlist((prev) => prev.filter((movie) => movie.id !== id));
  };

  // Build genre buttons dynamically from fetched movies, plus "Documentary"
  // (which has 0 movies) so the "No movies found" state can be demonstrated.
  const genres = ['All', ...new Set(movies.map((movie) => movie.genre)), 'Documentary'];

  // Derive filtered movies on render instead of duplicating state
  const filteredMovies =
    selectedGenre === 'All'
      ? movies
      : movies.filter((movie) => movie.genre === selectedGenre);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-title-group">
          <h1>🎬 Movie Watchlist</h1>
          <p className="app-subtitle">
            Browse movies, filter by genre, and build your personal watchlist.
          </p>
        </div>

        <div className="header-stats">
          <span className="stat-pill stat-pill-lime">
            {movies.length} Movies
          </span>
          <span className="stat-pill stat-pill-dark">
            {watchlist.length} In Watchlist
          </span>
        </div>
      </header>

      <div className="layout">
        <main className="main-content">
          {!loading && !error && (
            <GenreFilter
              genres={genres}
              selectedGenre={selectedGenre}
              onSelectGenre={setSelectedGenre}
            />
          )}

          {loading ? (
            <Spinner />
          ) : error ? (
            <div className="status-message error-message" role="alert">
              {error}
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="status-message empty-message">
              No movies found
            </div>
          ) : (
            <section className="movie-grid" aria-label="Movie catalog">
              {filteredMovies.map((movie) => {
                const isAdded = watchlist.some((item) => item.id === movie.id);

                return (
                  <MovieCard
                    key={movie.id}
                    title={movie.title}
                    genre={movie.genre}
                    year={movie.year}
                    rating={movie.rating}
                    isAdded={isAdded}
                    onAdd={() => handleAddToWatchlist(movie)}
                  />
                );
              })}
            </section>
          )}
        </main>

        <Watchlist
          watchlist={watchlist}
          onRemove={handleRemoveFromWatchlist}
        />
      </div>
    </div>
  );
}

export default App;
