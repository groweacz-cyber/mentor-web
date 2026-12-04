// Úvodní políčka (key-frames) 1080×1920 pro videa v Google Flow ve stylu webu OCD mentor.
// Spuštění: `node tools/flow-keyframes.mjs` → seo/flow-videa/*.png. Vykresluje se v Edge/Chrome, který na počítači už je (bez balíčků).
// Každé video má dvě verze: „start“ (bez textu, vkládá se do Flow) a „reklama“ (stejný obrázek s titulkem a logem pro statickou reklamu).
import { writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, copyFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'seo/flow-videa');
mkdirSync(OUT, { recursive: true });
const FONTS = pathToFileURL(join(ROOT, 'assets/fonts')).href;
const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const browser = BROWSERS.find((b) => existsSync(b));
if (!browser) { console.error('Nenalezen Edge ani Chrome.'); process.exit(1); }

const LAT = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const EXT = 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF';
const face = (fam, file, w, ur) => `@font-face{font-family:"${fam}";font-style:normal;font-weight:${w};src:url(${FONTS}/${file}.woff2) format("woff2");unicode-range:${ur}}`;
const FONT_CSS = [
  face('Fraunces', 'fraunces-latin-ext', '600 800', EXT), face('Fraunces', 'fraunces-latin', '600 800', LAT),
  face('Nunito Sans', 'nunito-sans-latin-ext', '400 800', EXT), face('Nunito Sans', 'nunito-sans-latin', '400 800', LAT),
].join('\n');

// Barvy z assets/css/style.css
const C = { bg: '#fbf7ef', surface: '#fffefb', ink: '#1b2a41', soft: '#46566d', line: '#e7dfcf', sun: '#ffc83d', sun2: '#ffb02e',
  r: '#ef5b5b', o: '#f5923e', y: '#fcc934', g: '#5bbf8a', b: '#4aa3df', i: '#5b6fd6', v: '#9a6fd0', teal: '#2f7f8c', btn: '#1f6b46' };

const rays = (n = 8, a = -10, b = -14) => Array.from({ length: n }, (_, k) => `<line y1="${a}" y2="${b}" transform="rotate(${k * (360 / n)})"/>`).join('');
const sunLogo = (px) => `<svg viewBox="-16 -16 32 32" width="${px}" height="${px}"><g stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round">${rays()}</g><circle r="6.5" fill="#ffc83d" stroke="#f59e0b" stroke-width="1.5"/></svg>`;
const rainbowBar = `linear-gradient(90deg,${C.r},${C.o},${C.y},${C.g},${C.b},${C.i},${C.v})`;

