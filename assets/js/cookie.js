// Lišta cookies a Meta Pixel. Pixel se načte teprve po souhlasu; bez něj se nestahuje žádný skript Mety.
// Volba se ukládá jen v prohlížeči (localStorage), platí 12 měsíců.
// Tady se načítá i měření návštěvnosti (Vercel Web Analytics, bez cookies).
// Vlastní zařízení provozovatele lze z měření vyřadit adresou ?nemerit=1 (zpět ?nemerit=0).
(function () {
  'use strict';
  var KLIC = 'ocdmentor-cookies';
  var PIXEL_ID = '1121273126977507';
  var PLATNOST = 365 * 24 * 3600 * 1000;
  var KLIC_NEMERIT = 'ocdmentor-nemerit';

  var parametr = (/[?&]nemerit=([01])(?:&|$)/.exec(location.search) || [])[1];
  var neMerit = false;
  try {
    if (parametr === '1') localStorage.setItem(KLIC_NEMERIT, '1');
    if (parametr === '0') localStorage.removeItem(KLIC_NEMERIT);
    neMerit = localStorage.getItem(KLIC_NEMERIT) === '1';
  } catch (e) { /* bez úložiště se vyřazení neuloží */ }

  if (!neMerit) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    merChovani();
    var a = document.createElement('script');
    a.defer = true;
    a.src = '/_vercel/insights/script.js';
    document.head.appendChild(a);
  }
  if (parametr) {
    var hlaska = document.createElement('p');
    hlaska.setAttribute('role', 'status');
    hlaska.style.cssText = 'position:fixed;z-index:80;left:50%;transform:translateX(-50%);top:40%;margin:0;padding:1rem 1.4rem;border-radius:14px;background:#1b2a41;color:#fff;font-weight:700;box-shadow:0 12px 30px rgba(0,0,0,.35)';
    hlaska.textContent = neMerit ? 'OCD mentor – analytics: OFF ✔' : 'OCD mentor – analytics: ON';
    document.body.appendChild(hlaska);
    window.setTimeout(function () { hlaska.remove(); }, 6000);
  }

  // Kliknutí na rezervaci a kontakt a čtení úvodní stránky se počítají jako „virtuální zobrazení“ /mereni/…
  // ve stejném měření bez cookies (vlastní události Vercel nabízí jen v placeném tarifu). Metě se z toho nic neposílá.
  function merChovani() {
    var hotovo = {};
    function zapocti(nazev) {
      if (hotovo[nazev]) return;
      hotovo[nazev] = true;
      var cesta = '/mereni/' + nazev;
      window.va('pageview', { path: cesta, route: cesta });
    }
    // Na window v zachytávací fázi: rezervace-souhlas.js na document další posluchače zastavuje.
    window.addEventListener('click', function (e) {
      var cil = e.target;
      if (!cil || !cil.closest) return;
      var rsv = cil.closest('.reservanto-button');
      var odkaz = cil.closest('a[href]');
      var href = odkaz ? odkaz.getAttribute('href') : '';
      if (rsv) zapocti(rsv.closest('.rsv-zdarma') ? 'klik-konzultace-zdarma' : 'klik-placene-sezeni');
      else if (cil.closest('#rsv-confirm')) zapocti('souhlasy-potvrzeny');
      else if (/^mailto:/.test(href)) zapocti('klik-email');
      else if (/^tel:/.test(href)) zapocti('klik-telefon');
      else if (/^https:\/\/wa\.me\//.test(href)) zapocti('klik-whatsapp');
    }, true);

    if (!/^\/(en|sk)?\/?$/.test(location.pathname)) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY <= 0) return;
      var dole = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (dole >= 0.5) zapocti('uvod-polovina');
      if (dole >= 0.9) zapocti('uvod-konec');
    }, { passive: true });
    var vterin = 0;
    var casovac = window.setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      vterin += 1;
      if (vterin === 10) zapocti('uvod-10s');
      if (vterin >= 30) { zapocti('uvod-30s'); window.clearInterval(casovac); }
    }, 1000);
  }

  function precti() {
    try {
      var v = JSON.parse(localStorage.getItem(KLIC));
      if (v && v.v === 1 && typeof v.marketing === 'boolean' && Date.now() - v.t < PLATNOST) return v;
    } catch (e) { /* bez úložiště se zeptáme znovu */ }
    return null;
  }
  function zapis(marketing) {
    try { localStorage.setItem(KLIC, JSON.stringify({ v: 1, marketing: marketing, t: Date.now() })); } catch (e) { /* ignorováno */ }
  }

  function smazCookiesMety() {
    var hostitel = location.hostname;
    var casti = hostitel.split('.');
    var domeny = ['', hostitel];
    if (casti.length > 2) domeny.push(casti.slice(-2).join('.'));
    ['_fbp', '_fbc'].forEach(function (jmeno) {
      domeny.forEach(function (d) {
        document.cookie = jmeno + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function nactiPixel() {
    if (neMerit) return;
    if (window.fbq) { window.fbq('consent', 'grant'); return; }
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    n('init', PIXEL_ID);
    n('track', 'PageView');
  }

  function odvolej() {
    if (window.fbq) window.fbq('consent', 'revoke');
    smazCookiesMety();
  }

  var lista = document.getElementById('cookie-banner');
  var ano = document.getElementById('cookie-accept');
  var ne = document.getElementById('cookie-reject');
  var nastaveni = document.getElementById('cookie-settings');

  function zobraz(zaostrit) {
    if (!lista) return;
    lista.hidden = false;
    if (zaostrit && ano) ano.focus({ preventScroll: true });
  }
  function skryj() {
    if (lista) lista.hidden = true;
  }

  var volba = precti();
  if (volba && volba.marketing) nactiPixel();
  if (!volba) zobraz(false);

  if (ano) ano.addEventListener('click', function () { zapis(true); nactiPixel(); skryj(); if (nastaveni) nastaveni.focus({ preventScroll: true }); });
  if (ne) ne.addEventListener('click', function () { zapis(false); odvolej(); skryj(); if (nastaveni) nastaveni.focus({ preventScroll: true }); });
  if (nastaveni) nastaveni.addEventListener('click', function () { zobraz(true); });
  if (lista) lista.addEventListener('keydown', function (e) { if (e.key === 'Escape' && precti()) skryj(); });
})();
