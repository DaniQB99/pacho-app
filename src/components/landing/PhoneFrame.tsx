import React from 'react';
import { useI18n } from '../../context/I18nContext';
import { useTheme } from '../../context/ThemeContext';
import { SCREENSHOT_SIZE, type ScreenshotSet } from './landingMedia';

/** Ancho y alto de la pantalla, con la proporción de las capturas. */
const SCREEN_WIDTH = 310;
const SCREEN_HEIGHT = 674;
const SCALES = { sm: 0.8, md: 1 } as const;
const BEZEL = 16;
/**
 * Ancho según el hueco (container-type: size): asoma al menos la mitad de la
 * pantalla y el resto se corta por abajo.
 */
const PEEK_WIDTH = 'clamp(150px, 77cqh, min(300px, 92cqw))';
/** Cabecera fija (80 px) y un respiro de 16 px arriba y abajo. */
const FIT_HEIGHT = `min(${SCREEN_HEIGHT + BEZEL}px, calc(100vh - 112px))`;

interface PhoneFrameProps {
  /** Descripción de lo que se ve en la pantalla. */
  label: string;
  screenshot: ScreenshotSet;
  /**
   * `fit`: tamaño `md`, reducido si no cabe en el alto de la ventana.
   * `peek`: asoma por arriba de un contenedor que lo recorta.
   */
  size?: keyof typeof SCALES | 'fit' | 'peek';
  /** Cárgala ya: solo para la que se ve al abrir la página. */
  eager?: boolean;
  className?: string;
}

/**
 * Marco de móvil para la portada, con una captura de la app real según el
 * idioma y el tema.
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  label,
  screenshot,
  size = 'md',
  eager = false,
  className = '',
}) => {
  const { locale } = useI18n();
  const { theme } = useTheme();
  const frameSize =
    size === 'fit'
      ? {
          height: FIT_HEIGHT,
          width: `calc((${FIT_HEIGHT} - ${BEZEL}px) * ${SCREEN_WIDTH / SCREEN_HEIGHT} + ${BEZEL}px)`,
        }
      : size === 'peek'
        ? { width: PEEK_WIDTH, aspectRatio: `${SCREEN_WIDTH + BEZEL} / ${SCREEN_HEIGHT + BEZEL}` }
        : {
            width: Math.round(SCREEN_WIDTH * SCALES[size]) + BEZEL,
            height: Math.round(SCREEN_HEIGHT * SCALES[size]) + BEZEL,
          };

  return (
    <div
      className={`pacho-phone relative shrink-0 rounded-[44px] border-[8px] border-pacho-phone-bezel shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] dark:shadow-[0_30px_80px_-10px_rgba(0,0,0,0.85)] overflow-hidden ${className}`}
      style={frameSize}
    >
      <div className="absolute top-[1.2%] left-1/2 -translate-x-1/2 w-[25%] h-[2.8%] rounded-full bg-black z-20" aria-hidden="true" />
      <img
        src={screenshot[locale][theme]}
        alt={label}
        width={SCREENSHOT_SIZE.width}
        height={SCREENSHOT_SIZE.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
};
