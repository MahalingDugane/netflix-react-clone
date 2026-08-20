import { useEffect, useState } from "react";

import MovieRow from "../components/MovieRow";
import TrailerModal from "../components/TrailerModal";

import {
  getMovieVideos,
} from "../services/tmdb";

import {
  getMyList,
  removeFromMyList,
} from "../services/myList";


function MyList() {

  const [myMovies, setMyMovies] = useState([]);

  const [selectedMovie, setSelectedMovie] =
    useState(null);

  const [trailer, setTrailer] =
    useState(null);


  // ==============================
  // LOAD MY LIST
  // ==============================

  useEffect(() => {

    const savedMovies = getMyList();

    setMyMovies(savedMovies);

  }, []);


  // ==============================
  // PLAY MOVIE
  // ==============================

  async function handleMovieClick(movie) {

    try {

      setSelectedMovie(movie);

      const videos =
        await getMovieVideos(movie.id);


      const youtubeTrailer =
        videos.find(
          (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer"
        );


      const youtubeVideo =
        videos.find(
          (video) =>
            video.site === "YouTube"
        );


      setTrailer(
        youtubeTrailer ||
        youtubeVideo ||
        null
      );


    } catch (error) {

      console.error(
        "MY LIST TRAILER ERROR:",
        error
      );

    }

  }


  // ==============================
  // REMOVE MOVIE
  // ==============================

  function handleRemove(movie) {

    const updatedList =
      removeFromMyList(movie.id);

    setMyMovies(updatedList);

  }


  // ==============================
  // CLOSE TRAILER
  // ==============================

  function closeTrailer() {

    setTrailer(null);

    setSelectedMovie(null);

  }


  return (

    <main className="my-list-page">

      <div className="my-list-header">

        <h1>
          My List
        </h1>

        <p>
          Movies you saved to watch later
        </p>

      </div>


      {myMovies.length === 0 ? (

        <div className="empty-my-list">

          <h2>
            Your list is empty
          </h2>

          <p>
            Add movies to My List and they will
            appear here.
          </p>

        </div>

      ) : (

        <section className="movie-section">

          <h2>
            My Movies
          </h2>

          <div className="movie-row">

            {myMovies.map((movie) => (

              <div
                className="my-list-card"
                key={movie.id}
              >

                <div
                  className="movie-image-container"
                  onClick={() =>
                    handleMovieClick(movie)
                  }
                >

                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : "/no-image.jpg"
                    }
                    alt={
                      movie.title ||
                      movie.name
                    }
                  />


                  <div className="movie-overlay">

                    <button
                      className="card-play-button"
                      onClick={(event) => {

                        event.stopPropagation();

                        handleMovieClick(movie);

                      }}
                    >
                      ▶
                    </button>


                    <h3>
                      {movie.title ||
                       movie.name}
                    </h3>

                  </div>

                </div>


                <button
                  className="remove-list-button"
                  onClick={() =>
                    handleRemove(movie)
                  }
                >
                  − Remove
                </button>

              </div>

            ))}

          </div>

        </section>

      )}


      {/* =========================
          TRAILER
      ========================== */}

      {trailer && (

        <TrailerModal
          trailer={trailer}
          movie={selectedMovie}
          onClose={closeTrailer}
        />

      )}

    </main>

  );

}


export default MyList;