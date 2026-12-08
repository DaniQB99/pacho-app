import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, ChevronRight, Mail } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { Link } from '../components/ui/Link';
import { usePageMeta } from '../lib/pageMeta';
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion';
import {
  parseLegalMarkdown,
  parseUpdatedDate,
  type LegalBlock,
  type LegalDocumentModel,
  type LegalInline,
} from '../lib/legal/parseLegalMarkdown';
import {
  CONTACT_EMAIL,
  LEGAL_KEYS,
  LEGAL_ROUTES,
  absoluteUrl,
  resolveInternalHref,
  type LegalKey,
} from '../config/site';
import privacySource from '../content/legal/privacy-policy.es.md?raw';
import cookiesSource from '../content/legal/cookies-policy.es.md?raw';
import termsSource from '../content/legal/terms-of-use.es.md?raw';

/** Los textos de src/content/legal son la única fuente; se parsean una vez al cargar el trozo. */
const DOCS: Record<LegalKey, LegalDocumentModel> = {
  privacy: parseLegalMarkdown(privacySource),
  cookies: parseLegalMarkdown(cookiesSource),
  terms: parseLegalMarkdown(termsSource),
};

const LINK_CLASS =
  'text-slate-900 dark:text-[#f3f6f4] underline decoration-pacho-greenDark dark:decoration-pacho-green decoration-[1.5px] underline-offset-[3px] hover:decoration-[2.5px] [overflow-wrap:anywhere]';

/** Columna de texto: en escritorio deja a la izquierda el hueco de los números de apartado. */
const COLUMN = 'min-[769px]:pl-[5.5rem]';

