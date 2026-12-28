// Právní texty podle posouzení advokáta z prosince 2026. Každý text je trojice [česky, anglicky, slovensky]:
// z češtiny se staví stránky, ostatní dva jazyky si berou slovníky tools/i18n/{en,sk}/120-pravni.mjs.
// Vložené značky (<a>, <strong>…) musí být ve všech třech jazycích ve stejném pořadí.
import { PROHLASENI, SLUZBY, VERZE, DATUM } from '../../api/_lib/prohlaseni.js';

const TROJICE = [];
const t = (cs, en, sk) => { TROJICE.push([cs, en, sk]); return cs; };

// Převede text se značkami na zápis slovníku překladače ({1}…{/1}).
export function znackuj(html) {
  let n = 0;
  const zasobnik = [];
  return html.replace(/<(\/?)([a-z0-9]+)(?:[^>"]|"[^"]*")*?(\/?)>/gi, (m, zavira, jmeno, sama) => {
    if (zavira) return `{/${zasobnik.pop()}}`;
    n += 1;
    if (sama || ['br', 'input', 'img'].includes(jmeno.toLowerCase())) return `{${n}/}`;
    zasobnik.push(n);
    return `{${n}}`;
  });
}
export const pary = (index) => TROJICE.map((x) => [znackuj(x[0]), znackuj(x[index])]);

const EMAIL = 'ocdmentor@gmail.com';
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const obal = (pred, po, cs, en, sk) => t(pred + cs + po, pred + en + po, pred + sk + po);
const p = (cs, en, sk, cls) => `<p${cls ? ` class="${cls}"` : ''}>${t(cs, en, sk)}</p>`;
const h2 = (cs, en, sk, id) => `<h2${id ? ` id="${id}"` : ''}>${t(cs, en, sk)}</h2>`;
const ul = (...polozky) => `<ul class="rules">\n${polozky.map((x) => `    <li>${t(...x)}</li>`).join('\n')}\n  </ul>`;

// ---------- Informace o službě a prohlášení klienta ----------
const dokument = () => `
<section class="wrap page-head"><h1>${t('Informace o službě a prohlášení klienta', 'Service information and client declaration', 'Informácie o službe a vyhlásenie klienta')}</h1>
${p(`Individuální online peer podpora. Verze ${VERZE} ze dne ${DATUM.cs}.`, `Individual online peer support. Version ${VERZE} of ${DATUM.en}.`, `Individuálna online peer podpora. Verzia ${VERZE} zo dňa ${DATUM.sk}.`, 'lead')}</section>
<section class="wrap block prose">
  ${p(`Poskytovatel: Bc. Václav Kodeš, IČ 87690772, se sídlem Strážkovice 128, 374 01 Trhové Sviny, e-mail ${mail}, telefon +420 720 385 282.`, `Provider: Bc. Václav Kodeš, Company ID 87690772, registered office Strážkovice 128, 374 01 Trhové Sviny, Czech Republic, e-mail ${mail}, phone +420 720 385 282.`, `Poskytovateľ: Bc. Václav Kodeš, IČO 87690772, so sídlom Strážkovice 128, 374 01 Trhové Sviny, e-mail ${mail}, telefón +420 720 385 282.`)}
  ${p('Než si setkání rezervujete, přečtěte si prosím tyto informace. K rezervaci se dostanete, až potvrdíte prohlášení na konci.', 'Please read this information before you book a meeting. You can continue to the booking once you have confirmed the declaration at the end.', 'Skôr než si stretnutie rezervujete, prečítajte si prosím tieto informácie. K rezervácii sa dostanete, keď potvrdíte vyhlásenie na konci.')}

  ${h2('1. Kdo jsem', '1. Who I am', '1. Kto som')}
  ${p('Jsem člověk s vlastní zkušeností s OCD. Nejsem psycholog, psychoterapeut, lékař, jiný zdravotnický pracovník, sociální pracovník ani pracovník v sociálních službách. Absolvoval jsem několik kurzů o OCD a psychologii. Nejde o odbornou kvalifikaci ani o oprávnění poskytovat zdravotní, psychologické nebo sociální služby.', 'I am a person with my own experience of OCD. I am not a psychologist, psychotherapist, doctor, other health professional, social worker or social services worker. I have completed several courses about OCD and psychology. They are not a professional qualification and do not authorise me to provide health, psychological or social services.', 'Som človek s vlastnou skúsenosťou s OCD. Nie som psychológ, psychoterapeut, lekár, iný zdravotnícky pracovník, sociálny pracovník ani pracovník v sociálnych službách. Absolvoval som niekoľko kurzov o OCD a psychológii. Nejde o odbornú kvalifikáciu ani o oprávnenie poskytovať zdravotné, psychologické alebo sociálne služby.')}

  ${h2('2. Co nabízím', '2. What I offer', '2. Čo ponúkam')}
  ${p('Individuální online peer podporu pro dospělé (18+). Je to lidská podpora založená na sdílení vlastní zkušenosti: naslouchání, otevřený rozhovor a sdílení toho, co jsem s OCD sám prožil.', 'Individual online peer support for adults (18+). It is human support based on sharing lived experience: listening, open conversation and sharing what I have been through with OCD myself.', 'Individuálnu online peer podporu pre dospelých (18+). Je to ľudská podpora založená na zdieľaní vlastnej skúsenosti: počúvanie, otvorený rozhovor a zdieľanie toho, čo som s OCD sám prežil.')}
  ${p('Účelem setkání je vytvoření prostoru pro otevřený lidský rozhovor, vzájemné porozumění a sdílení osobních zkušeností. Cílem poskytované služby není diagnostika, léčba ani odborné ovlivňování zdravotního či psychického stavu klienta. V rámci setkání neposkytuji individuální odborná doporučení směřující k řešení zdravotních nebo psychických obtíží klienta.', 'The purpose of a meeting is to create room for open human conversation, mutual understanding and sharing of personal experience. The aim of the service is not diagnosis, treatment or professional influence on the client’s physical or mental health. During meetings I do not give individual professional recommendations aimed at solving the client’s health or mental difficulties.', 'Účelom stretnutia je vytvoriť priestor na otvorený ľudský rozhovor, vzájomné porozumenie a zdieľanie osobných skúseností. Cieľom poskytovanej služby nie je diagnostika, liečba ani odborné ovplyvňovanie zdravotného či psychického stavu klienta. V rámci stretnutí neposkytujem individuálne odborné odporúčania smerujúce k riešeniu zdravotných alebo psychických ťažkostí klienta.')}

  ${h2('3. Jak setkání probíhají a kolik stojí', '3. How meetings work and what they cost', '3. Ako stretnutia prebiehajú a koľko stoja')}
  ${ul(
    ['Úvodní setkání: 15 minut, zdarma, k ničemu nezavazuje.', 'Introductory meeting: 15 minutes, free, with no obligation.', 'Úvodné stretnutie: 15 minút, zadarmo, k ničomu nezaväzuje.'],
    ['Individuální peer podpora: 50 minut, 890 Kč.', 'Individual peer support: 50 minutes, 890 CZK.', 'Individuálna peer podpora: 50 minút, 890 Kč.'],
    ['Dvě setkání peer podpory: 2× 50 minut, 1 600 Kč.', 'Two peer support meetings: 2× 50 minutes, 1,600 CZK.', 'Dve stretnutia peer podpory: 2× 50 minút, 1 600 Kč.'],
    ['Placená setkání se hradí předem při rezervaci v systému Reservanto. Ceny jsou konečné, nejsem plátcem DPH.', 'Paid meetings are paid in advance when booking in the Reservanto system. Prices are final; I am not a VAT payer.', 'Platené stretnutia sa hradia vopred pri rezervácii v systéme Reservanto. Ceny sú konečné, nie som platiteľ DPH.'],
    ['Setkání probíhají online, videohovorem přes Google Meet nebo WhatsApp. Potřebujete klidné místo a funkční připojení.', 'Meetings take place online by video call via Google Meet or WhatsApp. You need a quiet place and a working connection.', 'Stretnutia prebiehajú online, videohovorom cez Google Meet alebo WhatsApp. Potrebujete pokojné miesto a funkčné pripojenie.'],
    ['Témata i tempo určujete vy. Já naslouchám a podle situace sdílím vlastní zkušenost. Nehodnotím vás, nezadávám úkoly a rozhovor nevedu podle žádného léčebného plánu.', 'You choose the topics and the pace. I listen and, where it fits, share my own experience. I do not assess you, I do not give homework and the conversation does not follow any treatment plan.', 'Témy aj tempo určujete vy. Ja počúvam a podľa situácie zdieľam vlastnú skúsenosť. Nehodnotím vás, nezadávam úlohy a rozhovor nevediem podľa žiadneho liečebného plánu.'],
  )}
  ${p('Obsah našich rozhovorů považuji za důvěrný. Setkání nenahrávám, nepořizuji z nich písemné záznamy ani nevedu evidenci Vašich zdravotních obtíží. Informace, které mi v průběhu setkání sdělíte, neposkytuji bez Vašeho souhlasu třetím osobám, s výjimkou případů, kdy mi takovou povinnost ukládají právní předpisy nebo kdy je jejich sdělení v nezbytném rozsahu právně přípustné a nezbytné k ochraně života, zdraví či právně chráněných zájmů.', 'I treat the content of our conversations as confidential. I do not record meetings, I do not take written records of them and I do not keep any file about your health difficulties. I do not pass on information you share with me during a meeting to third parties without your consent, except where the law obliges me to, or where disclosing it to the necessary extent is legally permitted and necessary to protect life, health or legally protected interests.', 'Obsah našich rozhovorov považujem za dôverný. Stretnutia nenahrávam, nerobím si z nich písomné záznamy ani nevediem evidenciu Vašich zdravotných ťažkostí. Informácie, ktoré mi počas stretnutia oznámite, neposkytujem bez Vášho súhlasu tretím osobám, s výnimkou prípadov, keď mi takú povinnosť ukladajú právne predpisy alebo keď je ich oznámenie v nevyhnutnom rozsahu právne prípustné a nevyhnutné na ochranu života, zdravia či právom chránených záujmov.')}
  ${p('Ani vy prosím setkání bez mého předchozího souhlasu nenahrávejte, sdílím na nich své vlastní citlivé údaje. Tím nejsou dotčena práva, která vám přiznává zákon.', 'Please do not record meetings either without my prior consent, as I share my own sensitive information in them. This does not affect any rights the law gives you.', 'Ani vy prosím stretnutia bez môjho predchádzajúceho súhlasu nenahrávajte, zdieľam na nich svoje vlastné citlivé údaje. Tým nie sú dotknuté práva, ktoré vám priznáva zákon.')}

  ${h2('4. Jak sdílím svůj příběh', '4. How I share my story', '4. Ako zdieľam svoj príbeh')}
  ${ul(
    ['Mluvím o tom, co jsem s OCD sám prožil, co mi pomohlo a jak jsem hledal odbornou pomoc.', 'I talk about what I have been through with OCD, what helped me and how I looked for professional help.', 'Hovorím o tom, čo som s OCD sám prežil, čo mi pomohlo a ako som hľadal odbornú pomoc.'],
    ['Je to moje osobní zkušenost, ne doporučení, návod ani metoda pro vás. Co pomohlo mně, nemusí pomoci vám.', 'It is my personal experience, not a recommendation, a manual or a method for you. What helped me may not help you.', 'Je to moja osobná skúsenosť, nie odporúčanie, návod ani metóda pre vás. Čo pomohlo mne, nemusí pomôcť vám.'],
    ['O tom, co si z rozhovoru vezmete a co uděláte, rozhodujete vy.', 'You decide what you take from the conversation and what you do.', 'O tom, čo si z rozhovoru vezmete a čo urobíte, rozhodujete vy.'],
  )}

  ${h2('5. Co setkání nejsou', '5. What meetings are not', '5. Čo stretnutia nie sú', 'hranice')}
  ${p('Peer podpora nenahrazuje odbornou péči. Neposkytuji:', 'Peer support does not replace professional care. I do not provide:', 'Peer podpora nenahrádza odbornú starostlivosť. Neposkytujem:')}
  ${ul(
    ['psychoterapii ani psychologické poradenství,', 'psychotherapy or psychological counselling,', 'psychoterapiu ani psychologické poradenstvo,'],
    ['poradenskou psychoterapii ani jiné psychoterapeutické postupy,', 'counselling psychotherapy or other psychotherapeutic procedures,', 'poradenskú psychoterapiu ani iné psychoterapeutické postupy,'],
    ['diagnostiku ani posouzení vašeho zdravotního stavu,', 'diagnosis or assessment of your health,', 'diagnostiku ani posúdenie vášho zdravotného stavu,'],
    ['psychologické testování či odborné vyhodnocování psychických obtíží,', 'psychological testing or professional evaluation of mental difficulties,', 'psychologické testovanie či odborné vyhodnocovanie psychických ťažkostí,'],
    ['léčbu, léčebný plán ani rady k lékům,', 'treatment, a treatment plan or advice about medication,', 'liečbu, liečebný plán ani rady k liekom,'],
    ['individuální terapeutická doporučení a nácvik terapeutických technik,', 'individual therapeutic recommendations or practice of therapeutic techniques,', 'individuálne terapeutické odporúčania a nácvik terapeutických techník,'],
    ['posuzování vhodnosti, správnosti nebo účinnosti poskytované odborné péče,', 'assessment of whether the professional care you receive is suitable, correct or effective,', 'posudzovanie vhodnosti, správnosti alebo účinnosti poskytovanej odbornej starostlivosti,'],
    ['odborné vedení klienta při překonávání jeho psychických obtíží,', 'professional guidance of a client in overcoming mental difficulties,', 'odborné vedenie klienta pri prekonávaní jeho psychických ťažkostí,'],
    ['zdravotní služby ani sociální služby (včetně sociálního poradenství),', 'health services or social services (including social counselling),', 'zdravotné služby ani sociálne služby (vrátane sociálneho poradenstva),'],
    ['krizovou intervenci,', 'crisis intervention,', 'krízovú intervenciu,'],
    ['ani jinou činnost, ke které je potřeba odborná způsobilost nebo zvláštní oprávnění.', 'or any other activity that requires professional competence or a special licence.', 'ani inú činnosť, na ktorú je potrebná odborná spôsobilosť alebo osobitné oprávnenie.'],
  )}
  ${p('Poskytovaná služba nemá předem stanovený terapeutický nebo léčebný cíl. V průběhu setkání nestanovuji klientovi individuální postupy, úkoly ani doporučení směřující ke změně jeho zdravotního nebo psychického stavu. Veškeré sdílené zkušenosti mají výhradně osobní a subjektivní charakter.', 'The service has no pre-set therapeutic or treatment goal. During meetings I do not set the client any individual procedures, tasks or recommendations aimed at changing their physical or mental health. All shared experience is purely personal and subjective.', 'Poskytovaná služba nemá vopred stanovený terapeutický alebo liečebný cieľ. Počas stretnutí neurčujem klientovi individuálne postupy, úlohy ani odporúčania smerujúce k zmene jeho zdravotného alebo psychického stavu. Všetky zdieľané skúsenosti majú výhradne osobný a subjektívny charakter.')}
  ${p('Neslibuji vyléčení ani žádný konkrétní výsledek.', 'I do not promise a cure or any particular result.', 'Nesľubujem vyliečenie ani žiadny konkrétny výsledok.')}

  ${h2('6. Odborná péče a vaše rozhodnutí', '6. Professional care and your decisions', '6. Odborná starostlivosť a vaše rozhodnutia')}
  ${p('V případě psychických obtíží Vám důrazně doporučuji využívat rovněž odbornou péči příslušného psychologa, psychoterapeuta či lékaře. Peer podpora může představovat doplněk této péče, nemůže ji však nahradit. Nevyžaduji předložení lékařských zpráv ani jiných dokladů o Vašem zdravotním stavu nebo poskytované odborné péči.', 'If you have mental health difficulties, I strongly recommend that you also use professional care from a psychologist, psychotherapist or doctor. Peer support can complement that care but cannot replace it. I do not ask for medical reports or any other documents about your health or the care you receive.', 'V prípade psychických ťažkostí Vám dôrazne odporúčam využívať aj odbornú starostlivosť príslušného psychológa, psychoterapeuta či lekára. Peer podpora môže predstavovať doplnok tejto starostlivosti, nemôže ju však nahradiť. Nevyžadujem predloženie lekárskych správ ani iných dokladov o Vašom zdravotnom stave alebo poskytovanej odbornej starostlivosti.')}
  ${p('O své léčbě, lécích a zdraví rozhodujete vy se svým lékařem nebo terapeutem. Nikdy vás nepovedu ke změně nebo vysazení léků ani k ukončení odborné péče. Pokud vaše obtíže přesahují rámec peer podpory, řeknu vám to a doporučím vám odbornou pomoc.', 'Decisions about your treatment, medication and health are made by you with your doctor or therapist. I will never lead you to change or stop medication or to end professional care. If your difficulties go beyond what peer support can offer, I will tell you and recommend professional help.', 'O svojej liečbe, liekoch a zdraví rozhodujete vy so svojím lekárom alebo terapeutom. Nikdy vás nepovediem k zmene alebo vysadeniu liekov ani k ukončeniu odbornej starostlivosti. Ak vaše ťažkosti presahujú rámec peer podpory, poviem vám to a odporučím vám odbornú pomoc.')}

  ${h2('7. Krize', '7. Crisis', '7. Kríza', 'krize')}
  ${p('Peer podpora není určena k řešení akutních krizových situací ani stavů, které vyžadují bezodkladnou odbornou pomoc. Nejsem poskytovatelem krizové intervence a nemohu zajistit okamžitou ani nepřetržitou dostupnost. V případě bezprostředního ohrožení života nebo zdraví kontaktujte zdravotnickou záchrannou službu prostřednictvím telefonního čísla 155 nebo využijte jednotné evropské číslo tísňového volání 112. Pokud v průběhu setkání vznikne důvodná obava o Vaše zdraví nebo život, vyhrazuji si právo setkání přerušit či ukončit a podle okolností učinit přiměřené kroky k zajištění nezbytné pomoci, včetně kontaktování příslušných složek integrovaného záchranného systému.', 'Peer support is not intended for acute crises or for conditions that need urgent professional help. I am not a crisis intervention provider and cannot guarantee immediate or round-the-clock availability. If your life or health is in immediate danger, call the emergency medical service on 155 or the European emergency number 112. If during a meeting there is a justified concern for your health or life, I reserve the right to pause or end the meeting and, depending on the circumstances, take reasonable steps to get the necessary help, including contacting the emergency services.', 'Peer podpora nie je určená na riešenie akútnych krízových situácií ani stavov, ktoré vyžadujú bezodkladnú odbornú pomoc. Nie som poskytovateľom krízovej intervencie a nemôžem zabezpečiť okamžitú ani nepretržitú dostupnosť. V prípade bezprostredného ohrozenia života alebo zdravia kontaktujte zdravotnú záchrannú službu na čísle 155 alebo využite jednotné európske číslo tiesňového volania 112. Ak počas stretnutia vznikne dôvodná obava o Vaše zdravie alebo život, vyhradzujem si právo stretnutie prerušiť či ukončiť a podľa okolností urobiť primerané kroky na zabezpečenie nevyhnutnej pomoci, vrátane kontaktovania príslušných zložiek integrovaného záchranného systému.')}
  ${p('Pomoc po telefonu nabízí také Linka první psychické pomoci 116 123.', 'The Czech first psychological help line is available on 116 123.', 'Na Slovensku ponúka pomoc po telefóne aj Linka dôvery Nezábudka 0800 800 566.')}

  ${h2('8. Storno, odstoupení a obchodní podmínky', '8. Cancellation, withdrawal and terms', '8. Storno, odstúpenie a obchodné podmienky')}
  ${p('Zrušení nebo přesun nejpozději 24 hodin předem je zdarma. Nezávisle na tom máte jako spotřebitel zákonné právo odstoupit od smlouvy do 14 dnů; můžete to udělat na stránce <a href="/odstoupeni-od-smlouvy">Odstoupit od smlouvy</a>. Podrobnosti upravují <a href="/obchodni-podminky">obchodní podmínky</a>.', 'Cancelling or rescheduling at least 24 hours in advance is free. Independently of this, as a consumer you have a statutory right to withdraw from the contract within 14 days; you can do so on the page <a href="/odstoupeni-od-smlouvy">Withdraw from the contract</a>. Details are in the <a href="/obchodni-podminky">terms and conditions</a>.', 'Zrušenie alebo presun najneskôr 24 hodín vopred je zadarmo. Nezávisle od toho máte ako spotrebiteľ zákonné právo odstúpiť od zmluvy do 14 dní; môžete to urobiť na stránke <a href="/odstoupeni-od-smlouvy">Odstúpiť od zmluvy</a>. Podrobnosti upravujú <a href="/obchodni-podminky">obchodné podmienky</a>.')}

  ${h2('9. Bez potvrzení setkání neproběhne', '9. No confirmation, no meeting', '9. Bez potvrdenia stretnutie neprebehne')}
  ${p('Pokud prohlášení nepotvrdíte, setkání se neuskuteční a uhrazenou platbu vám neprodleně vrátím v plné výši.', 'If you do not confirm the declaration, the meeting will not take place and I will refund your payment in full without delay.', 'Ak vyhlásenie nepotvrdíte, stretnutie sa neuskutoční a uhradenú platbu vám bezodkladne vrátim v plnej výške.')}

  ${h2('Prohlášení klienta', 'Client declaration', 'Vyhlásenie klienta', 'prohlaseni')}
  ${p('Každé políčko se potvrzuje samostatně a není předem zaškrtnuté.', 'Each box is confirmed separately and none is ticked in advance.', 'Každé políčko sa potvrdzuje samostatne a nie je vopred zaškrtnuté.')}
  <ul class="rules">
${PROHLASENI.slice(0, 6).map((x) => `    <li>${obal('☐ <span>', '</span>', x[1], x[2], x[3])}</li>`).join('\n')}
  </ul>
  ${p('Samostatně se u placené služby potvrzuje:', 'For a paid service, the following is confirmed separately:', 'Samostatne sa pri platenej službe potvrdzuje:')}
  <p>${obal('☐ <span>', '</span>', PROHLASENI[6][1], PROHLASENI[6][2], PROHLASENI[6][3])}</p>
  ${p('Samostatně se potvrzuje také souhlas se zpracováním údajů o zdraví:', 'The consent to processing health data is also confirmed separately:', 'Samostatne sa potvrdzuje aj súhlas so spracúvaním údajov o zdraví:')}
  <p>${obal('☐ <span>', '</span>', PROHLASENI[7][1], PROHLASENI[7][2], PROHLASENI[7][3])}</p>
  <p class="no-print">${obal('<a class="btn btn-cta" href="/pred-rezervaci">', '</a>', 'Potvrdit a rezervovat setkání', 'Confirm and book a meeting', 'Potvrdiť a rezervovať stretnutie')}</p>
</section>
`;

// Odkazy na dokumenty přímo v textu políček (jen na stránce; e-maily a PDF mají tentýž text bez odkazů).
// [kód prohlášení, adresa, česky, anglicky, slovensky] – odkazovaný úsek musí v textu doslova být.
const ODKAZY = [
  ['vek', '/informace-o-sluzbe', 'Informace o službě a prohlášení klienta', 'Service information and client declaration', 'Informácie o službe a vyhlásenie klienta'],
  ['cena', '/jak-to-probiha#cenik', 'cenou, délkou a způsobem poskytování', 'price, length and manner of provision', 'cenou, dĺžkou a spôsobom poskytovania'],
  ['cena', '/obchodni-podminky', 'obchodními podmínkami poskytovatele', 'provider’s terms and conditions', 'obchodnými podmienkami poskytovateľa'],
  ['zahajeni', '/obchodni-podminky#odstoupeni', 'zákonné čtrnáctidenní lhůty pro odstoupení od smlouvy', 'statutory 14-day period for withdrawal from the contract', 'zákonnej štrnásťdňovej lehoty na odstúpenie od zmluvy'],
  ['zdravi', '/ochrana-osobnich-udaju', 'údaje o mém zdraví', 'health data', 'údaje o mojom zdraví'],
];
const sOdkazy = (x) => [1, 2, 3].map((i) => ODKAZY.filter((o) => o[0] === x[0]).reduce((text, o) => {
  if (!text.includes(o[i + 1])) throw new Error(`Prohlášení „${x[0]}“: chybí úsek pro odkaz „${o[i + 1]}“`);
  return text.replace(o[i + 1], (u) => `<a href="${o[1]}" target="_blank" rel="noopener">${u}</a>`);
}, x[i]));

// ---------- Potvrzení před rezervací ----------
const pole = (id, cs, en, sk, typ, extra) => `<p class="form-pole"><label for="${id}">${t(cs, en, sk)}</label>
      <input type="${typ}" id="${id}" name="${id.replace(/^f-/, '')}" ${extra}></p>`;
const chybaPole = (kod, cs, en, sk) => `<p class="form-chyba" data-chyba="${kod}" hidden>${t(cs, en, sk)}</p>`;
const zpravy = () => `
    <div class="form-chyby" role="alert" tabindex="-1" hidden>
      ${chybaPole('vyplnte', 'Vyplňte prosím jméno a platný e-mail a zaškrtněte všechna políčka.', 'Please fill in your name and a valid e-mail and tick all the boxes.', 'Vyplňte prosím meno a platný e-mail a zaškrtnite všetky políčka.')}
      ${chybaPole('limit', 'Příliš mnoho pokusů za sebou. Zkuste to prosím za čtvrt hodiny.', 'Too many attempts in a row. Please try again in a quarter of an hour.', 'Príliš veľa pokusov za sebou. Skúste to prosím o štvrť hodiny.')}
      ${chybaPole('odeslani', `Odeslání se nepodařilo. Zkuste to prosím znovu, nebo napište na ${mail}.`, `Sending failed. Please try again or write to ${mail}.`, `Odoslanie sa nepodarilo. Skúste to prosím znova alebo napíšte na ${mail}.`)}
    </div>
    <p class="form-past" aria-hidden="true"><label>${t('web <input type="text" name="web" tabindex="-1" autocomplete="off">', 'web <input type="text" name="web" tabindex="-1" autocomplete="off">', 'web <input type="text" name="web" tabindex="-1" autocomplete="off">')}</label></p>`;

const pred = () => `
<section class="wrap page-head"><h1>${t('Než si rezervujete setkání', 'Before you book a meeting', 'Skôr než si rezervujete stretnutie')}</h1>
${p('Přečtěte si, co služba je a co není, a potvrďte prohlášení. Potvrzení vám přijde e-mailem a pak přejdete do rezervačního systému.', 'Read what the service is and is not, and confirm the declaration. You will receive the confirmation by e-mail and then continue to the booking system. I speak Czech, so we use automatic voice translation during the meeting. You will need a computer with Chrome and headphones.', 'Prečítajte si, čo služba je a čo nie je, a potvrďte vyhlásenie. Potvrdenie vám príde e-mailom a potom prejdete do rezervačného systému.', 'lead')}</section>
<section class="wrap block prose">
  <div class="callout-inline">
    <p>${obal('<strong>', '</strong>', 'Důležité upozornění', 'Important notice', 'Dôležité upozornenie')}</p>
    ${ul(
      ['Nabízím individuální online setkání pro dospělé, kteří se potýkají s OCD a chtějí si promluvit s někým, kdo má s touto poruchou vlastní zkušenost.', 'I offer individual online meetings for adults who are dealing with OCD and want to talk to someone who has their own experience of it.', 'Ponúkam individuálne online stretnutia pre dospelých, ktorí sa potýkajú s OCD a chcú sa porozprávať s niekým, kto má s touto poruchou vlastnú skúsenosť.'],
      ['Nejsem psycholog, psychoterapeut ani lékař. Moje služba nenahrazuje odbornou péči.', 'I am not a psychologist, psychotherapist or doctor. My service does not replace professional care.', 'Nie som psychológ, psychoterapeut ani lekár. Moja služba nenahrádza odbornú starostlivosť.'],
      ['V krizi volejte 155 nebo 112 (Linka první psychické pomoci 116 123).', 'In a crisis call 155 or 112 (Czech first psychological help line 116 123).', 'V kríze volajte 155 alebo 112 (Linka dôvery Nezábudka 0800 800 566).'],
    )}
    <p>${obal('<a href="/informace-o-sluzbe" target="_blank" rel="noopener">', '</a>', 'Přečíst celé informace o službě', 'Read the full service information', 'Prečítať celé informácie o službe')}</p>
  </div>

  <form class="pravni-form" data-api="/api/potvrzeni" novalidate>
    <fieldset class="form-sluzby"><legend>${t('Co si chcete rezervovat', 'What you want to book', 'Čo si chcete rezervovať')}</legend>
${Object.entries(SLUZBY).map(([kod, s]) => `      <label class="rsv-check"><input type="radio" name="sluzba" value="${kod}" data-placena="${s.placena ? 'ano' : 'ne'}"${kod === 'uvodni' ? ' checked' : ''}> <span>${(obal('<input/> <span>', '</span>', ...s.nazev), s.nazev[0])}</span></label>`).join('\n')}
    </fieldset>
    ${pole('f-jmeno', 'Jméno a příjmení', 'First name and surname', 'Meno a priezvisko', 'text', 'autocomplete="name" maxlength="100" required')}
    ${pole('f-email', 'E-mail (stejný pak uveďte v rezervaci)', 'E-mail (use the same one in the booking)', 'E-mail (rovnaký potom uveďte v rezervácii)', 'email', 'autocomplete="email" maxlength="254" required')}
    <h2>${t('Prohlášení klienta', 'Client declaration', 'Vyhlásenie klienta')}</h2>
${PROHLASENI.slice(0, 6).map((x) => `    <label class="rsv-check"><input type="checkbox" name="s-${x[0]}" required> <span>${sOdkazy(x)[0]}</span></label>`).join('\n')}
    <div data-jen-placene hidden>
      <h2>${t('Zahájení služby před uplynutím 14 dnů', 'Starting the service before 14 days have passed', 'Začatie služby pred uplynutím 14 dní')}</h2>
      <label class="rsv-check"><input type="checkbox" name="s-zahajeni"> <span>${sOdkazy(PROHLASENI[6])[0]}</span></label>
    </div>
    <h2>${t('Souhlas se zpracováním údajů o zdraví', 'Consent to processing health data', 'Súhlas so spracúvaním údajov o zdraví')}</h2>
    <label class="rsv-check"><input type="checkbox" name="s-zdravi" required> <span>${sOdkazy(PROHLASENI[7])[0]}</span></label>
    <p class="small">${t('Obchodní podmínky: <a href="/obchodni-podminky" target="_blank" rel="noopener">přečíst</a>. Jak nakládám s údaji: <a href="/ochrana-osobnich-udaju" target="_blank" rel="noopener">ochrana osobních údajů</a>.', 'Terms and conditions: <a href="/obchodni-podminky" target="_blank" rel="noopener">read</a>. How I handle data: <a href="/ochrana-osobnich-udaju" target="_blank" rel="noopener">privacy policy</a>.', 'Obchodné podmienky: <a href="/obchodni-podminky" target="_blank" rel="noopener">prečítať</a>. Ako nakladám s údajmi: <a href="/ochrana-osobnich-udaju" target="_blank" rel="noopener">ochrana osobných údajov</a>.')}</p>
    ${zpravy()}
    <p><button type="submit" id="rsv-confirm" class="btn btn-cta">${t('Potvrdit a pokračovat k rezervaci', 'Confirm and continue to booking', 'Potvrdiť a pokračovať k rezervácii')}</button></p>
    <p class="form-stav" role="status" hidden>${t('Odesílám…', 'Sending…', 'Odosielam…')}</p>
    <noscript><p>${t(`Formulář potřebuje zapnutý JavaScript. Můžete mi také napsat na ${mail}.`, `The form needs JavaScript. You can also write to me at ${mail}.`, `Formulár potrebuje zapnutý JavaScript. Môžete mi tiež napísať na ${mail}.`)}</p></noscript>
  </form>
  <div class="form-hotovo callout-inline" tabindex="-1" hidden>
    <p>${obal('<strong>', '</strong>', 'Hotovo. Potvrzení jsem vám poslal e-mailem.', 'Done. I have sent you the confirmation by e-mail.', 'Hotovo. Potvrdenie som vám poslal e-mailom.')}</p>
    <p>${obal('', ' <strong data-cislo></strong>', 'Číslo potvrzení:', 'Confirmation number:', 'Číslo potvrdenia:')}</p>
    <p>${t('Teď si vyberte termín. V rezervaci uveďte stejný e-mail a do poznámky nepište nic o svém zdraví.', 'Now choose a time. Use the same e-mail in the booking and do not write anything about your health in the note.', 'Teraz si vyberte termín. V rezervácii uveďte rovnaký e-mail a do poznámky nepíšte nič o svojom zdraví.')}</p>
    <p>${obal('<a class="btn btn-cta" data-dal href="/kontakt">', '</a>', 'Vybrat termín', 'Choose a time', 'Vybrať termín')}</p>
  </div>
</section>
`;

// ---------- Odstoupení od smlouvy ----------
const odstoupeni = () => `
<section class="wrap page-head"><h1>${t('Odstoupit od smlouvy', 'Withdraw from the contract', 'Odstúpiť od zmluvy')}</h1>
${p('Jako spotřebitel můžete do 14 dnů od uzavření smlouvy odstoupit bez udání důvodu. Vyplňte formulář a potvrzení vám přijde e-mailem.', 'As a consumer you can withdraw within 14 days of concluding the contract without giving a reason. Fill in the form and you will receive a confirmation by e-mail.', 'Ako spotrebiteľ môžete do 14 dní od uzavretia zmluvy odstúpiť bez udania dôvodu. Vyplňte formulár a potvrdenie vám príde e-mailom.', 'lead')}</section>
<section class="wrap block prose">
  <form class="pravni-form" data-api="/api/odstoupeni" novalidate>
    ${pole('f-jmeno', 'Jméno a příjmení', 'First name and surname', 'Meno a priezvisko', 'text', 'autocomplete="name" maxlength="100" required')}
    ${pole('f-email', 'E-mail použitý při rezervaci', 'E-mail used for the booking', 'E-mail použitý pri rezervácii', 'email', 'autocomplete="email" maxlength="254" required')}
    ${pole('f-smlouva', 'Od čeho odstupujete (služba a datum rezervace)', 'What you are withdrawing from (service and booking date)', 'Od čoho odstupujete (služba a dátum rezervácie)', 'text', 'maxlength="300" required')}
    ${pole('f-ucet', 'Číslo účtu pro vrácení platby (nepovinné)', 'Account number for the refund (optional)', 'Číslo účtu na vrátenie platby (nepovinné)', 'text', 'maxlength="60"')}
    ${zpravy()}
    <p><button type="submit" class="btn btn-cta">${t('Potvrdit odstoupení od smlouvy', 'Confirm withdrawal from the contract', 'Potvrdiť odstúpenie od zmluvy')}</button></p>
    <p class="form-stav" role="status" hidden>${t('Odesílám…', 'Sending…', 'Odosielam…')}</p>
  </form>
  <div class="form-hotovo callout-inline" tabindex="-1" hidden>
    <p>${obal('<strong>', '</strong>', 'Odstoupení jsem přijal. Potvrzení s datem a časem máte v e-mailu.', 'I have received your withdrawal. The confirmation with date and time is in your e-mail.', 'Odstúpenie som prijal. Potvrdenie s dátumom a časom máte v e-maile.')}</p>
    <p>${obal('', ' <strong data-cislo></strong>', 'Číslo potvrzení:', 'Confirmation number:', 'Číslo potvrdenia:')}</p>
  </div>
  <p class="small">${t(`Odstoupit můžete i e-mailem na ${mail} nebo jiným jednoznačným prohlášením. Podrobnosti jsou v <a href="/obchodni-podminky#odstoupeni">obchodních podmínkách</a>.`, `You can also withdraw by e-mail to ${mail} or by any other clear statement. Details are in the <a href="/obchodni-podminky#odstoupeni">terms and conditions</a>.`, `Odstúpiť môžete aj e-mailom na ${mail} alebo iným jednoznačným vyhlásením. Podrobnosti sú v <a href="/obchodni-podminky#odstoupeni">obchodných podmienkach</a>.`)}</p>
</section>
`;

// Políčka formuláře mají texty prohlášení přímo ve <span>, takže potřebují vlastní dvojice do slovníku.
for (const x of PROHLASENI) obal('<input/> <span>', '</span>', ...sOdkazy(x));

export const STRANKA_DOKUMENT = dokument();
export const STRANKA_PRED = pred();
export const STRANKA_ODSTOUPENI = odstoupeni();
export { t, p, ul, obal };
