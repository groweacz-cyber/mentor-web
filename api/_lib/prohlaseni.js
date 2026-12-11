// Prohlášení klienta před rezervací. Jediný zdroj textů pro stránku /pred-rezervaci, e-maily i archivní záznam.
// Body „18“ až „cena“ jsou doslova podle právního posouzení (Mgr. Radim Vaněk, část V.), „zahajeni“ podle části IV. bod 2.
// Souhlas se zdravotními údaji (část IV. bod 1) je oddělený, jak posouzení doporučuje; jeho znění advokát nedodal,
// znění verze 1.1 (jméno správce, odvolání nepůsobí zpětně, „například“ kvůli blízkým) schválil majitel 11. 12. 2026.
// Při jakékoli změně textů zvyšte VERZE a DATUM a znovu vygenerujte PDF (npm run gen && npm run pdf).

export const VERZE = '1.1';
export const DATUM = { cs: '11. 12. 2026', en: '11 December 2026', sk: '11. 12. 2026' };

// [kód, česky, anglicky, slovensky, jen u placené služby]
export const PROHLASENI = [
  ['vek',
    `Potvrzuji, že jsem dosáhl/a věku 18 let, seznámil/a jsem se s dokumentem „Informace o službě a prohlášení klienta“, verze ${VERZE}, ze dne ${DATUM.cs}, jeho obsahu rozumím a souhlasím s vymezeným rozsahem poskytované služby.`,
    `I confirm that I am at least 18 years old, I have read the document “Service information and client declaration”, version ${VERZE} of ${DATUM.en}, I understand it and I agree with the defined scope of the service.`,
    `Potvrdzujem, že som dosiahol/a vek 18 rokov, oboznámil/a som sa s dokumentom „Informácie o službe a vyhlásenie klienta“, verzia ${VERZE}, zo dňa ${DATUM.sk}, jeho obsahu rozumiem a súhlasím s vymedzeným rozsahom poskytovanej služby.`],
  ['peer',
    'Beru na vědomí, že poskytovatel nabízí výhradně peer podporu založenou na naslouchání, otevřeném rozhovoru a sdílení vlastních životních zkušeností. Poskytovatel nevystupuje jako psycholog, psychoterapeut, lékař ani jiný odborník oprávněný poskytovat zdravotní, psychologické, psychoterapeutické či sociální služby.',
    'I acknowledge that the provider offers solely peer support based on listening, open conversation and sharing their own life experience. The provider does not act as a psychologist, psychotherapist, doctor or any other professional authorised to provide health, psychological, psychotherapeutic or social services.',
    'Beriem na vedomie, že poskytovateľ ponúka výhradne peer podporu založenú na počúvaní, otvorenom rozhovore a zdieľaní vlastných životných skúseností. Poskytovateľ nevystupuje ako psychológ, psychoterapeut, lekár ani iný odborník oprávnený poskytovať zdravotné, psychologické, psychoterapeutické či sociálne služby.'],
  ['hranice',
    'Rozumím tomu, že poskytovaná služba nezahrnuje diagnostiku, léčbu, psychologické poradenství, poradenskou psychoterapii, krizovou intervenci ani individuální odborná doporučení týkající se mého zdravotního či psychického stavu a nenahrazuje odbornou péči.',
    'I understand that the service does not include diagnosis, treatment, psychological counselling, counselling psychotherapy, crisis intervention or individual professional recommendations about my physical or mental health, and that it does not replace professional care.',
    'Rozumiem tomu, že poskytovaná služba nezahŕňa diagnostiku, liečbu, psychologické poradenstvo, poradenskú psychoterapiu, krízovú intervenciu ani individuálne odborné odporúčania týkajúce sa môjho zdravotného či psychického stavu a nenahrádza odbornú starostlivosť.'],
  ['zkusenosti',
    'Beru na vědomí, že zkušenosti sdílené poskytovatelem mají osobní a subjektivní charakter, nepředstavují individuální doporučení pro mou osobu a poskytovatel nezaručuje dosažení konkrétního výsledku.',
    'I acknowledge that the experience shared by the provider is personal and subjective, is not an individual recommendation for me, and that the provider does not guarantee any particular result.',
    'Beriem na vedomie, že skúsenosti zdieľané poskytovateľom majú osobný a subjektívny charakter, nepredstavujú individuálne odporúčanie pre moju osobu a poskytovateľ nezaručuje dosiahnutie konkrétneho výsledku.'],
  ['krize',
    'Beru na vědomí, že poskytovatel neposkytuje akutní ani krizovou pomoc a že případné otázky týkající se mé léčby, zdravotního stavu či užívání léčivých přípravků je třeba konzultovat s příslušným odborníkem.',
    'I acknowledge that the provider does not offer acute or crisis help, and that any questions about my treatment, health or medication must be discussed with the relevant professional.',
    'Beriem na vedomie, že poskytovateľ neposkytuje akútnu ani krízovú pomoc a že prípadné otázky týkajúce sa mojej liečby, zdravotného stavu či užívania liekov je potrebné konzultovať s príslušným odborníkom.'],
  ['cena',
    'Seznámil/a jsem se s cenou, délkou a způsobem poskytování objednávané služby, jakož i s obchodními podmínkami poskytovatele, se kterými souhlasím.',
    'I have read the price, length and manner of provision of the service I am ordering, as well as the provider’s terms and conditions, with which I agree.',
    'Oboznámil/a som sa s cenou, dĺžkou a spôsobom poskytovania objednávanej služby, ako aj s obchodnými podmienkami poskytovateľa, s ktorými súhlasím.'],
  ['zahajeni',
    'Výslovně žádám a souhlasím s tím, aby poskytovatel zahájil poskytování objednané služby před uplynutím zákonné čtrnáctidenní lhůty pro odstoupení od smlouvy. Beru na vědomí, že úplným poskytnutím objednané služby zaniká mé právo od smlouvy odstoupit podle § 1837 písm. a) občanského zákoníku. Odstoupím-li od smlouvy před úplným poskytnutím služby, jsem povinen uhradit poměrnou část sjednané ceny odpovídající již poskytnutému plnění.',
    'I expressly request and agree that the provider begins providing the ordered service before the statutory 14-day period for withdrawal from the contract expires. I acknowledge that once the ordered service has been provided in full, I lose my right to withdraw from the contract under Section 1837(a) of the Czech Civil Code. If I withdraw before the service has been provided in full, I must pay a proportionate part of the agreed price corresponding to what has already been provided.',
    'Výslovne žiadam a súhlasím s tým, aby poskytovateľ začal poskytovať objednanú službu pred uplynutím zákonnej štrnásťdňovej lehoty na odstúpenie od zmluvy. Beriem na vedomie, že úplným poskytnutím objednanej služby zaniká moje právo od zmluvy odstúpiť podľa § 1837 písm. a) českého občianskeho zákonníka. Ak od zmluvy odstúpim pred úplným poskytnutím služby, som povinný uhradiť pomernú časť dohodnutej ceny zodpovedajúcu už poskytnutému plneniu.',
    true],
  ['zdravi',
    'Výslovně souhlasím s tím, aby poskytovatel Bc. Václav Kodeš zpracovával údaje o mém zdraví, které mu sám/sama sdělím (například že se potýkám s OCD, nebo co řeknu na setkání či napíšu ve zprávě), a to jen pro domluvení a poskytnutí peer podpory. Souhlas je dobrovolný a mohu ho kdykoli odvolat e-mailem na ocdmentor@gmail.com; odvolání nemá vliv na zpracování před odvoláním. Bez souhlasu nelze setkání uskutečnit, protože jeho obsahem je rozhovor o těchto věcech.',
    'I give my explicit consent for the provider, Bc. Václav Kodeš, to process the health data that I share with them myself (for example that I am dealing with OCD, or what I say at a meeting or write in a message), only for arranging and providing peer support. The consent is voluntary and I can withdraw it at any time by e-mail to ocdmentor@gmail.com; withdrawal does not affect processing carried out before it. Without the consent the meeting cannot take place, because these things are what the conversation is about.',
    'Výslovne súhlasím s tým, aby poskytovateľ Bc. Václav Kodeš spracúval údaje o mojom zdraví, ktoré mu sám/sama oznámim (napríklad že sa potýkam s OCD, alebo čo poviem na stretnutí či napíšem v správe), a to len na dohodnutie a poskytnutie peer podpory. Súhlas je dobrovoľný a môžem ho kedykoľvek odvolať e-mailom na ocdmentor@gmail.com; odvolanie nemá vplyv na spracúvanie pred odvolaním. Bez súhlasu nemožno stretnutie uskutočniť, pretože jeho obsahom je rozhovor o týchto veciach.'],
];

