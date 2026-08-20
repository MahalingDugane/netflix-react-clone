import { useEffect, useState } from "react";
import {
  getPopularMovies,
  getMovieVideos,
} from "../services/tmdb";

function Hero() {
  const [movies, setMovies] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);

  // Load movies
  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await getPopularMovies();

        const validMovies = data.filter(
          (movie) =>
            movie.backdrop_path &&
            movie.title
        );

        setMovies(validMovies.slice(0, 8));
      } catch (error) {
        console.error("Hero error:", error);
      }
    }

    loadMovies();
  }, []);

  // Automatic slider
  useEffect(() => {
    if (movies.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((index) =>
        (index + 1) % movies.length
      );
    }, 6000);

    return () => clearInterval(timer);
  }, [movies]);

  // Previous
  function previousMovie() {
    setCurrentIndex((index) =>
      index === 0
        ? movies.length - 1
        : index - 1
    );
  }

  // Next
  function nextMovie() {
    setCurrentIndex(
      (index) => (index + 1) % movies.length
    );
  }

  // Play trailer
  async function handlePlay() {
    const movie = movies[currentIndex];

    if (!movie) return;

    try {
      setLoadingTrailer(true);

      const videos = await getMovieVideos(movie.id);

      // First preference: official YouTube trailer
      let trailer = videos.find(
        (video) =>
          video.site === "YouTube" &&
          video.type === "Trailer" &&
          video.official === true
      );

      // Second preference: any YouTube trailer
      if (!trailer) {
        trailer = videos.find(
          (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer"
        );
      }

      // Third preference: any YouTube video
      if (!trailer) {
        trailer = videos.find(
          (video) =>
            video.site === "YouTube"
        );
      }

      if (trailer) {
        setTrailerKey(trailer.key);
      } else {
        alert("Trailer is not available for this movie.");
      }

    } catch (error) {
      console.error("Trailer error:", error);
      alert("Unable to load trailer.");
    } finally {
      setLoadingTrailer(false);
    }
  }

  if (!movies.length) {
    return (
      <section className="hero hero-loading">
        <h1>Loading...</h1>
      </section>
    );
  }

  const movie = movies[currentIndex];

  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(0,0,0,0.95) 0%,
              rgba(0,0,0,0.75) 35%,
              rgba(0,0,0,0.25) 75%,
              rgba(0,0,0,0.15) 100%
            ),
            linear-gradient(
              to top,
              #111 0%,
              transparent 35%
            ),
            url(https://image.tmdb.org/t/p/original${movie.backdrop_path})
          `,
        }}
      >

        <div
          className="hero-content"
          key={movie.id}
        >

          <div className="hero-label">
            FEATURED MOVIE
          </div>

          <h1>
            {movie.title}
          </h1>

          <div className="hero-meta">
            <span>
              ⭐ {movie.vote_average?.toFixed(1)}
            </span>

            <span>
              {movie.release_date?.slice(0, 4)}
            </span>

            <span>
              HD
            </span>
          </div>

          <p>
            {movie.overview ||
              "Watch this movie now."}
          </p>

          <div className="hero-buttons">

            <button
              className="play-button"
              onClick={handlePlay}
              disabled={loadingTrailer}
            >
              {loadingTrailer
                ? "Loading..."
                : "▶ Play"}
            </button>

            <button
              className="list-button"
              onClick={() => {
                alert(
                  `${movie.title} added to My List`
                );
              }}
            >
              ＋ My List
            </button>

          </div>

        </div>

        {/* Previous */}

        <button
          className="hero-arrow hero-arrow-left"
          onClick={previousMovie}
        >
          ‹
        </button>

        {/* Next */}

        <button
          className="hero-arrow hero-arrow-right"
          onClick={nextMovie}
        >
          ›
        </button>

        {/* Dots */}

        <div className="hero-dots">

          {movies.map((item, index) => (
            <button
              key={item.id}
              className={
                index === currentIndex
                  ? "hero-dot active"
                  : "hero-dot"
              }
              onClick={() =>
                setCurrentIndex(index)
              }
            />
          ))}

        </div>

        <div className="hero-counter">
          {currentIndex + 1} / {movies.length}
        </div>

      </section>

      {/* ==============================
          TRAILER MODAL
      ============================== */}

      {trailerKey && (
        <div
          className="trailer-modal"
          onClick={() =>
            setTrailerKey(null)
          }
        >

          <div
            className="trailer-container"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="trailer-close"
              onClick={() =>
                setTrailerKey(null)
              }
            >
              ✕
            </button>

            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
              title="Movie Trailer"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />

          </div>

        </div>
      )}
    </>
  );
}

export default Hero;