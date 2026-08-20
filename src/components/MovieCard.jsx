function MovieCard({ title, image, onClick }) {
  return (
    <div className="movie-card" onClick={onClick}>
      <div className="movie-image-container">
        {image ? (
          <img
            src={image}
            alt={title}
          />
        ) : (
          <div className="movie-placeholder">
            No Image
          </div>
        )}

        <div className="movie-overlay">
          <button
            className="card-play-button"
            onClick={(event) => {
              event.stopPropagation();
              onClick();
            }}
          >
            ▶
          </button>

          <h3>{title}</h3>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;