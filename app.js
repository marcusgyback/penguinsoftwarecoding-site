document.querySelectorAll('.shotwrap').forEach(function(w){
  var r=w.querySelector('.shots'),p=w.querySelector('.prev'),n=w.querySelector('.next');
  function step(){return Math.max(200,Math.round(r.clientWidth*0.8))}
  function upd(){p.style.opacity=r.scrollLeft>8?1:0;p.style.pointerEvents=r.scrollLeft>8?'auto':'none';
    var end=r.scrollLeft+r.clientWidth>=r.scrollWidth-8;n.style.opacity=end?0:1;n.style.pointerEvents=end?'none':'auto'}
  p.onclick=function(){r.scrollBy({left:-step(),behavior:'smooth'})};
  n.onclick=function(){r.scrollBy({left:step(),behavior:'smooth'})};
  r.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();r.querySelectorAll('img').forEach(function(i){if(!i.complete)i.addEventListener('load',upd)});window.addEventListener('load',upd);
});
document.querySelectorAll('.burger').forEach(function(b){
  var n=document.getElementById('nav');
  b.onclick=function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')};
  n.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false')})});
});
