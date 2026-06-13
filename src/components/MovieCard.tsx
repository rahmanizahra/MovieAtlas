import { Heart } from 'lucide-react';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/useI18n';
import { MovieSummary } from '../types/tmdb';
import { formatReleaseYear } from '../utils/format';
import { getImageUrl, getPosterAlt } from '../utils/images';
import { RatingBadge } from './RatingBadge';

export type MovieCardMovie = Pick<
  MovieSummary,
  'id' | 'title' | 'poster_path' | 'backdrop_path' | 'release_date' | 'vote_average'
>;

interface MovieCardProps {
  movie: MovieCardMovie;
  isFavorite?: boolean;
  onToggleFavorite?: (movie: MovieCardProps['movie']) => void;
}

export const MovieCard = memo(function MovieCard({ movie, isFavorite = false, onToggleFavorite }: MovieCardProps) {
  const { t } = useI18n();

  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-glow">
      <Link to={`/movie/${movie.id}`} className="block" aria-label={t('details.viewMovie', { title: movie.title })}>
        <div className="relative aspect-[2/3] overflow-hidden bg-slate-900">
          {movie.poster_path ? (
            <img
              src={getImageUrl(movie.poster_path, 'w500')}
              alt={getPosterAlt(movie.title)}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-slate-500">
              {t('common.posterUnavailable')}
            </div>
          )}
          <div className="absolute left-3 top-3">
            <RatingBadge rating={movie.vote_average} />
          </div>
        </div>
      </Link>
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">{movie.title}</h3>
          <p className="mt-1 text-xs text-slate-400">{formatReleaseYear(movie.release_date)}</p>
        </div>
        {onToggleFavorite ? (
          <button
            type="button"
            aria-label={
              isFavorite
                ? t('details.removeFavoritesAria', { title: movie.title })
                : t('details.addFavoritesAria', { title: movie.title })
            }
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(movie)}
            className="rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-rose-300"
          >
            <Heart aria-hidden="true" className={`h-5 w-5 ${isFavorite ? 'fill-rose-400 text-rose-400' : ''}`} />
          </button>
        ) : null}
      </div>
    </article>
  );
});
