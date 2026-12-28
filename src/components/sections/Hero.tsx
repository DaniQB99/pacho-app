import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import { PhoneFrame } from '../landing/PhoneFrame';
import { APP_URL } from '../landing/ClosingSections';
import { HERO_SCREENSHOT, POSES } from '../landing/landingMedia';

export const Hero: React.FC = () => {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // Al bajar, el móvil sube y el texto se atenúa; al subir vuelve (scroll nativo).
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  return (
    <section ref={ref} className="relative pt-12 pb-8 md:pb-16 lg:pt-20 lg:pb-24 overflow-hidden">
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[380px] bg-pacho-green/15 blur-[140px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-14 md:gap-8 items-center">
          <motion.div
            style={reduced ? undefined : { opacity: copyOpacity }}
            className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-pacho-green/10 border border-pacho-green/25 text-pacho-greenInk dark:text-pacho-green text-xs font-bold uppercase tracking-wider mb-6"
            >
              {t('hero.badge')}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900 dark:text-white"
            >
              {t('hero.titleLine1')}{' '}
              <span className="bg-gradient-to-r from-pacho-greenDark via-[#00A865] to-[#00A865] dark:via-pacho-green dark:to-emerald-400 bg-clip-text text-transparent">
                {t('hero.titleLine2')}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-zinc-300 max-w-xl leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row md:flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-12 flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-pacho-green hover:bg-pacho-greenBright text-black font-extrabold text-sm sm:text-base shadow-xl shadow-pacho-green/25 transition-colors"
              >
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#emulador"
                className="w-full sm:w-auto min-h-12 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-black/15 bg-black/5 hover:bg-black/10 text-slate-900 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <span>{t('hero.ctaSecondary')}</span>
                <ChevronDown className="w-4 h-4 text-pacho-greenInk dark:text-pacho-green" aria-hidden="true" />
              </a>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-4 md:max-w-xs lg:max-w-none text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400"
            >
              {t('hero.microcopy')}
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-5 flex justify-center"
          >
            <motion.div style={reduced ? undefined : { y: phoneY }} className="relative">
              <PhoneFrame label={t('hero.phoneLabel')} screenshot={HERO_SCREENSHOT} size="sm" eager />
              <img
                src={POSES.ok.src}
                width={POSES.ok.width}
                height={POSES.ok.height}
                alt={t('hero.mascotAlt')}
                decoding="async"
                className="absolute -left-16 sm:-left-28 md:-left-16 lg:-left-28 -bottom-6 w-28 sm:w-36 md:w-28 lg:w-36 h-auto drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-6 md:mt-12 flex justify-center">
          <a
            href="#como-funciona"
            className="min-h-11 inline-flex items-center gap-2 px-4 rounded-xl text-sm font-medium text-slate-500 hover:text-pacho-greenInk dark:text-zinc-400 dark:hover:text-pacho-green transition-colors"
          >
            <span>{t('hero.scrollCue')}</span>
            <ChevronDown className="w-4 h-4 motion-safe:animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
