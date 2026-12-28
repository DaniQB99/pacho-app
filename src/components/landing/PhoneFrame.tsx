import React from 'react';
import { useI18n } from '../../context/I18nContext';
import { useTheme } from '../../context/ThemeContext';
import { SCREENSHOT_SIZE, type ScreenshotSet } from './landingMedia';

/** Ancho y alto de la pantalla, con la proporción de las capturas. */
const SCREEN_WIDTH = 310;
const SCREEN_HEIGHT = 674;
const SCALES = { sm: 0.8, md: 1 } as const;

interface PhoneFrameProps {
  /** Descripción de lo que se ve en la pantalla. */
  label: string;
  screenshot: ScreenshotSet;
  size?: keyof typeof SCALES;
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
  const scale = SCALES[size];
  const width = Math.round(SCREEN_WIDTH * scale);
  const height = Math.round(SCREEN_HEIGHT * scale);

  return (
    <div
      className={`pacho-phone relative shrink-0 rounded-[44px] border-[8px] border-pacho-phone-bezel shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] dark:shadow-[0_30px_80px_-10px_rgba(0,0,0,0.85)] overflow-hidden ${className}`}
      style={{ width: width + 16, height: height + 16 }}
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
