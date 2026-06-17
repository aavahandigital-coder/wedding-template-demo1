/* venue.js  —  wedding-website/js/venue.js */
(function(){
  'use strict';
  function at(ms,fn){setTimeout(fn,ms);}
  function show(el){if(el)el.classList.add('show');}
  function vis(el){if(el)el.classList.add('visible');}

  window.addEventListener('load',function(){
    at(60,function(){ document.body.classList.add('page-ready'); });
  });

  // Header
  at(300,function(){ show(document.getElementById('vnTitle')); });
  at(300,function(){ show(document.getElementById('vnOrn'));   });
  at(300,function(){ show(document.getElementById('vnSub'));   });

  // Detail row
  var page = document.querySelector('.vn-page');
  if(page && 'IntersectionObserver' in window){
    var dObs = new IntersectionObserver(function(entries,obs){
      entries.forEach(function(e){
        if(!e.isIntersecting) return;
        document.querySelectorAll('.vn-anim-left,.vn-anim-right')
          .forEach(function(el){ el.classList.add('show'); });
        obs.unobserve(e.target);
      });
    },{threshold:0.1});
    dObs.observe(page);
  } else {
    document.querySelectorAll('.vn-anim-left,.vn-anim-right')
      .forEach(function(el){ el.classList.add('show'); });
  }

  // sr-up
  var srEls = document.querySelectorAll('.vn-sr-up');
  if('IntersectionObserver' in window && srEls.length){
    var srObs = new IntersectionObserver(function(entries,obs){
      entries.forEach(function(e){
        if(e.isIntersecting){ vis(e.target); obs.unobserve(e.target); }
      });
    },{threshold:0.15});
    srEls.forEach(function(el){ srObs.observe(el); });
  } else { srEls.forEach(vis); }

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