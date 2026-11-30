// Lišta cookies a Meta Pixel: pixel se nesmí načíst bez souhlasu, nesmí být v HTML, na citlivých stránkách ani v aplikaci.
// Před spuštěním: npm run gen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const nacti = (p) => readFileSync(join(ROOT, p), 'utf8');
const PIXEL = '1121273126977507';

test('lišta cookies je na veřejných stránkách ve všech jazycích, s rovnocennými tlačítky a odkazem v patičce', () => {
  for (const p of ['index.html', 'jak-to-probiha/index.html', 'ochrana-osobnich-udaju/index.html', 'en/index.html', 'sk/index.html', 'seminare/index.html']) {
    const h = nacti(p);
    assert.ok(h.includes('id="cookie-banner"') && h.includes('id="cookie-accept"') && h.includes('id="cookie-reject"'), `${p}: lišta`);
    assert.ok(h.includes('id="cookie-settings"'), `${p}: odkaz v patičce`);
    assert.ok(/<section class="cookie-banner" id="cookie-banner"[^>]* hidden>/.test(h), `${p}: lišta je ve výchozím stavu skrytá`);
    assert.ok(h.includes('/assets/js/cookie.js'), `${p}: skript`);
    assert.match(h, /id="cookie-accept" class="btn btn-ghost"/);
    assert.match(h, /id="cookie-reject" class="btn btn-ghost"/);
  }
});

test('lišta ani pixel nejsou na dotazníku, kvízu, v aplikaci ani na potvrzení rezervace a konceptech', () => {
  for (const p of ['aplikace/index.html', 'seminare/rezervace/potvrzeni/index.html', 'offline/index.html']) {
    if (!existsSync(join(ROOT, p))) continue;
    const h = nacti(p);
    assert.ok(!h.includes('cookie-banner') && !h.includes('cookie.js'), `${p}: nesmí mít lištu ani skript cookies`);
  }
});

test('Meta Pixel není v žádném HTML souboru ani v noscript; ID je jen ve skriptu cookie.js', () => {
  for (const p of ['index.html', 'en/index.html', 'sk/index.html', 'ochrana-osobnich-udaju/index.html']) {
    const h = nacti(p);
    assert.ok(!h.includes(PIXEL) && !/fbevents|facebook\.com\/tr/.test(h), `${p}: pixel nesmí být v HTML`);
  }
  const js = nacti('assets/js/cookie.js');
  assert.ok(js.includes(PIXEL));
  assert.ok(js.includes("fbevents.js"));
});

