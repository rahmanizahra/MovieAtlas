import { useQuery } from '@tanstack/react-query';
import { Calendar, Clock, Share2 } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { movieApi } from '../api/movies';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { GenreTag } from '../components/GenreTag';
import { MovieGrid } from '../components/MovieGrid';
import { RatingBadge } from '../components/RatingBadge';
import { useI18n } from '../i18n/useI18n';
import { SkeletonCard } from '../components/SkeletonCard';
import { toFavoriteMovie, useFavoritesStore } from '../store/favoritesStore';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';
import { formatReleaseYear, formatRuntime } from '../utils/format';
import { getImageUrl, getPosterAlt } from '../utils/images';

export default function MovieDetailsPage() {
  const { locale, t } = useI18n();
  const { id } = useParams();
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) => (id ? state.isFavorite(Number(id)) : false));
  const favorites = useFavoritesStore((state) => state.favorites);
  const favoriteIds = useMemo(() => new Set(favorites.map((favorite) => favorite.id)), [favorites]);
  const addRecent = useRecentlyViewedStore((state) => state.addRecent);
  const query = useQuery({
    queryKey: ['movie', id],
    queryFn: () => movieApi.getDetails(id ?? ''),
    enabled: Boolean(id),
  });

  useEffect(() => {
    if (query.data) {
      addRecent(toFavoriteMovie(query.data));
    }
  }, [addRecent, query.data]);

  if (query.isLoading) {
    return (
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
        <SkeletonCard />
        <div className="space-y-4">
          <div className="h-10 w-3/4 animate-pulse rounded bg-slate-800" />
          <div className="h-32 animate-pulse rounded bg-slate-800" />
        </div>
      </div>
    );
  }

  if (query.isError || !query.data) {
    return <ErrorState message={t('details.error')} onRetry={() => query.refetch()} />;
  }

  const movie = query.data;
  const cast = movie.credits.cast.slice(0, 10);
  const similar = movie.similar.results.slice(0, 12);

  async function shareMovie() {
    if (navigator.share) {
      await navigator.share({ title: movie.title, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  }

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05]">
        {movie.backdrop_path ? (
          <img
            src={getImageUrl(movie.backdrop_path, 'w1280')}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
        <div className="relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[18rem_1fr]">
          <img
            src={getImageUrl(movie.poster_path, 'w500')}
            alt={getPosterAlt(movie.title)}
            className="w-full max-w-72 rounded-3xl border border-white/10 object-cover shadow-2xl"
            loading="eager"
          />
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <RatingBadge rating={movie.vote_average} />
              <span className="inline-flex items-center gap-1 text-sm text-slate-300">
                <Calendar aria-hidden="true" className="h-4 w-4" />
                {formatReleaseYear(movie.release_date, locale)}
              </span>
              <span className="inline-flex items-center gap-1 text-sm text-slate-300">
                <Clock aria-hidden="true" className="h-4 w-4" />
                {formatRuntime(movie.runtime, locale)}
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">{movie.title}</h1>
            {movie.tagline ? <p className="mt-3 text-lg italic text-cyan-200">{movie.tagline}</p> : null}
            <p className="mt-5 max-w-3xl leading-7 text-slate-300">{movie.overview}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <GenreTag key={genre.id} name={genre.name} />
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => toggleFavorite(toFavoriteMovie(movie))}
                className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
              >
                {isFavorite ? t('common.removeFavorite') : t('common.addFavorite')}
              </button>
              <button
                type="button"
                onClick={shareMovie}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <Share2 aria-hidden="true" className="h-4 w-4" />
                {t('common.share')}
              </button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold text-white">{t('details.cast')}</h2>
        {cast.length ? (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {cast.map((person) => (
              <article key={person.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <img
                  src={getImageUrl(person.profile_path, 'w185')}
                  alt={person.name}
                  className="aspect-[3/4] w-full rounded-xl object-cover"
                  loading="lazy"
                />
                <h3 className="mt-3 text-sm font-semibold text-white">{person.name}</h3>
                <p className="text-xs text-slate-400">{person.character}</p>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title={t('details.castUnavailableTitle')} message={t('details.castUnavailableMessage')} />
        )}
      </section>
      <section>
        <h2 className="mb-5 text-2xl font-bold text-white">{t('details.similar')}</h2>
        {similar.length ? (
          <MovieGrid movies={similar} favoriteIds={favoriteIds} onToggleFavorite={(item) => toggleFavorite(toFavoriteMovie(item))} />
        ) : (
          <EmptyState title={t('details.similarEmptyTitle')} message={t('details.similarEmptyMessage')} />
        )}
      </section>
    </div>
  );
}
