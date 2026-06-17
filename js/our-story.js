/* =====================================================
   our-story.js
   Place in: wedding-website/js/our-story.js

   Animation sequence:
   ─ Page entry: fade in on load
   ─ Hero: tag → title (drop from above) → subtitle →
           body text → decorative divider draws
   ─ Journey header: sr-up reveal
   ─ Timeline: line grows chapter-by-chapter as user
     scrolls. Each chapter: dot pops → image slides
     in from its side → text slides from opposite
     side 300ms later → divider ✦ fades in
   ─ Quote: sr-fade (slow 1.5s)
   ─ Ending: "Our Story Continues..." + button rise
   ─ Page-out: 500ms fade before navigation
===================================================== */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════
     HELPERS
  ══════════════════════════════════════════════ */
  function at(ms, fn) { setTimeout(fn, ms); }

  function addVisible(el) {
    if (el) el.classList.add('visible');
  }
  function addAnimDone(el) {
    if (el) el.classList.add('anim-done');
  }

  /* ══════════════════════════════════════════════
     1. PAGE FADE IN
  ══════════════════════════════════════════════ */
  window.addEventListener('load', function () {
    at(60, function () {
      document.body.classList.add('page-ready');
    });
  });

  /* ══════════════════════════════════════════════
     2. HERO ENTRANCE SEQUENCE
     Tag text       0.3s
     Underline      0.8s (CSS handles it via .anim-done on tag)
     Title drops    0.65s (CSS transition-delay)
     Subtitle       1.3s  (CSS transition-delay)
     Body text      1.5s  (CSS transition-delay)
     Divider draws  1.9s  (CSS transition-delay)
     All delays baked into CSS — JS just adds .anim-done
  ══════════════════════════════════════════════ */
  function runHeroSequence() {
    // Tag + underline
    at(300, function () {
      addAnimDone(document.querySelector('.os-page-tag'));
    });
    // Title (CSS delay 0.65s from when class added)
    at(300, function () {
      addAnimDone(document.querySelector('.os-hero-title'));
    });
    // Subtitle (CSS delay 1.3s)
    at(300, function () {
      addAnimDone(document.querySelector('.os-hero-subtitle'));
    });
    // Body text (CSS delay 1.5s)
    at(300, function () {
      addAnimDone(document.querySelector('.os-hero-text'));
    });
    // Divider (CSS delay 1.9s, lines draw at 2.0s)
    at(300, function () {
      addAnimDone(document.getElementById('osHeroDivider'));
    });
  }
  runHeroSequence();

  /* ══════════════════════════════════════════════
     3. GENERIC SCROLL-REVEAL
     Classes: .sr-up, .sr-fade
     Triggered when 18% of element enters viewport
  ══════════════════════════════════════════════ */
  var genericEls = document.querySelectorAll('.sr-up, .sr-fade');
  if ('IntersectionObserver' in window && genericEls.length) {
    var genObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          addVisible(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    genericEls.forEach(function (el) { genObs.observe(el); });
  } else {
    genericEls.forEach(addVisible);
  }

  /* ══════════════════════════════════════════════
     4. TIMELINE — chapter-by-chapter
     For each chapter row:
       a) Timeline line grows to cover this row's dot
       b) Dot pops in (scale 0 → 1)
       c) Image slides in from its side
       d) Text slides in from opposite side (300ms later)
       e) Chapter divider ✦ fades in after text

     The IntersectionObserver threshold is 0.25 so the
     animation only fires when the row is clearly visible.
  ══════════════════════════════════════════════ */
  var tlLine   = document.getElementById('osTlLine');
  var chapters = [
    {
      itemId:  'tlItem1',
      dot:     null, // found below
      imgEl:   null,
      txtEl:   null,
      divId:   'chDiv1',
      lineH:   25   // % of timeline height to grow to after this chapter
    },
    { itemId: 'tlItem2', divId: 'chDiv2', lineH: 50  },
    { itemId: 'tlItem3', divId: 'chDiv3', lineH: 75  },
    { itemId: 'tlItem4', divId: null,     lineH: 100 }
  ];

  // Resolve elements for each chapter
  chapters.forEach(function (ch) {
    var item = document.getElementById(ch.itemId);
    if (!item) return;
    ch.dot    = item.querySelector('.os-tl-dot');
    ch.imgEl  = item.querySelector('.tl-img-from-left, .tl-img-from-right');
    ch.txtEl  = item.querySelector('.tl-txt-from-left, .tl-txt-from-right');
  });

  function growLineTo(pct) {
    if (!tlLine) return;
    tlLine.style.height = pct + '%';
  }

  if ('IntersectionObserver' in window) {
    chapters.forEach(function (ch, idx) {
      var item = document.getElementById(ch.itemId);
      if (!item) return;

      var chObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          // a) Grow line to cover this chapter's dot
          at(0, function () { growLineTo(ch.lineH); });

          // b) Dot pops in
          at(200, function () {
            if (ch.dot) ch.dot.classList.add('dot-visible');
          });

          // c) Image slides in
          at(350, function () {
            addVisible(ch.imgEl);
          });

          // d) Text slides in — 300ms after image
          at(650, function () {
            addVisible(ch.txtEl);
          });

          // e) Divider ✦ fades in after text
          if (ch.divId) {
            at(1100, function () {
              addVisible(document.getElementById(ch.divId));
            });
          }

          obs.unobserve(entry.target);
        });
      }, { threshold: 0.25 });

      chObs.observe(item);
    });
  } else {
    // Fallback
    growLineTo(100);
    chapters.forEach(function (ch) {
      if (ch.dot)   ch.dot.classList.add('dot-visible');
      addVisible(ch.imgEl);
      addVisible(ch.txtEl);
      if (ch.divId) addVisible(document.getElementById(ch.divId));
    });
  }

  /* ══════════════════════════════════════════════
     5. STORY ENDING SECTION
     "Our Story Continues..." fades in slowly (1.5s)
     Button rises up 600ms after text
  ══════════════════════════════════════════════ */
  var endingSection = document.getElementById('osEnding');
  if (endingSection && 'IntersectionObserver' in window) {
    var endObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        // Text fades in (transition-delay:0 in CSS = immediate on .visible)
        addVisible(document.getElementById('osEndingText'));
        // Button rises — its CSS has transition-delay:0.6s baked in
        at(200, function () {
          addVisible(document.getElementById('osEndingBtn'));
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    endObs.observe(endingSection);
  }

  /* ══════════════════════════════════════════════
     6. SMOOTH PAGE-OUT (500ms fade before nav)
  ══════════════════════════════════════════════ */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href) return;
    if (
      href.charAt(0) === '#'           ||
      href.indexOf('http')       === 0 ||
      href.indexOf('mailto')     === 0 ||
      href.indexOf('tel')        === 0 ||
      href.indexOf('javascript') === 0
    ) return;

    e.preventDefault();
    var dest = href;
    document.body.classList.add('page-out');
    at(500, function () { window.location.href = dest; });
  });

})();