import { MovieDetails, MovieSummary, TmdbPaginatedResponse } from '../types/tmdb';
import { tmdbRequest } from './tmdbClient';

export const movieApi = {
  getTrending: (page = 1) =>
    tmdbRequest<TmdbPaginatedResponse<MovieSummary>>('/trending/movie/week', { page }),
  getPopular: (page = 1) =>
    tmdbRequest<TmdbPaginatedResponse<MovieSummary>>('/movie/popular', { page }),
  getTopRated: (page = 1) =>
    tmdbRequest<TmdbPaginatedResponse<MovieSummary>>('/movie/top_rated', { page }),
  search: (query: string, page = 1) =>
    tmdbRequest<TmdbPaginatedResponse<MovieSummary>>('/search/movie', {
      query,
      page,
      include_adult: 'false',
    }),
  getDetails: (id: string | number) =>
    tmdbRequest<MovieDetails>(`/movie/${id}`, {
      append_to_response: 'credits,similar',
    }),
};
