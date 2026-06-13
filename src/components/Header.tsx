import { Film, Heart, Search } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useI18n } from '../i18n/useI18n';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
  }`;

export function Header() {
  const { language, setLanguage, t } = useI18n();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-black tracking-tight text-white">
          <span className="rounded-2xl bg-cyan-300 p-2 text-slate-950">
            <Film aria-hidden="true" className="h-5 w-5" />
          </span>
          {t('app.name')}
        </NavLink>
        <div className="flex items-center gap-3">
          <nav aria-label={t('nav.primary')} className="flex items-center gap-1">
            <NavLink to="/search" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <Search aria-hidden="true" className="h-4 w-4" />
                {t('nav.search')}
              </span>
            </NavLink>
            <NavLink to="/favorites" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <Heart aria-hidden="true" className="h-4 w-4" />
                {t('nav.favorites')}
              </span>
            </NavLink>
          </nav>
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-label={t('lang.label')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                language === 'en' ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('lang.en')}
            </button>
            <button
              type="button"
              onClick={() => setLanguage('fa')}
              aria-label={t('lang.label')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                language === 'fa' ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('lang.fa')}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