function Inline({ nodes }: { nodes: LegalInline[] }) {
  return (
    <>
      {nodes.map((node, i) => {
        switch (node.type) {
          case 'text':
            return <React.Fragment key={i}>{node.value}</React.Fragment>;
          case 'strong':
            return <strong key={i} className="font-semibold"><Inline nodes={node.children} /></strong>;
          case 'em':
            return <em key={i}><Inline nodes={node.children} /></em>;
          case 'code':
            return (
              <code key={i} className="font-mono text-[0.9em] px-1 rounded bg-black/[0.05] dark:bg-white/[0.06]">
                {node.value}
              </code>
            );
          case 'link':
            if (node.href.startsWith('/')) {
              return (
                <Link key={i} href={resolveInternalHref(node.href)} className={LINK_CLASS}>
                  <Inline nodes={node.children} />
                </Link>
              );
            }
            return (
              <a
                key={i}
                href={node.href}
                className={LINK_CLASS}
                {...(node.href.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Inline nodes={node.children} />
              </a>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="mt-3"><Inline nodes={block.children} /></p>;
    case 'subheading':
      return <h3 className="mt-6 text-[1.03rem] font-bold"><Inline nodes={block.children} /></h3>;
    case 'list':
      return (
        <ul className="mt-3 pl-[22px] list-disc marker:text-slate-500 dark:marker:text-zinc-500">
          {block.items.map((item, i) => (
            <li key={i} className="my-1.5"><Inline nodes={item} /></li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="mt-3 overflow-x-auto" tabIndex={0}>
          <table className="w-full text-[0.95rem] border-collapse">
            <thead>
              <tr>
                {block.header.map((cell, i) => (
                  <th key={i} scope="col" className="text-left font-semibold py-2 pr-4 border-b border-black/[0.08] dark:border-white/[0.08]">
                    <Inline nodes={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="align-top py-2 pr-4 border-b border-black/[0.08] dark:border-white/[0.08]">
                      <Inline nodes={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

/** Barra fina de progreso de lectura y aparición del botón «Volver arriba». */
function useReadingProgress(barRef: React.RefObject<HTMLSpanElement | null>) {
  const [far, setFar] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      setFar(window.scrollY > 600);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [barRef]);
  return far;
}

const LegalPage: React.FC<{ docKey: LegalKey }> = ({ docKey }) => {
  const { t, locale } = useI18n();
  const doc = DOCS[docKey];
  const reduceMotion = usePrefersReducedMotion();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const far = useReadingProgress(barRef);
  const title = t(`legal.docs.${docKey}.title`);

  usePageMeta({
    title: `${title} · Pacho`,
    description: t(`legal.docs.${docKey}.description`),
    canonical: absoluteUrl(LEGAL_ROUTES[docKey]),
  });

  const dateFormat = new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });
  const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T12:00:00Z`));
  const updatedIso = parseUpdatedDate(doc.updated);

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
    titleRef.current?.focus({ preventScroll: true });
  };

  const secondary = 'text-slate-600 dark:text-zinc-400';
  const border = 'border-black/[0.08] dark:border-white/[0.08]';
  const kicker = `text-[0.78rem] font-semibold uppercase tracking-[0.08em] ${secondary}`;

  return (
    <>
      <span
        ref={barRef}
        aria-hidden="true"
        className="fixed left-0 right-0 top-20 z-40 h-0.5 origin-left bg-pacho-greenDark dark:bg-pacho-green rounded-r-sm"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="mx-auto box-content w-auto max-w-[40rem] min-[769px]:max-w-[45.5rem] px-5 min-[769px]:px-4 pt-6 pb-20">
        <div className={COLUMN}>
          <Link
            href="/"
            className={`inline-flex min-h-11 items-center gap-2 text-sm font-medium ${secondary} hover:text-pacho-greenDark dark:hover:text-pacho-green transition-colors motion-reduce:transition-none`}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t('legal.backHome')}
          </Link>

          {locale !== 'es' && (
            <p
              role="note"
              className={`mt-4 pl-3.5 border-l-[3.5px] border-pacho-greenDark dark:border-pacho-green text-[0.9rem] leading-relaxed ${secondary}`}
            >
              {t('legal.spanishOnly')}
            </p>
          )}

          <div className="mt-6">
            <p className={kicker}>{t('legal.kicker')}</p>
            <h1
              ref={titleRef}
              tabIndex={-1}
              className="mt-1.5 text-[2rem] min-[769px]:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] outline-none"
            >
              {title}
            </h1>
            <p className={`mt-3 text-[1.06rem] leading-[1.55] ${secondary}`}>{t(`legal.docs.${docKey}.lede`)}</p>
            <p className={`mt-[18px] pt-3.5 border-t ${border} flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[0.8rem] ${secondary}`}>
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-[#f3f6f4]">
                <span className="w-2 h-2 rounded-full bg-pacho-income" aria-hidden="true" />
                {t('legal.inForce')}
              </span>
              <span>
                {t('legal.updated')}:{' '}
                {updatedIso ? <time dateTime={updatedIso}>{formatDate(updatedIso)}</time> : doc.updated}
              </span>
            </p>
          </div>
        </div>

        <article lang="es" className="mt-3 text-[1.03rem] leading-[1.75] text-slate-900 dark:text-[#f3f6f4]">
          {doc.intro.length > 0 && (
            <div className={`mt-8 ${COLUMN}`}>
              {doc.intro.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          )}
          {doc.sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={section.id}
              className="mt-10 scroll-mt-28 min-[769px]:grid min-[769px]:grid-cols-[4rem_minmax(0,1fr)] min-[769px]:gap-x-6"
            >
              {section.number && (
                <span
                  aria-hidden="true"
                  className={`block mb-1 text-[0.78rem] font-semibold tracking-[0.06em] tabular-nums ${secondary} min-[769px]:mb-0 min-[769px]:text-[2rem] min-[769px]:font-light min-[769px]:tracking-normal min-[769px]:leading-[1.1] min-[769px]:text-right`}
                >
                  {section.number.padStart(2, '0')}
                </span>
              )}
              <div className="min-[769px]:col-start-2">
                <h2 id={section.id} className="text-[1.3rem] min-[769px]:text-[1.45rem] font-bold leading-[1.3] tracking-[-0.01em]">
                  {section.number && <span className="sr-only">{section.number}. </span>}
                  {section.title}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </article>

        <section aria-labelledby="legal-end" className={`mt-14 pt-7 border-t ${border} ${COLUMN}`}>
          <h2 id="legal-end" className="text-[1.15rem] font-bold">{t('legal.unclearTitle')}</h2>
          <p className={`mt-1.5 text-[0.95rem] ${secondary}`}>{t('legal.unclearBody')}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={`mt-3.5 inline-flex min-h-11 items-center justify-center gap-2 px-[18px] rounded-[14px] border ${border} bg-black/[0.04] hover:bg-black/[0.06] dark:bg-white/[0.05] dark:hover:bg-white/[0.08] font-semibold text-[0.92rem] transition-transform active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100`}
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
            {t('legal.writeUs')}
          </a>
        </section>

        <nav aria-labelledby="legal-next" className={`mt-9 ${COLUMN}`}>
          <p id="legal-next" className={`${kicker} mb-1`}>{t('legal.keepReading')}</p>
          <ul>
            {LEGAL_KEYS.filter((key) => key !== docKey).map((key) => {
              const iso = parseUpdatedDate(DOCS[key].updated);
              return (
                <li key={key} className={`border-t last:border-b ${border}`}>
                  <Link
                    href={LEGAL_ROUTES[key]}
                    className="group flex min-h-16 items-center justify-between gap-3 py-2.5"
                  >
                    <span>
                      <span className="block text-base font-bold">{t(`legal.docs.${key}.title`)}</span>
                      {iso && (
                        <span className={`block text-[0.8rem] ${secondary}`}>
                          {t('legal.updated')}: <time dateTime={iso}>{formatDate(iso)}</time>
                        </span>
                      )}
                    </span>
                    <ChevronRight
                      className={`w-5 h-5 shrink-0 ${secondary} transition-transform group-hover:translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {far && (
        <button
          type="button"
          onClick={backToTop}
          aria-label={t('legal.backToTop')}
          title={t('legal.backToTop')}
          className="fixed right-5 bottom-6 min-[769px]:right-8 min-[769px]:bottom-8 z-40 grid place-items-center w-11 h-11 rounded-full liquid-glass text-slate-900 dark:text-[#f3f6f4] transition-transform active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
};

export default LegalPage;
