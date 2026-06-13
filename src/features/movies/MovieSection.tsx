import { ErrorState } from '../../components/ErrorState';
import { InfiniteScrollLoader } from '../../components/InfiniteScrollLoader';
import { MovieGrid } from '../../components/MovieGrid';
import { useInfiniteMovies } from '../../hooks/useInfiniteMovies';
import { useI18n } from '../../i18n/useI18n';
import { useFavoritesStore, toFavoriteMovie } from '../../store/favoritesStore';
import { MovieSummary } from '../../types/tmdb';

interface MovieSectionProps {
  title: string;
  description: string;
  kind: 'trending' | 'popular' | 'topRated';
}

export function MovieSection({ title, description, kind }: MovieSectionProps) {
  const query = useInfiniteMovies({ kind });
  const { t } = useI18n();
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const favoriteIds = new Set(favorites.map((favorite) => favorite.id));
  const movies = query.data?.pages.flatMap((page) => page.results) ?? [];

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <p className="mt-1 text-sm text-slate-400">{description}</p>
      </div>
      {query.isError ? (
        <ErrorState message={t('movies.error')} onRetry={() => query.refetch()} />
      ) : (
        <>
          <MovieGrid
            movies={movies}
            isLoading={query.isLoading}
            favoriteIds={favoriteIds}
            onToggleFavorite={(movie: MovieSummary) => toggleFavorite(toFavoriteMovie(movie))}
          />
          {movies.length ? (
            <InfiniteScrollLoader
              isFetching={query.isFetchingNextPage}
              hasNextPage={Boolean(query.hasNextPage)}
              onLoadMore={() => query.fetchNextPage()}
            />
          ) : null}
        </>
      )}
    </section>
  );
}
