import { useSyncExternalStore } from 'react';
import { normalizePath } from '../config/site';

/**
 * Enrutado mínimo (sin dependencias): la web solo tiene la portada y tres
 * páginas legales, así que basta con leer `location.pathname` y avisar de los
 * cambios hechos con `navigate`. Evita añadir react-router al bundle.
 */
const NAVIGATE_EVENT = 'pacho:navigate';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(NAVIGATE_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(NAVIGATE_EVENT, onChange);
  };
}

const getPathname = () => normalizePath(window.location.pathname);

export function usePathname(): string {
  return useSyncExternalStore(subscribe, getPathname, () => '/');
}

/** Navegación interna sin recargar; sube al principio de la página nueva. */
export function navigate(to: string) {
  if (to === window.location.pathname + window.location.search + window.location.hash) return;
  window.history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}
