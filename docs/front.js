// The front page's one moving part (README "Muse only: the upload version removed"): the deck of
// sample Psyche Cards. The arrows, a swipe or the arrow keys bring the next card forward; the front card
// opens full screen, where the same steps work. The cards are pictures (media/cards), so without this
// script the front one still shows.
(function () {
  'use strict';
  var deck = document.getElementById('insight-deck');
  if (!deck) return;
  var slots = [].slice.call(deck.querySelectorAll('.insight-preview'));
  var dots = [].slice.call(document.querySelectorAll('#insight-deck-dots i'));
  var count = slots.length;
  var index = 0;

  // As wide as the column allows, up to 320px, the cards either side peeking out beside it.
  function size() {
    var wrap = deck.closest('.insight-deck-wrap');
    var room = wrap && wrap.clientWidth ? wrap.clientWidth : 300;
    var peek = room < 340 ? 18 : 24;
    var width = Math.max(150, Math.min(320, room - 2 * peek + 28));
    deck.style.setProperty('--peek', peek + 'px');
    deck.style.setProperty('--deck-w', Math.round(width) + 'px');
    deck.style.setProperty('--deck-h', Math.round(width * 1920 / 1080) + 'px');
  }

  function arrange() {
    slots.forEach(function (slot, i) {
      var pos = ((i - index) % count + count) % count;
      slot.setAttribute('data-pos', pos === 0 ? '0' : pos === 1 ? '1' : pos === count - 1 ? 'prev' : 'rest');
      slot.classList.toggle('is-front', pos === 0);
      slot.tabIndex = pos === 0 ? 0 : -1;
      slot.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
    });
    dots.forEach(function (dot, i) { dot.classList.toggle('is-on', i === index); });
  }

  function step(by) {
    index = ((index + by) % count + count) % count;
    arrange();
  }

  // Full screen: the front card's picture, large, with the same steps.
  var dialog = document.getElementById('sample-card-dialog');
  var full = document.getElementById('sample-card-full');
  var counter = document.getElementById('sample-card-count');
  var shown = 0;
  function show(i) {
    shown = ((i % count) + count) % count;
    var img = slots[shown].querySelector('img');
    full.src = img.getAttribute('src');
    full.alt = img.getAttribute('alt');
    if (counter) counter.textContent = (shown + 1) + ' / ' + count;
  }
  function open(i) {
    if (!dialog) return;
    show(i);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }
  function close() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
  }

  document.addEventListener('click', function (event) {
    var front = event.target.closest('#insight-deck .insight-preview.is-front');
    if (front) { open(Number(front.getAttribute('data-card')) || 0); return; }
    var arrow = event.target.closest('.insight-deck-step');
    if (arrow) { step(Number(arrow.getAttribute('data-deck-step'))); return; }
    var nav = event.target.closest('.sample-card-nav');
    if (nav) { show(shown + Number(nav.getAttribute('data-step'))); return; }
    if (event.target.closest('#sample-card-dialog-close') || event.target === dialog) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    var by = event.key === 'ArrowRight' ? 1 : -1;
    if (dialog && dialog.open) { show(shown + by); return; }
    var active = document.activeElement;
    if (active && active.closest && active.closest('.insight-deck-wrap')) {
      step(by);
      if (active.closest('#insight-deck')) slots[index].focus();
    }
  });

  // A swipe across the deck, or across the full-screen card, steps too.
  function swipe(area, onStep) {
    var start = null;
    area.addEventListener('touchstart', function (event) {
      var t = event.touches[0];
      start = event.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
    }, { passive: true });
    area.addEventListener('touchend', function (event) {
      if (!start) return;
      var t = event.changedTouches[0];
      var dx = t.clientX - start.x, dy = t.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) onStep(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  swipe(deck, step);
  if (dialog) swipe(dialog, function (by) { show(shown + by); });

  size();
  arrange();
  window.addEventListener('resize', size);
})();

// The sample reports (Psyche Coach's and Psyche Together's) open in a pop-up over the page rather than a new
// tab (asked by Jared, 16 Dec 2026). A click outside the report, the cross or Escape closes it. The links keep
// their address, so without this script, or with a modifier key held, they open in a new tab as before.
(function () {
  'use strict';
  var dialog = document.getElementById('report-dialog');
  var frame = document.getElementById('report-dialog-frame');
  var title = document.getElementById('report-dialog-title');
  if (!dialog || !frame || typeof dialog.showModal !== 'function') return;
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-report]');
    if (link) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var url = link.getAttribute('data-report');
      var name = link.getAttribute('data-report-title') || 'A sample report';
      if (frame.getAttribute('src') !== url) frame.setAttribute('src', url);
      frame.title = name;
      if (title) title.textContent = name;
      document.documentElement.classList.add('has-report-open');
      dialog.showModal();
      return;
    }
    if (event.target === dialog || event.target.closest('#report-dialog-close')) dialog.close();
  });
  // While it is open the page behind it stays still.
  dialog.addEventListener('close', function () { document.documentElement.classList.remove('has-report-open'); });
})();
