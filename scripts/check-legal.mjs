/**
 * Comprueba los textos legales de la web (src/content/legal/*.es.md):
 * - existen los tres;
 * - cada uno tiene la línea «Última actualización: dd/mm/aaaa»;
 * - el parser (src/lib/legal/parseLegalMarkdown.js) los procesa sin error;
 * - el nº de secciones parseadas coincide con el de encabezados «## »;
 * - sus enlaces internos llevan a una página legal de la web;
 * - public/sitemap.xml lista las tres páginas con la URL de src/config/site.js;
 * - public/sitemap.xml y public/robots.txt solo mencionan el host de SITE_URL;
 * - vercel.json reescribe las rutas legales (con y sin barra final) a
 *   /index.html sin capturar la portada, ficheros estáticos ni otras rutas.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LEGAL_DIR = path.join(ROOT, 'src/content/legal');
const FILES = {
  privacy: 'privacy-policy.es.md',
  cookies: 'cookies-policy.es.md',
  terms: 'terms-of-use.es.md',
};
const UPDATED_LINE = /^Última actualización: (\d{2})\/(\d{2})\/(\d{4})$/m;

console.log('⚖️  [pacho-app legal:check] Verificando textos legales...\n');

const errors = [];
const fail = (msg) => errors.push(msg);

let parser;
let site;
try {
  parser = await import(pathToFileURL(path.join(ROOT, 'src/lib/legal/parseLegalMarkdown.js')).href);
  site = await import(pathToFileURL(path.join(ROOT, 'src/config/site.js')).href);
} catch (error) {
  console.error(`❌ No se pudo importar un módulo: ${error.message}`);
  process.exit(1);
}

const isSafeHref = parser.isSafeHref;
const linkTargets = new Set(Object.values(site.LEGAL_ROUTES));

function collectHrefs(nodes, out) {
  for (const node of nodes) {
    if (node.type === 'link') out.push(node.href);
    if (node.children) collectHrefs(node.children, out);
  }
}

function hrefsOf(model) {
  const out = [];
  const blocks = [...model.intro, ...model.sections.flatMap((s) => s.blocks)];
  for (const block of blocks) {
    if (block.type === 'paragraph' || block.type === 'subheading') collectHrefs(block.children, out);
    else if (block.type === 'list') block.items.forEach((item) => collectHrefs(item, out));
    else if (block.type === 'table') [block.header, ...block.rows].forEach((row) => row.forEach((cell) => collectHrefs(cell, out)));
  }
  return out;
}

for (const [key, file] of Object.entries(FILES)) {
  const filePath = path.join(LEGAL_DIR, file);
  if (!fs.existsSync(filePath)) {
    fail(`[${file}] no existe en src/content/legal/`);
    continue;
  }
  const source = fs.readFileSync(filePath, 'utf8').replace(/\r\n?/g, '\n');

  const updated = UPDATED_LINE.exec(source);
  if (!updated) {
    fail(`[${file}] falta la línea «Última actualización: dd/mm/aaaa»`);
  }

  let model;
  try {
    model = parser.parseLegalMarkdown(source);
  } catch (error) {
    fail(`[${file}] el parser falló: ${error.message}`);
    continue;
  }

  if (!model.title) fail(`[${file}] sin título «# »`);
  if (updated && model.updated !== `${updated[1]}/${updated[2]}/${updated[3]}`) {
    fail(`[${file}] fecha parseada «${model.updated}» distinta de la del texto`);
  }
  if (updated && parser.parseUpdatedDate(model.updated) !== `${updated[3]}-${updated[2]}-${updated[1]}`) {
    fail(`[${file}] la fecha «${model.updated}» no es una fecha válida`);
  }

  const headings = source.split('\n').filter((line) => line.startsWith('## ')).length;
  if (model.sections.length !== headings) {
    fail(`[${file}] ${model.sections.length} secciones parseadas frente a ${headings} encabezados «## »`);
  }

  for (const href of hrefsOf(model)) {
    if (!isSafeHref(href)) fail(`[${file}] enlace no permitido: ${href}`);
    if (href.startsWith('/') && !linkTargets.has(site.resolveInternalHref(href).split(/[?#]/)[0])) {
      fail(`[${file}] enlace interno sin página en la web: ${href}`);
    }
  }

  if (!errors.some((e) => e.startsWith(`[${file}]`))) {
    console.log(`✅ [${file}] ${model.sections.length} secciones, actualizado el ${model.updated} (${key})`);
  }
}

const sitemapPath = path.join(ROOT, 'public/sitemap.xml');
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
for (const route of Object.values(site.LEGAL_ROUTES)) {
  const loc = `<loc>${site.absoluteUrl(route)}</loc>`;
  if (!sitemap.includes(loc)) fail(`[sitemap.xml] falta ${loc} (URL base de src/config/site.js)`);
}

const siteHost = new URL(site.SITE_URL).host;
for (const match of sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
  const host = URL.canParse(match[1]) ? new URL(match[1]).host : null;
  if (host !== siteHost) fail(`[sitemap.xml] ${match[1]} no usa el host de SITE_URL (${siteHost})`);
}

const robotsPath = path.join(ROOT, 'public/robots.txt');
const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : '';
if (!robots) fail('[robots.txt] no existe en public/');
for (const match of robots.matchAll(/https?:\/\/[^\s]+/g)) {
  if (new URL(match[0]).host !== siteHost) fail(`[robots.txt] ${match[0]} no usa el host de SITE_URL (${siteHost})`);
}
const sitemapLine = `Sitemap: ${site.absoluteUrl('/sitemap.xml')}`;
if (robots && !robots.split(/\r?\n/).some((line) => line.trim() === sitemapLine)) {
  fail(`[robots.txt] falta la línea «${sitemapLine}»`);
}

/**
 * Traduce un `source` de vercel.json a RegExp con la semántica de Vercel
 * (path-to-regexp 6 con strict y sensitive: la barra final NO es opcional).
 * Admite literales, grupos `( … )` y grupos opcionales `{ … }?`; cualquier
 * otra sintaxis (p. ej. un `?` suelto tras un literal, que path-to-regexp 6
 * rechaza) se considera inválida.
 */