// ---------- Scéna A: „Zamkli jste to. A už zase jdete zpátky?“ (ženská postava u dveří, kontrolování) ----------
const sceneA = () => `
<svg class="scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
<defs>
  <linearGradient id="wallA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f0de"/><stop offset="1" stop-color="#fbf7ef"/></linearGradient>
  <radialGradient id="glowA" cx=".9" cy=".1" r=".75"><stop offset="0" stop-color="#fff1c6" stop-opacity=".95"/><stop offset="1" stop-color="#fff1c6" stop-opacity="0"/></radialGradient>
  <linearGradient id="floorA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d8ba"/><stop offset="1" stop-color="#d5c29b"/></linearGradient>
  <linearGradient id="doorA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ee9f45"/><stop offset="1" stop-color="#f4b562"/></linearGradient>
  <filter id="blurA" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>
</defs>
<rect width="1080" height="1920" fill="url(#wallA)"/>
<rect width="1080" height="1920" fill="url(#glowA)"/>
<!-- dolní obklad stěny -->
<rect y="1130" width="1080" height="350" fill="#e6efdd"/>
<rect y="1122" width="1080" height="16" fill="#fffefb"/>
<g stroke="#d6e4cb" stroke-width="3"><path d="M120 1138V1470M300 1138V1470M780 1138V1470M960 1138V1470"/></g>
<!-- rámeček s duhou a sluncem na zdi -->
<g transform="translate(70 640)">
  <rect width="170" height="210" rx="14" fill="#fffefb" stroke="#d8c7a0" stroke-width="10"/>
  <rect x="14" y="14" width="142" height="182" rx="6" fill="#d8ecfa"/>
  <g fill="none" stroke-width="10"><path d="M26 150a59 59 0 0 1 118 0" stroke="${C.r}"/><path d="M38 150a47 47 0 0 1 94 0" stroke="${C.y}"/><path d="M50 150a35 35 0 0 1 70 0" stroke="${C.b}"/></g>
  <rect x="14" y="150" width="142" height="46" fill="#9fd3a8"/>
  <circle cx="126" cy="52" r="16" fill="${C.sun}"/>
</g>
<!-- podlaha -->
<rect y="1470" width="1080" height="450" fill="url(#floorA)"/>
<rect y="1462" width="1080" height="14" fill="#fffefb"/>
<g stroke="#cdb98e" stroke-width="3" opacity=".6"><path d="M0 1580H1080M0 1700H1080M0 1830H1080M180 1480V1920M540 1480V1920M900 1480V1920"/></g>
<!-- dveře -->
<rect x="288" y="418" width="504" height="1052" rx="10" fill="#d8c7a0"/>
<rect x="312" y="444" width="456" height="1026" fill="url(#doorA)"/>
<g fill="#f6bf72" stroke="#e08c32" stroke-width="5">
  <rect x="350" y="486" width="170" height="270" rx="8"/><rect x="560" y="486" width="170" height="270" rx="8"/>
  <rect x="350" y="800" width="170" height="270" rx="8"/><rect x="560" y="800" width="170" height="270" rx="8"/>
  <rect x="350" y="1114" width="380" height="300" rx="8"/>
</g>
<!-- zámek a klika -->
<circle cx="724" cy="940" r="30" fill="#ffc83d" stroke="#e9a21f" stroke-width="5"/><rect x="718" y="926" width="12" height="30" rx="5" fill="#1b2a41"/>
<rect x="696" y="1004" width="58" height="124" rx="29" fill="#ffd45e" stroke="#e9a21f" stroke-width="5"/>
<rect x="628" y="1048" width="116" height="26" rx="13" fill="#ffc83d" stroke="#e9a21f" stroke-width="5"/>
<!-- rohožka -->
<path d="M330 1492H760L810 1572H280Z" fill="${C.ink}"/>
<path d="M348 1506H742L772 1556H318Z" fill="none" stroke="${C.sun}" stroke-width="7"/>
<path d="M366 1520H724L746 1544H344Z" fill="none" stroke="${C.b}" stroke-width="7"/>
<!-- květina vpravo -->
<g transform="translate(880 1480)">
  <path d="M-70 -170C-120 -250 -90 -330 -34 -360C-30 -290 -44 -240 -52 -170Z" fill="#5bbf8a"/>
  <path d="M0 -170C-20 -290 20 -380 80 -420C100 -320 70 -240 30 -170Z" fill="#3fa675"/>
  <path d="M60 -170C90 -240 150 -280 200 -270C190 -210 130 -170 90 -166Z" fill="#6fcf9d"/>
  <path d="M-80 -190H110L88 0H-58Z" fill="#d97a54"/><rect x="-92" y="-214" width="214" height="36" rx="12" fill="#e58d68"/>
</g>
<!-- stín pod postavou -->
<ellipse cx="530" cy="1530" rx="190" ry="26" fill="#1b2a41" opacity=".18" filter="url(#blurA)"/>

<!-- taška na zádech (za tělem) -->
<g>
  <path d="M376 1140L360 1290Q360 1308 378 1308H452Q470 1308 470 1290L462 1140Z" fill="${C.sun}"/>
  <path d="M392 1140Q410 1070 440 1140" fill="none" stroke="#e9a21f" stroke-width="12" stroke-linecap="round"/>
  <rect x="376" y="1240" width="86" height="12" fill="#e9a21f" opacity=".5"/>
</g>

<!-- nohy -->
<path d="M424 1190H512L498 1466H420Z" fill="#22344f"/>
<path d="M490 1190H580L574 1466H494Z" fill="#2c4366"/>
<!-- boty -->
<path d="M416 1454H500V1480Q530 1486 540 1498Q540 1506 530 1506H408Q400 1506 404 1494Z" fill="#efe7d6"/><rect x="400" y="1494" width="140" height="14" rx="7" fill="#d9cfb8"/>
<path d="M486 1446H574V1470Q576 1484 612 1488Q648 1494 650 1508Q650 1516 640 1516H486Q478 1516 480 1504Z" fill="#fffefb"/><path d="M600 1486Q640 1490 646 1506H610Z" fill="#f1e9d6"/><rect x="478" y="1500" width="174" height="18" rx="9" fill="#e2d8c0"/>
<!-- tělo: svetr -->
<path d="M420 892Q420 858 466 856H548Q590 860 592 900L598 1130Q600 1190 566 1212H448Q420 1196 422 1130Z" fill="${C.teal}"/>
<path d="M552 900L560 1196" stroke="#276a75" stroke-width="5" fill="none"/>
<path d="M562 900H586L590 1126Q592 1186 566 1204L562 1204Z" fill="#fbf7ef"/>
<circle cx="556" cy="1010" r="7" fill="#1b2a41" opacity=".55"/><circle cx="556" cy="1070" r="7" fill="#1b2a41" opacity=".55"/><circle cx="556" cy="1130" r="7" fill="#1b2a41" opacity=".55"/>
<!-- popruh tašky přes tělo -->
<path d="M452 866L424 1166" stroke="#e9a21f" stroke-width="16" stroke-linecap="round" fill="none"/>
<!-- krk a hlava -->
<rect x="490" y="820" width="46" height="62" rx="18" fill="#e8b088"/>
<circle cx="512" cy="738" r="94" fill="#6f4025"/>
<circle cx="440" cy="640" r="52" fill="#6f4025"/><circle cx="428" cy="626" r="16" fill="#8a5434" opacity=".7"/>
<circle cx="528" cy="752" r="82" fill="#f2c39d"/>
<path d="M452 722Q470 650 560 654Q614 662 612 716Q560 692 510 704Q474 712 452 742Z" fill="#6f4025"/>
<circle cx="486" cy="766" r="15" fill="#e8b088"/>
<circle cx="612" cy="764" r="14" fill="#f2c39d"/>
<ellipse cx="574" cy="746" rx="7.5" ry="10" fill="${C.ink}"/><circle cx="577" cy="742" r="2.6" fill="#fff"/>
<path d="M556 719Q572 704 590 711" stroke="#6f4025" stroke-width="5.5" stroke-linecap="round" fill="none"/>
<circle cx="560" cy="786" r="16" fill="#f09a86" opacity=".45"/>
<path d="M572 806Q588 794 606 806" stroke="#9b5b44" stroke-width="5.5" stroke-linecap="round" fill="none"/>
<!-- zadní ruka s klíči -->
<path d="M452 904Q420 1010 430 1104" stroke="#2a7480" stroke-width="58" stroke-linecap="round" fill="none"/>
<circle cx="430" cy="1132" r="31" fill="#f2c39d"/>
<circle cx="424" cy="1186" r="19" fill="none" stroke="${C.sun}" stroke-width="7"/>
<g stroke="#c9d3de" stroke-width="7" stroke-linecap="round"><path d="M414 1204L396 1262M430 1204L440 1264"/></g>
<g fill="#c9d3de"><rect x="384" y="1258" width="28" height="12" rx="4" transform="rotate(-16 398 1264)"/><rect x="430" y="1260" width="28" height="12" rx="4" transform="rotate(8 444 1266)"/></g>
<!-- přední ruka na klice -->
<path d="M540 912Q600 996 654 1050" stroke="#35909d" stroke-width="58" stroke-linecap="round" fill="none"/>
<circle cx="672" cy="1062" r="33" fill="#f2c39d"/>
<path d="M662 1052Q682 1040 700 1054" stroke="#e8b088" stroke-width="5" fill="none" stroke-linecap="round"/>

<!-- bublina s myšlenkou -->
<g filter="drop-shadow(0 10px 18px rgba(27,42,65,.18))">
  <circle cx="650" cy="690" r="17" fill="#fffefb" stroke="${C.line}" stroke-width="4"/>
  <circle cx="686" cy="650" r="26" fill="#fffefb" stroke="${C.line}" stroke-width="4"/>
  <g fill="#fffefb" stroke="${C.line}" stroke-width="4">
    <ellipse cx="780" cy="560" rx="190" ry="110"/><circle cx="650" cy="574" r="66"/><circle cx="880" cy="500" r="64"/><circle cx="900" cy="610" r="62"/>
  </g>
  <ellipse cx="780" cy="560" rx="190" ry="110" fill="#fffefb"/><circle cx="650" cy="574" r="62" fill="#fffefb"/><circle cx="880" cy="500" r="60" fill="#fffefb"/><circle cx="900" cy="610" r="58" fill="#fffefb"/>
</g>
<!-- otevřený zámek a otazník -->
<g transform="translate(672 520)">
  <path d="M14 38V14A22 22 0 0 1 58 14V0" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
  <rect x="0" y="38" width="84" height="66" rx="14" fill="${C.ink}"/>
  <circle cx="42" cy="66" r="9" fill="${C.sun}"/><rect x="38" y="68" width="8" height="22" rx="3" fill="${C.sun}"/>
</g>
<text x="820" y="620" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="150" fill="${C.r}">?</text>
</svg>`;

