// Společný základ funkcí /api/potvrzeni a /api/odstoupeni: kontrola požadavku, číslo dokladu, přílohy PDF.
import { randomBytes } from 'node:crypto';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { limitPrekrocen, otisk } from './limit.js';
import { nactiKonfiguraci } from './konfigurace.js';
import { MIN_DOBA_VYPLNENI_MS } from './validace.js';

const DOKUMENTY = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'assets', 'dokumenty');
const MAX_TELO = 4096;
const OVLADACI = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

// Text z formuláře: ořezaný, bez řídicích znaků, s omezenou délkou. Vrací null, když neprojde.
export function text(v, max, povinny = true) {
  if (typeof v !== 'string') return povinny ? null : '';
  const s = v.trim();
  if (OVLADACI.test(s) || s.length > max || (povinny && !s)) return null;
  return s;
}
export const email = (v) => {
  const s = text(v, 254);
  return s && EMAIL.test(s) ? s.toLowerCase() : null;
};
export const jazykZ = (v) => (v === 'en' || v === 'sk' ? v : 'cs');

export const cisloDokladu = (predpona, ted) => `${predpona}-${ted.toISOString().slice(2, 10).replace(/-/g, '')}-${randomBytes(3).toString('hex').toUpperCase()}`;
export const casPraha = (ted) => new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', dateStyle: 'long', timeStyle: 'medium' }).format(ted);

const NAZVY = {
  informace: { cs: 'informace-o-sluzbe.pdf', en: 'service-information.pdf', sk: 'informacie-o-sluzbe.pdf' },
  podminky: { cs: 'obchodni-podminky.pdf', en: 'terms-and-conditions.pdf', sk: 'obchodne-podmienky.pdf' },
};
// Dokumenty ve formátu PDF v jazyce klienta, s otiskem SHA-256, aby šlo i po letech doložit přesné znění.
export function prilohyDokumentu(jazyk) {
  return ['informace', 'podminky'].map((druh) => {
    const content = readFileSync(join(DOKUMENTY, `${druh}-${jazyk}.pdf`));
    return { filename: NAZVY[druh][jazyk], contentType: 'application/pdf', content, otisk: createHash('sha256').update(content).digest('hex') };
  });
}

export function odpovez(res, stav, telo, hlavicky = {}) {
  res.statusCode = stav;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  for (const [k, v] of Object.entries(hlavicky)) res.setHeader(k, v);
  res.end(JSON.stringify(telo));
}

// Zkontroluje metodu, původ, velikost, limit a past na roboty. Vrací { konf, telo } nebo null (odpověď už odešla).
export function prijmi(req, res, { env, ted, nazev }) {
  let konf;
  try {
    konf = nactiKonfiguraci(env);
  } catch (e) {
    console.error(`${nazev}: chybná konfigurace`, { kod: e.kod, promenna: e.promenna });
    odpovez(res, 500, { ok: false, kod: 'konfigurace' });
    return null;
  }
  const konec = (stav, kod, h) => { odpovez(res, stav, { ok: false, kod }, h); return null; };
  if (req.method !== 'POST') return konec(405, 'metoda', { Allow: 'POST' });
  const origin = req.headers.origin;
  if (origin && !konf.povoleneOrigin.includes(origin)) return konec(403, 'puvod');
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return konec(415, 'typ-obsahu');
  if (Number(req.headers['content-length'] || 0) > MAX_TELO) return konec(413, 'velke-telo');
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  const nyni = ted.getTime();
  if (limitPrekrocen(`${nazev}:${otisk(ip)}`, { max: 5, oknoMs: 15 * 60 * 1000, ted: nyni }) || limitPrekrocen(`${nazev}:vse`, { max: 60, oknoMs: 60 * 60 * 1000, ted: nyni })) {
    return konec(429, 'prilis-mnoho-pokusu', { 'Retry-After': '900' });
  }
  let telo = req.body;
  if (typeof telo === 'string') {
    try { telo = JSON.parse(telo); } catch { telo = null; }
  }
  if (!telo || typeof telo !== 'object' || Array.isArray(telo) || (telo.web !== undefined && telo.web !== '')) return konec(400, 'neplatny-pozadavek');
  if (!(Number(telo.doba) >= MIN_DOBA_VYPLNENI_MS)) return konec(400, 'prilis-rychle');
  return { konf, telo };
}

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Z odstavců a dvojic [popisek, hodnota] složí textovou i HTML podobu e-mailu.
export function zprava(subject, bloky, prilohy = []) {
  const txt = bloky.map((b) => (typeof b === 'string' ? b : b.radky ? b.radky.map(([k, v]) => `${k}: ${v}`).join('\n') : b.seznam.map((x) => `[x] ${x}`).join('\n\n'))).join('\n\n');
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;line-height:1.55;color:#1b2a41;max-width:40rem">${bloky.map((b) => (typeof b === 'string'
    ? `<p>${esc(b).replace(/\n/g, '<br>')}</p>`
    : b.radky
      ? `<table style="border-collapse:collapse">${b.radky.map(([k, v]) => `<tr><td style="padding:2px 14px 2px 0;vertical-align:top">${esc(k)}</td><td style="padding:2px 0"><strong>${esc(v)}</strong></td></tr>`).join('')}</table>`
      : `<ul>${b.seznam.map((x) => `<li style="margin-bottom:8px">☒ ${esc(x)}</li>`).join('')}</ul>`)).join('\n')}</body></html>`;
  return { subject, text: txt, html, prilohy };
}
