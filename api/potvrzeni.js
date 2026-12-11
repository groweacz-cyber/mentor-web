// Potvrzení před rezervací (POST /api/potvrzeni). Klientovi i poskytovateli pošle doklad s PDF dokumenty
// a teprve potom vrátí adresu rezervačního systému. Nic neukládá; archivem jsou e-maily.
// Předmět e-mailu klientovi je záměrně neutrální (bez diagnózy), jak doporučuje právní posouzení.
import { vytvorOdesilac } from './_lib/mail.js';
import { prijmi, odpovez, text, email, jazykZ, cisloDokladu, casPraha, prilohyDokumentu, zprava } from './_lib/formular.js';
import { SLUZBY, VERZE, DATUM, prohlaseniPro, adresaReservanta, jazykIndex } from './_lib/prohlaseni.js';

const TEXTY = {
  cs: {
    predmet: (c) => `Potvrzení před rezervací setkání (${c})`,
    uvod: 'Dobrý den,\ntímto potvrzuji, že jste se před rezervací seznámil/a s informacemi o službě a potvrdil/a níže uvedená prohlášení. E-mail si prosím uschovejte.',
    cislo: 'Číslo potvrzení', kdy: 'Datum a čas', jmeno: 'Jméno', mail: 'E-mail', sluzba: 'Služba', verze: 'Verze dokumentu',
    potvrzeno: 'Potvrzená prohlášení:',
    dale: (u) => `Termín si vyberete zde (použijte stejný e-mail): ${u}`,
    prilohy: 'V příloze najdete informace o službě a obchodní podmínky ve znění platném při tomto potvrzení.',
    odstoupeni: (u) => `Odstoupit od smlouvy můžete do 14 dnů od jejího uzavření na stránce ${u} nebo e-mailem.`,
    krize: 'V případě ohrožení života nebo zdraví volejte 155 nebo 112.',
    pozdrav: 'S pozdravem',
  },
  en: {
    predmet: (c) => `Confirmation before booking a meeting (${c})`,
    uvod: 'Hello,\nthis confirms that before booking you read the service information and confirmed the statements below. Please keep this e-mail.',
    cislo: 'Confirmation number', kdy: 'Date and time', jmeno: 'Name', mail: 'E-mail', sluzba: 'Service', verze: 'Document version',
    potvrzeno: 'Confirmed statements:',
    dale: (u) => `Choose a time here (use the same e-mail): ${u}`,
    prilohy: 'Attached are the service information and the terms and conditions as valid at the time of this confirmation.',
    odstoupeni: (u) => `You can withdraw from the contract within 14 days of concluding it at ${u} or by e-mail.`,
    krize: 'If life or health is in danger, call 155 or 112.',
    pozdrav: 'Kind regards',
  },
  sk: {
    predmet: (c) => `Potvrdenie pred rezerváciou stretnutia (${c})`,
    uvod: 'Dobrý deň,\ntýmto potvrdzujem, že ste sa pred rezerváciou oboznámili s informáciami o službe a potvrdili nižšie uvedené vyhlásenia. E-mail si prosím uschovajte.',
    cislo: 'Číslo potvrdenia', kdy: 'Dátum a čas', jmeno: 'Meno', mail: 'E-mail', sluzba: 'Služba', verze: 'Verzia dokumentu',
    potvrzeno: 'Potvrdené vyhlásenia:',
    dale: (u) => `Termín si vyberiete tu (použite rovnaký e-mail): ${u}`,
    prilohy: 'V prílohe nájdete informácie o službe a obchodné podmienky v znení platnom pri tomto potvrdení.',
    odstoupeni: (u) => `Od zmluvy môžete odstúpiť do 14 dní od jej uzavretia na stránke ${u} alebo e-mailom.`,
    krize: 'V prípade ohrozenia života alebo zdravia volajte 155 alebo 112.',
    pozdrav: 'S pozdravom',
  },
};
const CESTA_ODSTOUPENI = { cs: '/odstoupeni-od-smlouvy', en: '/en/withdraw', sk: '/sk/odstupenie-od-zmluvy' };
const NAZEV_JAZYKA = { cs: 'čeština', en: 'angličtina', sk: 'slovenština' };

