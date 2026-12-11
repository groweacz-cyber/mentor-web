// /api/potvrzeni a /api/odstoupeni: bez všech souhlasů nic neodejde, doklad dostane klient i poskytovatel.
import test from 'node:test';
import assert from 'node:assert/strict';
import { vytvorHandler as potvrzeni } from '../../api/potvrzeni.js';
import { vytvorHandler as odstoupeni } from '../../api/odstoupeni.js';
import { PROHLASENI, prohlaseniPro } from '../../api/_lib/prohlaseni.js';
import { vynulujLimity } from '../../api/_lib/limit.js';

const ENV = { BANK_ACCOUNT: '19-2000145399/0800', BANK_ACCOUNT_HOLDER: 'Test Testovaci', SELLER_ICO: '12345678', NOTIFY_EMAIL: 'majitel@example.test', MAIL_FROM: 'info@example.test', MAIL_OUTBOX_DIR: 'tools/.outbox' };

async function zavolej(tovarna, telo, { selze = false, origin } = {}) {
  vynulujLimity();
  const poslane = [];
  const handler = tovarna({ env: () => ENV, odesilac: () => async (m) => { if (selze) throw new Error('smtp'); poslane.push(m); } });
  const res = { statusCode: 0, setHeader() {}, end(t) { this.telo = JSON.parse(t); } };
  await handler({ method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': String(Math.random()), ...(origin ? { origin } : {}) }, body: telo }, res);
  return { stav: res.statusCode, telo: res.telo, poslane };
}
const zaklad = { jmeno: 'Jana Zkušební', email: 'jana@example.test', jazyk: 'cs', doba: 9000, web: '' };
const vse = PROHLASENI.map((x) => x[0]);

test('potvrzení: kompletní odešle doklad s PDF klientovi i poskytovateli a vrátí adresu rezervace', async () => {
  const r = await zavolej(potvrzeni, { ...zaklad, sluzba: 'setkani', souhlasy: vse });
  assert.equal(r.stav, 200);
  assert.match(r.telo.cislo, /^P-\d{6}-[0-9A-F]{6}$/);
  assert.match(r.telo.adresa, /booking\.reservanto\.cz.*121757/);
  assert.equal(r.poslane.length, 2);
  const [klient, majitel] = r.poslane;
  assert.equal(klient.komu, 'jana@example.test');
  assert.equal(majitel.komu, 'majitel@example.test');
  for (const m of r.poslane) {
    assert.equal(m.zprava.prilohy.length, 2);
    for (const p of m.zprava.prilohy) assert.equal(p.content.subarray(0, 4).toString(), '%PDF');
    for (const x of prohlaseniPro('setkani')) assert.ok(m.zprava.text.includes(x[1]), x[0]);
  }
  assert.ok(!/OCD/.test(klient.zprava.subject), 'předmět bez diagnózy');
});

test('potvrzení: bez kteréhokoli povinného políčka neodejde nic a adresa rezervace se nevrátí', async () => {
  for (const chybi of vse) {
    const r = await zavolej(potvrzeni, { ...zaklad, sluzba: 'setkani', souhlasy: vse.filter((x) => x !== chybi) });
    assert.equal(r.stav, 400, chybi);
    assert.equal(r.poslane.length, 0);
    assert.equal(r.telo.adresa, undefined);
  }
});

test('potvrzení: úvodní setkání zdarma nevyžaduje žádost o zahájení před 14 dny', async () => {
  const r = await zavolej(potvrzeni, { ...zaklad, sluzba: 'uvodni', souhlasy: vse.filter((x) => x !== 'zahajeni') });
  assert.equal(r.stav, 200);
});

test('potvrzení: když e-mail neodejde, rezervace se neotevře', async () => {
  const r = await zavolej(potvrzeni, { ...zaklad, sluzba: 'uvodni', souhlasy: vse }, { selze: true });
  assert.equal(r.stav, 502);
  assert.equal(r.telo.adresa, undefined);
});

test('potvrzení: cizí původ, past na roboty a vložený řádek v jméně neprojdou', async () => {
  const dobre = { ...zaklad, sluzba: 'uvodni', souhlasy: vse };
  assert.equal((await zavolej(potvrzeni, dobre, { origin: 'https://zly.example' })).stav, 403);
  assert.equal((await zavolej(potvrzeni, { ...dobre, web: 'x' })).stav, 400);
  assert.equal((await zavolej(potvrzeni, { ...dobre, jmeno: 'A\r\nBcc: x@example.test' })).stav, 400);
});

test('odstoupení: potvrzení s časem dostane poskytovatel i klient', async () => {
  const r = await zavolej(odstoupeni, { ...zaklad, smlouva: 'Individuální setkání, rezervace 10. 12. 2026', ucet: '' });
  assert.equal(r.stav, 200);
  assert.equal(r.poslane.length, 2);
  assert.equal(r.poslane[0].komu, 'majitel@example.test');
  assert.ok(r.poslane[1].zprava.text.includes('tímto odstupuji od smlouvy'));
  assert.equal((await zavolej(odstoupeni, { ...zaklad, smlouva: '' })).stav, 400);
});
