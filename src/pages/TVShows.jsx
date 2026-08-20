import { useEffect, useState } from "react";

import MovieRow from "../components/MovieRow";
import TrailerModal from "../components/TrailerModal";

import {
  getTrendingTVShows,
  getPopularTVShows,
  getTopRatedTVShows,
  getTVVideos,
} from "../services/tmdb";


function TVShows() {

  const [trendingShows, setTrendingShows] = useState([]);

  const [popularShows, setPopularShows] = useState([]);

  const [topRatedShows, setTopRatedShows] = useState([]);

  const [selectedShow, setSelectedShow] = useState(null);

  const [trailer, setTrailer] = useState(null);


  // =================================
  // LOAD TV SHOWS
  // =================================

  useEffect(() => {

    async function loadTVShows() {

      try {

        const trending = await getTrendingTVShows();

        const popular = await getPopularTVShows();

        const topRated = await getTopRatedTVShows();


        setTrendingShows(trending);

        setPopularShows(popular);

        setTopRatedShows(topRated);

      } catch (error) {

        console.error("TV SHOW ERROR:", error);

      }

    }

    loadTVShows();

  }, []);


  // =================================
  // CLICK TV SHOW
  // =================================

  async function handleShowClick(show) {

    console.log("TV SHOW CLICKED:", show);

    try {

      const videos = await getTVVideos(show.id);

      console.log("TV VIDEOS:", videos);


      // Find YouTube trailer
      const trailerVideo = videos.find(
        (video) =>
          video.site === "YouTube" &&
          video.type === "Trailer"
      );


      // If trailer not found, try teaser
      const teaserVideo = videos.find(
        (video) =>
          video.site === "YouTube" &&
          video.type === "Teaser"
      );


      const selectedVideo =
        trailerVideo || teaserVideo;


      if (!selectedVideo) {

        alert(
          `Trailer not available for ${show.name}`
        );

        return;

      }


      setSelectedShow(show);

      setTrailer(selectedVideo);


    } catch (error) {

      console.error(
        "TV TRAILER ERROR:",
        error
      );

    }

  }


  // =================================
  // CLOSE TRAILER
  // =================================

  function closeTrailer() {

    setTrailer(null);

    setSelectedShow(null);

  }


  return (

    <div className="tv-page">


      {/* =========================
          PAGE HEADER
      ========================== */}

      <div className="tv-page-header">

        <h1>
          TV Shows
        </h1>

        <p>
          Explore popular and trending TV shows
        </p>

      </div>


      {/* =========================
          TRENDING
      ========================== */}

      <MovieRow
        title="Trending TV Shows"
        movies={trendingShows}
        onMovieClick={handleShowClick}
      />


      {/* =========================
          POPULAR
      ========================== */}

      <MovieRow
        title="Popular TV Shows"
        movies={popularShows}
        onMovieClick={handleShowClick}
      />


      {/* =========================
          TOP RATED
      ========================== */}

      <MovieRow
        title="Top Rated TV Shows"
        movies={topRatedShows}
        onMovieClick={handleShowClick}
      />


      {/* =========================
          TRAILER
      ========================== */}

      {trailer && (

        <TrailerModal
          trailer={trailer}
          movie={selectedShow}
          onClose={closeTrailer}
        />

      )}

    </div>

  );

}


export default TVShows;