// Služby: kód z adresy stránky → názvy a čísla služeb v Reservantu (anglické služby mají vlastní čísla; balíček je jen český).
export const SLUZBY = {
  uvodni: { placena: false, rsv: { cs: '121756', en: '123148' }, nazev: ['Úvodní setkání (15 minut, zdarma)', 'Introductory meeting (15 minutes, free)', 'Úvodné stretnutie (15 minút, zadarmo)'] },
  setkani: { placena: true, rsv: { cs: '121757', en: '123149' }, nazev: ['Individuální online setkání (50 minut, 890 Kč)', 'Individual online meeting (50 minutes, 890 CZK)', 'Individuálne online stretnutie (50 minút, 890 Kč)'] },
  balicek: { placena: true, rsv: { cs: '121758', en: '121758' }, nazev: ['Dvě setkání (2× 50 minut, 1 600 Kč)', 'Two meetings (2× 50 minutes, 1,600 CZK)', 'Dve stretnutia (2× 50 minút, 1 600 Kč)'] },
  dalsi: { placena: true, rsv: { cs: '121757,121758,122206', en: '123149' }, nazev: ['Další setkání (50 minut 890 Kč, dvě setkání 1 600 Kč)', 'Follow-up meeting (50 minutes, 890 CZK)', 'Ďalšie stretnutie (50 minút 890 Kč, dve stretnutia 1 600 Kč)'] },
};

const INDEX = { cs: 0, en: 1, sk: 2 };
export const jazykIndex = (j) => INDEX[j] ?? 0;
export const prohlaseniPro = (sluzba) => PROHLASENI.filter((p) => !p[4] || SLUZBY[sluzba].placena);
export const adresaReservanta = (sluzba, jazyk) =>
  `https://booking.reservanto.cz/Modal/?id=25616&sIds=${SLUZBY[sluzba].rsv[jazyk === 'en' ? 'en' : 'cs']}`;
