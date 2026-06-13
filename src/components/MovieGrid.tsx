import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';
import { MovieSummary } from '../types/tmdb';

interface MovieGridProps {
  movies: MovieSummary[];
  isLoading?: boolean;
  favoriteIds?: Set<number>;
  onToggleFavorite?: (movie: MovieSummary) => void;
}

export function MovieGrid({ movies, isLoading = false, favoriteIds = new Set(), onToggleFavorite }: MovieGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favoriteIds.has(movie.id)}
          onToggleFavorite={onToggleFavorite ? () => onToggleFavorite(movie) : undefined}
        />
      ))}
    </div>
  );
}
