// La temporada de la web cambia sola según la fecha. Ejecutar con: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TEMPORADAS, temporadaActiva } from '../src/data/temporadas.ts';

const dia = (m: number, d: number) => new Date(2026, m - 1, d, 12);

test('Navidad va del 1 de diciembre al 6 de enero, cruzando de año', () => {
  assert.equal(temporadaActiva(dia(12, 1))?.id, 'navidad');
  assert.equal(temporadaActiva(dia(12, 25))?.id, 'navidad');
  assert.equal(temporadaActiva(dia(1, 6))?.id, 'navidad');
  assert.equal(temporadaActiva(dia(1, 7))?.id, 'enero');
  assert.equal(temporadaActiva(dia(11, 30))?.id, 'black-friday');
});

test('fuera de temporada no se muestra nada', () => {
  assert.equal(temporadaActiva(dia(3, 15)), null);
  assert.equal(temporadaActiva(dia(7, 10)), null);
  assert.equal(temporadaActiva(dia(2, 14))?.id, 'san-valentin');
  assert.equal(temporadaActiva(dia(10, 31))?.id, 'halloween');
});

test('las temporadas no se pisan y solo ofrecen cosas gratis que existen', () => {
  for (let m = 1; m <= 12; m++)
    for (let d = 1; d <= 28; d++) {
      const hoy = (m * 100 + d);
      const n = TEMPORADAS.filter((t) => {
        const a = Number(t.desde.replace('-', '')), b = Number(t.hasta.replace('-', ''));
        return a <= b ? hoy >= a && hoy <= b : hoy >= a || hoy <= b;
      }).length;
      assert.ok(n <= 1, `${d}/${m} tiene ${n} temporadas`);
    }
  for (const t of TEMPORADAS) {
    assert.ok(['/reservar', '/informe-resenas'].includes(t.enlace), t.id);
    assert.ok(!/\d+\s?€|%/.test(t.texto + t.pie), `${t.id}: sin precios ni descuentos inventados`);
    assert.ok(t.icono && t.caen.length > 0 && t.pie.length > 10, `${t.id}: disfraz completo`);
  }
});
