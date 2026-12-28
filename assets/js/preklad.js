// Hlasový překlad hovoru: stránka poslouchá kartu s Meetem (hlas druhého) a přečte ho v mém jazyce.
(() => {
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const LANG = { cs: 'cs-CZ', de: 'de-DE', en: 'en-US' };
  const ja = LANG[q.get('ja')] ? q.get('ja') : 'cs';
  const on = LANG[q.get('on')] && q.get('on') !== ja ? q.get('on') : ja === 'cs' ? 'de' : 'cs';
  const T = {
    cs: { h: 'Překlad hovoru', kroky: ['Na počítači v prohlížeči Chrome se připojte na Meet a nasaďte si sluchátka.', 'Klikněte na Spustit překlad, vyberte kartu s Meetem a zapněte sdílení zvuku karty.', 'Nechte tuhle stránku otevřenou a mluvte v kratších větách.'], start: 'Spustit překlad', stop: 'Zastavit', orig: 'slyšet i původní hlas', off: 'Překlad je vypnutý.', prep: 'Připravuji překlad…', on: 'Překládám. Uslyšíte druhou stranu ve svém jazyce.', chrome: 'Otevřete stránku v aktuálním Chromu na počítači.', audio: 'Chybí zvuk. Vyberte kartu s Meetem a zapněte sdílení zvuku karty.', err: 'Chyba: ', souhlas: 'Překládá stroj a může se splést. Zvuk hovoru zpracovává Google (rozpoznání řeči v Chromu). Tato stránka nic neukládá. Spuštěním s tím souhlasíte; domluvte se na tom oba.' },
    de: { h: 'Gesprächsübersetzung', kroky: ['Treten Sie am Computer im Browser Chrome dem Meet-Anruf bei und setzen Sie Kopfhörer auf.', 'Klicken Sie auf „Übersetzung starten“, wählen Sie den Tab mit Meet und aktivieren Sie „Tab-Audio teilen“.', 'Lassen Sie diese Seite geöffnet und sprechen Sie in kurzen Sätzen.'], start: 'Übersetzung starten', stop: 'Anhalten', orig: 'auch die Originalstimme hören', off: 'Die Übersetzung ist aus.', prep: 'Übersetzung wird vorbereitet…', on: 'Die Übersetzung läuft. Sie hören die andere Person auf Deutsch.', chrome: 'Bitte öffnen Sie die Seite im aktuellen Chrome auf einem Computer.', audio: 'Kein Ton. Wählen Sie den Meet-Tab und aktivieren Sie „Tab-Audio teilen“.', err: 'Fehler: ', souhlas: 'Die Übersetzung ist maschinell und kann Fehler enthalten. Der Ton wird von Google verarbeitet (Spracherkennung in Chrome). Diese Seite speichert nichts. Mit dem Start stimmen Sie dem zu.' },
    en: { h: 'Call translation', kroky: ['On a computer, join the Meet call in Chrome and put on headphones.', 'Click “Start translation”, choose the Meet tab and turn on “Share tab audio”.', 'Keep this page open and speak in short sentences.'], start: 'Start translation', stop: 'Stop', orig: 'hear the original voice too', off: 'Translation is off.', prep: 'Preparing translation…', on: 'Translating. You will hear the other person in English.', chrome: 'Please open this page in an up-to-date Chrome on a computer.', audio: 'No sound. Choose the Meet tab and turn on tab audio sharing.', err: 'Error: ', souhlas: 'The translation is automatic and can be wrong. Audio is processed by Google (speech recognition in Chrome). This page stores nothing. By starting you agree to this.' },
  }[ja];
  document.documentElement.lang = ja;
  $('h').textContent = T.h;
  $('kroky').append(...T.kroky.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
  $('lorig').textContent = T.orig;
  $('start').textContent = T.start;
  $('stav').textContent = T.off;
  $('souhlas').textContent = T.souhlas;
  $('pozvat').hidden = ja !== 'cs';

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
  function rekni(text) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANG[ja];
    const hlas = speechSynthesis.getVoices().find((v) => v.lang === LANG[ja]);
    if (hlas) u.voice = hlas;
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
      const prekladac = Translator.create({ sourceLanguage: on, targetLanguage: ja });
      prekladac.catch(() => {});
      b.proud = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: { suppressLocalAudioPlayback: !$('orig').checked } });
      const zvuk = b.proud.getAudioTracks()[0];
      if (!zvuk) throw new Error(T.audio);
      const t = await prekladac;
      if (beh !== b) return b.proud.getTracks().forEach((s) => s.stop());
      const rec = (b.rec = new SR());
      rec.lang = LANG[on];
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
      stav(T.on);
    } catch (x) {
      if (beh === b) zastav(x.message);
    }
  }
  $('start').onclick = spust;
  speechSynthesis.getVoices();
})();
