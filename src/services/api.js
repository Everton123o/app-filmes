import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || '';
const BASE_URL = 'https://www.omdbapi.com/';

const omdb = axios.create({ baseURL: BASE_URL });

export const searchMovies = async (query) => {
  const { data } = await omdb.get('/', {
    params: { s: query, apikey: API_KEY, type: 'movie' },
  });
  if (data.Response === 'False') throw new Error(data.Error);
  return data.Search;
};

export const getMovieDetails = async (imdbID) => {
  const { data } = await omdb.get('/', {
    params: { i: imdbID, apikey: API_KEY, plot: 'short' },
  });
  return data;
};

export const searchWithDetails = async (query) => {
  const results = await searchMovies(query);
  const detailed = await Promise.all(
    results.slice(0, 10).map((m) => getMovieDetails(m.imdbID))
  );
  return detailed;
};
