import { useInfiniteQuery } from '@tanstack/react-query';
import { movieApi } from '../api/movies';

type MovieListKind = 'trending' | 'popular' | 'topRated' | 'search';

interface UseInfiniteMoviesOptions {
  kind: MovieListKind;
  query?: string;
  enabled?: boolean;
}

export function useInfiniteMovies({ kind, query = '', enabled = true }: UseInfiniteMoviesOptions) {
  return useInfiniteQuery({
    queryKey: ['movies', kind, query],
    enabled,
    initialPageParam: 1,
    queryFn: ({ pageParam }) => {
      if (kind === 'trending') return movieApi.getTrending(pageParam);
      if (kind === 'popular') return movieApi.getPopular(pageParam);
      if (kind === 'topRated') return movieApi.getTopRated(pageParam);
      return movieApi.search(query, pageParam);
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.page >= Math.min(lastPage.total_pages, 500)) {
        return undefined;
      }

      return lastPage.page + 1;
    },
  });
}
