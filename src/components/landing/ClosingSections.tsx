import React from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { LEGAL_ROUTES } from '../../config/site';
import { Link } from '../ui/Link';
import { FeatureSection, SectionLabel } from './FeatureSection';
import { Reveal } from './Parallax';
import { POSES } from './landingMedia';

/** Dirección de la app (la misma que ya usaban la cabecera y el hero). */
export const APP_URL = 'https://pacho-app.vercel.app';

const PRIVACY_POINTS = ['p1', 'p2', 'p3', 'p4'] as const;

/** Privacidad en 4 puntos, sacados de src/content/legal/privacy-policy.es.md. */
export const PrivacySection: React.FC = () => {
  const { t } = useI18n();
  return (
    <FeatureSection
      id="privacidad"
      label={t('landing.privacy.label')}
      title={t('landing.privacy.title')}
      body={t('landing.privacy.body')}
      pose={POSES.guardian}
      imageAlt={t('landing.privacy.imageAlt')}
      reverse
      muted
    >
      <ul className="mt-8 flex flex-col gap-4 max-w-xl">
        {PRIVACY_POINTS.map((key) => (
          <li key={key} className="flex items-start gap-3 text-slate-700 dark:text-zinc-200">
            <ShieldCheck className="w-5 h-5 mt-0.5 shrink-0 text-pacho-greenDark dark:text-pacho-green" aria-hidden="true" />
            <span className="text-base leading-relaxed">{t(`landing.privacy.points.${key}`)}</span>
          </li>
        ))}
      </ul>
      <Link
        href={LEGAL_ROUTES.privacy}
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl px-1 font-semibold text-pacho-greenDark hover:text-pacho-green dark:text-pacho-green dark:hover:text-pacho-greenBright underline-offset-4 hover:underline"
      >
        <span>{t('landing.privacy.policyLink')}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </FeatureSection>
  );
};

/** Cierre «Empieza hoy». */
export const CtaSection: React.FC = () => {
  const { t } = useI18n();
  return (
    <section id="empieza" aria-labelledby="empieza-titulo" className="scroll-mt-20 py-24 lg:py-32">
      <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[40px] px-6 py-16 sm:px-12 text-center pacho-card">
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-pacho-green/20 blur-[120px] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-center">
            <SectionLabel>{t('landing.cta.label')}</SectionLabel>
            <h2
              id="empieza-titulo"
              className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              {t('landing.cta.title')}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-zinc-300 max-w-xl">
              {t('landing.cta.body')}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-pacho-green hover:bg-pacho-greenBright text-black font-extrabold shadow-xl shadow-pacho-green/25 transition-colors"
              >
                <span>{t('landing.cta.primary')}</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#emulador"
                className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-black/15 bg-black/5 hover:bg-black/10 text-slate-900 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white font-semibold transition-colors"
              >
                <span>{t('landing.cta.secondary')}</span>
                <ArrowRight className="w-4 h-4 text-pacho-greenDark dark:text-pacho-green" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
