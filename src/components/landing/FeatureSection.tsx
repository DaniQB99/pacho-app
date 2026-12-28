import React from 'react';
import { Parallax, Reveal } from './Parallax';
import { PhoneFrame } from './PhoneFrame';
import type { PoseImage, ScreenshotSet } from './landingMedia';

interface FeatureSectionProps {
  id: string;
  /** Etiqueta corta sobre el titular. */
  label: string;
  /** Titular de beneficio (4–9 palabras). */
  title: string;
  /** Una o dos frases. */
  body: string;
  /** Imagen única: captura real si existe; si no, la pose de Pacho. */
  screenshot?: ScreenshotSet | null;
  pose: PoseImage;
  imageAlt: string;
  /** Imagen a la izquierda (lados alternos). */
  reverse?: boolean;
  /** Fondo alterno para separar secciones. */
  muted?: boolean;
  /** Contenido extra bajo el texto (lista, enlace…). */
  children?: React.ReactNode;
}

export const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full bg-pacho-green/10 border border-pacho-green/25 text-pacho-greenInk dark:text-pacho-green text-xs font-bold uppercase tracking-wider">
    {children}
  </span>
);

/**
 * Pose de Pacho con un halo, como imagen provisional de una sección. A todo el
 * ancho para reservar el hueco antes de cargar: si no, la página crece al bajar
 * y las anclas se quedan cortas.
 */
export const PoseFigure: React.FC<{ pose: PoseImage; alt: string; className?: string }> = ({
  pose,
  alt,
  className = 'max-w-[320px] sm:max-w-[380px]',
}) => (
  <div className="relative flex w-full justify-center">
    <div
      className="absolute inset-x-8 top-1/4 bottom-8 rounded-full bg-pacho-green/20 blur-[80px] pointer-events-none"
      aria-hidden="true"
    />
    <img
      src={pose.src}
      width={pose.width}
      height={pose.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`relative w-full h-auto drop-shadow-2xl ${className}`}
    />
  </div>
);

/**
 * Plantilla común de sección (estilo lukas): etiqueta, titular de beneficio,
 * 1–2 frases y una sola imagen, con lados alternos.
 */
export const FeatureSection: React.FC<FeatureSectionProps> = ({
  id,
  label,
  title,
  body,
  screenshot = null,
  pose,
  imageAlt,
  reverse = false,
  muted = false,
  children,
}) => {
  const titleId = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`scroll-mt-20 py-16 md:py-24 lg:py-32 overflow-hidden transition-colors ${
        muted ? 'bg-slate-100/70 dark:bg-[#0b0f0e]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal className={`flex flex-col items-start ${reverse ? 'md:order-2' : ''}`}>
          <SectionLabel>{label}</SectionLabel>
          <h2
            id={titleId}
            className="mt-4 text-balance text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white"
          >
            {title}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-300 max-w-xl">
            {body}
          </p>
          {children}
        </Reveal>
        <Parallax className={`flex justify-center ${reverse ? 'md:order-1' : ''}`}>
          {screenshot ? (
            <PhoneFrame label={imageAlt} screenshot={screenshot} />
          ) : (
            <PoseFigure pose={pose} alt={imageAlt} />
          )}
        </Parallax>
      </div>
    </section>
  );
};