// ---------- Scéna B: „Je 3:07 ráno. Ta samá myšlenka po sté.“ (muž v posteli v noci, vtíravé myšlenky) ----------
const sceneB = () => `
<svg class="scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
<defs>
  <linearGradient id="wallB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141f37"/><stop offset=".7" stop-color="#1f3156"/><stop offset="1" stop-color="#1b2a4a"/></linearGradient>
  <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2e63"/><stop offset="1" stop-color="#34528f"/></linearGradient>
  <radialGradient id="moonglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd0ff" stop-opacity=".16"/><stop offset="1" stop-color="#bcd0ff" stop-opacity="0"/></linearGradient>
  <mask id="crescent"><rect width="200" height="200" fill="#fff"/><circle cx="118" cy="82" r="62" fill="#000"/></mask>
  <filter id="blurB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
<rect width="1080" height="1920" fill="url(#wallB)"/>
<!-- okno -->
<circle cx="800" cy="650" r="330" fill="url(#moonglow)"/>
<rect x="598" y="420" width="404" height="570" rx="16" fill="#2a3d68"/>
<rect x="622" y="444" width="356" height="522" rx="6" fill="url(#skyB)"/>
<g transform="translate(700 520)"><circle cx="100" cy="100" r="64" fill="#ffe08a" mask="url(#crescent)"/></g>
<g fill="#fbf7ef"><circle cx="672" cy="500" r="4"/><circle cx="930" cy="486" r="3.5"/><circle cx="660" cy="760" r="3"/><circle cx="944" cy="700" r="4"/><circle cx="900" cy="860" r="3"/><circle cx="716" cy="880" r="3.5"/><circle cx="840" cy="500" r="3"/></g>
<g fill="#fbf7ef" opacity=".9"><path d="M900 560l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/><path d="M690 640l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
<path d="M622 880Q700 830 790 880Q860 920 978 870V966H622Z" fill="#274273" opacity=".75"/>
<rect x="796" y="444" width="10" height="522" fill="#2a3d68"/><rect x="622" y="690" width="356" height="10" fill="#2a3d68"/>
<rect x="580" y="976" width="440" height="26" rx="8" fill="#34497a"/>
<!-- záclony -->
<path d="M560 410H660L640 1000H560Z" fill="#4f60c2"/><path d="M590 410L582 1000M624 410L614 1000" stroke="#6b7be0" stroke-width="7" opacity=".7"/>
<path d="M960 410H1060V1000H970Z" fill="#4f60c2"/><path d="M996 410L992 1000M1030 410L1026 1000" stroke="#6b7be0" stroke-width="7" opacity=".7"/>
<!-- měsíční světlo na postel -->
<path d="M622 1002H978L1030 1500H260Z" fill="url(#beam)"/>
<!-- podlaha a rám postele -->
<rect y="1600" width="1080" height="320" fill="#0f1a30"/>
<rect y="1592" width="1080" height="14" fill="#1a2845"/>
<rect x="20" y="1500" width="1030" height="110" rx="14" fill="#5a3f2b"/>
<!-- čelo postele -->
<rect x="30" y="960" width="130" height="650" rx="40" fill="#7b5539"/><rect x="48" y="990" width="94" height="560" rx="30" fill="#8c6444"/>
<!-- noční stolek -->
<rect x="786" y="1370" width="270" height="238" rx="14" fill="#7b5539"/><rect x="806" y="1396" width="230" height="86" rx="10" fill="#8c6444"/><circle cx="921" cy="1439" r="10" fill="${C.sun}"/>
<rect x="778" y="1352" width="286" height="30" rx="10" fill="#946a49"/>
<!-- budík -->
<g transform="translate(-26 0)">
  <rect x="800" y="1240" width="190" height="112" rx="22" fill="#0e1830" stroke="#2c4066" stroke-width="5"/>
  <text x="895" y="1322" text-anchor="middle" font-family="Nunito Sans,Segoe UI,sans-serif" font-weight="800" font-size="80" fill="${C.sun}" filter="url(#blurB)" opacity=".8">3:07</text>
  <text x="895" y="1322" text-anchor="middle" font-family="Nunito Sans,Segoe UI,sans-serif" font-weight="800" font-size="80" fill="#ffd978">3:07</text>
</g>
<!-- telefon (displej zhasnutý) -->
<g transform="rotate(8 1012 1290)"><rect x="984" y="1180" width="62" height="172" rx="12" fill="#0b1326" stroke="#2c4066" stroke-width="5"/><rect x="992" y="1194" width="46" height="142" rx="6" fill="#111c36"/></g>
<!-- polštář -->
<rect x="130" y="1030" width="190" height="270" rx="60" fill="#fbf7ef" transform="rotate(-5 225 1165)"/>
<rect x="150" y="1060" width="150" height="210" rx="50" fill="#f0e8d6" opacity=".6" transform="rotate(-5 225 1165)"/>
<!-- tělo: pyžamo -->
<path d="M262 1010Q262 972 306 970H404Q448 974 450 1016L456 1300H274Z" fill="#f3e7cf"/>
<path d="M356 972V1300" stroke="#e0d2b4" stroke-width="4" opacity=".7"/>
<!-- krk, hlava -->
<rect x="334" y="938" width="52" height="56" rx="20" fill="#e3ab84"/>
<circle cx="360" cy="880" r="86" fill="#5a3520"/>
<circle cx="378" cy="896" r="80" fill="#f2c39d"/>
<path d="M300 870Q312 808 392 808Q452 816 456 872Q420 846 372 850Q330 856 300 892Z" fill="#5a3520"/>
<path d="M376 940Q380 998 440 982Q472 962 462 930Q424 962 388 930Z" fill="#5a3520"/>
<circle cx="326" cy="904" r="15" fill="#e3ab84"/>
<ellipse cx="420" cy="888" rx="8" ry="11" fill="${C.ink}"/><circle cx="423" cy="884" r="3" fill="#fff"/>
<path d="M404 862Q420 848 438 856" stroke="#5a3520" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M448 922Q462 916 474 926" stroke="#9b5b44" stroke-width="5.5" stroke-linecap="round" fill="none"/>
<circle cx="458" cy="900" r="13" fill="#f2c39d"/>
<!-- deka s koleny -->
<path d="M130 1500V1322Q220 1304 300 1304Q350 1304 410 1228Q480 1128 570 1124Q650 1124 700 1232Q760 1370 840 1392Q940 1404 1040 1400V1500Z" fill="#3b4fa3"/>
<path d="M130 1400Q300 1384 420 1330Q540 1280 640 1330Q740 1400 1040 1450" stroke="#5b6fd6" stroke-width="12" fill="none" stroke-linecap="round" opacity=".6"/>
<path d="M440 1230Q500 1150 580 1160" stroke="#5b6fd6" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>
<!-- paže: rameno → loket na kolenou → ruka na čele -->
<path d="M346 1016Q430 1070 506 1108" stroke="#f3e7cf" stroke-width="62" stroke-linecap="round" fill="none"/>
<path d="M512 1104Q488 1000 462 880" stroke="#f3e7cf" stroke-width="58" stroke-linecap="round" fill="none"/>
<circle cx="458" cy="848" r="33" fill="#f2c39d"/>
<path d="M440 838Q458 826 476 836" stroke="#e3ab84" stroke-width="5" fill="none" stroke-linecap="round"/>

<!-- myšlenkový mrak s klubkem -->
<g filter="drop-shadow(0 8px 18px rgba(0,0,0,.35))">
  <circle cx="396" cy="788" r="14" fill="#2b3f6a" stroke="#4f6599" stroke-width="4"/>
  <circle cx="420" cy="752" r="22" fill="#2b3f6a" stroke="#4f6599" stroke-width="4"/>
  <g fill="#2b3f6a" stroke="#4f6599" stroke-width="4"><ellipse cx="400" cy="590" rx="250" ry="150"/><circle cx="214" cy="620" r="82"/><circle cx="590" cy="570" r="86"/><circle cx="560" cy="690" r="78"/><circle cx="290" cy="500" r="70"/></g>
  <g fill="#2b3f6a"><ellipse cx="400" cy="590" rx="248" ry="148"/><circle cx="214" cy="620" r="80"/><circle cx="590" cy="570" r="84"/><circle cx="560" cy="690" r="76"/><circle cx="290" cy="500" r="68"/></g>
</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M250 640C240 520 370 500 385 590C400 690 270 724 285 630C300 540 450 530 470 615C490 700 360 740 372 650C384 570 540 560 556 645C566 700 470 720 478 650" stroke="${C.v}" stroke-width="13"/>
  <path d="M290 560C340 480 460 500 450 590C440 670 330 700 340 620C350 540 480 520 520 600C550 660 450 690 440 640" stroke="${C.i}" stroke-width="10"/>
  <path d="M232 600C260 700 380 720 420 660C470 590 380 520 330 580" stroke="${C.r}" stroke-width="8" opacity=".9"/>
  <path d="M300 690C350 740 470 730 540 700C590 670 570 610 520 620" stroke="${C.b}" stroke-width="8" opacity=".9"/>
</g>
</svg>`;

