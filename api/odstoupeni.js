// Odstoupení od smlouvy online (POST /api/odstoupeni), § 1830a občanského zákoníku od 1. 1. 2027.
// Spotřebiteli pošle bez zbytečného odkladu potvrzení s obsahem a časem odstoupení, poskytovateli totéž k založení.
import { vytvorOdesilac } from './_lib/mail.js';
import { prijmi, odpovez, text, email, jazykZ, cisloDokladu, casPraha, zprava } from './_lib/formular.js';

const TEXTY = {
  cs: {
    predmet: (c) => `Potvrzení o odstoupení od smlouvy (${c})`,
    uvod: 'Dobrý den,\npotvrzuji, že jsem přijal vaše odstoupení od smlouvy v tomto znění:',
    veta: 'Oznamuji, že tímto odstupuji od smlouvy o poskytnutí této služby.',
    cislo: 'Číslo potvrzení', kdy: 'Datum a čas odeslání', jmeno: 'Jméno', mail: 'E-mail', smlouva: 'Smlouva / služba', ucet: 'Účet pro vrácení platby', neuveden: 'neuveden',
    dale: 'Případnou platbu vrátím nejpozději do 14 dnů. Pokud už služba na vaši výslovnou žádost zčásti proběhla, odečtu poměrnou část ceny.',
    pozdrav: 'S pozdravem',
  },
  en: {
    predmet: (c) => `Confirmation of withdrawal from the contract (${c})`,
    uvod: 'Hello,\nthis confirms that I have received your withdrawal from the contract, worded as follows:',
    veta: 'I hereby give notice that I withdraw from the contract for the provision of this service.',
    cislo: 'Confirmation number', kdy: 'Date and time sent', jmeno: 'Name', mail: 'E-mail', smlouva: 'Contract / service', ucet: 'Account for the refund', neuveden: 'not given',
    dale: 'I will refund any payment within 14 days at the latest. If part of the service has already been provided at your express request, I will deduct a proportionate part of the price.',
    pozdrav: 'Kind regards',
  },
  sk: {
    predmet: (c) => `Potvrdenie o odstúpení od zmluvy (${c})`,
    uvod: 'Dobrý deň,\npotvrdzujem, že som prijal vaše odstúpenie od zmluvy v tomto znení:',
    veta: 'Oznamujem, že týmto odstupujem od zmluvy o poskytnutí tejto služby.',
    cislo: 'Číslo potvrdenia', kdy: 'Dátum a čas odoslania', jmeno: 'Meno', mail: 'E-mail', smlouva: 'Zmluva / služba', ucet: 'Účet na vrátenie platby', neuveden: 'neuvedený',
    dale: 'Prípadnú platbu vrátim najneskôr do 14 dní. Ak už služba na vašu výslovnú žiadosť sčasti prebehla, odpočítam pomernú časť ceny.',
    pozdrav: 'S pozdravom',
  },
};

export function vytvorHandler({ env = () => process.env, odesilac = vytvorOdesilac, ted = () => new Date() } = {}) {
  return async function handler(req, res) {
    const nyni = ted();
    const vstup = prijmi(req, res, { env: env(), ted: nyni, nazev: 'odstoupeni' });
    if (!vstup) return;
    const { konf, telo } = vstup;

    const jmeno = text(telo.jmeno, 100);
    const adresaKlienta = email(telo.email);
    const smlouva = text(telo.smlouva, 300);
    const ucet = text(telo.ucet, 60, false);
    if (!jmeno || !adresaKlienta || !smlouva || ucet === null) return odpovez(res, 400, { ok: false, kod: 'neplatny-vstup' });

    const jazyk = jazykZ(telo.jazyk);
    const T = TEXTY[jazyk];
    const cislo = cisloDokladu('O', nyni);
    const radky = (L) => [[L.cislo, cislo], [L.kdy, casPraha(nyni)], [L.jmeno, jmeno], [L.mail, adresaKlienta], [L.smlouva, smlouva], [L.ucet, ucet || L.neuveden]];

    try {
      const odesli = await odesilac(konf);
      const spolecne = { od: konf.mailFrom, odJmeno: konf.majitel };
      // Nejdřív poskytovateli: odstoupení se nesmí ztratit.
      await odesli({
        ...spolecne, komu: konf.notifyEmail, replyTo: adresaKlienta,
        zprava: zprava(`ODSTOUPENÍ od smlouvy ${cislo}`, [
          'Klient odstoupil od smlouvy přes web. Zrušte rezervaci v Reservantu a platbu vraťte do 14 dnů (po odečtení poměrné části, pokud už služba na jeho žádost zčásti proběhla). E-mail si uschovejte.',
          { radky: radky(TEXTY.cs) },
        ]),
      });
      await odesli({
        ...spolecne, komu: adresaKlienta, komuJmeno: jmeno, replyTo: konf.notifyEmail,
        zprava: zprava(T.predmet(cislo), [T.uvod, T.veta, { radky: radky(T) }, T.dale, `${T.pozdrav}\n${konf.majitel}\nIČ ${konf.ico}`]),
      });
    } catch (e) {
      console.error('odstoupeni: nepodařilo se odeslat', { cislo, kod: e.kod || e.code });
      return odpovez(res, 502, { ok: false, kod: 'email-selhal' });
    }

    console.log('odstoupeni přijato', { cislo });
    return odpovez(res, 200, { ok: true, cislo });
  };
}

export default vytvorHandler();
