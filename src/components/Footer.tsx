import { useI18n } from '../i18n/useI18n';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-500">
      <p>{t('footer.tmdb')}</p>
    </footer>
  );
}
