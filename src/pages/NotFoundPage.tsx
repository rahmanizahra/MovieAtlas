import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { useI18n } from '../i18n/useI18n';

export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <EmptyState title={t('notFound.title')} message={t('notFound.message')} />
      <div className="text-center">
        <Link to="/" className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">
          {t('notFound.backHome')}
        </Link>
      </div>
    </div>
  );
}
