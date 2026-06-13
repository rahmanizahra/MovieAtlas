import { EmptyState } from '../components/EmptyState';
import { MovieCard } from '../components/MovieCard';
import { useI18n } from '../i18n/useI18n';
import { useFavoritesStore } from '../store/favoritesStore';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';

export default function FavoritesPage() {
  const { t } = useI18n();
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const recentMovies = useRecentlyViewedStore((state) => state.movies);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black text-white sm:text-5xl">{t('favorites.title')}</h1>
        <p className="mt-3 text-slate-300">{t('favorites.subtitle')}</p>
      </div>
      {favorites.length ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} isFavorite onToggleFavorite={toggleFavorite} />
          ))}
        </div>
      ) : (
        <EmptyState title={t('favorites.emptyTitle')} message={t('favorites.emptyMessage')} />
      )}
      {recentMovies.length ? (
        <section>
          <h2 className="mb-5 text-2xl font-bold text-white">{t('favorites.recentlyViewed')}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {recentMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} isFavorite={favorites.some((favorite) => favorite.id === movie.id)} onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
