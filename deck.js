/* DawaiCard pitch deck: scale-to-fit, keyboard / click / swipe navigation, #n deep links,
   ?print lays every slide on its own page, ?check lists anything that spills off a slide. */
(function () {
  'use strict';
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var printMode = params.has('print');
  var stage = document.getElementById('stage');
  var slides = Array.prototype.slice.call(stage.querySelectorAll('.slide'));
  var bar = document.getElementById('bar');
  var counter = document.getElementById('counter');
  var total = slides.length;
  var cur = -1;

  if (printMode) root.classList.add('print');

  function fit() {
    var s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    stage.style.setProperty('--s', String(s));
  }

  function fromHash() {
    var n = parseInt(String(location.hash).replace(/^#/, ''), 10);
    return isNaN(n) ? 0 : Math.min(Math.max(n, 1), total) - 1;
  }

  function show(i) {
    i = Math.min(Math.max(i, 0), total - 1);
    if (i === cur) return;
    cur = i;
    slides.forEach(function (s, k) {
      s.classList.toggle('active', k === cur);
      s.setAttribute('aria-hidden', k === cur ? 'false' : 'true');
    });
    counter.textContent = (cur + 1) + ' / ' + total;
    bar.style.setProperty('--p', String((cur + 1) / total));
    var h = '#' + (cur + 1);
    if (location.hash !== h) {
      try { history.replaceState(null, '', h); } catch (e) { location.hash = h; }
    }
  }

  function check() {
    var out = [];
    slides.forEach(function (s, k) {
      var r = s.getBoundingClientRect();
      var foot = s.querySelector('.sf');
      var limit = foot ? foot.getBoundingClientRect().top - 4 : r.bottom;
      Array.prototype.forEach.call(s.querySelectorAll('*'), function (el) {
        if (el.closest('.deco, .sf')) return;
        var screen = el.closest('.phone-screen');
        if (screen && screen !== el) return;
        var b = el.getBoundingClientRect();
        if (!b.width || !b.height) return;
        var p = el.parentElement.getBoundingClientRect();
        var off = b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > limit + 1;
        var spill = el.parentElement !== s && (b.right > p.right + 2 || b.bottom > p.bottom + 2);
        if (off || spill) {
          out.push('slide ' + (k + 1) + (off ? ' OFF ' : ' SPILL ') + el.tagName.toLowerCase() + '.' + String(el.className).replace(/\s+/g, '.') +
            ' [' + Math.round(b.left - r.left) + ',' + Math.round(b.top - r.top) + ' to ' + Math.round(b.right - r.left) + ',' + Math.round(b.bottom - r.top) + ']');
        }
      });
    });
    var pre = document.createElement('pre');
    pre.id = 'deck-check';
    pre.textContent = out.length ? out.join('\n') : 'deck-check: OK';
    document.body.appendChild(pre);
  }

  if (printMode) {
    slides.forEach(function (s) { s.classList.add('active'); });
    if (params.has('check')) {
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(check); else check();
    }
    return;
  }

  fit();
  show(fromHash());
  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', function () { show(fromHash()); });

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) { e.preventDefault(); show(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) { e.preventDefault(); show(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); show(0); }
    else if (k === 'End') { e.preventDefault(); show(total - 1); }
  });

  document.getElementById('prev').addEventListener('click', function () { show(cur - 1); });
  document.getElementById('next').addEventListener('click', function () { show(cur + 1); });

  // Click or tap the left half to go back, the right half to go forward. Links and buttons keep working.
  var touchX = null;
  document.addEventListener('click', function (e) {
    if (e.target.closest('a, button, .controls')) return;
    if (String(window.getSelection ? window.getSelection() : '')) return;
    show(e.clientX < window.innerWidth / 2 ? cur - 1 : cur + 1);
  });
  document.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 60) { e.preventDefault(); show(dx < 0 ? cur + 1 : cur - 1); }
  });
})();
