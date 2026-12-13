// Row of genre filter buttons; highlights the currently selected genre
function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
  return (
    <div className="genre-filter" role="group" aria-label="Filter movies by genre">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
          onClick={() => onSelectGenre(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
