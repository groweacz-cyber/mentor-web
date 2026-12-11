// Vytvoří PDF „Informace o službě“ a „Obchodní podmínky“ (cs, en, sk) z vygenerovaných stránek. Spouštět po npm run gen.
// PDF se přikládají k e-mailům s potvrzením, proto patří do repozitáře (assets/dokumenty).
import { mkdirSync, readFileSync, writeFileSync, rmSync, statSync, mkdtempSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const CIL = join(ROOT, 'assets', 'dokumenty');
const STRANKY = {
  'informace-cs': 'informace-o-sluzbe', 'informace-en': 'en/service-information', 'informace-sk': 'sk/informacie-o-sluzbe',
  'podminky-cs': 'obchodni-podminky', 'podminky-en': 'en/terms', 'podminky-sk': 'sk/obchodne-podmienky',
};
const CSS = '@page{size:A4;margin:18mm 16mm}body{font:10.5pt/1.5 Arial,Helvetica,sans-serif;color:#111;margin:0}h1{font-size:18pt;line-height:1.2}h2{font-size:13pt;margin-top:14pt;break-after:avoid}h3{font-size:11pt;break-after:avoid}a{color:#111}.no-print,nav,.crumbs{display:none}.callout-inline{border-left:3px solid #999;padding-left:10pt}';

mkdirSync(CIL, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'pdf-'));
for (const [nazev, cesta] of Object.entries(STRANKY)) {
  const html = readFileSync(join(ROOT, cesta, 'index.html'), 'utf8');
  let obsah = /<main id="obsah">([\s\S]*?)<\/main>/.exec(html)[1];
  obsah = obsah.replace(/<nav[\s\S]*?<\/nav>/g, '').replace(/href="\//g, 'href="https://ocdmentor.cz/');
  const soubor = join(tmp, nazev + '.html');
  writeFileSync(soubor, `<!doctype html><meta charset="utf-8"><title>${nazev}</title><style>${CSS}</style><body><p>ocdmentor.cz/${cesta}</p>${obsah}</body>`);
  const pdf = join(CIL, nazev + '.pdf');
  const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${join(tmp, 'profil')}`, `--print-to-pdf=${pdf}`, pathToFileURL(soubor).href], { timeout: 90000, stdio: 'ignore' });
  if (r.status !== 0) throw new Error('PDF se nepodařilo vytvořit: ' + nazev);
  console.log(nazev, statSync(pdf).size);
}
try { rmSync(tmp, { recursive: true, force: true }); } catch { /* Chrome může profil ještě držet */ }
