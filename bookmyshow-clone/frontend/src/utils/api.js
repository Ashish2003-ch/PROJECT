// const BASE_URL = process.env.REACT_APP_TMDB_API_BASE_URL;
// const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

// export const fetchPopularMovies = async () => {
//   const res = await fetch(
//     `${BASE_URL}/movie/popular?api_key=${API_KEY}`
//   );
//   const data = await res.json();
//   return data.results;
// };

// export const fetchMovieDetails = async (id) => {
//   const res = await fetch(
//     `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
//   );
//   return res.json();
// };
   

const BASE_URL = process.env.REACT_APP_TMDB_API_BASE_URL;
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

// Popular movies
export const fetchPopularMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await res.json();
  return data.results;
};

// Upcoming movies (Coming Soon)
export const fetchComingSoonMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}`);
  const data = await res.json();
  return data.results;
};

// Movie details
export const fetchMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  return res.json();
};