import React, { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { frameIndex, videoTime } from '../../lib/scroll/scrollProgress';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';

/** Vídeo o secuencia de fotogramas que avanza con el scroll. */
export type ScrubSource =
  | { kind: 'video'; src: string; poster?: string }
  | { kind: 'frames'; frames: string[] };

export interface ScrubMediaHandle {
  /** Lleva el medio al progreso 0–1 (lo llama el motor de scroll en cada fotograma). */
  setProgress: (progress: number) => void;
}

interface ScrubMediaProps {
  source: ScrubSource | null;
  /** Texto alternativo del medio. */
  label: string;
  /** Imagen estática: sin medio, si falla o con menos movimiento. */
  fallback: React.ReactNode;
  ref?: Ref<ScrubMediaHandle>;
}

/**
 * Sincroniza un <video> (currentTime) o una secuencia de imágenes con el
 * progreso de scroll. No se reproduce solo: solo avanza o retrocede con el
 * scroll. Con prefers-reduced-motion, sin medio o si no carga, muestra la
 * imagen estática.
 */
export const ScrubMedia: React.FC<ScrubMediaProps> = ({ source, label, fallback, ref }) => {
  const reduced = usePrefersReducedMotion();
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const progressRef = useRef(0);
  const frameRef = useRef(0);

  const active = source !== null && !reduced && !failed;

  const apply = () => {
    if (!source) return;
    const progress = progressRef.current;
    if (source.kind === 'video') {
      const video = videoRef.current;
      if (!video || video.readyState < 1) return;
      const time = videoTime(progress, video.duration);
      if (Math.abs(video.currentTime - time) > 0.01) video.currentTime = time;
    } else {
      const img = imgRef.current;
      const index = frameIndex(progress, source.frames.length);
      if (img && index !== frameRef.current) {
        frameRef.current = index;
        img.src = source.frames[index];
      }
    }
  };

  useImperativeHandle(ref, () => ({
    setProgress: (progress: number) => {
      progressRef.current = progress;
      if (active) apply();
    },
  }));

  // Precarga los fotogramas solo si hay secuencia y se va a usar.
  useEffect(() => {
    if (!active || source?.kind !== 'frames') return;
    source.frames.forEach((frame) => {
      const img = new Image();
      img.src = frame;
    });
  }, [active, source]);

  if (!active) return <>{fallback}</>;

  if (source.kind === 'video') {
    return (
      <video
        ref={videoRef}
        src={source.src}
        poster={source.poster}
        aria-label={label}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onLoadedMetadata={apply}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <img
      ref={imgRef}
      src={source.frames[0]}
      alt={label}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};