// ---------- Společný obal stránky + titulky pro verzi „reklama“ ----------
const page = (svg, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
${FONT_CSS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden}
body{position:relative;background:${C.bg};font-family:"Nunito Sans","Segoe UI",system-ui,sans-serif;color:${C.ink}}
svg.scene{position:absolute;left:0;top:0}
.hook{position:absolute;left:72px;right:72px;top:132px}
.hook h1{font-family:"Fraunces",Georgia,serif;font-weight:800;font-size:96px;line-height:1.02;letter-spacing:-.015em}
.hook p{margin-top:22px;font-size:50px;line-height:1.2;font-weight:800}
.mark{background:linear-gradient(transparent 58%,${C.sun} 58%,${C.sun} 92%,transparent 92%);padding:0 4px}
.mark.dark{background:${C.sun};color:${C.ink};padding:2px 14px;border-radius:12px}
.cta{position:absolute;left:72px;right:72px;top:1594px;height:118px;border-radius:59px;background:${C.surface};border:3px solid ${C.line};box-shadow:0 14px 34px rgba(27,42,65,.2);display:flex;align-items:center;justify-content:space-between;padding:0 18px 0 34px}
.brand{display:flex;align-items:center;gap:16px;font-weight:800;font-size:44px;color:${C.ink}}
.chip{background:${C.btn};color:#fff;font-weight:800;font-size:31px;line-height:1;padding:24px 32px;border-radius:44px}
.small{position:absolute;left:72px;right:72px;top:1738px;text-align:center;font-size:29px;font-weight:700}
.bar{position:absolute;left:0;right:0;bottom:0;height:20px;background:${rainbowBar}}
</style></head><body>${svg}${extra}</body></html>`;

const adLayer = ({ h1, sub, theme }) => `
<div class="hook" style="color:${theme === 'dark' ? C.bg : C.ink}"><h1>${h1}</h1><p style="color:${theme === 'dark' ? '#e9eefb' : C.soft}">${sub}</p></div>
<div class="cta"><span class="brand">${sunLogo(58)}OCD mentor</span><span class="chip">Úvodní konzultace zdarma</span></div>
<p class="small" style="color:${theme === 'dark' ? '#d5dcec' : C.soft}">Peer podpora, není to terapie · ocdmentor.cz</p>
<div class="bar"></div>`;

const scenes = {
  'video1-zamkli-jste-start': { svg: sceneA(), extra: '' },
  'video1-zamkli-jste-reklama': { svg: sceneA(), extra: adLayer({ h1: 'Zamkli jste to.', sub: 'A už zase jdete <span class="mark">zpátky zkontrolovat</span>?', theme: 'light' }) },
  'video2-0307-start': { svg: sceneB(), extra: '' },
  'video2-0307-reklama': { svg: sceneB(), extra: adLayer({ h1: 'Je 3:07 ráno.', sub: 'A ta samá myšlenka se vrací <span class="mark dark">po sté</span>.', theme: 'dark' }) },
};

const only = process.argv[2];
const tmp = mkdtempSync(join(tmpdir(), 'ocd-flow-'));
for (const [name, s] of Object.entries(scenes)) {
  if (only && !name.includes(only)) continue;
  const html = join(tmp, `${name}.html`);
  writeFileSync(html, page(s.svg, s.extra), 'utf8');
  const out = join(OUT, `${name}.png`);
  spawnSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1080,1920', `--user-data-dir=${join(tmp, 'profile')}`, `--screenshot=${out}`, pathToFileURL(html).href], { timeout: 90000, stdio: 'ignore' });
  console.log(existsSync(out) ? `OK ${out}` : `Selhalo: ${name}`);
  // Obrázek bez textu se kopíruje pod názvem, který odpovídá číslu promptu (VIDEO-N_prompt.txt).
  const m = /^video(\d)-.*-start$/.exec(name);
  if (m && existsSync(out)) copyFileSync(out, join(OUT, `VIDEO-${m[1]}_obrazek-do-Flow.png`));
}
rmSync(tmp, { recursive: true, force: true });
