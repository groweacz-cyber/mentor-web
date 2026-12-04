# Dvě videa pro Google Flow (8 s, 9:16, mluvená čeština)

Stav: 2026-12-04, návrh k odsouhlasení, nic není nahrané ve Flow ani v Metě.

Pravidla: žádné titulky ani text v obraze (Flow je kazí), mluvená čeština je přímo v promptu. Každý prompt je jeden souvislý text. K němu patří vždy obrázek se stejným číslem:

| Video | Obrázek (první políčko) | Prompt (celý text ke zkopírování) |
|---|---|---|
| 1 „Zamkla jsem?“ | `VIDEO-1_obrazek-do-Flow.png` | `VIDEO-1_prompt.txt` |
| 2 „Tři ráno“ | `VIDEO-2_obrazek-do-Flow.png` | `VIDEO-2_prompt.txt` |

Ve Flow: režim „Frames to Video“ (obrázek na video), nahrát obrázek jako první políčko, vložit celý prompt, poměr 9:16, délka 8 s.

Řeč ve videích (čeština, hovorová):
- Video 1: žena „Zamkla jsem?“ … „Jo… zamkla. Ale co když ne?“, vypravěč „Znáte to? Nemusíte v tom zůstat sami.“
- Video 2: muž šeptá „Tři ráno… a pořád dokola to samé.“, vypravěč „Promluvte si s někým, kdo to zná.“

Rizika:
- Česká řeč ve Flow se dá předem těžko zaručit; výslovnost nebo synchronizace rtů se může povést hůř. Mluvené věty jsou proto krátké.
- Budík 3:07 a otazník v bublině jsou v obrázku od začátku; číslice se mohou ve videu změnit.
- Znění o situaci, ne o diagnóze: nepsat „Máte OCD?“ (pravidla Mety o osobních vlastnostech). Žádné sliby úlevy, jen dospělí 18+. Konec videa 2 ukazuje spojení (telefon), ne vyléčení.
- Nová videa v Metě jen v NOVÉ kampani (viz `seo/meta-reklamy-navrh-2026-12.md`).

Soubory `video1-zamkli-jste-reklama.png` a `video2-0307-reklama.png` jsou stejné obrázky s titulkem a logem jako samostatná statická reklama, do Flow nepatří. Generuje je `node tools/flow-keyframes.mjs`.

Text reklamy k videím (neutrální, k odsouhlasení): „Vtíravé myšlenky, rituály, ujišťování. Promluvte si s mentorem, který OCD zná z vlastní zkušenosti. Úvodní 15minutová konzultace je zdarma a k ničemu vás nezavazuje. Není to terapie ani zdravotní služba.“ Nadpis: „Online sezení s mentorem. Úvodní konzultace zdarma.“
