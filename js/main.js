(function(){
  var nav=document.querySelector('.nav');
  function onScroll(){ if(nav) nav.classList.toggle('scrolled', window.scrollY>10); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var btn=document.querySelector('.menu'), links=document.querySelector('.links');
  if(btn&&links){ btn.addEventListener('click',function(){ var o=links.classList.toggle('open'); btn.setAttribute('aria-expanded',o); });
    links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');});}); }
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target);} });},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});
  // phone screen slideshow
  var imgs=document.querySelectorAll('.phone .screen img'), i=0;
  if(imgs.length>1){ setInterval(function(){ imgs[i].classList.remove('on'); i=(i+1)%imgs.length; imgs[i].classList.add('on'); },3200); }
  // card spotlight
  document.querySelectorAll('.card').forEach(function(c){ c.addEventListener('pointermove',function(e){ var r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px'); }); });
  // animated counter
  document.querySelectorAll('[data-count]').forEach(function(el){
    var target=+el.getAttribute('data-count'), done=false;
    var o=new IntersectionObserver(function(es){ if(es[0].isIntersecting&&!done){ done=true; var t0=performance.now(); (function step(t){ var p=Math.min(1,(t-t0)/1400); el.textContent=Math.round(target*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); })(t0);} });
    o.observe(el);
  });
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
})();
