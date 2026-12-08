import React from 'react';
import { useI18n } from '../../context/I18nContext';
import { useTheme } from '../../context/ThemeContext';
import { SCREENSHOT_SIZE, type ScreenshotSet } from './landingMedia';

/** Ancho y alto de la pantalla del emulador, para la que están hechas sus vistas. */
const SCREEN_WIDTH = 324;
const SCREEN_HEIGHT = 674;
const SCALES = { sm: 0.8, md: 1 } as const;

interface PhoneFrameProps {
  /** Descripción de lo que se ve en la pantalla. */
  label: string;
  /** Captura real; si es null o no se pasa, se muestra `children`. */
  screenshot?: ScreenshotSet | null;
  /** Pantalla provisional (vista del emulador). Es solo decorativa: no recibe foco. */
  children?: React.ReactNode;
  size?: keyof typeof SCALES;
  className?: string;
}

/**
 * Marco de móvil para la portada. Con captura real pinta un .webp diferido
 * por idioma y tema; sin ella, pinta la vista del emulador como imagen.
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  label,
  screenshot = null,
  children,
  size = 'md',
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
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-black z-20" aria-hidden="true" />
      {screenshot ? (
        <img
          src={screenshot[locale][theme]}
          alt={label}
          width={SCREENSHOT_SIZE.width}
          height={SCREENSHOT_SIZE.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div role="img" aria-label={label} className="h-full w-full overflow-hidden">
          <div
            inert
            className="flex flex-col gap-3 px-4 pt-9 pb-4 text-pacho-phone-textPrimary select-none"
            style={{
              width: SCREEN_WIDTH,
              height: SCREEN_HEIGHT,
              transform: scale === 1 ? undefined : `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
};
