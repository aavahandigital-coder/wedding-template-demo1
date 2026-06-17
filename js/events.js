(function(){
  'use strict';
  function at(ms,fn){setTimeout(fn,ms);}
  function show(el){if(el)el.classList.add('show');}
  function vis(el){if(el)el.classList.add('visible');}

  window.addEventListener('load',function(){
    at(60,function(){document.body.classList.add('page-ready');});
  });

  // Hero sequence
  at(300, function(){ show(document.getElementById('evTag'));   });
  at(300, function(){ show(document.getElementById('evTitle')); });
  at(300, function(){ show(document.getElementById('evOrn'));   });
  at(300, function(){ show(document.getElementById('evIntro')); });
  at(300, function(){ show(document.getElementById('evHeart')); });

  // Timeline rows
  var lineStops = [26,52,76,100];
  var rows = ['evRow1','evRow2','evRow3','evRow4'];
  var tlLine = document.getElementById('evTlLine');

  function growLine(pct){ if(tlLine) tlLine.style.height = pct+'%'; }

  if('IntersectionObserver' in window){
    rows.forEach(function(id,i){
      var row = document.getElementById(id);
      if(!row) return;
      var num  = row.querySelector('.ev-row-num');
      var dia  = row.querySelector('.ev-mid-diamond');
      var left = row.querySelector('.ev-anim-left');
      var right= row.querySelector('.ev-anim-right');
      var obs  = new IntersectionObserver(function(entries,o){
        entries.forEach(function(e){
          if(!e.isIntersecting) return;
          at(0,   function(){ growLine(lineStops[i]); });
          at(180, function(){ show(num);   });
          at(280, function(){ show(dia);   });
          at(350, function(){ show(left);  });
          at(650, function(){ show(right); });
          o.unobserve(e.target);
        });
      },{threshold:0.22});
      obs.observe(row);
    });
  } else {
    growLine(100);
    document.querySelectorAll('.ev-row-num,.ev-mid-diamond,.ev-anim-left,.ev-anim-right')
      .forEach(function(el){el.classList.add('show');});
  }

  // Generic sr-up
  var srEls = document.querySelectorAll('.ev-sr-up');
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
    var link = e.target.closest('a[href]');
    if(!link) return;
    var href = link.getAttribute('href');
    if(!href||href[0]==='#'||href.indexOf('http')===0||href.indexOf('mailto')===0||href.indexOf('tel')===0) return;
    e.preventDefault();
    document.body.classList.add('page-out');
    at(460,function(){ window.location.href=href; });
  });
})();