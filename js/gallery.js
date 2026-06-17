/* gallery.js  —  wedding-website/js/gallery.js */
(function(){
  'use strict';
  function at(ms,fn){setTimeout(fn,ms);}
  function show(el){if(el)el.classList.add('show');}
  function vis(el){if(el)el.classList.add('visible');}

  window.addEventListener('load',function(){
    at(60,function(){ document.body.classList.add('page-ready'); });
  });

  // Header elements
  at(300, function(){ show(document.getElementById('glTitle')); });
  at(300, function(){ show(document.getElementById('glOrn'));   });
  at(300, function(){ show(document.getElementById('glSub'));   });
  at(300, function(){ show(document.getElementById('glFilters')); });

  // Grid items stagger in when grid enters viewport
  var grid = document.getElementById('glGrid');
  var items = document.querySelectorAll('.gl-item');
  if(grid && 'IntersectionObserver' in window){
    var gObs = new IntersectionObserver(function(entries,obs){
      entries.forEach(function(e){
        if(!e.isIntersecting) return;
        items.forEach(function(item){ item.classList.add('show'); });
        obs.unobserve(e.target);
      });
    },{threshold:0.1});
    gObs.observe(grid);
  } else { items.forEach(function(el){el.classList.add('show');}); }

  // Filter tabs
  var filterBtns = document.querySelectorAll('.gl-filter-btn');
  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      filterBtns.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      items.forEach(function(item){
        if(f==='all'||item.dataset.cat===f){
          item.style.display='';
          // re-trigger animation
          item.classList.remove('show');
          void item.offsetWidth;
          item.classList.add('show');
        } else {
          item.style.display='none';
        }
      });
    });
  });

  // View more — just shows a message for now
  var moreBtn = document.getElementById('glMoreBtn');
  if(moreBtn){
    moreBtn.addEventListener('click',function(){
      moreBtn.textContent='All moments shown ♡';
      moreBtn.style.color='var(--gold)';
      moreBtn.style.borderColor='var(--gold)';
    });
  }

  // sr-up
  var srEls = document.querySelectorAll('.gl-sr-up');
  if('IntersectionObserver' in window && srEls.length){
    var srObs = new IntersectionObserver(function(entries,obs){
      entries.forEach(function(e){
        if(e.isIntersecting){ vis(e.target); obs.unobserve(e.target); }
      });
    },{threshold:0.15});
    srEls.forEach(function(el){srObs.observe(el);});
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