function vercelSourceToRegExp(source) {
  let out = '';
  for (let i = 0; i < source.length; ) {
    const ch = source[i];
    if (ch === '(' || ch === '{') {
      const close = ch === '(' ? ')' : '}';
      const end = source.indexOf(close, i);
      if (end < 0) throw new Error(`grupo sin cerrar en «${source}»`);
      const inner = source.slice(i + 1, end);
      out += ch === '(' ? `(${inner})` : `(?:${inner.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')})`;
      i = end + 1;
      if (source[i] === '?') {
        out += '?';
        i += 1;
      }
    } else if ('?*+:)}'.includes(ch)) {
      throw new Error(`sintaxis no admitida «${ch}» en «${source}»`);
    } else {
      out += ch.replace(/[.^$|[\]\\/]/g, '\\$&');
      i += 1;
    }
  }
  return new RegExp(`^${out}$`);
}

let rewrites = [];
try {
  rewrites = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')).rewrites ?? [];
} catch (error) {
  fail(`[vercel.json] no se pudo leer: ${error.message}`);
}
const compiled = [];
for (const rule of rewrites) {
  try {
    compiled.push({ re: vercelSourceToRegExp(rule.source), destination: rule.destination });
  } catch (error) {
    fail(`[vercel.json] ${error.message}`);
  }
}
const rewriteOf = (p) => compiled.find((r) => r.re.test(p))?.destination ?? null;
for (const route of Object.values(site.LEGAL_ROUTES)) {
  for (const p of [route, `${route}/`]) {
    if (rewriteOf(p) !== '/index.html') fail(`[vercel.json] ${p} no se reescribe a /index.html`);
  }
}
for (const p of ['/', '/sitemap.xml', '/robots.txt', '/assets/x.js', '/cookies.txt', '/privacidadx', '/foo/privacidad']) {
  if (rewriteOf(p) !== null) fail(`[vercel.json] ${p} no debe reescribirse (lo captura un rewrite)`);
}

if (errors.length > 0) {
  console.error('');
  errors.forEach((e) => console.error(`❌ ${e}`));
  console.error('\n❌ Verificación legal fallida.');
  process.exit(1);
}
console.log('\n✨ Textos legales correctos; sitemap, robots.txt y vercel.json alineados con la URL pública.');
