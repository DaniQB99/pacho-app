/**
 * Atajos de iPhone de Pacho: los mismos enlaces de iCloud que usa la app
 * (`pacho/src/features/capture-link/model/captureShortcutLink.ts`). Son
 * plantillas sin datos de nadie: cada persona pega su clave. Si un atajo se
 * vuelve a compartir, su enlace cambia y hay que actualizarlo en los dos sitios.
 */
export type ShortcutId = 'auto' | 'expense' | 'income';

export const SHORTCUT_LINKS: Record<ShortcutId, string> = {
  auto: 'https://www.icloud.com/shortcuts/d0d65c03e53f4619a7e9ebc495f624df',
  expense: 'https://www.icloud.com/shortcuts/ef0c4e2becc14af2bc4fbdfb6615f11c',
  income: 'https://www.icloud.com/shortcuts/14b7661aff04486a983e27948b247633',
};

/** Ventana «Captura de pagos» de la app, donde se copia o se crea la clave. */
export const CAPTURE_SETUP_URL = 'https://pacho-app.vercel.app/settings/capture';

/** Vídeo paso a paso: horizontal, y vertical para pantallas estrechas. Va sin sonido, con el texto en pantalla. */
export const SHORTCUTS_VIDEO = {
  wide: { width: 1920, height: 1080 },
  tall: { width: 1080, height: 1920 },
} as const;

export type VideoFormat = keyof typeof SHORTCUTS_VIDEO;

/** Segundo del vídeo en que empieza cada paso. */
export const VIDEO_CHAPTERS = { add: 3.2, connect: 14.2, use: 24.8 } as const;
