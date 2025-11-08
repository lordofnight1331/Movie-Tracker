import axios from 'axios';

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = process.env.REACT_APP_TMDB_BASE_URL;
export const IMAGE_BASE_URL = process.env.REACT_APP_TMDB_IMAGE_BASE_URL;

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Movie endpoints
export const getTrendingMovies = async () => {
  const response = await tmdbApi.get('/trending/movie/week');
  return response.data;
};

export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/popular', {
    params: { page },
  });
  return response.data;
};

export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/top_rated', {
    params: { page },
  });
  return response.data;
};

export const getMovieDetails = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}`, {
    params: {
      append_to_response: 'credits,videos',
    },
  });
  return response.data;
};

export const searchMovies = async (query, page = 1) => {
  const response = await tmdbApi.get('/search/movie', {
    params: { query, page },
  });
  return response.data;
};

// TV Show endpoints
export const getTrendingTvShows = async () => {
  const response = await tmdbApi.get('/trending/tv/week');
  return response.data;
};

export const getPopularTvShows = async (page = 1) => {
  const response = await tmdbApi.get('/tv/popular', {
    params: { page },
  });
  return response.data;
};

export const getTopRatedTvShows = async (page = 1) => {
  const response = await tmdbApi.get('/tv/top_rated', {
    params: { page },
  });
  return response.data;
};

export const getTvShowDetails = async (id) => {
  const response = await tmdbApi.get(`/tv/${id}`, {
    params: {
      append_to_response: 'credits,videos',
    },
  });
  return response.data;
};

export const searchTvShows = async (query, page = 1) => {
  const response = await tmdbApi.get('/search/tv', {
    params: { query, page },
  });
  return response.data;
};

// Combined search
export const searchMulti = async (query, page = 1) => {
  const response = await tmdbApi.get('/search/multi', {
    params: { query, page },
  });
  return response.data;
};

export default tmdbApi;
