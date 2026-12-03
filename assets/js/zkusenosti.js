// Carousel zkušeností na úvodní stránce: karty se samy posouvají zprava doleva.
// Pauza při najetí myší, doteku, zaostření (klávesnice) a mimo viditelnou část stránky; tlačítko Zastavit/Pustit, šipky.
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
  if (cards.length < 2) { root.classList.add('zk-single'); return; }

  var INTERVAL = 9000;
  var userPaused = false;
  var hover = false;
  var focusIn = false;
  var touching = false;
  var visible = true;
  var timer = null;

  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function motionOff() {
    return (reduce && reduce.matches) || document.documentElement.classList.contains('calm');
  }
  function behavior() { return motionOff() ? 'auto' : 'smooth'; }

  function index() {
    var x = track.scrollLeft;
    var best = 0;
    var bestD = Infinity;
    for (var i = 0; i < cards.length; i++) {
      var d = Math.abs(cards[i].offsetLeft - track.offsetLeft - x);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }
  function atEnd() { return track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
  function goTo(i) {
    var c = cards[i];
    track.scrollTo({ left: c.offsetLeft - track.offsetLeft, behavior: behavior() });
  }
  function step(dir) {
    if (dir > 0) { if (atEnd()) goTo(0); else goTo(Math.min(index() + 1, cards.length - 1)); }
    else if (track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth, behavior: behavior() });
    else goTo(Math.max(index() - 1, 0));
  }

  function running() { return !userPaused && !hover && !focusIn && !touching && visible && !motionOff() && document.visibilityState === 'visible'; }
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
