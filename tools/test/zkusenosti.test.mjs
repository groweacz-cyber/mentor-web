// Zkušenosti lidí na úvodní stránce: texty z assets/data/zkusenosti.json, bez jmen a hodnocení, s upozorněním, že nejde o slib výsledku.
// Před spuštěním: npm run gen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const nacti = (p) => readFileSync(join(ROOT, p), 'utf8');
const data = JSON.parse(nacti('assets/data/zkusenosti.json'));

test('zkušenosti: každá karta má téma a odstavce; žádné hvězdičky ani falešné hodnocení', () => {
  assert.ok(data.length >= 1);
  for (const z of data) {
    assert.ok(z.jmeno && z.jmeno.length > 3, 'jméno nebo označení autora');
    assert.ok(z.tema && z.tema.length > 3, 'téma');
    assert.ok(Array.isArray(z.odstavce) && z.odstavce.length >= 1, 'odstavce');
    assert.ok(!('hodnoceni' in z) && !('hvezdy' in z), 'bez hodnocení');
  }
});

test('zkušenosti: úvodní stránka (CS, EN, SK) obsahuje všechny karty a upozornění o slibu výsledku', () => {
  for (const p of ['index.html', 'en/index.html', 'sk/index.html']) {
    const h = nacti(p);
    assert.equal((h.match(/<figure class="zk-card">/g) || []).length, data.length, `${p}: počet karet`);
    assert.match(h, /class="small zk-note"/, `${p}: upozornění`);
    assert.ok(!/★|⭐/.test(h.split('zkusenosti')[1] || ''), `${p}: bez hvězdiček`);
  }
  for (const p of ['index.html', 'en/index.html', 'sk/index.html']) {
    const h = nacti(p);
    assert.match(h, /class="zk-track" tabindex="0"/, `${p}: carousel lze posouvat klávesnicí`);
    assert.match(h, /class="zk-btn zk-pause"/, `${p}: tlačítko pro zastavení posouvání (WCAG 2.2.2)`);
    assert.ok(h.includes('/assets/js/zkusenosti.js'), `${p}: skript carouselu`);
  }
  const js = nacti('assets/js/zkusenosti.js');
  assert.match(js, /prefers-reduced-motion/, 'respektuje omezení pohybu');
  assert.match(js, /calm/, 'respektuje klidný režim');
  assert.match(js, /mouseenter/, 'pauza při najetí');
  assert.match(js, /focusin/, 'pauza při zaostření');
  const cs = nacti('index.html');
  for (const z of data) for (const o of z.odstavce) assert.ok(cs.includes(o), 'text karty je na úvodu beze změny');
});
