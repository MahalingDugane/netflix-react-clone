function MovieRow({
  title,
  movies,
  onMovieClick,
  onAddToList
}) {

  return (
    <section className="movie-section">

      <h2>{title}</h2>

      <div className="movie-row">

        {movies.map((movie) => (

          <div
            className="movie-card"
            key={movie.id}
          >

            {/* MOVIE IMAGE */}

            <div
              className="movie-image-container"
              onClick={() => onMovieClick(movie)}
            >

              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/no-image.jpg"
                }
                alt={
                  movie.title ||
                  movie.name ||
                  "Movie"
                }
              />

              {/* HOVER PLAY */}

              <div className="movie-hover-overlay">

                <button
                  className="hover-play-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onMovieClick(movie);
                  }}
                >
                  ▶
                </button>

              </div>

            </div>


            {/* MOVIE INFORMATION */}

            <div className="movie-card-info">

              <h3>
                {movie.title || movie.name}
              </h3>

              <div className="movie-card-buttons">

                {/* PLAY */}

                <button
                  className="card-play-button"
                  onClick={() => onMovieClick(movie)}
                >
                  ▶ Play
                </button>


                {/* MY LIST */}

                <button
                  className="card-list-button"
                  onClick={(event) => {

                    event.stopPropagation();

                    if (onAddToList) {
                      onAddToList(movie);
                    }

                  }}
                >
                  + My List
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default MovieRow;