import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FavoriteMovie } from '../types/tmdb';

interface RecentlyViewedState {
  movies: FavoriteMovie[];
  addRecent: (movie: FavoriteMovie) => void;
  clearRecent: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      movies: [],
      addRecent: (movie) =>
        set((state) => ({
          movies: [movie, ...state.movies.filter((item) => item.id !== movie.id)].slice(0, 8),
        })),
      clearRecent: () => set({ movies: [] }),
    }),
    { name: 'cinescope-recently-viewed' },
  ),
);
