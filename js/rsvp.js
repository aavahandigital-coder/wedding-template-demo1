/* rsvp.js  —  wedding-website/js/rsvp.js */
(function(){
  'use strict';
  function at(ms,fn){setTimeout(fn,ms);}
  function show(el){if(el)el.classList.add('show');}
  function vis(el){if(el)el.classList.add('visible');}

  window.addEventListener('load',function(){
    at(60,function(){ document.body.classList.add('page-ready'); });
  });

  // Header sequence
  at(300,function(){ show(document.getElementById('rpTitle')); });
  at(300,function(){ show(document.getElementById('rpOrn'));   });
  at(300,function(){ show(document.getElementById('rpSub'));   });
  at(300,function(){ show(document.getElementById('rpHeart')); });

  // Form card rises up
  at(600,function(){ show(document.getElementById('rpCard')); });

  // sr-up (quote + footer)
  var srEls = document.querySelectorAll('.rp-sr-up');
  if('IntersectionObserver' in window && srEls.length){
    var srObs = new IntersectionObserver(function(entries,obs){
      entries.forEach(function(e){
        if(e.isIntersecting){ vis(e.target); obs.unobserve(e.target); }
      });
    },{threshold:0.15});
    srEls.forEach(function(el){ srObs.observe(el); });
  } else { srEls.forEach(vis); }

  // Form submit
  var form = document.getElementById('rsvpForm');
  var btn  = document.getElementById('rpSubmitBtn');
  if(form && btn){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      btn.innerHTML = 'Thank you! &#9825;';
      btn.style.background = '#6b8c5a';
      btn.disabled = true;
      at(3500,function(){
        btn.innerHTML = 'SEND RSVP &nbsp;&#9825;';
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      });
    });
  }

  // Page-out
  document.addEventListener('click',function(e){
    var link=e.target.closest('a[href]');
    if(!link) return;
    var href=link.getAttribute('href');
    if(!href||href[0]==='#'||href.indexOf('http')===0||href.indexOf('mailto')===0||href.indexOf('tel')===0) return;
    e.preventDefault();
    document.body.classList.add('page-out');
    at(460,function(){ window.location.href=href; });
  });
})();