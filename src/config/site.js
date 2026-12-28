/**
 * Dirección pública de la web (única fuente). Para cambiar de dominio basta con
 * editar SITE_URL: los enlaces canónicos se calculan desde aquí y
 * `npm run legal:check` (dentro de `npm run audit`) avisa si public/sitemap.xml
 * no coincide con estas URL.
 *
 * Es JavaScript puro (con site.d.ts al lado) para que lo importen tanto Vite
 * como los scripts de Node.
 */

/** URL base pública, sin barra final. */
export const SITE_URL = 'https://pacho-showcase.vercel.app';

/** Rutas públicas de los documentos legales. */
export const LEGAL_ROUTES = Object.freeze({
  privacy: '/privacidad',
  cookies: '/cookies',
  terms: '/terminos',
});

/** Página de los atajos de iPhone. Su código QR (public/atajos/qr.svg) lleva la URL completa: si cambia SITE_URL, hay que rehacerlo. */
export const SHORTCUTS_ROUTE = '/atajos';

/** Orden de presentación de los documentos legales. */
export const LEGAL_KEYS = Object.freeze(['privacy', 'cookies', 'terms']);

/** Correo de contacto legal y de soporte. */
export const CONTACT_EMAIL = 'pacho.app.oficial@gmail.com';

/**
 * Rutas que usan los textos legales (heredadas de la app de producto) y el
 * documento al que corresponden aquí. Así el texto se copia sin tocar.
 */
export const LEGACY_LEGAL_PATHS = Object.freeze({
  '/privacy-policy': 'privacy',
  '/terms': 'terms',
  '/cookies': 'cookies',
});

/** URL absoluta de una ruta interna (`/privacidad` → `https://…/privacidad`). */
export function absoluteUrl(path) {
  return SITE_URL + (path.startsWith('/') ? path : '/' + path);
}

/** Quita la barra final (salvo en `/`). */
export function normalizePath(pathname) {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/** Documento legal de una ruta de esta web, o null. */
export function legalKeyForPath(pathname) {
  const path = normalizePath(pathname);
  return LEGAL_KEYS.find((key) => LEGAL_ROUTES[key] === path) ?? null;
}

/**
 * Traduce un enlace interno de los textos legales a la ruta de esta web
 * (`/privacy-policy#x` → `/privacidad#x`). Los demás enlaces se devuelven igual.
 */
export function resolveInternalHref(href) {
  const match = /^([^?#]*)(.*)$/.exec(href);
  const path = normalizePath(match[1]);
  const key = legalKeyForPath(path) ?? LEGACY_LEGAL_PATHS[path] ?? null;
  return key ? LEGAL_ROUTES[key] + match[2] : href;
}
