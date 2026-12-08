/**
 * Cálculos puros del motor de scroll de la portada (sin DOM).
 *
 * Es JavaScript puro (con scrollProgress.d.ts al lado) para que lo usen tanto
 * Vite como `npm run landing:check`. Todo depende solo de la posición, así que
 * bajar y subir dan el mismo resultado: el efecto es reversible.
 */

/** Limita un número a [0, 1]; lo que no es un número finito vale 0. */
export function clamp01(value) {
  if (!Number.isFinite(value)) return value === Infinity ? 1 : 0;
  return Math.min(1, Math.max(0, value));
}

/**
 * Progreso (0–1) de una escena con contenido fijo («sticky»).
 * - top: borde superior de la escena respecto a la ventana (getBoundingClientRect().top).
 * - height: alto total de la escena.
 * - viewport: alto de la ventana.
 * - offset: distancia desde arriba a la que se fija el contenido (p. ej. la cabecera).
 * Vale 0 cuando el contenido se fija y 1 cuando se suelta.
 */
export function trackProgress({ top, height, viewport, offset = 0 }) {
  if (!Number.isFinite(top)) return 0;
  const distance = height - (viewport - offset);
  if (!(distance > 0)) return top <= offset ? 1 : 0;
  return clamp01((offset - top) / distance);
}

/** Paso activo (0…steps-1) para un progreso; reparte el recorrido a partes iguales. */
export function stepIndex(progress, steps) {
  if (!(steps > 0)) return 0;
  return Math.min(steps - 1, Math.floor(clamp01(progress) * steps));
}

/** Fotograma (0…frames-1) de una secuencia de imágenes para un progreso. */
export function frameIndex(progress, frames) {
  if (!(frames > 1)) return 0;
  return Math.round(clamp01(progress) * (frames - 1));
}

/** Segundo de un vídeo para un progreso; 0 si la duración aún no se conoce. */
export function videoTime(progress, duration) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return clamp01(progress) * duration;
}

/**
 * Posición de scroll (window.scrollY) que deja activo un paso, en su mitad.
 * - sectionTop: borde superior de la escena respecto al documento.
 */
export function stepScrollTarget({ sectionTop, height, viewport, offset = 0, step, steps }) {
  const distance = Math.max(0, height - (viewport - offset));
  const count = Math.max(1, steps);
  const index = Math.min(count - 1, Math.max(0, step));
  return sectionTop - offset + (distance * (index + 0.5)) / count;
}
