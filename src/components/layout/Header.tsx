import React, { useEffect, useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Globe, Menu, X, ArrowUpRight } from 'lucide-react';
import { usePathname } from '../../lib/router';
import { SHORTCUTS_ROUTE } from '../../config/site';
import { Link } from '../ui/Link';

/** Secciones de la portada enlazadas desde la cabecera (ids de HomePage). */
const NAV_ITEMS = [
  { anchor: 'como-funciona', key: 'nav.howItWorks' },
  { anchor: 'emulador', key: 'nav.emulator' },
  { anchor: 'audiencia', key: 'nav.useCases' },
  { anchor: 'privacidad', key: 'nav.privacy' },
] as const;

const APP_URL = 'https://pacho-app.vercel.app';

export const Header: React.FC = () => {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Fuera de la portada, las anclas apuntan a la portada (/#seccion).
  const isHome = usePathname() === '/';
  const anchorBase = isHome ? '' : '/';

  // Escape cierra el menú desplegable.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const toggleLanguage = () => {
    setLocale(locale === 'es' ? 'en' : 'es');
  };
  const languageLabel = locale === 'es' ? t('nav.langEn') : t('nav.langEs');
  const themeLabel = theme === 'dark' ? t('nav.themeLight') : t('nav.themeDark');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.08] dark:border-white/[0.08] liquid-glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <a href={isHome ? '#' : '/'} className="flex items-center gap-2 min-[360px]:gap-3 group">
          <div className="w-10 h-10 rounded-2xl overflow-hidden shadow-lg shadow-pacho-green/20 group-hover:scale-105 transition-transform">
            <img
              src="/pacho-icon-192.png"
              alt=""
              width={40}
              height={40}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-pacho-greenInk dark:group-hover:text-pacho-green transition-colors">
              Pacho
            </span>
            <span className="hidden min-[390px]:block text-[10px] font-mono uppercase tracking-wider text-pacho-greenInk dark:text-pacho-green -mt-1 font-bold">
              Finanzas a pachas
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label={t('nav.mainLabel')} className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.anchor}
              href={`${anchorBase}#${item.anchor}`}
              className="min-h-11 inline-flex items-center text-sm font-medium text-slate-600 hover:text-pacho-greenInk dark:hover:text-pacho-green dark:text-zinc-400 transition-colors"
            >
              {t(item.key)}
            </a>
          ))}
          <Link
            href={SHORTCUTS_ROUTE}
            className="min-h-11 inline-flex items-center text-sm font-medium text-slate-600 hover:text-pacho-greenInk dark:hover:text-pacho-green dark:text-zinc-400 transition-colors"
          >
            {t('nav.shortcuts')}
          </Link>
        </nav>

        {/* Controls & CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageLabel}
            title={languageLabel}
            className="min-h-11 flex items-center gap-1.5 px-3 rounded-xl text-xs font-semibold border border-black/10 hover:border-pacho-green text-slate-700 hover:text-pacho-greenInk dark:hover:text-pacho-green dark:border-white/10 dark:text-zinc-300 dark:hover:border-pacho-green transition-all"
          >
            <Globe className="w-3.5 h-3.5 text-pacho-greenInk dark:text-pacho-green" aria-hidden="true" />
            <span className="uppercase">{locale}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-700 hover:text-pacho-greenInk dark:hover:text-pacho-green border border-black/10 hover:border-pacho-green dark:border-white/10 dark:text-zinc-400 transition-all"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-pacho-gold" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 flex items-center gap-2 px-4 rounded-xl bg-pacho-green hover:bg-pacho-greenBright text-black font-bold text-xs sm:text-sm shadow-lg shadow-pacho-green/20 hover:shadow-pacho-green/30 transition-all"
          >
            <span>{t('nav.openApp')}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile controls: CTA siempre visible; idioma y tema viven en el menú */}
        <div className="flex lg:hidden items-center gap-1">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 flex items-center gap-1 whitespace-nowrap px-2.5 min-[360px]:px-3.5 rounded-xl bg-pacho-green hover:bg-pacho-greenBright text-black font-bold text-xs shadow-lg shadow-pacho-green/20 transition-colors"
          >
            <span>{t('nav.openApp')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-movil"
            className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="menu-movil"
          aria-label={t('nav.mainLabel')}
          className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain px-4 pt-3 pb-6 border-t border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0c100e] flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.anchor}
              href={`${anchorBase}#${item.anchor}`}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 flex items-center text-base font-medium text-slate-700 dark:text-zinc-300 py-2 border-b border-black/5 dark:border-white/5"
            >
              {t(item.key)}
            </a>
          ))}
          <Link
            href={SHORTCUTS_ROUTE}
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-11 flex items-center text-base font-medium text-slate-700 dark:text-zinc-300 py-2 border-b border-black/5 dark:border-white/5"
          >
            {t('nav.shortcuts')}
          </Link>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 w-full flex items-center justify-center py-3 rounded-xl bg-pacho-green text-black font-bold text-sm mt-2"
          >
            {t('nav.openApp')}
          </a>
          <div className="flex items-center gap-2 mt-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={languageLabel}
              className="min-h-11 flex-1 flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold border border-black/10 dark:border-white/10 text-slate-700 dark:text-zinc-300"
            >
              <Globe className="w-3.5 h-3.5 text-pacho-greenInk dark:text-pacho-green" aria-hidden="true" />
              <span className="uppercase">{locale}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              className="min-h-11 flex-1 flex items-center justify-center rounded-xl text-slate-700 dark:text-zinc-300 border border-black/10 dark:border-white/10"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-pacho-gold" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
