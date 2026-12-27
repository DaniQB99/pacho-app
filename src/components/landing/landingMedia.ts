/**
 * Imágenes y vídeos de la portada, en un solo sitio para poder cambiarlos sin
 * tocar los componentes.
 *
 * HUECOS PENDIENTES
 * - Capturas reales (T1): .webp de 860×1869 por idioma y tema en
 *   public/screens/{locale}/{theme}/{id}.webp. Cuando existan, sustituye el
 *   `null` de cada hueco por `screenshotPaths('<id>')`. Mientras sea `null`,
 *   el marco de móvil muestra la pantalla del emulador o la pose de Pacho.
 * - Vídeo o fotogramas sincronizados con el scroll (T4): sustituye
 *   STORY_SCRUB por p. ej. `{ kind: 'video', src: '/videos/story.mp4', poster: '/videos/story.webp' }`
 *   o `{ kind: 'frames', frames: [...] }`. Con `null`, o si el usuario pide
 *   menos movimiento, se ve la imagen estática.
 * Con `null` no se descarga nada: no hay peticiones a ficheros inexistentes.
 */
import type { ScrubSource } from './ScrubMedia';

export type LandingLocale = 'es' | 'en';
export type LandingTheme = 'light' | 'dark';

/** Captura real de la app por idioma y tema. */
export type ScreenshotSet = Record<LandingLocale, Record<LandingTheme, string>>;

/** Tamaño de las capturas reales (como las de lukas.jotatech.org). */
export const SCREENSHOT_SIZE = { width: 860, height: 1869 } as const;

/** Rutas previstas de una captura: /screens/{locale}/{theme}/{id}.webp */
export function screenshotPaths(id: string): ScreenshotSet {
  const path = (locale: LandingLocale, theme: LandingTheme) => `/screens/${locale}/${theme}/${id}.webp`;
  return {
    es: { light: path('es', 'light'), dark: path('es', 'dark') },
    en: { light: path('en', 'light'), dark: path('en', 'dark') },
  };
}

export type StoryStepId = 'movements' | 'safeToSpend' | 'goals' | 'analytics';

/** Captura de cada paso de «Cómo funciona» (null = pantalla del emulador). */
export const STORY_SCREENSHOTS: Record<StoryStepId, ScreenshotSet | null> = {
  movements: null,
  safeToSpend: null,
  goals: null,
  analytics: null,
};

/** Captura del hero (null = pantalla de inicio del emulador). */
export const HERO_SCREENSHOT: ScreenshotSet | null = null;

/** Captura de las secciones de una idea (null = pose de Pacho). */
export const FEATURE_SCREENSHOTS: Record<'audience' | 'capture' | 'guide', ScreenshotSet | null> = {
  audience: null,
  capture: null,
  guide: null,
};

/** Vídeo o fotogramas de «Cómo funciona» sincronizados con el scroll (T4). */
export const STORY_SCRUB: ScrubSource | null = null;

export interface PoseImage {
  src: string;
  width: number;
  height: number;
}

/** Poses de Pacho (public/pacho/poses) que hacen de imagen provisional. */
export const POSES = {
  ok: { src: '/pacho/poses/04_ok.png', width: 482, height: 768 },
  companions: { src: '/pacho/poses/13_companero.png', width: 1000, height: 760 },
  catching: { src: '/pacho/poses/12_recogiendo_dinero.png', width: 559, height: 768 },
  smart: { src: '/pacho/poses/19_inteligente.png', width: 765, height: 776 },
  guardian: { src: '/pacho/poses/18_guardian.png', width: 686, height: 899 },
} satisfies Record<string, PoseImage>;
