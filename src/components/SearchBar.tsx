import { Search, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useI18n } from '../i18n/useI18n';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  autoFocus?: boolean;
}

export function SearchBar({ value, onChange, onSubmit, autoFocus = false }: SearchBarProps) {
  const [draft, setDraft] = useState(value);
  const { direction, t } = useI18n();

  useEffect(() => {
    setDraft(value);
  }, [value]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.(draft.trim());
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="relative">
      <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <label htmlFor="movie-search" className="sr-only">
        {t('search.label')}
      </label>
      <input
        id="movie-search"
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          onChange(event.target.value);
        }}
        autoFocus={autoFocus}
        dir={direction}
        placeholder={t('search.placeholder')}
        className="w-full rounded-2xl border border-white/10 bg-white/10 py-4 pl-12 pr-12 text-white placeholder:text-slate-500 transition focus:border-cyan-300"
      />
      {draft ? (
        <button
          type="button"
          aria-label={t('search.clear')}
          onClick={() => {
            setDraft('');
            onChange('');
            onSubmit?.('');
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      ) : null}
    </form>
  );
}
