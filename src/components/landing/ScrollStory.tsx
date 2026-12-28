import React, { useRef, useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { useScrollScene } from '../../lib/scroll/useScrollScene';
import { stepScrollTarget } from '../../lib/scroll/scrollProgress';
import { fillTemplate } from '../../lib/fillTemplate';
import { PhoneFrame } from './PhoneFrame';
import { ScrubMedia, type ScrubMediaHandle } from './ScrubMedia';
import { SectionLabel } from './FeatureSection';
import { Parallax, Reveal } from './Parallax';
import { STORY_SCREENSHOTS, STORY_SCRUB, type StoryStepId } from './landingMedia';

/** Alto de la cabecera fija (h-20): el contenido de la escena se fija debajo. */
const HEADER_OFFSET = 80;

const STEPS: { id: StoryStepId }[] = [{ id: 'movements' }, { id: 'safeToSpend' }, { id: 'goals' }, { id: 'analytics' }];

const stepKey = (id: StoryStepId, field: 'label' | 'title' | 'body') => `landing.story.steps.${id}.${field}`;

/** Pantalla de un paso: captura de la app real. */
const StepPhone: React.FC<{ id: StoryStepId; size?: 'sm' | 'fit' | 'peek' }> = ({ id, size }) => {
  const { t } = useI18n();
  return (
    <PhoneFrame
      size={size}
      screenshot={STORY_SCREENSHOTS[id]}
      label={fillTemplate(t('landing.story.screenLabel'), { title: t(stepKey(id, 'title')) })}
    />
  );
};

/**
 * «Cómo funciona» como escena fija: el texto y la pantalla del móvil avanzan
 * con el scroll y retroceden al subir. En tablet, en ventanas muy bajas o con
 * menos movimiento son secciones normales una tras otra, y en móvil un carrusel
 * que se pasa con el dedo y cabe entero en la pantalla (mismo contenido).
 */
export const ScrollStory: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px) and (min-height: 560px)');
  const isPhone = useMediaQuery('(max-width: 767px), (max-width: 1023px) and (max-height: 500px)');
  if (isPhone) return <CarouselStory />;
  return reduced || !isDesktop ? <StackedStory /> : <StickyStory />;
};

const StoryHeading: React.FC<{ center?: boolean }> = ({ center }) => {
  const { t } = useI18n();
  return (
    <div className={center ? 'text-center flex flex-col items-center' : ''}>
      <SectionLabel>{t('landing.story.label')}</SectionLabel>
      <h2
        id="como-funciona-titulo"
        className="mt-4 text-balance text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white"
      >
        {t('landing.story.title')}
      </h2>
    </div>
  );
};

