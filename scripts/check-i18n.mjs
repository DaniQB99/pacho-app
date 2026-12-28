import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const LOCALES_DIR = path.resolve(ROOT, 'src/locales');
const BASE_LOCALE = 'es.json';
const OTHER_LOCALES = ['en.json'];

// La demo interactiva: ningún texto visible puede estar escrito en el código.
const DEMO_DIR = path.resolve(ROOT, 'src/components/emulator');
const DEMO_EXTRA_FILES = [path.resolve(ROOT, 'src/context/EmulatorContext.tsx')];
const DEMO_DATA_FILE = path.resolve(ROOT, 'src/data/mock-data.json');
// Marca y nombres de teclas: no se traducen.
const DEMO_ALLOWED_TEXTS = new Set(['Pacho', 'Escape']);
const TEXT_ATTRIBUTES = new Set(['title', 'alt', 'placeholder', 'aria-label', 'label']);

console.log('🌐 [pacho-app i18n:check] Verificando paridad de idiomas...\n');

let hasError = false;

function flattenKeys(obj, prefix = '') {
  let keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
      keys = keys.concat(flattenKeys(v, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

const basePath = path.join(LOCALES_DIR, BASE_LOCALE);
if (!fs.existsSync(basePath)) {
  console.error(`❌ Archivo base ${BASE_LOCALE} no encontrado.`);
  process.exit(1);
}

const baseContent = JSON.parse(fs.readFileSync(basePath, 'utf8'));
const baseKeys = flattenKeys(baseContent);
console.log(`ℹ️ Idioma base (${BASE_LOCALE}): ${baseKeys.length} claves registradas.\n`);

for (const file of OTHER_LOCALES) {
  const filePath = path.join(LOCALES_DIR, file);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Archivo faltante: ${file}`);
    hasError = true;
    continue;
  }
  const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const currentKeys = new Set(flattenKeys(content));

  const missing = baseKeys.filter(k => !currentKeys.has(k));
  const extra = Array.from(currentKeys).filter(k => !baseKeys.includes(k));

  if (missing.length > 0) {
    console.error(`❌ [${file}] Faltan ${missing.length} claves:`);
    missing.forEach(k => console.error(`   - ${k}`));
    hasError = true;
  }

  if (extra.length > 0) {
    console.warn(`⚠️ [${file}] ${extra.length} claves no presentes en base:`);
    extra.forEach(k => console.warn(`   + ${k}`));
  }

  if (missing.length === 0 && extra.length === 0) {
    console.log(`✅ [${file}] 100% de paridad con ${BASE_LOCALE}`);
  }
}

/** Textos fijos de un archivo TSX: devuelve [{ line, text }]. */
function findHardcodedTexts(source, fileName) {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = [];

  const report = (node, text) => {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (!/\p{L}/u.test(clean) || DEMO_ALLOWED_TEXTS.has(clean)) return;
    const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
    found.push({ line: line + 1, text: clean });
  };

  // Cadenas en el código: solo las que parecen texto para personas (con
  // tildes o empezando por mayúscula) o fijan un idioma, como 'es-ES'.
  const looksLikeCopy = text =>
    /[áéíóúüñ¡¿]/i.test(text) || /^\p{Lu}\p{L}+/u.test(text.trim()) || /^[a-z]{2}-[A-Z]{2}$/.test(text);

  const visit = node => {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node)) return;
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(sourceFile);
      if (name === 'className') return;
      if (TEXT_ATTRIBUTES.has(name) && node.initializer && ts.isStringLiteral(node.initializer)) {
        report(node, node.initializer.text);
        return;
      }
    }
    // Los mensajes de error para programar no se ven en pantalla.
    if (ts.isNewExpression(node) && node.expression.getText(sourceFile) === 'Error') return;
    if (ts.isJsxText(node)) {
      report(node, node.text);
    } else if (ts.isStringLiteralLike(node)) {
      if (looksLikeCopy(node.text)) report(node, node.text);
    } else if (ts.isTemplateExpression(node)) {
      const text = [node.head.text, ...node.templateSpans.map(span => span.literal.text)].join('…');
      if (looksLikeCopy(text)) report(node, text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return found;
}

console.log('\n🔎 Buscando textos fijos en la demo...\n');

const demoFiles = [
  ...fs.readdirSync(DEMO_DIR).filter(f => f.endsWith('.tsx')).map(f => path.join(DEMO_DIR, f)),
  ...DEMO_EXTRA_FILES,
];
let hardcodedCount = 0;
for (const filePath of demoFiles) {
  for (const { line, text } of findHardcodedTexts(fs.readFileSync(filePath, 'utf8'), filePath)) {
    console.error(`❌ [${path.relative(ROOT, filePath)}:${line}] Texto fijo: «${text}». Usa t('clave').`);
    hardcodedCount += 1;
  }
}

// Los datos de ejemplo guardan claves de traducción (nameKey, titleKey…), no textos.
const demoData = JSON.parse(fs.readFileSync(DEMO_DATA_FILE, 'utf8'));
const baseKeySet = new Set(baseKeys);
for (const list of ['accounts', 'transactions', 'upcomingPayments']) {
  for (const item of demoData[list]) {
    for (const [field, value] of Object.entries(item)) {
      if (['name', 'title', 'periodicity', 'dayGroup'].includes(field)) {
        const instead = field === 'dayGroup' ? '«date» en formato AAAA-MM-DD' : `«${field}Key»`;
        console.error(`❌ [mock-data.json] ${item.id}: «${field}» es un texto fijo. Usa ${instead}.`);
        hardcodedCount += 1;
      } else if (field.endsWith('Key') && !baseKeySet.has(value)) {
        console.error(`❌ [mock-data.json] ${item.id}: la clave «${value}» no existe en ${BASE_LOCALE}.`);
        hardcodedCount += 1;
      }
    }
  }
}

if (hardcodedCount > 0) hasError = true;
else console.log(`✅ ${demoFiles.length} archivos y los datos de ejemplo, sin textos fijos.`);

if (hasError) {
  console.error('\n❌ Verificación fallida. Corrige las discrepancias antes de continuar.');
  process.exit(1);
} else {
  console.log('\n✨ Todas las traducciones están sincronizadas con éxito.');
}
