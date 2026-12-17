import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Hero } from '../components/sections/Hero';
import { InteractivePhoneEmulator } from '../components/emulator/InteractivePhoneEmulator';
import { ScrollStory } from '../components/landing/ScrollStory';
import { FeatureSection } from '../components/landing/FeatureSection';
import { AppCtaLink, CtaSection, EmulatorCta, FaqSection, MobileStickyCta, PrivacySection } from '../components/landing/ClosingSections';
import { FEATURE_SCREENSHOTS, POSES } from '../components/landing/landingMedia';
import { useI18n } from '../context/I18nContext';
import { usePageMeta } from '../lib/pageMeta';
import { absoluteUrl } from '../config/site';

/**
 * Portada por escenas: hero → «Cómo funciona» (escena fija que avanza con el
 * scroll) → demo en vivo → una idea por sección (lados alternos) →
 * privacidad → «Empieza hoy». La arquitectura técnica (TechPortal) ya no se
 * monta aquí.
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
        <AppCtaLink className="mt-8 w-full sm:w-auto" />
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
