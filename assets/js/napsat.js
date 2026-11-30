// Tlačítka „Napsat zprávu“ na počítači. Odkaz mailto: tam bez nastaveného poštovního programu neudělá vůbec nic,
// proto se místo toho otevře okénko: adresa ke zkopírování, Gmail, Outlook nebo poštovní program.
// Na telefonu (dotykové ovládání) zůstává obyčejný odkaz, který otevře poštovní aplikaci. Bez JavaScriptu taky.
(function () {
  'use strict';

  var modal = document.getElementById('mail-modal');
  if (!modal || typeof modal.showModal !== 'function' || !window.matchMedia('(pointer: fine)').matches) return;

  var address = document.getElementById('mail-address');
  var copy = document.getElementById('mail-copy');
  var copied = document.getElementById('mail-copied');
  var gmail = document.getElementById('mail-gmail');
  var outlook = document.getElementById('mail-outlook');
  var app = document.getElementById('mail-app');
  var close = document.getElementById('mail-close');

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
    if (!link || modal.contains(link)) return;
    var href = link.getAttribute('href');
    var parts = href.slice('mailto:'.length).split('?');
    var query = new URLSearchParams(parts[1] || '');
    // Odkazy s předvyplněným textem a cizí adresy se neupravují: text zprávy do adresy webové pošty nepatří.
    if (parts[0] !== address.textContent.trim() || query.has('body')) return;
    e.preventDefault();
    var to = encodeURIComponent(parts[0]);
    var subject = encodeURIComponent(query.get('subject') || '');
    gmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + subject;
    outlook.href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + to + '&subject=' + subject;
    app.href = href;
    copied.hidden = true;
    modal.showModal();
  });

  function selectAddress() {
    var range = document.createRange();
    range.selectNodeContents(address);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try { if (document.execCommand('copy')) copied.hidden = false; } catch (e) { /* adresa zůstane označená */ }
  }

  copy.addEventListener('click', function () {
    if (!navigator.clipboard || !navigator.clipboard.writeText) { selectAddress(); return; }
    navigator.clipboard.writeText(address.textContent.trim()).then(function () { copied.hidden = false; }, selectAddress);
  });

  close.addEventListener('click', function () { modal.close(); });
  // klik vedle okénka ho zavře
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
})();
