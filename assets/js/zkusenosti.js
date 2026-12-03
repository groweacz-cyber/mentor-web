// Carousel zkušeností na úvodní stránce: karty se samy posouvají zprava doleva a točí se dokola (smyčka).
// Smyčka: za originály jsou skryté kopie karet; po dojetí na kopii se bez viditelného skoku vrátíme na originál.
// Pauza při najetí myší, doteku, zaostření (klávesnice), otevřené kartě a mimo viditelnou část stránky; tlačítko Zastavit/Pustit, šipky.
// Bez posouvání při „omezit pohyb“ v systému a v klidném režimu (html.calm). Bez skriptu jde track posouvat ručně.
(function () {
  'use strict';
  var root = document.querySelector('.zk-carousel');
  if (!root) return;
  var track = root.querySelector('.zk-track');
  var cards = Array.prototype.slice.call(track.querySelectorAll('.zk-card'));
  var prev = root.querySelector('.zk-prev');
  var next = root.querySelector('.zk-next');
  var pauseBtn = root.querySelector('.zk-pause');
  var N = cards.length;
  if (N < 2) { root.classList.add('zk-single'); return; }

  // Kopie karet pro smyčku: pro čtečky a klávesnici neexistují (aria-hidden + inert).
  cards.forEach(function (c) {
    var k = c.cloneNode(true);
    k.classList.add('zk-clone');
    k.setAttribute('aria-hidden', 'true');
    k.setAttribute('inert', '');
    track.appendChild(k);
  });
  var all = Array.prototype.slice.call(track.querySelectorAll('.zk-card'));

  var INTERVAL = 4500;
  var userPaused = false;
  var hover = false;
  var focusIn = false;
  var touching = false;
  var visible = true;
  var timer = null;
  var settle = null;

  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function motionOff() {
    return (reduce && reduce.matches) || document.documentElement.classList.contains('calm');
  }
  function behavior() { return motionOff() ? 'auto' : 'smooth'; }

  function setWidth() { return all[N].offsetLeft - all[0].offsetLeft; }
  function jump(left) {
    track.style.scrollSnapType = 'none';
    track.scrollLeft = left;
    // vrátit zachytávání až po překreslení, jinak by prohlížeč „přichytil“ k jiné kartě
    window.requestAnimationFrame(function () { track.style.scrollSnapType = ''; });
  }
  // Jsme na kopii (nebo za začátkem kopií)? Přeskočit na stejnou kartu mezi originály.
  function normalise() {
    var w = setWidth();
    if (w > 0 && track.scrollLeft >= w - 2) jump(track.scrollLeft - w);
  }
  function afterScroll() {
    if (settle) window.clearTimeout(settle);
    settle = window.setTimeout(normalise, 160);
  }
  track.addEventListener('scroll', afterScroll, { passive: true });

  function index() {
    var x = track.scrollLeft;
    var best = 0;
    var bestD = Infinity;
    for (var i = 0; i < all.length; i++) {
      var d = Math.abs(all[i].offsetLeft - track.offsetLeft - x);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }
  function goTo(i) {
    track.scrollTo({ left: all[i].offsetLeft - track.offsetLeft, behavior: behavior() });
  }
  function step(dir) {
    normalise();
    var i = index();
    if (dir > 0) goTo(i + 1 < all.length ? i + 1 : 0);
    else {
      if (i === 0) { jump(setWidth()); i = N; }
      goTo(i - 1);
    }
  }

  function running() {
    return !userPaused && !hover && !focusIn && !touching && visible && !motionOff() &&
      document.visibilityState === 'visible' && !root.querySelector('details[open]');
  }
  function tick() { if (running()) step(1); }
  function start() { if (!timer) timer = window.setInterval(tick, INTERVAL); }
  function restart() { if (timer) { window.clearInterval(timer); timer = null; } start(); }

  function showState() {
    var paused = userPaused || motionOff();
    root.classList.toggle('zk-paused', paused);
    if (pauseBtn) pauseBtn.hidden = motionOff();
  }

  if (pauseBtn) pauseBtn.addEventListener('click', function () { userPaused = !userPaused; showState(); restart(); });
  if (prev) prev.addEventListener('click', function () { step(-1); restart(); });
  if (next) next.addEventListener('click', function () { step(1); restart(); });

  root.addEventListener('mouseenter', function () { hover = true; });
  root.addEventListener('mouseleave', function () { hover = false; restart(); });
  root.addEventListener('focusin', function () { focusIn = true; });
  root.addEventListener('focusout', function () { focusIn = false; restart(); });
  track.addEventListener('touchstart', function () { touching = true; }, { passive: true });
  track.addEventListener('touchend', function () { touching = false; restart(); }, { passive: true });
  track.addEventListener('touchcancel', function () { touching = false; }, { passive: true });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); restart(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); restart(); }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.3 }).observe(root);
  }
  if (reduce && reduce.addEventListener) reduce.addEventListener('change', showState);
  new MutationObserver(showState).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  showState();
  start();
})();
