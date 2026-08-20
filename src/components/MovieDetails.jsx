import { useEffect, useState } from "react";

import {
  getMovieDetails,
  getMovieVideos
} from "../services/tmdb";

import TrailerModal from "./TrailerModal";


function MovieDetails({ movie, onClose }) {

  const [details, setDetails] = useState(movie);

  const [trailer, setTrailer] = useState(null);

  const [loading, setLoading] = useState(true);


  useEffect(() => {

    async function loadDetails() {

      try {

        setLoading(true);


        const movieDetails =
          await getMovieDetails(movie.id);


        setDetails(movieDetails);


        const videos =
          await getMovieVideos(movie.id);


        const trailerVideo =
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          );


        setTrailer(trailerVideo || null);

      } catch (error) {

        console.error(
          "MOVIE DETAILS ERROR:",
          error
        );

      } finally {

        setLoading(false);

      }

    }


    loadDetails();

  }, [movie.id]);


  function handlePlay() {

    if (!trailer) {

      alert(
        "Trailer is not available for this movie."
      );

      return;

    }

    setTrailer(trailer);

  }


  const backdrop =
    details.backdrop_path
      ? `https://image.tmdb.org/t/p/original${details.backdrop_path}`
      : details.poster_path
      ? `https://image.tmdb.org/t/p/original${details.poster_path}`
      : "";


  return (

    <div
      className="movie-modal"
      onClick={onClose}
    >

      <div
        className="movie-modal-content"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        <button
          className="movie-modal-close"
          onClick={onClose}
        >
          ✕
        </button>


        {backdrop && (

          <img
            className="movie-modal-image"
            src={backdrop}
            alt={details.title}
          />

        )}


        <div className="movie-modal-info">

          <h2>
            {details.title}
          </h2>


          <div className="movie-meta">

            <span>
              ⭐ {details.vote_average?.toFixed(1)}
            </span>

            <span>
              {details.release_date?.slice(0, 4)}
            </span>

            <span>
              {details.runtime
                ? `${details.runtime} min`
                : ""}
            </span>

          </div>


          <p>
            {loading
              ? "Loading movie information..."
              : details.overview ||
                "No description available."}
          </p>


          <div className="movie-modal-buttons">

            <button
              className="play-button"
              onClick={handlePlay}
            >
              ▶ Play Trailer
            </button>


            <button
              className="list-button"
            >
              + My List
            </button>

          </div>

        </div>

      </div>


      {trailer && (

        <TrailerModal
          trailer={trailer}
          movie={details}
          onClose={() => setTrailer(null)}
        />

      )}

    </div>

  );
}

export default MovieDetails;