// A-14a / PM-D-21 (D-A03, 11/12/2026): los informes de negocios y las demos públicas se retiran de public/ y no deben volver.
// SpaceVerona se conserva mientras dure la negociación (W-3): sus dos demos y public/spaceverona/ deben seguir existiendo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const PUBLIC = join(import.meta.dirname, '..', 'public');
const DEMOS_CONSERVADAS = ['demo-spaceverona.html', 'demo_spaceverona.html'];
function archivos(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? archivos(p) : [relative(PUBLIC, p).replaceAll('\\', '/')]; });
}
test('public/ no contiene ningún PDF', () => { assert.deepEqual(archivos(PUBLIC).filter((f) => /\.pdf$/i.test(f)), []); });
test('public/ no contiene demos salvo las de SpaceVerona', () => {
  assert.deepEqual(archivos(PUBLIC).filter((f) => /^demo[^/]*\.html$/i.test(f) && !DEMOS_CONSERVADAS.includes(f)), []);
});
test('la demo de SpaceVerona sigue publicada (W-3)', () => {
  for (const f of [...DEMOS_CONSERVADAS, 'spaceverona/index.html', 'spaceverona/evento.html']) assert.ok(existsSync(join(PUBLIC, f)), f);
});
