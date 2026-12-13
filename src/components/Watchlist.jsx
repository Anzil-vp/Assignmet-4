// Sidebar panel showing all movies added to the user's watchlist
function Watchlist({ watchlist, onRemove }) {
  return (
    <aside className="watchlist-panel" aria-label="My Watchlist">
      <h2 className="watchlist-heading">My Watchlist ({watchlist.length})</h2>

      {watchlist.length === 0 ? (
        <p className="watchlist-empty">
          Your watchlist is empty. Add some movies!
        </p>
      ) : (
        <ul className="watchlist-list">
          {watchlist.map((movie) => (
            <li key={movie.id} className="watchlist-item">
              <div className="watchlist-item-info">
                <h3 className="watchlist-item-title">{movie.title}</h3>
                <div className="watchlist-item-meta">
                  <span className="genre-badge">{movie.genre}</span>
                  <span>{movie.year}</span>
                  <span>⭐ {movie.rating} / 10</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onRemove(movie.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default Watchlist;
