import React from 'react';
import { useI18n } from '../../context/I18nContext';
import { ArrowUpRight, Heart, ShieldCheck } from 'lucide-react';
import { GithubIcon } from '../ui/GithubIcon';
import { Link } from '../ui/Link';
import { LEGAL_KEYS, LEGAL_ROUTES } from '../../config/site';

/** Secciones de la portada (mismos ids que HomePage y la cabecera). */
const PRODUCT_LINKS = [
  { href: '/#como-funciona', key: 'nav.howItWorks' },
  { href: '/#emulador', key: 'nav.emulator' },
  { href: '/#audiencia', key: 'nav.useCases' },
  { href: '/atajos', key: 'nav.shortcuts' },
  { href: '/#privacidad', key: 'footer.product.privacy' },
] as const;

const PROJECT_LINKS = [
  { href: 'https://github.com/DaniQB99/pacho', key: 'footer.project.app' },
  { href: 'https://github.com/DaniQB99/pacho-app', key: 'footer.project.web' },
] as const;

const LINK_CLASS =
  'inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pacho-green';

const HEADING_CLASS = 'text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white';

const FooterColumn: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <nav aria-label={title}>
    <h2 className={HEADING_CLASS}>{title}</h2>
    <ul className="mt-3 flex flex-col">{children}</ul>
  </nav>
);

export const Footer: React.FC = () => {
  const { t } = useI18n();
  const brand = t('footer.brand');

  return (
    <footer className="w-full border-t border-black/[0.08] bg-slate-100 dark:border-white/[0.08] dark:bg-pacho-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Marca */}
          <div className="lg:col-span-5 flex flex-col gap-5 max-w-md">
            <Link
              href="/"
              className="inline-flex min-h-11 w-fit items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pacho-green"
            >
              <span className="w-10 h-10 rounded-2xl overflow-hidden">
                <img
              src="/pacho-icon-192.png"
              alt=""
              width={40}
              height={40}
              decoding="async"
              className="w-full h-full object-cover"
            />
              </span>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">{brand}</span>
            </Link>
            <p className="text-base leading-relaxed text-slate-700 dark:text-zinc-300">{t('footer.tagline')}</p>
            <p className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              <ShieldCheck className="mt-0.5 w-4 h-4 shrink-0 text-pacho-greenDark dark:text-pacho-green" aria-hidden="true" />
              <span>{t('footer.disclaimer')}</span>
            </p>
          </div>

          {/* Enlaces */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            <FooterColumn title={t('footer.product.label')}>
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={LINK_CLASS}>
                    {t(item.key)}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={t('footer.legal.label')}>
              {LEGAL_KEYS.map((key) => (
                <li key={key}>
                  <Link href={LEGAL_ROUTES[key]} className={LINK_CLASS}>
                    {t(`footer.legal.${key}`)}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={t('footer.project.label')}>
              {PROJECT_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                    <span aria-hidden="true" className="inline-flex">
                      <GithubIcon className="w-4 h-4" />
                    </span>
                    <span>{t(item.key)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                    <span className="sr-only">{t('footer.newTab')}</span>
                  </a>
                </li>
              ))}
            </FooterColumn>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-600 dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} {brand}. {t('footer.rights')}
          </p>
          <p>
            {t('footer.madeWith')}{' '}
            <Heart className="inline w-3.5 h-3.5 align-[-2px] text-pacho-expense fill-pacho-expense" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
};
