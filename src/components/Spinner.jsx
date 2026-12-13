// CSS-only loading spinner shown while movies are being fetched
function Spinner() {
  return (
    <div className="spinner-container" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="spinner-text">Loading movies...</p>
    </div>
  );
}

export default Spinner;