test('cookie.js: pixel se načte jen po souhlasu a odvolání maže cookies a pixel vypíná', () => {
  const js = nacti('assets/js/cookie.js');
  // nactiPixel se volá jen z uložené kladné volby nebo kliknutí na „Souhlasím“
  const volani = [...js.matchAll(/nactiPixel\(\)/g)].length;
  assert.equal(volani, 3, 'definice + uložená volba + kliknutí');
  assert.match(js, /if \(volba && volba\.marketing\) nactiPixel\(\)/);
  assert.match(js, /ano\.addEventListener\('click', function \(\) \{ zapis\(true\); nactiPixel\(\)/);
  assert.match(js, /fbq\('consent', 'revoke'\)/);
  assert.match(js, /_fbp/);
  assert.match(js, /_fbc/);
  assert.match(js, /365 \* 24/);
});

test('CSP povoluje jen domény Mety potřebné pro pixel a nepovoluje unsafe-inline pro skripty', () => {
  const v = nacti('vercel.json');
  const csp = (v.match(/"key": "Content-Security-Policy", "value": "([^"]*)"/) || [])[1] || '';
  const script = (csp.match(/script-src [^;]*/) || [''])[0];
  assert.ok(script.includes('https://connect.facebook.net') && !script.includes("'unsafe-inline'"));
  assert.ok(/img-src [^;]*https:\/\/www\.facebook\.com/.test(csp));
  assert.ok(/connect-src [^;]*https:\/\/www\.facebook\.com/.test(csp));
});

test('zásady ochrany údajů popisují cookies a Meta Pixel (cs, en, sk) a patička už netvrdí, že cookies nepoužíváme', () => {
  for (const [p, re] of [['ochrana-osobnich-udaju/index.html', /id="cookies"[^>]*>Cookies, Meta Pixel a Google Ads/], ['en/privacy/index.html', /id="cookies"[^>]*>Cookies, Meta Pixel and Google Ads/], ['sk/ochrana-osobnych-udajov/index.html', /id="cookies"[^>]*>Cookies, Meta Pixel a Google Ads/]]) {
    const h = nacti(p);
    assert.match(h, re, `${p}: sekce Cookies a Meta Pixel`);
    assert.ok(/čl\. 6 odst\. 1 písm\. a GDPR|Art\. 6\(1\)\(a\) GDPR|čl\. 6 ods\. 1 písm\. a GDPR/.test(h), `${p}: právní základ souhlas`);
  }
  assert.ok(!/Vlastní cookies ani sledování návštěvnosti nepoužíváme/.test(nacti('index.html')));
  assert.ok(!/Sami vlastní cookies, analytiku/.test(nacti('ochrana-osobnich-udaju/index.html')));
});

test('Vercel Web Analytics se načítá skriptem cookie.js jen na veřejných stránkách a vlastní zařízení lze vyřadit', () => {
  const js = nacti('assets/js/cookie.js');
  assert.ok(js.includes('/_vercel/insights/script.js'));
  assert.match(js, /if \(!neMerit\) \{/, 'měření se nenačte na vyřazeném zařízení');
  assert.match(js, /function nactiPixel\(\) \{\r?\n\s*if \(neMerit\) return;/, 'ani Meta Pixel');
  assert.match(js, /nemerit=/);
  for (const p of ['index.html', 'en/index.html', 'sk/index.html', 'seminare/index.html']) {
    assert.ok(nacti(p).includes('/assets/js/cookie.js'), p);
    assert.ok(!nacti(p).includes('/_vercel/insights/script.js'), `${p}: skript analytiky není natvrdo v HTML`);
  }
});

test('značka Google Ads: jen po souhlasu, ne v HTML, bez personalizace reklam a s novým souhlasem pro dřívější návštěvníky', () => {
  for (const p of ['index.html', 'en/index.html', 'sk/index.html', 'kontakt/index.html', 'ochrana-osobnich-udaju/index.html']) {
    assert.ok(!/googletagmanager|AW-18604416382/.test(nacti(p)), `${p}: značka nesmí být natvrdo v HTML`);
  }
  const js = nacti('assets/js/cookie.js').replace(/\r\n/g, '\n');
  assert.equal([...js.matchAll(/nactiGoogle\(\)/g)].length, 3, 'definice + uložená volba + kliknutí');
  assert.match(js, /if \(volba && volba\.marketing\) nactiGoogle\(\)/);
  assert.match(js, /function nactiGoogle\(\) \{\n\s*if \(neMerit\) return;/);
  assert.match(js, /'consent', 'default', \{ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'/);
  assert.doesNotMatch(js, /ad_personalization: 'granted'/);
  assert.match(js, /allow_ad_personalization_signals', false/);
  assert.match(js, /if \(!googleSouhlas \|\| klikOdeslan/);
  assert.match(js, /v: 2, marketing: marketing/);
  assert.match(js, /_gcl_aw/);
  const csp = nacti('vercel.json').match(/"key": "Content-Security-Policy", "value": "([^"]*)"/)[1];
  assert.match(csp, /script-src [^;]*https:\/\/www\.googletagmanager\.com/);
  assert.match(csp, /connect-src [^;]*https:\/\/googleads\.g\.doubleclick\.net/);
});
