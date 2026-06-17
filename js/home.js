/* =====================================================
   home.js
   Place in: wedding-website/js/home.js
   Handles:
     - Page ready fade-in
     - Hero cinematic sequence (slow, visible timings)
     - Flip-clock countdown
     - Scroll-reveal via IntersectionObserver
     - Page-out transition on navigation
===================================================== */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════
     1. PAGE FADE IN
     Small delay so CSS has loaded and painted
  ══════════════════════════════════════════════ */
  window.addEventListener('load', function () {
    setTimeout(function () {
      document.body.classList.add('page-ready');
    }, 60);
  });

  /* ══════════════════════════════════════════════
     2. HERO CINEMATIC SEQUENCE
     Each step is deliberately spaced so the user
     can clearly see each element arrive.

     0.0s  Background Ken Burns zoom (CSS)
     0.4s  "A Love Story / In The Making" (CSS)
     1.2s  Couple image rises from bottom       ← NEW
     2.8s  Sub text fades + rises
     3.4s  Names drop from above
     4.1s  "Invite you…" fades in
     4.7s  Date fades + rises
     5.2s  Location fades in
     5.8s  Divider lines draw outward
     6.8s  Scroll arrow appears + bounces
  ══════════════════════════════════════════════ */
  function runHeroSequence() {
    function at(ms, fn) { setTimeout(fn, ms); }

    var couple  = document.getElementById('heroCoupleImg');
    var content = document.getElementById('heroContent');

    // 1.2s — Couple rises from bottom to centre
    at(1200, function () {
      if (couple) couple.classList.add('couple-risen');
    });

    // 2.8s — Couple glides left onto lake; text shifts right (desktop only)
    at(2800, function () {
      if (couple)  couple.classList.add('couple-left');
      if (content) content.classList.add('text-shifted');
    });

    // Sub text — starts after couple has settled left
    at(3200, function () {
      var el = document.getElementById('heroSub');
      if (el) el.classList.add('show');
    });

    // Names
    at(3900, function () {
      var el = document.getElementById('heroTitle');
      if (el) el.classList.add('show');
    });

    // Invite line
    at(4700, function () {
      var el = document.getElementById('heroInvite');
      if (el) el.classList.add('show');
    });

    // Date
    at(5300, function () {
      var el = document.getElementById('heroDate');
      if (el) el.classList.add('show');
    });

    // Location
    at(5900, function () {
      var el = document.getElementById('heroLocation');
      if (el) el.classList.add('show');
    });

    // Divider draws
    at(6500, function () {
      var el = document.getElementById('heroDivider');
      if (el) el.classList.add('show');
    });

    // Scroll arrow
    at(7400, function () {
      var el = document.getElementById('heroScroll');
      if (el) el.classList.add('show');
    });
  }

  runHeroSequence();

  /* ══════════════════════════════════════════════
     3. FLIP-CLOCK COUNTDOWN
     Wedding: 20 December 2026 at 10:30 AM
  ══════════════════════════════════════════════ */
  var WEDDING = new Date('2026-12-20T10:30:00');

  // Each unit tracks its previous value so we only
  // flip when the number actually changes.
  var prevD = -1, prevH = -1, prevM = -1, prevS = -1;

  function pad(n, len) {
    return String(Math.max(0, n)).padStart(len || 2, '0');
  }

  /* Perform a single flip animation on one card unit.
     newVal  = the string to show after the flip
     ids = { top, bot, foldTop, foldBot, card }
  */
  function doFlip(newVal, ids) {
    var card    = document.getElementById(ids.card);
    var topSpan = document.getElementById(ids.top);
    var botSpan = document.getElementById(ids.bot);
    var ftSpan  = document.getElementById(ids.foldTop);
    var fbSpan  = document.getElementById(ids.foldBot);
    if (!card || !topSpan) return;

    var oldVal = topSpan.textContent;
    if (oldVal === newVal) return; // nothing changed

    // 1. Set fold-top to OLD value (the half that falls away)
    if (ftSpan) ftSpan.textContent = oldVal;
    // 2. Set fold-bot to NEW value (the half that arrives)
    if (fbSpan) fbSpan.textContent = newVal;

    // 3. Trigger CSS flip animation
    card.classList.remove('is-flipping');
    // Force reflow so the animation restarts cleanly
    void card.offsetWidth;
    card.classList.add('is-flipping');

    // 4. After fold-top falls halfway (250ms), update static top
    setTimeout(function () {
      if (topSpan) topSpan.textContent = newVal;
    }, 250);

    // 5. After animation completes (500ms + 250ms delay = 750ms), cleanup
    setTimeout(function () {
      if (botSpan) botSpan.textContent = newVal;
      card.classList.remove('is-flipping');
    }, 780);
  }

  function tick() {
    var now  = new Date();
    var diff = Math.max(0, WEDDING - now);

    var totalSec = Math.floor(diff / 1000);
    var d = Math.floor(totalSec / 86400);
    var h = Math.floor((totalSec % 86400) / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;

    var dStr = pad(d, 3);
    var hStr = pad(h, 2);
    var mStr = pad(m, 2);
    var sStr = pad(s, 2);

    // Flip DAYS if changed
    if (d !== prevD) {
      doFlip(dStr, {
        card: 'fc-days', top: 'fd-top', bot: 'fd-bot',
        foldTop: 'ff-days-t', foldBot: 'ff-days-b'
      });
      prevD = d;
    }

    // Flip HOURS if changed
    if (h !== prevH) {
      doFlip(hStr, {
        card: 'fc-hours', top: 'fh-top', bot: 'fh-bot',
        foldTop: 'ff-hours-t', foldBot: 'ff-hours-b'
      });
      prevH = h;
    }

    // Flip MINUTES if changed
    if (m !== prevM) {
      doFlip(mStr, {
        card: 'fc-minutes', top: 'fm-top', bot: 'fm-bot',
        foldTop: 'ff-min-t', foldBot: 'ff-min-b'
      });
      prevM = m;
    }

    // Flip SECONDS every tick
    if (s !== prevS) {
      doFlip(sStr, {
        card: 'fc-seconds', top: 'fs-top', bot: 'fs-bot',
        foldTop: 'ff-sec-t', foldBot: 'ff-sec-b'
      });
      prevS = s;
    }
  }

  // Seed correct values immediately (no flip, just fill)
  function seedFlipClock() {
    var now      = new Date();
    var diff     = Math.max(0, WEDDING - now);
    var totalSec = Math.floor(diff / 1000);
    var d = Math.floor(totalSec / 86400);
    var h = Math.floor((totalSec % 86400) / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;

    var pairs = [
      ['fd-top','fd-bot', pad(d,3)],
      ['fh-top','fh-bot', pad(h,2)],
      ['fm-top','fm-bot', pad(m,2)],
      ['fs-top','fs-bot', pad(s,2)],
      ['ff-days-t','ff-days-b', pad(d,3)],
      ['ff-hours-t','ff-hours-b', pad(h,2)],
      ['ff-min-t','ff-min-b', pad(m,2)],
      ['ff-sec-t','ff-sec-b', pad(s,2)]
    ];
    pairs.forEach(function(p) {
      var a = document.getElementById(p[0]);
      var b = document.getElementById(p[1]);
      if (a) a.textContent = p[2];
      if (b) b.textContent = p[2];
    });

    prevD = d; prevH = h; prevM = m; prevS = s;
  }

  seedFlipClock();
  setInterval(tick, 1000);

  /* ══════════════════════════════════════════════
     4. SCROLL-REVEAL via IntersectionObserver
     Classes used in HTML: sr-up, sr-left, sr-right,
                           sr-fade, sr-scale
     JS adds .visible when they enter the viewport.
     threshold 0.18 = triggers when 18% is visible
  ══════════════════════════════════════════════ */
  var REVEAL_CLASSES = ['.sr-up', '.sr-left', '.sr-right', '.sr-fade', '.sr-scale'];
  var allRevealEls   = document.querySelectorAll(REVEAL_CLASSES.join(','));

  if ('IntersectionObserver' in window && allRevealEls.length) {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.18,
      rootMargin: '0px 0px -40px 0px'
    });

    allRevealEls.forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    allRevealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ══════════════════════════════════════════════
     5. SMOOTH PAGE-OUT TRANSITION ON LINK CLICKS
  ══════════════════════════════════════════════ */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href) return;
    // Only internal non-hash links
    if (
      href.charAt(0) === '#' ||
      href.indexOf('http') === 0 ||
      href.indexOf('mailto') === 0 ||
      href.indexOf('tel') === 0 ||
      href.indexOf('javascript') === 0
    ) return;

    e.preventDefault();
    var dest = href;
    document.body.classList.add('page-out');
    setTimeout(function () {
      window.location.href = dest;
    }, 420);
  });

})();