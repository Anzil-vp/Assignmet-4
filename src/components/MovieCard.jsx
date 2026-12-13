// Displays a single movie card with title, genre, year, rating, and an add button
function MovieCard({ title, genre, year, rating, isAdded, onAdd }) {
  return (
    <article className="movie-card">
      <div className="movie-card-header">
        <span className="genre-badge">{genre}</span>
        <span className="movie-year">{year}</span>
      </div>

      <h3 className="movie-title">{title}</h3>

      <p className="movie-rating">⭐ {rating} / 10</p>

      <button
        type="button"
        className={`btn ${isAdded ? 'btn-disabled' : 'btn-primary'}`}
        onClick={onAdd}
        disabled={isAdded}
      >
        {isAdded ? 'Added' : 'Add to Watchlist'}
      </button>
    </article>
  );
}

export default MovieCard;
