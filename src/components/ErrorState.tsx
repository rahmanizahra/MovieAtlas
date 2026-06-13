import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }: ErrorStateProps) {
  const { t } = useI18n();

  return (
    <div className="rounded-3xl border border-rose-400/20 bg-rose-400/10 p-6 text-center">
      <AlertTriangle aria-hidden="true" className="mx-auto mb-3 h-8 w-8 text-rose-300" />
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm text-slate-300">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
        >
          {t('common.retry')}
        </button>
      ) : null}
    </div>
  );
}
