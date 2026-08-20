const API_KEY = import.meta.env.VITE_TMDB_TOKEN;

const BASE_URL = "https://api.themoviedb.org/3";


// ==============================
// GET REQUEST
// ==============================

async function fetchTMDB(endpoint) {

  const response = await fetch(
    `${BASE_URL}${endpoint}`,
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        accept: "application/json",
      },
    }
  );


  if (!response.ok) {

    throw new Error(
      `TMDB request failed: ${response.status}`
    );

  }


  const data = await response.json();

  return data.results || data;

}


// ==============================
// TRENDING
// ==============================

export async function getTrendingMovies() {

  return await fetchTMDB(
    "/trending/movie/week"
  );

}


// ==============================
// POPULAR
// ==============================

export async function getPopularMovies() {

  return await fetchTMDB(
    "/movie/popular"
  );

}


// ==============================
// TOP RATED
// ==============================

export async function getTopRatedMovies() {

  return await fetchTMDB(
    "/movie/top_rated"
  );

}


// ==============================
// SEARCH
// ==============================

export async function searchMovies(query) {

  return await fetchTMDB(
    `/search/movie?query=${encodeURIComponent(query)}`
  );

}


// ==============================
// MOVIES BY GENRE
// ==============================

export async function getMoviesByGenre(genreId) {

  return await fetchTMDB(
    `/discover/movie?with_genres=${genreId}`
  );

}


// ==============================
// MOVIE DETAILS
// ==============================

export async function getMovieDetails(movieId) {

  return await fetchTMDB(
    `/movie/${movieId}`
  );

}


// ==============================
// MOVIE VIDEOS / TRAILERS
// ==============================

export async function getMovieVideos(movieId) {

  return await fetchTMDB(
    `/movie/${movieId}/videos`
  );

}


                        // ==============================
                        // TRENDING TV SHOWS
                        // ==============================



export async function getTrendingTVShows() {

  return await fetchTMDB(
    "/trending/tv/week"
  );

}


// ==============================
// POPULAR TV SHOWS
// ==============================

export async function getPopularTVShows() {

  return await fetchTMDB(
    "/tv/popular"
  );

}


// ==============================
// TOP RATED TV SHOWS
// ==============================

export async function getTopRatedTVShows() {

  return await fetchTMDB(
    "/tv/top_rated"
  );

}


// ==============================
// TV SHOWS AIRING TODAY
// ==============================

export async function getAiringTodayTVShows() {

  return await fetchTMDB(
    "/tv/airing_today"
  );

}


// ==============================
// TV SHOW VIDEOS / TRAILERS
// ==============================

export async function getTVVideos(tvId) {

  return await fetchTMDB(
    `/tv/${tvId}/videos`
  );

}