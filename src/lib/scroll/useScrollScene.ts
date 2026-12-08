import { useEffect, useRef, useState, type RefObject } from 'react';
import { stepIndex, trackProgress } from './scrollProgress';

interface ScrollSceneOptions {
  /** Número de pasos en que se reparte el recorrido de la escena. */
  steps: number;
  /** Distancia desde arriba a la que se fija el contenido (alto de la cabecera). */
  offset?: number;
  /** Si es false no se escucha el scroll (p. ej. con menos movimiento). */
  enabled?: boolean;
  /** Se llama en cada fotograma con el progreso 0–1 (sin re-render): vídeo, fotogramas… */
  onProgress?: (progress: number) => void;
}

/**
 * Motor de scroll de una escena fija («sticky»). Scroll nativo: solo escucha
 * `scroll`/`resize` en modo pasivo, mide una vez por fotograma (rAF) y solo
 * mientras la escena está cerca de la pantalla (IntersectionObserver). No
 * secuestra la rueda ni el teclado.
 *
 * Deja el progreso en la variable CSS `--scene-progress` del elemento (para
 * barras y efectos sin re-render) y devuelve el paso activo, que solo provoca
 * un re-render cuando cambia. Depende solo de la posición: al subir se deshace.
 */
export function useScrollScene(
  ref: RefObject<HTMLElement | null>,
  { steps, offset = 0, enabled = true, onProgress }: ScrollSceneOptions,
): number {
  const [step, setStep] = useState(0);
  const onProgressRef = useRef(onProgress);

  useEffect(() => {
    onProgressRef.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    let frame = 0;
    let listening = false;

    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = trackProgress({
        top: rect.top,
        height: rect.height,
        viewport: window.innerHeight,
        offset,
      });
      el.style.setProperty('--scene-progress', progress.toFixed(4));
      onProgressRef.current?.(progress);
      const next = stepIndex(progress, steps);
      setStep((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      schedule();
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            start();
          } else {
            stop();
            // Una última medida para dejar la escena en 0 o 1 tras un salto rápido.
            schedule();
          }
        },
        { rootMargin: '25% 0px' },
      );
      observer.observe(el);
    } else {
      start();
    }

    return () => {
      observer?.disconnect();
      stop();
      if (frame) cancelAnimationFrame(frame);
      el.style.removeProperty('--scene-progress');
    };
  }, [ref, steps, offset, enabled]);

  return enabled ? step : 0;
}
