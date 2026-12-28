// Hlasový překlad hovoru: stránka poslouchá kartu s Meetem (hlas druhého) a přečte ho v mém jazyce.
(() => {
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  // jazyk: [rozpoznání řeči, vlastní název, český název]
  const J = {
    cs: ["cs-CZ","Čeština","čeština"],
    de: ["de-DE","Deutsch","němčina"],
    en: ["en-US","English","angličtina"],
    ru: ["ru-RU","Русский","ruština"],
    uk: ["uk-UA","Українська","ukrajinština"],
    es: ["es-ES","Español","španělština"],
    it: ["it-IT","Italiano","italština"],
    fr: ["fr-FR","Français","francouzština"],
    pl: ["pl-PL","Polski","polština"],
    sk: ["sk-SK","Slovenčina","slovenština"],
    pt: ["pt-PT","Português","portugalština"],
    nl: ["nl-NL","Nederlands","nizozemština"],
  };
  const K = ["h","k1","k2","k3","start","stop","orig","off","prep","on","chrome","audio","err","souhlas","nohlas","podtitul","video"];
  const TEXTY = {
    cs: ["Překlad hovoru","Na počítači v prohlížeči Chrome se připojte na Meet a nasaďte si sluchátka.","Klikněte na Spustit překlad, vyberte kartu s Meetem a zapněte sdílení zvuku karty.","Nechte tuhle stránku otevřenou a mluvte v kratších větách.","Spustit překlad","Zastavit","slyšet i původní hlas","Překlad je vypnutý.","Připravuji překlad…","Překládám. Uslyšíte druhou stranu ve svém jazyce.","Otevřete stránku v aktuálním Chromu na počítači.","Chybí zvuk. Vyberte kartu s Meetem a zapněte sdílení zvuku karty.","Chyba: ","Překládá stroj a může se splést. Zvuk hovoru zpracovává Google (rozpoznání řeči v Chromu). Tato stránka nic neukládá. Spuštěním s tím souhlasíte; domluvte se na tom oba.","V tomto počítači chybí hlas pro váš jazyk, překlad se ukáže jen textem.","Mluvte svým jazykem. Druhého uslyšíte přeloženého.","Videonávod (anglicky)"],
    de: ["Gesprächsübersetzung","Treten Sie am Computer im Browser Chrome dem Meet-Anruf bei und setzen Sie Kopfhörer auf.","Klicken Sie auf „Übersetzung starten“, wählen Sie den Tab mit Meet und aktivieren Sie „Tab-Audio teilen“.","Lassen Sie diese Seite geöffnet und sprechen Sie in kurzen Sätzen.","Übersetzung starten","Anhalten","auch die Originalstimme hören","Die Übersetzung ist aus.","Übersetzung wird vorbereitet…","Die Übersetzung läuft. Sie hören die andere Person in Ihrer Sprache.","Bitte öffnen Sie die Seite im aktuellen Chrome auf einem Computer.","Kein Ton. Wählen Sie den Meet-Tab und aktivieren Sie „Tab-Audio teilen“.","Fehler: ","Die Übersetzung ist maschinell und kann Fehler enthalten. Der Ton wird von Google verarbeitet (Spracherkennung in Chrome). Diese Seite speichert nichts. Mit dem Start stimmen Sie dem zu.","Auf diesem Computer fehlt eine Stimme für Ihre Sprache, die Übersetzung erscheint nur als Text.","Sprechen Sie in Ihrer Sprache. Sie hören die andere Person übersetzt.","Videoanleitung (auf Englisch)"],
    en: ["Call translation","On a computer, join the Meet call in Chrome and put on headphones.","Click “Start translation”, choose the Meet tab and turn on “Also share tab audio”.","Keep this page open and speak in short sentences.","Start translation","Stop","hear the original voice too","Translation is off.","Preparing translation…","Translating. You will hear the other person in your language.","Please open this page in an up-to-date Chrome on a computer.","No sound. Choose the Meet tab and turn on tab audio sharing.","Error: ","The translation is automatic and can be wrong. Audio is processed by Google (speech recognition in Chrome). This page stores nothing. By starting you agree to this.","This computer has no voice for your language, so the translation is shown as text only.","Speak your own language. You will hear the other person translated.","Video guide"],
    ru: ["Перевод разговора","На компьютере подключитесь к звонку Meet в браузере Chrome и наденьте наушники.","Нажмите «Начать перевод», выберите вкладку с Meet и включите «Открыть доступ к звуку вкладки».","Не закрывайте эту страницу и говорите короткими фразами.","Начать перевод","Остановить","слышать также оригинальный голос","Перевод выключен.","Подготовка перевода…","Перевод идёт. Вы будете слышать собеседника на своём языке.","Откройте эту страницу в актуальной версии Chrome на компьютере.","Нет звука. Выберите вкладку с Meet и включите доступ к звуку вкладки.","Ошибка: ","Перевод машинный и может содержать ошибки. Звук обрабатывает Google (распознавание речи в Chrome). Эта страница ничего не сохраняет. Начиная перевод, вы соглашаетесь с этим.","На этом компьютере нет голоса для вашего языка, перевод будет показан только текстом.","Говорите на своём языке. Собеседника вы услышите в переводе.","Видеоинструкция (на английском)"],
    uk: ["Переклад розмови","На комп’ютері приєднайтеся до дзвінка Meet у браузері Chrome і надягніть навушники.","Натисніть «Почати переклад», виберіть вкладку з Meet і ввімкніть «Надати доступ до звуку вкладки».","Не закривайте цю сторінку та говоріть короткими реченнями.","Почати переклад","Зупинити","чути також оригінальний голос","Переклад вимкнено.","Підготовка перекладу…","Триває переклад. Ви чутимете співрозмовника своєю мовою.","Відкрийте цю сторінку в актуальній версії Chrome на комп’ютері.","Немає звуку. Виберіть вкладку з Meet і ввімкніть доступ до звуку вкладки.","Помилка: ","Переклад машинний і може містити помилки. Звук обробляє Google (розпізнавання мовлення в Chrome). Ця сторінка нічого не зберігає. Починаючи переклад, ви з цим погоджуєтеся.","На цьому комп’ютері немає голосу для вашої мови, переклад буде показано лише текстом.","Говоріть своєю мовою. Співрозмовника ви почуєте в перекладі.","Відеоінструкція (англійською)"],
    es: ["Traducción de la llamada","En un ordenador, entra en la llamada de Meet con Chrome y ponte los auriculares.","Haz clic en «Iniciar traducción», elige la pestaña de Meet y activa «Compartir el audio de la pestaña».","Deja esta página abierta y habla con frases cortas.","Iniciar traducción","Detener","oír también la voz original","La traducción está desactivada.","Preparando la traducción…","Traduciendo. Oirás a la otra persona en tu idioma.","Abre esta página en una versión actual de Chrome en un ordenador.","No hay sonido. Elige la pestaña de Meet y activa el audio de la pestaña.","Error: ","La traducción es automática y puede tener errores. Google procesa el audio (reconocimiento de voz de Chrome). Esta página no guarda nada. Al iniciar, aceptas estas condiciones.","Este ordenador no tiene voz para tu idioma; la traducción se muestra solo como texto.","Habla en tu idioma. Oirás a la otra persona traducida.","Videoguía (en inglés)"],
    it: ["Traduzione della chiamata","Da un computer, entra nella chiamata Meet con Chrome e indossa le cuffie.","Fai clic su «Avvia traduzione», scegli la scheda di Meet e attiva «Condividi l’audio della scheda».","Tieni aperta questa pagina e parla con frasi brevi.","Avvia traduzione","Ferma","ascoltare anche la voce originale","La traduzione è disattivata.","Preparazione della traduzione…","Traduzione in corso. Sentirai l’altra persona nella tua lingua.","Apri questa pagina con una versione aggiornata di Chrome su un computer.","Nessun audio. Scegli la scheda di Meet e attiva la condivisione dell’audio.","Errore: ","La traduzione è automatica e può contenere errori. L’audio è elaborato da Google (riconoscimento vocale di Chrome). Questa pagina non salva nulla. Avviando, accetti queste condizioni.","Su questo computer manca una voce per la tua lingua: la traduzione appare solo come testo.","Parla nella tua lingua. Sentirai l’altra persona tradotta.","Video guida (in inglese)"],
    fr: ["Traduction de l’appel","Sur un ordinateur, rejoignez l’appel Meet dans Chrome et mettez un casque.","Cliquez sur « Démarrer la traduction », choisissez l’onglet Meet et activez « Partager l’audio de l’onglet ».","Laissez cette page ouverte et parlez avec des phrases courtes.","Démarrer la traduction","Arrêter","entendre aussi la voix originale","La traduction est désactivée.","Préparation de la traduction…","Traduction en cours. Vous entendrez l’autre personne dans votre langue.","Ouvrez cette page avec une version récente de Chrome sur un ordinateur.","Pas de son. Choisissez l’onglet Meet et activez le partage de l’audio.","Erreur : ","La traduction est automatique et peut comporter des erreurs. L’audio est traité par Google (reconnaissance vocale de Chrome). Cette page n’enregistre rien. En démarrant, vous l’acceptez.","Cet ordinateur n’a pas de voix pour votre langue : la traduction s’affiche seulement en texte.","Parlez dans votre langue. Vous entendrez l’autre personne traduite.","Guide vidéo (en anglais)"],
    pl: ["Tłumaczenie rozmowy","Na komputerze dołącz do rozmowy Meet w przeglądarce Chrome i załóż słuchawki.","Kliknij „Rozpocznij tłumaczenie”, wybierz kartę z Meet i włącz udostępnianie dźwięku karty.","Zostaw tę stronę otwartą i mów krótkimi zdaniami.","Rozpocznij tłumaczenie","Zatrzymaj","słyszeć także oryginalny głos","Tłumaczenie jest wyłączone.","Przygotowuję tłumaczenie…","Tłumaczę. Drugą osobę usłyszysz w swoim języku.","Otwórz tę stronę w aktualnym Chrome na komputerze.","Brak dźwięku. Wybierz kartę z Meet i włącz udostępnianie dźwięku.","Błąd: ","Tłumaczenie jest automatyczne i może zawierać błędy. Dźwięk przetwarza Google (rozpoznawanie mowy w Chrome). Ta strona niczego nie zapisuje. Rozpoczynając, wyrażasz na to zgodę.","Na tym komputerze nie ma głosu dla twojego języka, tłumaczenie pojawi się tylko jako tekst.","Mów w swoim języku. Drugą osobę usłyszysz w tłumaczeniu.","Instrukcja wideo (po angielsku)"],
    sk: ["Preklad hovoru","Na počítači sa v prehliadači Chrome pripojte na Meet a nasaďte si slúchadlá.","Kliknite na Spustiť preklad, vyberte kartu s Meetom a zapnite zdieľanie zvuku karty.","Nechajte túto stránku otvorenú a hovorte v kratších vetách.","Spustiť preklad","Zastaviť","počuť aj pôvodný hlas","Preklad je vypnutý.","Pripravujem preklad…","Prekladám. Druhú stranu budete počuť vo svojom jazyku.","Otvorte stránku v aktuálnom Chrome na počítači.","Chýba zvuk. Vyberte kartu s Meetom a zapnite zdieľanie zvuku karty.","Chyba: ","Prekladá stroj a môže sa pomýliť. Zvuk hovoru spracúva Google (rozpoznávanie reči v Chrome). Táto stránka nič neukladá. Spustením s tým súhlasíte.","V tomto počítači chýba hlas pre váš jazyk, preklad sa zobrazí len ako text.","Hovorte svojím jazykom. Druhého budete počuť v preklade.","Videonávod (po anglicky)"],
    pt: ["Tradução da chamada","Num computador, entre na chamada do Meet com o Chrome e coloque os auscultadores.","Clique em «Iniciar tradução», escolha o separador do Meet e ative a partilha do áudio do separador.","Mantenha esta página aberta e fale em frases curtas.","Iniciar tradução","Parar","ouvir também a voz original","A tradução está desligada.","A preparar a tradução…","A traduzir. Vai ouvir a outra pessoa na sua língua.","Abra esta página numa versão atual do Chrome num computador.","Sem som. Escolha o separador do Meet e ative a partilha do áudio.","Erro: ","A tradução é automática e pode conter erros. O áudio é processado pela Google (reconhecimento de voz do Chrome). Esta página não guarda nada. Ao iniciar, aceita estas condições.","Este computador não tem voz para a sua língua; a tradução aparece apenas em texto.","Fale na sua língua. Vai ouvir a outra pessoa traduzida.","Guia em vídeo (em inglês)"],
    nl: ["Gesprek vertalen","Neem op een computer met Chrome deel aan het Meet-gesprek en zet een koptelefoon op.","Klik op ‘Vertaling starten’, kies het tabblad met Meet en zet ‘Tabbladaudio delen’ aan.","Laat deze pagina open en spreek in korte zinnen.","Vertaling starten","Stoppen","ook de originele stem horen","De vertaling staat uit.","Vertaling wordt voorbereid…","Er wordt vertaald. U hoort de ander in uw eigen taal.","Open deze pagina in een actuele Chrome op een computer.","Geen geluid. Kies het tabblad met Meet en deel de tabbladaudio.","Fout: ","De vertaling is automatisch en kan fouten bevatten. Google verwerkt het geluid (spraakherkenning in Chrome). Deze pagina slaat niets op. Door te starten gaat u hiermee akkoord.","Deze computer heeft geen stem voor uw taal; de vertaling verschijnt alleen als tekst.","Spreek uw eigen taal. U hoort de ander vertaald.","Videohandleiding (in het Engels)"],
  };
  const ja = J[q.get('ja')] ? q.get('ja') : 'cs';
  let on = J[q.get('on')] && q.get('on') !== ja ? q.get('on') : ja === 'cs' ? 'de' : 'cs';
  const T = Object.fromEntries(K.map((k, i) => [k, TEXTY[ja][i]]));
  document.documentElement.lang = ja;
  $('h').textContent = T.h;
  $('podtitul').textContent = T.podtitul;
  $('vtitul').textContent = T.video;
  document.querySelector('#kvideu span').textContent = T.video;
  // Odkazy na web: česky a slovensky na domácí verzi, ostatním na anglickou.
  $('domu').href = ja === 'cs' ? '/' : ja === 'sk' ? '/sk' : '/en';
  $('soukromi').href = ja === 'cs' ? '/ochrana-osobnich-udaju' : ja === 'sk' ? '/sk/ochrana-osobnych-udajov' : '/en/privacy';
  $('kroky').append(...[T.k1, T.k2, T.k3].map((t) => Object.assign(document.createElement('li'), { textContent: t })));
  $('lorig').textContent = T.orig;
  $('start').textContent = T.start;
  $('stav').textContent = T.off;
  $('souhlas').textContent = T.souhlas;
  $('pozvat').hidden = ja !== 'cs';
  $('jazyk').hidden = ja === 'cs';

  // Klient si může jazyk stránky přepnout sám.
  $('muj').append(...Object.entries(J).map(([k, v]) => new Option(v[1], k, false, k === ja)));
  $('muj').onchange = () => { location.search = '?ja=' + $('muj').value + '&on=' + (on === $('muj').value ? 'cs' : on); };

  // Já (česky): vyberu jazyk klienta, stránka ho poslouchá a ukáže odkaz pro klienta.
  const odkaz = () => { $('odkaz').value = location.origin + '/preklad?ja=' + on + '&on=cs'; $('zkopirovano').textContent = ''; };
  $('klient').append(...Object.entries(J).filter(([k]) => k !== 'cs').map(([k, v]) => new Option(v[2], k, false, k === on)));
  $('klient').onchange = () => { zastav(); on = $('klient').value; history.replaceState(null, '', '?ja=cs&on=' + on); odkaz(); };
  $('kopirovat').onclick = () => navigator.clipboard.writeText($('odkaz').value).then(() => { $('zkopirovano').textContent = 'Zkopírováno.'; }, () => $('odkaz').select());
  if (ja === 'cs') odkaz();

  let beh = null;
  const stav = (t) => { $('stav').textContent = t; };
  function zastav(zprava) {
    const b = beh;
    beh = null;
    if (b) { if (b.rec) { b.rec.onend = null; b.rec.abort(); } if (b.proud) b.proud.getTracks().forEach((t) => t.stop()); }
    speechSynthesis.cancel();
    $('start').textContent = T.start;
    stav(zprava || T.off);
  }
  function najdiHlas() {
    const v = speechSynthesis.getVoices();
    return v.find((x) => x.lang === J[ja][0]) || v.find((x) => x.lang.slice(0, 2) === ja);
  }
  function rekni(text) {
    const u = new SpeechSynthesisUtterance(text);
    const hlas = najdiHlas();
    if (!hlas) return stav(T.nohlas);
    u.voice = hlas;
    u.lang = hlas.lang;
    u.rate = 1.1;
    speechSynthesis.speak(u);
  }
  async function spust() {
    if (beh) return zastav();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || !('Translator' in self) || !navigator.mediaDevices?.getDisplayMedia) return stav(T.chrome);
    const b = (beh = {});
    $('start').textContent = T.stop;
    stav(T.prep);
    try {
      // Obojí musí začít přímo z kliknutí (stažení jazyka i sdílení karty).
      const prekladac = Translator.create({
        sourceLanguage: on,
        targetLanguage: ja,
        monitor: (m) => m.addEventListener('downloadprogress', (e) => { if (beh === b) stav(T.prep + ' ' + Math.round(e.loaded * 100) + ' %'); }),
      });
      prekladac.catch(() => {});
      b.proud = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: { suppressLocalAudioPlayback: !$('orig').checked } });
      const zvuk = b.proud.getAudioTracks()[0];
      if (!zvuk) throw new Error(T.audio);
      const t = await prekladac;
      if (beh !== b) return b.proud.getTracks().forEach((s) => s.stop());
      const rec = (b.rec = new SR());
      rec.lang = J[on][0];
      rec.continuous = true;
      rec.interimResults = true;
      let ticho = 0;
      let rada = Promise.resolve();
      rec.onresult = (e) => {
        // Poslední větu Chrome někdy drží, dokud nepřijde další. Po 1,5 s ticha ji stop() dokončí a onend poslech obnoví.
        clearTimeout(ticho);
        if (!e.results[e.results.length - 1].isFinal) ticho = setTimeout(() => { if (beh === b) rec.stop(); }, 1500);
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const text = e.results[i].isFinal && e.results[i][0].transcript.trim();
          if (!text) continue;
          rada = rada.then(async () => {
            const p = await t.translate(text).catch(() => t.translate(text));
            if (beh !== b) return;
            const r = document.createElement('div');
            r.append(Object.assign(document.createElement('b'), { textContent: p }), Object.assign(document.createElement('span'), { textContent: text }));
            $('log').prepend(r);
            rekni(p);
          }).catch((x) => stav(T.err + x.message));
        }
      };
      rec.onerror = (e) => {
        if (['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.error)) zastav(T.err + e.error);
      };
      rec.onend = () => {
        if (beh !== b) return;
        if (zvuk.readyState !== 'live') return zastav();
        try { rec.start(zvuk); } catch (x) { zastav(T.err + x.message); }
      };
      zvuk.onended = () => { if (beh === b) zastav(); };
      rec.start(zvuk);
      stav(najdiHlas() ? T.on : T.nohlas);
    } catch (x) {
      if (beh === b) zastav(x.message);
    }
  }
  $('start').onclick = spust;
  speechSynthesis.getVoices();
})();
