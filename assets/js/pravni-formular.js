// Formuláře „Než si rezervujete setkání“ a „Odstoupit od smlouvy“. Všechny texty jsou v HTML stránky (překládají se s ní).
// Údaje se odesílají jen na /api/… (POST, JSON) a nikam se v prohlížeči neukládají.
(function () {
  'use strict';

  var form = document.querySelector('form.pravni-form');
  if (!form) return;

  var zacatek = Date.now();
  var chyby = form.querySelector('.form-chyby');
  var stav = form.querySelector('.form-stav');
  var tlacitko = form.querySelector('button[type="submit"]');
  var hotovo = document.querySelector('.form-hotovo');
  var jenPlacene = form.querySelector('[data-jen-placene]');
  var volby = form.querySelectorAll('input[name="sluzba"]');

  function zvolena() { return form.querySelector('input[name="sluzba"]:checked'); }

  // Žádost o zahájení před uplynutím 14 dnů se týká jen placené služby.
  function obnovPlacene() {
    if (!jenPlacene) return;
    var v = zvolena();
    var placena = !!v && v.getAttribute('data-placena') === 'ano';
    jenPlacene.hidden = !placena;
    var box = jenPlacene.querySelector('input');
    box.required = placena;
    if (!placena) box.checked = false;
  }

  var zAdresy = new URLSearchParams(window.location.search).get('sluzba');
  for (var i = 0; i < volby.length; i++) {
    if (volby[i].value === zAdresy) volby[i].checked = true;
    volby[i].addEventListener('change', obnovPlacene);
  }
  obnovPlacene();

  function ukazChybu(kod) {
    var vsechny = chyby.querySelectorAll('[data-chyba]');
    for (var j = 0; j < vsechny.length; j++) vsechny[j].hidden = vsechny[j].getAttribute('data-chyba') !== kod;
    chyby.hidden = false;
    chyby.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    chyby.hidden = true;
    if (!form.checkValidity()) { ukazChybu('vyplnte'); return; }

    var data = { jazyk: document.documentElement.lang, doba: Date.now() - zacatek };
    var prvky = form.querySelectorAll('input');
    var souhlasy = [];
    for (var k = 0; k < prvky.length; k++) {
      var x = prvky[k];
      if (x.type === 'checkbox') { if (x.checked) souhlasy.push(x.name.replace(/^s-/, '')); }
      else if (x.type === 'radio') { if (x.checked) data[x.name] = x.value; }
      else data[x.name] = x.value;
    }
    data.souhlasy = souhlasy;

    tlacitko.disabled = true;
    stav.hidden = false;
    fetch(form.getAttribute('data-api'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { stav: r.status, telo: j }; }); })
      .then(function (o) {
        if (!o.telo.ok) { ukazChybu(o.stav === 429 ? 'limit' : o.stav === 400 ? 'vyplnte' : 'odeslani'); return; }
        hotovo.querySelector('[data-cislo]').textContent = o.telo.cislo;
        var dal = hotovo.querySelector('[data-dal]');
        if (dal && o.telo.adresa) dal.href = o.telo.adresa;
        form.hidden = true;
        hotovo.hidden = false;
        hotovo.focus();
      })
      .catch(function () { ukazChybu('odeslani'); })
      .then(function () { tlacitko.disabled = false; stav.hidden = true; });
  });
}());
