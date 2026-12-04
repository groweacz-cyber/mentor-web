# Dvě videa pro Google Flow (8 s, 9:16) + úvodní obrázky

Stav: 2026-12-04, návrh k odsouhlasení, nic není v Metě ani ve Flow nahrané.
Obrázky vyrábí `node tools/flow-keyframes.mjs` (kreslené v barvách webu, ne vygenerované umělou inteligencí). Do Flow jde vždy soubor „start“ (bez textu). Soubor „reklama“ je stejný obrázek s titulkem a logem a dá se použít jako statická reklama.

Jak ve Flow: režim „Frames to Video“ (obrázek na video), nahrát soubor `…-start.png` jako první políčko, vložit prompt, poměr 9:16, délka 8 s, model Veo, zvolit 2–4 varianty a vybrat nejlepší. Titulky se přidávají až při střihu (Flow text v obraze kazí).

## Video 1: „Zamkli jste to.“ (kontrolování)

Obrázek: `video1-zamkli-jste-start.png` (verze s textem: `video1-zamkli-jste-reklama.png`)

Prompt pro Flow:

```
Animate this exact image as an 8-second vertical (9:16) video. Keep it a flat 2D vector illustration exactly like the first frame: same woman, same orange door, doormat, plant, framed rainbow picture, cream wall and colour palette. No photorealism, no 3D, no style change, no new characters or objects. Camera: static, with a very slow, smooth push-in toward the door over the whole clip.

0.0-2.0 s: The woman presses the door handle down and lets it spring back, checking the lock; the keys in her other hand swing slightly and jingle. Her worried face stays the same. The thought bubble gently pulses once: the open padlock snaps shut, then pops open again and the red question mark wobbles.
2.0-4.0 s: She lets go, steps back off the mat and half turns away as if leaving. Her shoulders drop, she freezes mid-step and glances back at the door. The padlock in the bubble stays open, the question mark grows slightly.
4.0-6.0 s: She walks back to the door and checks the handle again, quicker this time; the padlock icon snaps shut and open again, faster.
6.0-8.0 s: She ends in the same pose as the first frame, hand on the handle, a long tired exhale, the keys still swinging, so the clip loops seamlessly. Soft warm hallway light stays constant.

Audio: quiet hallway room tone, three soft door-handle clicks, jingling keys, soft footsteps. No speech, no music.
Avoid: any new text, letters, numbers, captions, logos, watermarks, morphing or distorted faces and hands, extra people, scary or dramatic mood, camera shake, fast cuts.
```

Titulky při střihu (nahoře je v obrázku volné místo, mimo horních a dolních ~15 % kvůli rozhraní Reels):
- 0–2,5 s: „Zamkli jste to.“
- 2,5–6 s: „A už zase jdete zpátky zkontrolovat?“
- 6–8 s: logo OCD mentor + „Úvodní konzultace zdarma“ + ocdmentor.cz + „Peer podpora, není to terapie.“

## Video 2: „Je 3:07 ráno.“ (vtíravé myšlenky)

Obrázek: `video2-0307-start.png` (verze s textem: `video2-0307-reklama.png`)

Prompt pro Flow:

```
Animate this exact image as an 8-second vertical (9:16) video. Keep it a flat 2D vector illustration exactly like the first frame: same man in cream pyjamas sitting up in bed, blue blanket, brown headboard, window with moon, stars and purple curtains, bedside clock showing 3:07, dark phone, and the dark thought cloud with a tangled scribble of purple, blue and red lines. No photorealism, no 3D, no style change, no new characters. Camera: static, with a very slow, smooth push-in toward the man over the whole clip. Night mood: deep navy room, cool moonlight.

0.0-2.0 s: He breathes slowly with his hand pressed to his forehead. The tangled scribble inside the thought cloud keeps looping and tightening, the lines slowly rotating; the red loop pulses. Stars twinkle faintly. The clock keeps showing 3:07 and glows steadily.
2.0-4.0 s: He rubs his eyes, exhales, shifts his weight; the thought cloud swells slightly and the scribble speeds up for a moment.
4.0-6.0 s: He lowers his hand and looks toward the bedside table. The phone screen lights up with a soft warm yellow glow (blank glow, no readable notification), lighting the side of his face.
6.0-8.0 s: His shoulders loosen slightly. The thought cloud shrinks a little and the scribble slows into calmer, rounder loops (it does not disappear). A faint warm glow edges the curtains. Hold on his face in the warm phone light.

Audio: very quiet night room tone, slow breathing, a soft phone glow hum at 4 s. No speech, no music.
Avoid: any new text, letters or notification wording, changing the clock digits, morphing or distorted faces and hands, extra people, horror or scary mood, camera shake, fast cuts.
```

Titulky při střihu:
- 0–2,5 s: „Je 3:07 ráno.“
- 2,5–6 s: „A ta samá myšlenka se vrací po sté.“
- 6–8 s: logo OCD mentor + „Promluvte si s mentorem, který OCD zná.“ + „Úvodní konzultace zdarma“ + ocdmentor.cz

## Text reklamy k videím (neutrální, k odsouhlasení)

Hlavní text: „Vtíravé myšlenky, rituály, ujišťování. Promluvte si s mentorem, který OCD zná z vlastní zkušenosti. Úvodní 15minutová konzultace je zdarma a k ničemu vás nezavazuje. Není to terapie ani zdravotní služba.“
Nadpis: „Online sezení s mentorem. Úvodní konzultace zdarma.“ Tlačítko: Rezervovat (nebo Poslat zprávu v Messenger kampani).

## Rizika a pravidla

- Titulky mluví o situaci („Zamkli jste to“, „3:07 ráno“), ne o diagnóze. Nepsat „Máte OCD?“ ani „Trápí vás OCD?“ do obrazu, titulků ani nadpisu (pravidla Mety o osobních vlastnostech). Bezpečnější bezosobní varianty titulků: „Zamčeno. A už zase zpátky?“ a „3:07 ráno. Ta samá myšlenka po sté.“
- Poslední záběr videa 2 ukazuje spojení (telefon), ne vyléčení. Pokud ti přijde, že zmenšený mrak slibuje úlevu, ustřihni video na 6 s.
- Žádné sliby výsledku, jen dospělí 18+, vypnout AI vylepšení obrázku a textu v Metě, nová videa vždy v NOVÉ kampani (viz `seo/meta-reklamy-navrh-2026-12.md`).
