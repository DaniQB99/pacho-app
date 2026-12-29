import React, { useRef } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Play, Plus, Zap } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { SectionLabel } from '../components/landing/FeatureSection';
import {
  CAPTURE_SETUP_URL,
  SHORTCUT_LINKS,
  SHORTCUTS_VIDEO,
  VIDEO_CHAPTERS,
  type ShortcutId,
  type VideoFormat,
} from '../config/shortcuts';
import { SHORTCUTS_ROUTE, absoluteUrl } from '../config/site';
import { useMediaQuery } from '../lib/useMediaQuery';
import { usePageMeta } from '../lib/pageMeta';

const QUICK: { id: Exclude<ShortcutId, 'auto'>; Icon: typeof ArrowDown; tone: string }[] = [
  { id: 'expense', Icon: ArrowDown, tone: 'text-pacho-expense' },
  { id: 'income', Icon: ArrowUp, tone: 'text-pacho-income' },
];

const STEPS = ['add', 'connect', 'use'] as const;
const STEP_LINES = ['l1', 'l2', 'l3'] as const;

const TITLE_CLASS = 'mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white';
const PRIMARY_CLASS =
  'min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-pacho-green hover:bg-pacho-greenBright text-black font-extrabold shadow-xl shadow-pacho-green/25 transition-colors';
const SECONDARY_CLASS =
  'min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-black/15 bg-black/5 hover:bg-black/10 text-slate-900 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white font-semibold transition-colors';

/** Atajos de iPhone: enlaces para añadirlos, vídeo paso a paso y los mismos pasos por escrito. */
export const ShortcutsPage: React.FC = () => {
  const { t, locale } = useI18n();
  const narrow = useMediaQuery('(max-width: 639px)');
  const videoRef = useRef<HTMLVideoElement>(null);
  usePageMeta({
    title: t('shortcuts.metaTitle'),
    description: t('shortcuts.metaDescription'),
    canonical: absoluteUrl(SHORTCUTS_ROUTE),
  });

  const format: VideoFormat = narrow ? 'tall' : 'wide';
  const videoPath = `/atajos/${locale}-${format}`;

  const playFrom = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    video.scrollIntoView({ block: 'center' });
    // Si el navegador no deja arrancarlo, quedan los controles.
    video.play().catch(() => undefined);
  };

  return (
    <>
      <section aria-labelledby="atajos-titulo" className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-24">
        <div
          className="absolute top-40 left-1/2 -translate-x-1/2 w-[640px] h-[380px] bg-pacho-green/15 blur-[140px] rounded-full pointer-events-none -z-10"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-10">
            <div className="max-w-2xl">
              <SectionLabel>{t('shortcuts.label')}</SectionLabel>
              <h1
                id="atajos-titulo"
                className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-slate-900 dark:text-white"
              >
                {t('shortcuts.title')}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-300">
                {t('shortcuts.body')}
              </p>
            </div>
            {/* En el ordenador, el código lleva esta misma página al iPhone. */}
            <figure className="hidden md:flex shrink-0 flex-col items-center gap-3">
              <img
                src="/atajos/qr.svg"
                width={148}
                height={148}
                alt={t('shortcuts.qrAlt')}
                className="rounded-2xl bg-white p-3 shadow-lg"
              />
              <figcaption className="text-sm font-semibold text-slate-600 dark:text-zinc-300">
                {t('shortcuts.qrCaption')}
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <article className="pacho-card rounded-[32px] p-6 sm:p-8 flex flex-col items-start">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-pacho-greenDark text-white">
                <Zap className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t('shortcuts.items.auto.title')}
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-zinc-300">{t('shortcuts.items.auto.body')}</p>
              <p className="mt-2 mb-6 text-sm font-semibold text-slate-600 dark:text-zinc-400">
                {t('shortcuts.items.auto.needs')}
              </p>
              <a href={SHORTCUT_LINKS.auto} className={`mt-auto w-full ${PRIMARY_CLASS}`}>
                <Plus className="h-5 w-5" aria-hidden="true" />
                {t('shortcuts.add')}
              </a>
            </article>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {QUICK.map(({ id, Icon, tone }) => (
                <article key={id} className="pacho-card rounded-[28px] p-6 flex flex-col lg:flex-row lg:items-center gap-5">
                  <div className="flex flex-1 items-start gap-4">
                    <Icon className={`mt-1 h-6 w-6 shrink-0 ${tone}`} aria-hidden="true" />
                    <div>
                      <h2 id={`atajo-${id}`} className="text-xl font-extrabold text-slate-900 dark:text-white">
                        {t(`shortcuts.items.${id}.title`)}
                      </h2>
                      <p className="mt-1 text-base text-slate-600 dark:text-zinc-300">{t(`shortcuts.items.${id}.body`)}</p>
                    </div>
                  </div>
                  <a
                    href={SHORTCUT_LINKS[id]}
                    id={`anadir-${id}`}
                    aria-labelledby={`anadir-${id} atajo-${id}`}
                    className={`mt-auto lg:mt-0 shrink-0 ${SECONDARY_CLASS}`}
                  >
                    <Plus className="h-4 w-4 text-pacho-greenInk dark:text-pacho-green" aria-hidden="true" />
                    {t('shortcuts.add')}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="atajos-video-titulo" className="py-20 lg:py-28 bg-slate-100/70 dark:bg-[#0b0f0e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>{t('shortcuts.guide.label')}</SectionLabel>
          <h2 id="atajos-video-titulo" className={TITLE_CLASS}>
            {t('shortcuts.guide.title')}
          </h2>

          {/* La clave cambia con idioma y formato para que el navegador cargue el vídeo nuevo. */}
          <video
            key={videoPath}
            ref={videoRef}
            controls
            muted
            playsInline
            preload="none"
            poster={`${videoPath}.webp`}
            width={SHORTCUTS_VIDEO[format].width}
            height={SHORTCUTS_VIDEO[format].height}
            aria-label={t('shortcuts.guide.videoLabel')}
            className="mt-10 mx-auto h-auto w-full max-w-[400px] sm:max-w-none rounded-[28px] bg-[#080b0a] shadow-2xl"
          >
            <source src={`${videoPath}.mp4`} type="video/mp4" />
          </video>
          <p className="mt-3 mx-auto max-w-xl text-center text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
            {t('shortcuts.guide.videoNote')}
          </p>

          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step} className="pacho-card rounded-[28px] p-6 flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-pacho-green font-extrabold text-black" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {t(`shortcuts.steps.${step}.title`)}
                  </h3>
                </div>
                <ul className="mt-4 mb-5 flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-slate-600 marker:text-pacho-greenInk dark:marker:text-pacho-green dark:text-zinc-300">
                  {STEP_LINES.map((line) => (
                    <li key={line}>{t(`shortcuts.steps.${step}.${line}`)}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => playFrom(VIDEO_CHAPTERS[step])}
                  aria-label={`${t('shortcuts.guide.watch')}: ${t(`shortcuts.steps.${step}.title`)}`}
                  className="mt-auto min-h-11 inline-flex items-center gap-2 self-start rounded-xl font-semibold text-pacho-greenInk dark:text-pacho-green underline-offset-4 hover:underline"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  {t('shortcuts.guide.watch')}
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <a href={CAPTURE_SETUP_URL} target="_blank" rel="noopener noreferrer" className={`w-full sm:w-auto ${PRIMARY_CLASS}`}>
              {t('shortcuts.openCapture')}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{t('shortcuts.quickNote')}</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShortcutsPage;
