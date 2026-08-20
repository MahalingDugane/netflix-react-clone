import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import Genres from "../components/Genres";
import MovieRow from "../components/MovieRow";
import MovieDetails from "../components/MovieDetails";

import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  searchMovies,
  getMoviesByGenre,
} from "../services/tmdb";


function Home() {

  const [trendingMovies, setTrendingMovies] =
    useState([]);

  const [popularMovies, setPopularMovies] =
    useState([]);

  const [topRatedMovies, setTopRatedMovies] =
    useState([]);

  const [genreMovies, setGenreMovies] =
    useState([]);

  const [selectedGenre, setSelectedGenre] =
    useState(null);

  const [selectedMovie, setSelectedMovie] =
    useState(null);

  const [searchText, setSearchText] =
    useState("");

  const [searchResults, setSearchResults] =
    useState([]);


  // ==================================
  // LOAD HOME MOVIES
  // ==================================

  useEffect(() => {

    async function loadMovies() {

      try {

        const trending =
          await getTrendingMovies();

        const popular =
          await getPopularMovies();

        const topRated =
          await getTopRatedMovies();


        setTrendingMovies(trending);

        setPopularMovies(popular);

        setTopRatedMovies(topRated);

      } catch (error) {

        console.error(
          "HOME MOVIES ERROR:",
          error
        );

      }

    }


    loadMovies();

  }, []);


  // ==================================
  // SEARCH
  // ==================================

  useEffect(() => {

    if (!searchText.trim()) {

      setSearchResults([]);

      return;

    }


    async function search() {

      try {

        const results =
          await searchMovies(searchText);

        setSearchResults(results);

      } catch (error) {

        console.error(
          "SEARCH ERROR:",
          error
        );

      }

    }


    search();

  }, [searchText]);


  // ==================================
  // GENRE CLICK
  // ==================================

  async function handleGenreClick(genre) {

    try {

      const movies =
        await getMoviesByGenre(genre.id);


      setGenreMovies(movies);

      setSelectedGenre(genre);

    } catch (error) {

      console.error(
        "GENRE ERROR:",
        error
      );

    }

  }


  return (

    <div className="home-page">


      {/* =================================
          HERO
      ================================= */}

      <Hero />


      {/* =================================
          SEARCH
      ================================= */}

      <div className="home-search">

        <input
          type="text"
          placeholder="Search movies..."
          value={searchText}
          onChange={(event) =>
            setSearchText(event.target.value)
          }
        />

      </div>


      {/* =================================
          GENRES
      ================================= */}

      <Genres
        onGenreClick={handleGenreClick}
      />


      {/* =================================
          SEARCH RESULTS
      ================================= */}

      {searchText.trim() ? (

        searchResults.length > 0 ? (

          <MovieRow
            title="Search Results"
            movies={searchResults}
            onMovieClick={setSelectedMovie}
          />

        ) : (

          <div className="no-results">

            <h2>
              No movies found
            </h2>

            <p>
              We couldn't find a movie matching
              "{searchText}"
            </p>

          </div>

        )

      ) : (

        <>


          {/* =================================
              SELECTED GENRE
          ================================= */}

          {selectedGenre &&
            genreMovies.length > 0 && (

            <MovieRow
              title={`${selectedGenre.name} Movies`}
              movies={genreMovies}
              onMovieClick={setSelectedMovie}
            />

          )}


          {/* =================================
              TRENDING
          ================================= */}

          <MovieRow
            title="Trending Now"
            movies={trendingMovies}
            onMovieClick={setSelectedMovie}
          />


          {/* =================================
              POPULAR
          ================================= */}

          <MovieRow
            title="Popular Movies"
            movies={popularMovies}
            onMovieClick={setSelectedMovie}
          />


          {/* =================================
              TOP RATED
          ================================= */}

          <MovieRow
            title="Top Rated"
            movies={topRatedMovies}
            onMovieClick={setSelectedMovie}
          />


        </>

      )}


      {/* =================================
          MOVIE DETAILS
      ================================= */}

      {selectedMovie && (

        <MovieDetails
          movie={selectedMovie}
          onClose={() =>
            setSelectedMovie(null)
          }
        />

      )}


    </div>

  );
}

export default Home;