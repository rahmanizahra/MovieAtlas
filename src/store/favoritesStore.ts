import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FavoriteMovie, MovieDetails, MovieSummary } from '../types/tmdb';

interface FavoritesState {
  favorites: FavoriteMovie[];
  addFavorite: (movie: FavoriteMovie) => void;
  removeFavorite: (movieId: number) => void;
  toggleFavorite: (movie: FavoriteMovie) => void;
  isFavorite: (movieId: number) => boolean;
  clearFavorites: () => void;
}

export function toFavoriteMovie(movie: MovieSummary | MovieDetails): FavoriteMovie {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (movie) =>
        set((state) => {
          if (state.favorites.some((favorite) => favorite.id === movie.id)) {
            return state;
          }

          return { favorites: [movie, ...state.favorites] };
        }),
      removeFavorite: (movieId) =>
        set((state) => ({
          favorites: state.favorites.filter((favorite) => favorite.id !== movieId),
        })),
      toggleFavorite: (movie) => {
        if (get().isFavorite(movie.id)) {
          get().removeFavorite(movie.id);
          return;
        }

        get().addFavorite(movie);
      },
      isFavorite: (movieId) => get().favorites.some((favorite) => favorite.id === movieId),
      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'cinescope-favorites',
      partialize: (state) => ({ favorites: state.favorites }),
    },
  ),
);
