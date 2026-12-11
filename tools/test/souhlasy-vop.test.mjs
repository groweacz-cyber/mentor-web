// Souhlasy před rezervací, jednotné storno, obchodní podmínky (mlčenlivost, krize, 18+, účinnost, historie), placeholdery a kotva #hranice.
// Před spuštěním: npm run gen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROHLASENI, VERZE, DATUM, adresaReservanta } from '../../api/_lib/prohlaseni.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const nacti = (p) => readFileSync(join(ROOT, p), 'utf8');
const plain = (p) => nacti(p).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<\/?span[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

const STORNO = 'Zrušení nebo přesun nejpozději 24 hodin předem je bezplatný. Při pozdějším zrušení nebo nedostavení se bez omluvy má poskytovatel nárok na přiměřenou kompenzaci za rezervovaný čas ve výši 50 % ceny setkání. Zbytek ceny se vrátí do 14 dnů. Při nemoci nebo z vážných důvodů (včetně akutního zhoršení zdravotního stavu) lze setkání přesunout bez poplatku i po lhůtě. Tím není dotčeno právo spotřebitele na odstoupení od smlouvy.';

test('potvrzení před rezervací: každé prohlášení má vlastní nepředzaškrtnuté povinné políčko (CS, EN, SK)', () => {
  for (const [p, jazyk] of [['pred-rezervaci/index.html', 1], ['en/before-booking/index.html', 2], ['sk/pred-rezervaciou/index.html', 3]]) {
    const h = nacti(p);
    const policka = [...h.matchAll(/<input type="checkbox" name="s-([a-z]+)"[^>]*>/g)];
    assert.deepEqual(policka.map((m) => m[1]), PROHLASENI.map((x) => x[0]), p);
    for (const m of policka) assert.ok(!/\schecked\b/.test(m[0]), `${p}: nesmí být předzaškrtnuté`);
    const text = h.replace(/<\/?(span|a)\b[^>]*>/g, '');
    for (const x of PROHLASENI) assert.ok(text.includes(x[jazyk]), `${p}: znění ${x[0]}`);
    // odkazy na dokumenty přímo u políček, otevírají se v novém okně (rozepsaný formulář se neztratí)
    const odkazy = [...h.matchAll(/<label class="rsv-check"><input type="checkbox" name="s-([a-z]+)"[\s\S]*?<\/label>/g)].map((m) => [m[1], (m[0].match(/<a href="\/[^"]+" target="_blank" rel="noopener">/g) || []).length]);
    assert.deepEqual(odkazy.filter(([, n]) => n), [['vek', 1], ['cena', 2], ['zahajeni', 1], ['zdravi', 1]], `${p}: odkazy u políček`);
  }
  assert.ok(!/localStorage|sessionStorage|document\.cookie/.test(nacti('assets/js/pravni-formular.js')), 'formulář nic neukládá v prohlížeči');
});

test('souhlas se zdravotními údaji: jméno správce, právo odvolat bez zpětného účinku a „například“ (CS, EN, SK)', () => {
  const [, cs, en, sk] = PROHLASENI.find((x) => x[0] === 'zdravi');
  for (const [text, casti] of [
    [cs, ['Výslovně souhlasím', 'poskytovatel Bc. Václav Kodeš', 'například že se potýkám s OCD', 'mohu ho kdykoli odvolat e-mailem na ocdmentor@gmail.com', 'odvolání nemá vliv na zpracování před odvoláním']],
    [en, ['explicit consent', 'the provider, Bc. Václav Kodeš', 'for example that I am dealing with OCD', 'withdraw it at any time by e-mail to ocdmentor@gmail.com', 'withdrawal does not affect processing carried out before it']],
    [sk, ['Výslovne súhlasím', 'poskytovateľ Bc. Václav Kodeš', 'napríklad že sa potýkam s OCD', 'môžem ho kedykoľvek odvolať e-mailom na ocdmentor@gmail.com', 'odvolanie nemá vplyv na spracúvanie pred odvolaním']],
  ]) for (const x of casti) assert.ok(text.includes(x), x);
});

test('zásady ochrany údajů: archivace dokladů s právním základem, odvolání souhlasu a skutečné fungování rezervace (CS, EN, SK)', () => {
  for (const [p, casti] of [
    ['ochrana-osobnich-udaju/index.html', ['3 roky od posledního setkání', 'čl. 9 odst. 2 písm. f GDPR', 'a to i po odvolání souhlasu', 'odvolání nemá vliv na zákonnost zpracování před odvoláním', 'e-mailová schránka Gmail', 'výslovný souhlas se zpracováním údajů o zdraví; bez nich setkání nelze uskutečnit']],
    ['en/privacy/index.html', ['3 years after the last meeting', 'Art. 9(2)(f) GDPR', 'even after consent has been withdrawn', 'does not affect the lawfulness of processing before it', 'Gmail mailbox']],
    ['sk/ochrana-osobnych-udajov/index.html', ['3 roky od posledného stretnutia', 'čl. 9 ods. 2 písm. f GDPR', 'a to aj po odvolaní súhlasu', 'nemá vplyv na zákonnosť spracúvania pred odvolaním', 'e-mailová schránka Gmail']],
  ]) {
    const t = plain(p);
    for (const x of casti) assert.ok(t.includes(x), `${p}: ${x}`);
    assert.ok(!/widget/i.test(t), `${p}: widget Reservanta už web nenačítá`);
  }
});

test('souhlas u rezervace semináře: jméno správce a odvolání bez zpětného účinku (CS, EN, SK)', () => {
  for (const [p, casti] of [
    ['seminare/rezervace/index.html', ['aby Bc. Václav Kodeš zpracovával mé jméno', 'odvolat e-mailem na ocdmentor@gmail.com; odvolání nemá vliv na zpracování před odvoláním']],
    ['en/seminars/booking/index.html', ['I consent to Bc. Václav Kodeš processing my name', 'by e-mail to ocdmentor@gmail.com; withdrawal does not affect processing carried out before it']],
    ['sk/seminare/rezervacia/index.html', ['aby Bc. Václav Kodeš spracúval moje meno', 'odvolať e-mailom na ocdmentor@gmail.com; odvolanie nemá vplyv na spracúvanie pred odvolaním']],
  ]) for (const x of casti) assert.equal(plain(p).split(x).length - 1, 2, `${p}: u obou programů „${x}“`);
});

test('informace o službě: doplnění podle právního posouzení, odkaz z obchodních podmínek a z patičky', () => {
  const d = plain('informace-o-sluzbe/index.html');
  for (const x of ['Cílem poskytované služby není diagnostika, léčba ani odborné ovlivňování', 'nepořizuji z nich písemné záznamy', 'poradenskou psychoterapii ani jiné psychoterapeutické postupy', 'nemá předem stanovený terapeutický nebo léčebný cíl', 'Nevyžaduji předložení lékařských zpráv', 'jednotné evropské číslo tísňového volání 112', `Verze ${VERZE} ze dne ${DATUM.cs}`]) assert.ok(d.includes(x), x);
  assert.ok(plain('obchodni-podminky/index.html').includes('Nedílnou součástí těchto obchodních podmínek je dokument'));
  const h = nacti('index.html');
  assert.ok(h.includes('href="/informace-o-sluzbe"') && h.includes('href="/odstoupeni-od-smlouvy"'));
  assert.ok(nacti('odstoupeni-od-smlouvy/index.html').includes('Potvrdit odstoupení od smlouvy'));
  for (const j of ['cs', 'en', 'sk']) for (const druh of ['informace', 'podminky']) assert.ok(existsSync(join(ROOT, `assets/dokumenty/${druh}-${j}.pdf`)), `${druh}-${j}.pdf`);
});

test('storno: jednotné znění v FAQ, semináři a v obchodních podmínkách A i B; staré formulace jsou pryč', () => {
  for (const p of ['jak-to-probiha/index.html', 'seminare/cesta-s-ocd/index.html', 'seminare/pro-blizke/index.html']) assert.ok(plain(p).includes(STORNO), p);
  assert.equal(plain('obchodni-podminky/index.html').split(STORNO).length - 1, 2, 'VOP: část A i část B');
  for (const p of ['jak-to-probiha/index.html', 'seminare/cesta-s-ocd/index.html', 'seminare/pro-blizke/index.html', 'obchodni-podminky/index.html', 'seminare/rezervace/index.html']) {
    assert.ok(!/ponechat uhrazenou cenu|počítá jako uskutečněné setkání/.test(plain(p)), `${p}: stará formulace`);
  }
});

test('obchodní podmínky: mlčenlivost, krize, 18+, IČO, telefon, účinnost, historie; bez zástupných textů', () => {
  const t = plain('obchodni-podminky/index.html');
  for (const x of ['Obsah rozhovorů považuje poskytovatel za důvěrný.', 'Peer podpora není určena k řešení akutních krizových situací', 'Služba je určena osobám starším 18 let.', 'IČ 87690772', 'telefon +420 720 385 282', 'Smlouva vzniká okamžikem potvrzení rezervace poskytovatelem.', 'v mezích uvedených v bodě 2 těchto podmínek']) assert.ok(t.includes(x), x);
  assert.ok(!t.includes('v mezích popsaných na stránce'));
  // Majitel 11. 12. 2026: starší znění se na webu nenabízejí (zatím nebyl žádný zákazník). Soubory zůstávají v assets/vop.
  for (const p of ['obchodni-podminky/index.html', 'en/terms/index.html', 'sk/obchodne-podmienky/index.html']) assert.ok(!/id="historie"|href="#historie"|\/assets\/vop\//.test(nacti(p)), `${p}: historie verzí`);
  assert.ok(t.includes('Znění platí od 11. 12. 2026') && t.includes('nabývá účinnosti dne 23. 11. 2026') && t.includes('Část B je účinná od 23. 11. 2026'));
  assert.ok(!/DOPLNIT/.test(nacti('obchodni-podminky/index.html') + nacti('ochrana-osobnich-udaju/index.html') + nacti('jak-to-probiha/index.html')), 'žádné zástupné texty');
  assert.ok(plain('obchodni-podminky/index.html').split('Magistrát města České Budějovice').length - 1 === 2, 'živnostenský úřad v části A i B');
  assert.ok(!/účinná od 1\. 12\. 2026|naposledy upraveno 3\. 11\. 2026/.test(t), 'dvě různá data účinnosti');
});

test('rezervační formulář semináře: čtyři souhlasy včetně výslovné žádosti o zahájení služby; server je vyžaduje', () => {
  const h = nacti('seminare/rezervace/index.html');
  assert.equal((h.match(/name="souhlasZahajeni"/g) || []).length, 2, 'u každého programu');
  assert.ok(h.includes('Výslovně žádám a souhlasím s tím, aby poskytovatel zahájil poskytování objednané služby'));
  assert.ok(h.includes('Objednávka zavazující k platbě'));
  assert.match(nacti('api/_lib/validace.js'), /'souhlasZahajeni'/);
  assert.match(nacti('assets/js/rezervace.js'), /souhlasZahajeni/);
});

test('o mně: kotva #hranice v CS, EN i SK; datum „naposledy zkontrolován“ je pryč z celého webu', () => {
  for (const p of ['o-mne/index.html', 'en/about/index.html', 'sk/o-mne/index.html']) assert.ok(/<h2 id="hranice"/.test(nacti(p)), `${p}: id=hranice`);
  for (const p of ['pro-koho/index.html', 'en/who-its-for/index.html', 'sk/pre-koho/index.html', 'index.html']) assert.ok(!/naposledy zkontrolov|last checked|naposledy skontrol/i.test(nacti(p)), p);
});

test('zásady ochrany údajů: výslovný souhlas, cookies, doba uchování, Google Meet', () => {
  const p = plain('ochrana-osobnich-udaju/index.html');
  assert.ok(p.includes('zpracovávám na základě vašeho výslovného souhlasu (čl. 9 odst. 2 písm. a) GDPR), který udělujete odesláním zprávy po přečtení tohoto upozornění. Souhlas můžete kdykoli odvolat.'));
  assert.ok(!p.includes('který dáváte najevo tím'));
  assert.ok(p.includes('Web používá cookies jen v nezbytném rozsahu. Cookies pro měření reklamy (Meta Pixel, Google Ads) zapínám jen s vaším souhlasem. Rezervační systém Reservanto může při otevření nastavit vlastní cookies podle svých podmínek.'));
  assert.ok(!p.includes('Web funguje bez cookies a bez jakéhokoli sledování'));
  assert.ok(p.includes('a poté 1 rok po skončení spolupráce'));
  assert.ok(p.includes('Videohovory probíhají přes Google Meet nebo WhatsApp; nahrávání neprovádím.'));
});

test('věková hranice 18+ na všech uvedených stránkách (CS, EN, SK)', () => {
  const cs = 'Služba je určena osobám starším 18 let.';
  for (const p of ['pro-koho/index.html', 'jak-to-probiha/index.html', 'kontakt/index.html', 'seminare/index.html', 'seminare/cesta-s-ocd/index.html', 'seminare/pro-blizke/index.html', 'obchodni-podminky/index.html']) assert.ok(plain(p).includes(cs), p);
  for (const p of ['en/who-its-for/index.html', 'en/how-it-works/index.html', 'en/contact/index.html', 'en/seminars/index.html', 'en/terms/index.html']) assert.ok(plain(p).includes('The service is intended for persons over 18 years of age.'), p);
  for (const p of ['sk/pre-koho/index.html', 'sk/ako-to-prebieha/index.html', 'sk/kontakt/index.html', 'sk/obchodne-podmienky/index.html']) assert.ok(plain(p).includes('Služba je určená osobám staršie ako 18 rokov.') || plain(p).includes('Služba je určená osobám starším ako 18 rokov.'), p);
});

test('seminář pro blízké: osobní zkušenost a upozornění místo hotových vět; změkčená formulace', () => {
  const p = plain('seminare/pro-blizke/index.html');
  assert.ok(p.includes('Mně osobně pomáhalo, když mi blízký místo ujištění dal najevo'));
  assert.ok(p.includes('Nejde o návod ani o doporučení pro každého. Pokud je blízký v akutní krizi, volejte 112, 155 nebo 116 123.'));
  assert.ok(!p.includes('Odpověď ti teď dávat nebudu'));
  assert.ok(p.includes('Dobře míněná pomoc může někdy OCD nechtěně udržovat.') && !p.includes('často nechtěně udržuje'));
});

test('upozornění u aplikace je viditelné v aplikaci, rozcestníku „Více“ i na úvodní stránce (CS, EN, SK)', () => {
  const t = 'Aplikace není zdravotnický prostředek, není terapie ani diagnóza a nenahrazuje odbornou péči.';
  for (const p of ['aplikace/index.html', 'aplikace/vice/index.html', 'aplikace/denik/index.html', 'index.html']) assert.ok(plain(p).includes(t), p);
  for (const p of ['en/app/index.html', 'en/index.html']) assert.ok(plain(p).includes('The app is not a medical device, is not therapy or a diagnosis, and does not replace professional care.'), p);
  for (const p of ['sk/aplikacia/index.html', 'sk/index.html']) assert.ok(plain(p).includes('Aplikácia nie je zdravotnícka pomôcka, nie je terapia ani diagnóza a nenahrádza odbornú starostlivosť.'), p);
  assert.match(nacti('assets/js/app/vice.js'), /Aplikace není zdravotnický prostředek/);
  assert.match(nacti('assets/js/en/app/vice.js'), /not a medical device/);
});

test('e-mail účastníkovi nese poučení o odstoupení a potvrzení souhlasů (CS, EN, SK), e-mail majiteli důkaz souhlasů; B8 odkazuje na vzorový formulář', () => {
  const m = nacti('api/_lib/mail.js');
  for (const x of ['Odstoupení od smlouvy: jako spotřebitel', 'Potvrzení souhlasů: při rezervaci', 'Withdrawal from the contract: as a consumer', 'Confirmation of consents:', 'Odstúpenie od zmluvy: ako spotrebiteľ', 'Potvrdenie súhlasov:', "['Potvrzené souhlasy'"]) assert.ok(m.includes(x), x);
  assert.ok(!/\bOCD\b/.test(m.match(/Odstoupení od smlouvy: jako[^\n]*/)[0]), 'e-mail účastníkovi bez slova OCD');
  assert.ok(plain('obchodni-podminky/index.html').includes('Pro odstoupení lze použít vzorový formulář z bodu 6 Části A ; jeho použití je dobrovolné.'));
});

test('upozornění, že e-mail a WhatsApp nejsou vhodné pro citlivé údaje, je zvýrazněné na kontaktu i v zásadách ochrany údajů', () => {
  assert.match(nacti('kontakt/index.html'), /class="callout-inline"><strong>E-mail, WhatsApp ani Messenger nejsou vhodné pro citlivé údaje\.<\/strong>/);
  assert.match(nacti('ochrana-osobnich-udaju/index.html'), /class="callout-inline"><strong>Upozornění:<\/strong> e-mail, WhatsApp ani Messenger nejsou vhodné/);
});

test('žádná stránka nevede do Reservanta přímo: každé rezervační tlačítko jde přes potvrzení', () => {
  const projdi = (d) => readdirSync(join(ROOT, d), { withFileTypes: true }).flatMap((e) => (['node_modules', '.git', 'assets', 'tools', 'seo', '.vercel'].includes(e.name) ? [] : e.isDirectory() ? projdi(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));
  for (const p of projdi('.')) {
    const h = nacti(p);
    assert.ok(!/booking\.reservanto\.cz|reservanto\.cz\/Script|reservanto-widget\.js|data-rsv=/.test(h), `${p}: přímá cesta do Reservanta`);
  }
  for (const p of ['index.html', 'kontakt/index.html', 'jak-to-probiha/index.html', 'pro-blizke/index.html', 'en/index.html', 'sk/index.html']) {
    const widgety = [...nacti(p).matchAll(/<div class="(reservanto-widget[^"]*)"[^>]*>([\s\S]*?)<\/div>/g)];
    assert.ok(widgety.length, p);
    const cil = p.startsWith('en/') ? '/en/before-booking' : p.startsWith('sk/') ? '/sk/pred-rezervaciou' : '/pred-rezervaci';
    for (const [, cls, uvnitr] of widgety) {
      assert.match(uvnitr, new RegExp(`^<a class="reservanto-button rsv-zaloha" href="${cil}\\?sluzba=(uvodni|setkani|balicek|dalsi)" rel="nofollow">[^<]+</a>$`), p);
      assert.equal(uvnitr.includes('sluzba=uvodni'), cls.includes('rsv-zdarma'), `${p}: zdarma ⇔ úvodní setkání`);
    }
  }
});

test('adresa rezervace po potvrzení: anglická verze dostává jen anglické služby', () => {
  assert.match(adresaReservanta('uvodni', 'en'), /sIds=123148$/);
  assert.match(adresaReservanta('dalsi', 'en'), /sIds=123149$/);
  assert.match(adresaReservanta('uvodni', 'cs'), /sIds=121756$/);
  assert.match(adresaReservanta('uvodni', 'sk'), /sIds=121756$/);
});