/** Botones de paso: marcan el activo y saltan a cada uno. */
const StepDots: React.FC<{ active: number; onSelect: (step: number) => void; className?: string }> = ({
  active,
  onSelect,
  className = '',
}) => {
  const { t } = useI18n();
  return (
    <div className={`flex items-center gap-2 ${className}`} role="group" aria-label={t('landing.story.label')}>
      {STEPS.map(({ id }, i) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={fillTemplate(t('landing.goToStep'), { title: t(stepKey(id, 'title')) })}
          aria-current={i === active ? 'step' : undefined}
          className="group min-h-11 min-w-11 flex items-center justify-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-pacho-green"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-300 ${
              i === active
                ? 'w-10 bg-pacho-green'
                : 'w-5 bg-slate-300 group-hover:bg-slate-400 dark:bg-white/15 dark:group-hover:bg-white/30'
            }`}
          />
        </button>
      ))}
    </div>
  );
};

const StickyStory: React.FC = () => {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const scrubRef = useRef<ScrubMediaHandle>(null);
  const active = useScrollScene(sectionRef, {
    steps: STEPS.length,
    offset: HEADER_OFFSET,
    onProgress: (progress) => scrubRef.current?.setProgress(progress),
  });

  const goToStep = (step: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    window.scrollTo({
      top: stepScrollTarget({
        sectionTop: rect.top + window.scrollY,
        height: rect.height,
        viewport: window.innerHeight,
        offset: HEADER_OFFSET,
        step,
        steps: STEPS.length,
      }),
      behavior: 'smooth',
    });
  };

  const screens = (
    <div className="grid">
      {STEPS.map(({ id }, i) => (
        <div
          key={id}
          aria-hidden={i !== active}
          className={`[grid-area:1/1] transition-all duration-500 ease-out ${
            i === active ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.97] pointer-events-none'
          }`}
        >
          <StepPhone id={id} size="fit" />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="como-funciona"
      ref={sectionRef}
      aria-labelledby="como-funciona-titulo"
      className="relative"
      style={{ height: `calc(${STEPS.length} * 80vh + 100vh - ${HEADER_OFFSET}px)` }}
    >
      <div className="sticky top-20 h-[calc(100vh-5rem)] flex items-center overflow-hidden">
        <div
          className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-pacho-green/10 blur-[140px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-6xl mx-auto px-8 w-full grid grid-cols-2 gap-16 items-center">
          <div>
            <StoryHeading />

            {/* Todos los pasos están en el DOM (se leen en orden); solo se ve el activo. */}
            <ol className="mt-10 grid">
              {STEPS.map(({ id }, i) => (
                <li
                  key={id}
                  aria-current={i === active ? 'step' : undefined}
                  className={`[grid-area:1/1] transition-all duration-500 ease-out ${
                    i === active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <p className="text-sm font-bold text-pacho-greenInk dark:text-pacho-green">
                    {fillTemplate(t('landing.stepOf'), { current: i + 1, total: STEPS.length })} · {t(stepKey(id, 'label'))}
                  </p>
                  <h3 className="mt-2 text-2xl xl:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {t(stepKey(id, 'title'))}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-zinc-300 max-w-lg">
                    {t(stepKey(id, 'body'))}
                  </p>
                </li>
              ))}
            </ol>

            {/* Progreso de la escena y salto a cada paso (scroll nativo). */}
            <StepDots active={active} onSelect={goToStep} className="mt-10" />
            <div className="mt-2 h-0.5 w-full max-w-xs rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-pacho-green origin-left"
                style={{ transform: 'scaleX(var(--scene-progress, 0))' }}
              />
            </div>
          </div>

          <div className="flex justify-center">
            <ScrubMedia
              ref={scrubRef}
              source={STORY_SCRUB}
              label={t('landing.story.title')}
              fallback={screens}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Móvil: los pasos en un carrusel nativo (scroll-snap), con botones para saltar
 * a cada uno. Título, tarjeta y botones ocupan justo el alto visible bajo la
 * cabecera: la captura se queda con el hueco que sobra y se corta por abajo.
 * Con `min-height`, si el texto se agranda la sección crece y no se corta.
 */
const CarouselStory: React.FC = () => {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  /** Desplazamiento que deja centrado un paso. */
  const offsetOf = (list: HTMLOListElement, step: number) => {
    const slide = list.children[step] as HTMLElement;
    return slide.offsetLeft - (list.clientWidth - slide.offsetWidth) / 2;
  };

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const distances = STEPS.map((_, i) => Math.abs(offsetOf(list, i) - list.scrollLeft));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const goToStep = (step: number) => {
    const list = listRef.current;
    list?.scrollTo({ left: offsetOf(list, step), behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="como-funciona" aria-labelledby="como-funciona-titulo" className="scroll-mt-20 flex min-h-[min(calc(100svh-5rem),820px)] flex-col overflow-hidden py-2">
      <div className="px-4 text-center">
        <div className="hidden pt-2 pb-3 [@media(min-height:640px)]:block">
          <SectionLabel>{t('landing.story.label')}</SectionLabel>
        </div>
        <h2
          id="como-funciona-titulo"
          className="text-balance text-xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white [@media(min-height:640px)]:text-2xl [@media(min-height:720px)]:text-3xl"
        >
          {t('landing.story.title')}
        </h2>
      </div>
      <ol
        ref={listRef}
        onScroll={onScroll}
        tabIndex={0}
        aria-labelledby="como-funciona-titulo"
        className="relative mt-3 flex flex-1 gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar px-[7vw] focus-visible:outline focus-visible:outline-2 focus-visible:outline-pacho-green"
      >
        {STEPS.map(({ id }, i) => (
          <li key={id} className="w-[86vw] shrink-0 snap-center flex flex-col overflow-hidden rounded-[28px] border border-black/[0.08] bg-white text-center dark:border-white/[0.07] dark:bg-[#111614] landscape:flex-row landscape:text-left">
            <div className="px-4 pt-3 landscape:flex-1 landscape:self-center landscape:py-2 landscape:pl-6 [@media(min-height:640px)]:pt-4">
              <p className="text-sm font-bold text-pacho-greenInk dark:text-pacho-green">
                {fillTemplate(t('landing.stepOf'), { current: i + 1, total: STEPS.length })} · {t(stepKey(id, 'label'))}
              </p>
              <h3 className="mt-1 text-balance text-lg leading-snug [@media(min-height:640px)]:text-xl [@media(min-height:720px)]:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t(stepKey(id, 'title'))}
              </h3>
              <p className="mt-1.5 text-sm leading-normal text-slate-600 dark:text-zinc-300 [@media(min-height:720px)]:text-base">{t(stepKey(id, 'body'))}</p>
            </div>
            <div className="mt-3 flex min-h-[80px] flex-1 items-start justify-center overflow-hidden [container-type:size] [&>.pacho-phone]:!shadow-none landscape:flex-[0_0_34%]">
              <StepPhone id={id} size="peek" />
            </div>
          </li>
        ))}
      </ol>
      <StepDots active={active} onSelect={goToStep} className="justify-center" />
    </section>
  );
};

const StackedStory: React.FC = () => {
  const { t } = useI18n();
  return (
    <section id="como-funciona" aria-labelledby="como-funciona-titulo" className="scroll-mt-20 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <StoryHeading center />
        </Reveal>
        <ol className="mt-16 flex flex-col gap-24">
          {STEPS.map(({ id }, i) => (
            <li key={id} className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
              <Reveal className={i % 2 === 1 ? 'md:order-2' : ''}>
                <p className="text-sm font-bold text-pacho-greenInk dark:text-pacho-green">
                  {fillTemplate(t('landing.stepOf'), { current: i + 1, total: STEPS.length })} · {t(stepKey(id, 'label'))}
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {t(stepKey(id, 'title'))}
                </h3>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-300">
                  {t(stepKey(id, 'body'))}
                </p>
              </Reveal>
              <Parallax className={`flex justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <StepPhone id={id} size="sm" />
              </Parallax>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
