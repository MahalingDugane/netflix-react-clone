import { useEffect, useState } from "react";

import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getMovieVideos,
} from "../services/tmdb";

import MovieRow from "../components/MovieRow";
import TrailerModal from "../components/TrailerModal";

import { addToMyList } from "../services/myList";

function Movies() {

  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);

function handleAddToList(movie) {

  addToMyList(movie);

  alert(
    `${movie.title || movie.name} added to My List`
  );

}
  // ==============================
  // LOAD MOVIES
  // ==============================

  useEffect(() => {

    async function loadMovies() {

      try {

        const trending = await getTrendingMovies();
        const popular = await getPopularMovies();
        const topRated = await getTopRatedMovies();

        setTrendingMovies(trending);
        setPopularMovies(popular);
        setTopRatedMovies(topRated);

      } catch (error) {

        console.error("MOVIES ERROR:", error);

      }

    }

    loadMovies();

  }, []);


  // ==============================
  // PLAY MOVIE
  // ==============================

  async function handleMovieClick(movie) {

    try {

      setSelectedMovie(movie);

      const videos = await getMovieVideos(movie.id);

      const youtubeTrailer = videos.find(
        (video) =>
          video.site === "YouTube" &&
          video.type === "Trailer"
      );

      if (youtubeTrailer) {

        setTrailer(youtubeTrailer);

      } else {

        const youtubeVideo = videos.find(
          (video) =>
            video.site === "YouTube"
        );

        setTrailer(youtubeVideo || null);

      }

    } catch (error) {

      console.error("TRAILER ERROR:", error);

    }

  }


  // ==============================
  // CLOSE PLAYER
  // ==============================

  function closeTrailer() {

    setTrailer(null);
    setSelectedMovie(null);

  }


  return (

    <main className="movies-page">

      {/* PAGE HEADER */}

      <div className="movies-header">

        <h1>Movies</h1>

        <p>
          Explore popular, trending and top rated movies
        </p>

      </div>


      {/* TRENDING */}

      <MovieRow
        title="Trending Movies"
        movies={trendingMovies}
        onMovieClick={handleMovieClick}
        onAddToList={handleAddToList}
      />


      {/* POPULAR */}

      <MovieRow
        title="Popular Movies"
        movies={popularMovies}
        onMovieClick={handleMovieClick}
        onAddToList={handleAddToList}
      />


      {/* TOP RATED */}

      <MovieRow
        title="Top Rated Movies"
        movies={topRatedMovies}
        onMovieClick={handleMovieClick}
        onAddToList={handleAddToList}
      />


      {/* TRAILER */}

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


export default Movies;