export function vytvorHandler({ env = () => process.env, odesilac = vytvorOdesilac, ted = () => new Date() } = {}) {
  return async function handler(req, res) {
    const nyni = ted();
    const vstup = prijmi(req, res, { env: env(), ted: nyni, nazev: 'potvrzeni' });
    if (!vstup) return;
    const { konf, telo } = vstup;

    const jmeno = text(telo.jmeno, 100);
    const adresaKlienta = email(telo.email);
    const sluzba = Object.hasOwn(SLUZBY, telo.sluzba) ? telo.sluzba : null;
    const souhlasy = Array.isArray(telo.souhlasy) ? telo.souhlasy : [];
    if (!jmeno || !adresaKlienta || !sluzba || !prohlaseniPro(sluzba).every((p) => souhlasy.includes(p[0]))) {
      return odpovez(res, 400, { ok: false, kod: 'neplatny-vstup' });
    }

    const jazyk = jazykZ(telo.jazyk);
    const i = jazykIndex(jazyk);
    const T = TEXTY[jazyk];
    const cislo = cisloDokladu('P', nyni);
    const url = adresaReservanta(sluzba, jazyk);
    const potvrzene = prohlaseniPro(sluzba).map((p) => p[i + 1]);
    const verze = `${VERZE} (${DATUM[jazyk]})`;

    try {
      const prilohy = prilohyDokumentu(jazyk);
      const odesli = await odesilac(konf);
      const spolecne = { od: konf.mailFrom, odJmeno: konf.majitel };
      await odesli({
        ...spolecne, komu: adresaKlienta, komuJmeno: jmeno, replyTo: konf.notifyEmail,
        zprava: zprava(T.predmet(cislo), [
          T.uvod,
          { radky: [[T.cislo, cislo], [T.kdy, casPraha(nyni)], [T.jmeno, jmeno], [T.mail, adresaKlienta], [T.sluzba, SLUZBY[sluzba].nazev[i]], [T.verze, verze]] },
          T.potvrzeno,
          { seznam: potvrzene },
          T.dale(url),
          T.prilohy,
          T.odstoupeni(`${konf.web}${CESTA_ODSTOUPENI[jazyk]}`),
          T.krize,
          `${T.pozdrav}\n${konf.majitel}\nIČ ${konf.ico}`,
        ], prilohy),
      });
      // Doklad pro založení: přesné znění potvrzených prohlášení, čas, verze a otisky přiložených dokumentů.
      await odesli({
        ...spolecne, komu: konf.notifyEmail, replyTo: adresaKlienta,
        zprava: zprava(`Doklad k založení: potvrzení před rezervací ${cislo}`, [
          'Klient potvrdil prohlášení před rezervací. Tento e-mail si uschovejte po dobu spolupráce a 3 roky od posledního setkání. Spárujte ho s rezervací v Reservantu podle e-mailu klienta.',
          { radky: [['Číslo potvrzení', cislo], ['Datum a čas (Praha)', casPraha(nyni)], ['Čas UTC', nyni.toISOString()], ['Jméno', jmeno], ['E-mail klienta', adresaKlienta], ['Služba', SLUZBY[sluzba].nazev[0]], ['Verze dokumentu', `${VERZE} (${DATUM.cs})`], ['Jazyk klienta', NAZEV_JAZYKA[jazyk]]] },
          'Znění, které klient potvrdil (každé políčko zvlášť, žádné nebylo předem zaškrtnuté):',
          { seznam: potvrzene },
          'Přiložené dokumenty (stejné dostal klient), otisk SHA-256:',
          { radky: prilohy.map((p) => [p.filename, p.otisk]) },
        ], prilohy),
      });
    } catch (e) {
      console.error('potvrzeni: nepodařilo se odeslat', { cislo, kod: e.kod || e.code });
      return odpovez(res, 502, { ok: false, kod: 'email-selhal' });
    }

    console.log('potvrzeni přijato', { cislo });
    return odpovez(res, 200, { ok: true, cislo, adresa: url });
  };
}

export default vytvorHandler();
