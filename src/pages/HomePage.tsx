import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Hero } from '../components/sections/Hero';
import { InteractivePhoneEmulator } from '../components/emulator/InteractivePhoneEmulator';
import { ScrollStory } from '../components/landing/ScrollStory';
import { FeatureSection } from '../components/landing/FeatureSection';
import { AppCtaLink, CtaSection, EmulatorCta, FaqSection, MobileStickyCta, PrivacySection } from '../components/landing/ClosingSections';
import { FEATURE_SCREENSHOTS, POSES } from '../components/landing/landingMedia';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { Link } from '../components/ui/Link';
import { usePageMeta } from '../lib/pageMeta';
import { SHORTCUTS_ROUTE, absoluteUrl } from '../config/site';

/**
 * Portada por escenas: hero → «Cómo funciona» (escena fija que avanza con el
 * scroll) → demo en vivo → una idea por sección (lados alternos) →
 * privacidad → «Empieza hoy».
 */
export const HomePage: React.FC = () => {
  const { t } = useI18n();
  usePageMeta({ canonical: absoluteUrl('/') });

  // Al llegar desde otra página con un ancla (/#emulador), baja a la sección.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <ScrollStory />
      <InteractivePhoneEmulator />
      <EmulatorCta />
      <FeatureSection
        id="audiencia"
        label={t('landing.audience.label')}
        title={t('landing.audience.title')}
        body={t('landing.audience.body')}
        screenshot={FEATURE_SCREENSHOTS.audience}
        pose={POSES.companions}
        imageAlt={t('landing.audience.imageAlt')}
        muted
      >
        <AppCtaLink className="mt-8 w-full sm:w-auto" />
      </FeatureSection>
      <FeatureSection
        id="captura"
        label={t('landing.capture.label')}
        title={t('landing.capture.title')}
        body={t('landing.capture.body')}
        screenshot={FEATURE_SCREENSHOTS.capture}
        pose={POSES.catching}
        imageAlt={t('landing.capture.imageAlt')}
        reverse
      >
        <Link
          href={SHORTCUTS_ROUTE}
          className="mt-8 w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-pacho-green hover:bg-pacho-greenBright text-black font-extrabold shadow-xl shadow-pacho-green/25 transition-colors"
        >
          <span>{t('landing.capture.cta')}</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </FeatureSection>
      <FeatureSection
        id="pacho-guia"
        label={t('landing.guide.label')}
        title={t('landing.guide.title')}
        body={t('landing.guide.body')}
        screenshot={FEATURE_SCREENSHOTS.guide}
        pose={POSES.smart}
        imageAlt={t('landing.guide.imageAlt')}
      />
      <PrivacySection />
      <FaqSection />
      <CtaSection />
      {/* Hueco para que la barra fija móvil no tape el cierre ni el footer */}
      <div aria-hidden="true" className="h-24 sm:hidden" />
      <MobileStickyCta />
    </MotionConfig>
  );
};
