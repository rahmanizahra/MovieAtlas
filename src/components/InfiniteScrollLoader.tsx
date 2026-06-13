import { useI18n } from '../i18n/useI18n';

interface InfiniteScrollLoaderProps {
  isFetching: boolean;
  hasNextPage: boolean;
  onLoadMore: () => void;
}

export function InfiniteScrollLoader({ isFetching, hasNextPage, onLoadMore }: InfiniteScrollLoaderProps) {
  const { t } = useI18n();

  if (!hasNextPage) {
    return <p className="py-8 text-center text-sm text-slate-500">{t('common.endReached')}</p>;
  }

  return (
    <div className="flex justify-center py-8">
      <button
        type="button"
        disabled={isFetching}
        onClick={onLoadMore}
        className="rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/20 disabled:cursor-wait disabled:opacity-60"
      >
        {isFetching ? t('common.loading') : t('common.loadMore')}
      </button>
    </div>
  );
}
