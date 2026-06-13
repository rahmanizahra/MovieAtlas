import { MovieSection } from '../features/movies/MovieSection';
import { useI18n } from '../i18n/useI18n';

export default function HomePage() {
  const { t } = useI18n();

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl sm:p-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{t('home.eyebrow')}</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
            {t('home.title')}
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg">
            {t('home.subtitle')}
          </p>
        </div>
      </section>
      <MovieSection title={t('home.trendingTitle')} description={t('home.trendingDescription')} kind="trending" />
      <MovieSection title={t('home.popularTitle')} description={t('home.popularDescription')} kind="popular" />
      <MovieSection title={t('home.topRatedTitle')} description={t('home.topRatedDescription')} kind="topRated" />
    </div>
  );
}
