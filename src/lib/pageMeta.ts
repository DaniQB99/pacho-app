import { useEffect } from 'react';

/** Valores de index.html (portada), leídos antes de que ninguna página los cambie. */
const DEFAULT_TITLE = document.title;
const DEFAULT_DESCRIPTION =
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? '';

function ensureHead<T extends HTMLElement>(selector: string, create: () => T): T {
  return (document.head.querySelector<T>(selector) ?? document.head.appendChild(create()));
}

/** Título, meta description y enlace canónico de la página actual. */
export function usePageMeta(meta: { title?: string; description?: string; canonical: string }) {
  const title = meta.title ?? DEFAULT_TITLE;
  const description = meta.description ?? DEFAULT_DESCRIPTION;
  const { canonical } = meta;
  useEffect(() => {
    document.title = title;
    ensureHead('meta[name="description"]', () => {
      const el = document.createElement('meta');
      el.name = 'description';
      return el;
    }).content = description;
    ensureHead<HTMLLinkElement>('link[rel="canonical"]', () => {
      const el = document.createElement('link');
      el.rel = 'canonical';
      return el;
    }).href = canonical;
  }, [title, description, canonical]);
}
