/**
 * Comprueba la portada por escenas:
 * - el motor de scroll (src/lib/scroll/scrollProgress.js) calcula bien el
 *   progreso de una escena fija, el paso activo, el fotograma y el segundo de
 *   vídeo, en ambos sentidos (bajar y subir dan el mismo resultado);
 * - el hero no trae cifras de prueba social ni tarjetas inventadas (S4);
 * - el bloque de privacidad tiene exactamente 4 puntos en cada idioma.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

console.log('🎬 [pacho-app landing:check] Verificando la portada por escenas...\n');

const errors = [];
const fail = (msg) => errors.push(msg);
const near = (a, b) => Math.abs(a - b) < 1e-9;

let scroll;
try {
  scroll = await import(pathToFileURL(path.join(ROOT, 'src/lib/scroll/scrollProgress.js')).href);
} catch (error) {
  console.error(`❌ No se pudo importar el motor de scroll: ${error.message}`);
  process.exit(1);
}

const { clamp01, trackProgress, stepIndex, frameIndex, videoTime, stepScrollTarget } = scroll;

function expect(label, actual, expected) {
  const ok = typeof expected === 'number' ? near(actual, expected) : actual === expected;
  if (!ok) fail(`${label}: esperado ${expected}, obtenido ${actual}`);
}

// clamp01
expect('clamp01(-1)', clamp01(-1), 0);
expect('clamp01(2)', clamp01(2), 1);
expect('clamp01(0.3)', clamp01(0.3), 0.3);
expect('clamp01(NaN)', clamp01(NaN), 0);

// trackProgress: escena de 4000 px, ventana de 1000 px, cabecera fija de 80 px.
// La parte fija mide 920 px, así que el recorrido es de 3080 px.
const track = { height: 4000, viewport: 1000, offset: 80 };
expect('trackProgress antes de fijarse', trackProgress({ ...track, top: 500 }), 0);
expect('trackProgress al fijarse', trackProgress({ ...track, top: 80 }), 0);
expect('trackProgress a mitad', trackProgress({ ...track, top: 80 - 1540 }), 0.5);
expect('trackProgress al soltarse', trackProgress({ ...track, top: 80 - 3080 }), 1);
expect('trackProgress después', trackProgress({ ...track, top: -9000 }), 1);
expect('trackProgress sin recorrido, debajo', trackProgress({ height: 500, viewport: 1000, offset: 0, top: 10 }), 0);
expect('trackProgress sin recorrido, encima', trackProgress({ height: 500, viewport: 1000, offset: 0, top: -10 }), 1);
expect('trackProgress con NaN', trackProgress({ ...track, top: NaN }), 0);

// stepIndex
expect('stepIndex(0, 4)', stepIndex(0, 4), 0);
expect('stepIndex(0.249, 4)', stepIndex(0.249, 4), 0);
expect('stepIndex(0.25, 4)', stepIndex(0.25, 4), 1);
expect('stepIndex(0.99, 4)', stepIndex(0.99, 4), 3);
expect('stepIndex(1, 4)', stepIndex(1, 4), 3);
expect('stepIndex(1.5, 4)', stepIndex(1.5, 4), 3);
expect('stepIndex(-1, 4)', stepIndex(-1, 4), 0);
expect('stepIndex(0.5, 0)', stepIndex(0.5, 0), 0);
expect('stepIndex(NaN, 4)', stepIndex(NaN, 4), 0);

// frameIndex
expect('frameIndex(0, 120)', frameIndex(0, 120), 0);
expect('frameIndex(1, 120)', frameIndex(1, 120), 119);
expect('frameIndex(0.5, 3)', frameIndex(0.5, 3), 1);
expect('frameIndex(0.5, 1)', frameIndex(0.5, 1), 0);
expect('frameIndex(0.5, 0)', frameIndex(0.5, 0), 0);

// videoTime
expect('videoTime(0.5, 10)', videoTime(0.5, 10), 5);
expect('videoTime(2, 10)', videoTime(2, 10), 10);
expect('videoTime(0.5, NaN)', videoTime(0.5, NaN), 0);
expect('videoTime(0.5, Infinity)', videoTime(0.5, Infinity), 0);
expect('videoTime(0.5, -3)', videoTime(0.5, -3), 0);

// Bajar y subir: el paso depende solo de la posición, no del sentido.
const steps = 4;
const sectionTop = 1000;
const positions = [];
for (let y = 0; y <= 6000; y += 37) positions.push(y);
const stepAt = (y) => stepIndex(trackProgress({ ...track, top: sectionTop - y }), steps);
const down = positions.map(stepAt);
const up = [...positions].reverse().map(stepAt).reverse();
if (down.join() !== up.join()) fail('el paso activo cambia según el sentido del scroll');
for (let i = 1; i < down.length; i += 1) {
  if (down[i] < down[i - 1]) fail(`el paso retrocede al bajar en y=${positions[i]}`);
}

// stepScrollTarget: saltar a un paso deja ese paso activo.
expect(
  'stepScrollTarget paso 0',
  stepScrollTarget({ ...track, sectionTop, step: 0, steps }),
  1000 - 80 + 3080 * 0.125,
);
for (let step = 0; step < steps; step += 1) {
  const y = stepScrollTarget({ ...track, sectionTop, step, steps });
  expect(`stepScrollTarget ida y vuelta, paso ${step}`, stepAt(y), step);
}

// S4: el hero no trae cifras ni tarjeta inventadas; privacidad con 4 puntos.
for (const locale of ['es', 'en']) {
  const dict = JSON.parse(fs.readFileSync(path.join(ROOT, `src/locales/${locale}.json`), 'utf8'));
  const heroKeys = Object.keys(dict.hero ?? {});
  const invented = heroKeys.filter((k) => /^stat\d|^card|recentMovement|privacyBadge/.test(k));
  if (invented.length > 0) fail(`[${locale}.json] el hero aún tiene cifras o tarjeta inventadas: ${invented.join(', ')}`);
  const points = dict.landing?.privacy?.points;
  const count = points && typeof points === 'object' ? Object.keys(points).length : 0;
  if (count !== 4) fail(`[${locale}.json] landing.privacy.points debe tener 4 puntos (tiene ${count})`);
}

if (errors.length > 0) {
  console.error('');
  errors.forEach((e) => console.error(`❌ ${e}`));
  console.error('\n❌ Verificación de la portada fallida.');
  process.exit(1);
}
console.log('✅ Motor de scroll: progreso, paso, fotograma y vídeo correctos en ambos sentidos.');
console.log('✅ Hero sin cifras inventadas; privacidad con 4 puntos en es y en.');
console.log('\n✨ Portada por escenas correcta.');
