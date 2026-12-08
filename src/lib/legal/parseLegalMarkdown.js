/**
 * Parser pequeño y seguro para los textos legales (src/content/legal/*.es.md).
 * Devuelve datos planos (sin HTML) para que la UI pinte solo elementos React.
 * Admite: título `#`, secciones `##`, subtítulos `###`, párrafos, listas `-`,
 * tablas con `|`, **negrita**, *cursiva*, `código`, [enlaces](url) y la línea
 * «Última actualización: dd/mm/aaaa».
 *
 * JavaScript puro, sin React ni DOM (tipos en parseLegalMarkdown.d.ts), para que
 * lo usen Vite y scripts/check-legal.mjs. Portado de la app de producto.
 */

/** Solo enlaces internos (`/…`), `mailto:` y `https://`; el resto se pinta como texto. */
export function isSafeHref(href) {
  return /^(\/(?!\/)|mailto:|https:\/\/)/i.test(href.trim());
}

const INLINE_PATTERN = /(\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/;

export function parseInline(source) {
  const out = [];
  let rest = source;
  while (rest.length > 0) {
    const match = INLINE_PATTERN.exec(rest);
    if (!match) {
      out.push({ type: 'text', value: rest });
      break;
    }
    if (match.index > 0) out.push({ type: 'text', value: rest.slice(0, match.index) });
    if (match[2] !== undefined) {
      out.push({ type: 'strong', children: parseInline(match[2]) });
    } else if (match[3] !== undefined) {
      out.push({ type: 'em', children: parseInline(match[3]) });
    } else if (match[4] !== undefined) {
      out.push({ type: 'code', value: match[4] });
    } else if (match[5] !== undefined && match[6] !== undefined) {
      if (isSafeHref(match[6])) {
        out.push({ type: 'link', href: match[6], children: parseInline(match[5]) });
      } else {
        out.push({ type: 'text', value: match[5] });
      }
    }
    rest = rest.slice(match.index + match[0].length);
  }
  return out;
}

function splitRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

const isTableSeparator = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);
const isTableRow = (line) => line.trim().startsWith('|');

/** `dd/mm/aaaa` → `aaaa-mm-dd`, o null si no es una fecha válida. */
export function parseUpdatedDate(value) {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec((value ?? '').trim());
  if (!match) return null;
  const [, d, m, y] = match;
  const date = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
  if (date.getUTCFullYear() !== Number(y) || date.getUTCMonth() !== Number(m) - 1 || date.getUTCDate() !== Number(d)) {
    return null;
  }
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

export function parseLegalMarkdown(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const model = { title: null, updated: null, intro: [], sections: [] };
  let current = null;
  let paragraph = [];
  let list = null;

  const target = () => (current ? current.blocks : model.intro);
  const flushParagraph = () => {
    if (paragraph.length > 0) {
      target().push({ type: 'paragraph', children: parseInline(paragraph.join(' ')) });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      target().push({ type: 'list', items: list.map((item) => parseInline(item)) });
      list = null;
    }
  };
  const flush = () => {
    flushParagraph();
    flushList();
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();

    if (trimmed === '') {
      flush();
      continue;
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flush();
      const level = heading[1].length;
      const text = heading[2].trim();
      if (level === 1) {
        model.title = text;
      } else if (level === 2) {
        const numbered = /^(\d+)\.\s+(.*)$/.exec(text);
        current = {
          id: `seccion-${numbered ? numbered[1] : model.sections.length + 1}`,
          number: numbered ? numbered[1] : null,
          title: numbered ? numbered[2] : text,
          blocks: [],
        };
        model.sections.push(current);
      } else {
        target().push({ type: 'subheading', children: parseInline(text) });
      }
      continue;
    }

    const updated = /^[ÚU]ltima actualizaci[óo]n:\s*(.+)$/i.exec(trimmed);
    if (updated) {
      flush();
      model.updated = updated[1].trim();
      continue;
    }

    if (isTableRow(trimmed) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      flush();
      const header = splitRow(trimmed).map((cell) => parseInline(cell));
      const rows = [];
      i += 2;
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitRow(lines[i]).map((cell) => parseInline(cell)));
        i++;
      }
      i--;
      target().push({ type: 'table', header, rows });
      continue;
    }

    const item = /^[-*]\s+(.*)$/.exec(trimmed);
    if (item) {
      flushParagraph();
      if (!list) list = [];
      list.push(item[1]);
      continue;
    }

    flushList();
    paragraph.push(trimmed);
  }
  flush();
  return model;
}
