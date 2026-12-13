(function(){
  var nav=document.querySelector('nav');
  var links=[].slice.call(nav.querySelectorAll('a'));
  var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  var ticking=false,hd=document.querySelector('header.top');
  function setHead(){document.documentElement.style.setProperty('--head',hd.offsetHeight+'px')}
  setHead();window.addEventListener('resize',setHead);window.addEventListener('load',setHead);
  function setActive(i){
    links.forEach(function(a,j){a.classList.toggle('on',j===i)});
    if(i>=0){var a=links[i];nav.scrollLeft=a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2;}
  }
  function update(){
    ticking=false;
    var head=document.querySelector('header.top').offsetHeight+24,idx=-1;
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=head+1)idx=i});
    if(window.innerHeight+window.pageYOffset>=document.documentElement.scrollHeight-4)idx=secs.length-1;
    setActive(idx);
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
  window.addEventListener('resize',update);
  update();
})();

(function(){
  var all=[].slice.call(document.querySelectorAll('details.dl'));
  function closeAll(except){all.forEach(function(d){if(d!==except)d.removeAttribute('open')})}
  all.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)closeAll(d)});d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setTimeout(function(){d.removeAttribute('open')},100)})})});
  document.addEventListener('click',function(e){if(!e.target.closest('details.dl'))closeAll(null)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll(null)});
})();
