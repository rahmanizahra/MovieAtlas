import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { InfiniteScrollLoader } from '../components/InfiniteScrollLoader';
import { MovieGrid } from '../components/MovieGrid';
import { SearchBar } from '../components/SearchBar';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useInfiniteMovies } from '../hooks/useInfiniteMovies';
import { useI18n } from '../i18n/useI18n';
import { toFavoriteMovie, useFavoritesStore } from '../store/favoritesStore';

export default function SearchPage() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(urlQuery);
  const debouncedQuery = useDebouncedValue(query.trim(), 450);
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const favoriteIds = useMemo(() => new Set(favorites.map((favorite) => favorite.id)), [favorites]);

  useEffect(() => {
    if (debouncedQuery) {
      setSearchParams({ q: debouncedQuery }, { replace: true });
      return;
    }

    setSearchParams({}, { replace: true });
  }, [debouncedQuery, setSearchParams]);

  const searchQuery = useInfiniteMovies({
    kind: 'search',
    query: debouncedQuery,
    enabled: debouncedQuery.length > 1,
  });
  const movies = searchQuery.data?.pages.flatMap((page) => page.results) ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white sm:text-5xl">{t('search.title')}</h1>
        <p className="mt-3 max-w-2xl text-slate-300">{t('search.subtitle')}</p>
      </div>
      <SearchBar value={query} onChange={setQuery} onSubmit={setQuery} autoFocus />
      {!debouncedQuery ? (
        <EmptyState title={t('search.startTitle')} message={t('search.startMessage')} />
      ) : searchQuery.isError ? (
        <ErrorState message={t('search.error')} onRetry={() => searchQuery.refetch()} />
      ) : movies.length === 0 && !searchQuery.isLoading ? (
        <EmptyState title={t('search.emptyTitle')} message={t('search.emptyMessage', { query: debouncedQuery })} />
      ) : (
        <>
          <MovieGrid
            movies={movies}
            isLoading={searchQuery.isLoading}
            favoriteIds={favoriteIds}
            onToggleFavorite={(movie) => toggleFavorite(toFavoriteMovie(movie))}
          />
          {movies.length ? (
            <InfiniteScrollLoader
              isFetching={searchQuery.isFetchingNextPage}
              hasNextPage={Boolean(searchQuery.hasNextPage)}
              onLoadMore={() => searchQuery.fetchNextPage()}
            />
          ) : null}
        </>
      )}
    </div>
  );
}
