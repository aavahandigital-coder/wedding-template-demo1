/* =====================================================
   main.js
   Place in: wedding-website/js/main.js
   Handles: header scroll, hamburger menu, music toggle
   NOTE: All animations + countdown are in home.js
===================================================== */
document.addEventListener('DOMContentLoaded', function () {

  /* ── HEADER SCROLL SHADOW ── */
  var header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('site-header--scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── HAMBURGER MOBILE MENU ── */
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ── MUSIC TOGGLE ── */
  var musicBtn = document.getElementById('musicBtn');
  var bgMusic  = document.getElementById('bgMusic');
  if (musicBtn && bgMusic) {
    var playing = false;
    musicBtn.addEventListener('click', function () {
      playing = !playing;
      if (playing) {
        bgMusic.play().catch(function () {});
        musicBtn.innerHTML = 'PAUSE MUSIC <span class="music-note">♪</span>';
      } else {
        bgMusic.pause();
        musicBtn.innerHTML = 'PLAY MUSIC <span class="music-note">♪</span>';
      }
    });
  }

  /* ── ACTIVE NAV HIGHLIGHT ── */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });

  /* ── GALLERY FILTER (gallery.html only) ── */
  var filterBtns   = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-grid-item');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.dataset.filter;
        galleryItems.forEach(function (item) {
          var show = f === 'all' || item.dataset.cat === f;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ── RSVP FORM (rsvp.html only) ── */
  var rsvpForm = document.getElementById('rsvpForm');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = rsvpForm.querySelector('.btn-submit');
      btn.innerHTML = 'Thank you! &#9825;';
      btn.style.background = '#6b8c5a';
      btn.disabled = true;
      setTimeout(function () {
        btn.innerHTML = 'SEND RSVP &#9825;';
        btn.style.background = '';
        btn.disabled = false;
        rsvpForm.reset();
      }, 3500);
    });
  }

});