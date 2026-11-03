// Small inline scripts. They run without React, so the theme, animations and
// buttons keep working even if the JavaScript bundle is slow or blocked.

// Runs in <head> before first paint.
export const themeScript = `(function(){
var r=document.documentElement;
r.setAttribute('data-js','');
function sys(){return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
try{var t=localStorage.getItem('theme');r.dataset.theme=t||sys()}catch(e){r.dataset.theme=sys()}
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('[data-theme-toggle]');if(!b)return;
  var n=(r.dataset.theme||sys())==='light'?'dark':'light';
  function apply(){r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}}
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!document.startViewTransition||reduce){apply();return}
  var box=b.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
  var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  r.style.setProperty('--vt-x',x+'px');r.style.setProperty('--vt-y',y+'px');r.style.setProperty('--vt-r',rad+'px');
  document.startViewTransition(apply);
});
})()`;

// Runs at the end of <body>: header state, scroll reveals, active nav link, copy email.
export const enhanceScript = `(function(){
var r=document.documentElement;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasIO='IntersectionObserver' in window;

function onScroll(){if(window.scrollY>8)r.setAttribute('data-scrolled','');else r.removeAttribute('data-scrolled')}
onScroll();addEventListener('scroll',onScroll,{passive:true});

var els=[].slice.call(document.querySelectorAll('[data-reveal]'));
if(!hasIO||reduce){els.forEach(function(el){el.classList.add('is-in')})}
else{
  var io=new IntersectionObserver(function(entries){entries.forEach(function(x){
    if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}
  })},{rootMargin:'0px 0px -8% 0px',threshold:0.06});
  els.forEach(function(el){io.observe(el)});
}

if(hasIO){
  var links={};
  [].forEach.call(document.querySelectorAll('[data-nav]'),function(a){links[a.getAttribute('href').slice(1)]=a});
  var spy=new IntersectionObserver(function(entries){entries.forEach(function(x){
    if(!x.isIntersecting)return;
    for(var k in links)links[k].removeAttribute('aria-current');
    var a=links[x.target.getAttribute('data-section')];if(a)a.setAttribute('aria-current','true');
  })},{rootMargin:'-45% 0px -50% 0px'});
  [].forEach.call(document.querySelectorAll('[data-section]'),function(s){spy.observe(s)});
}

document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('[data-copy]');if(!b)return;
  var label=b.querySelector('[data-copy-label]');var original=label?label.textContent:'';
  function done(ok){
    if(label)label.textContent=ok?'Copied':'Copy failed, select the address';
    b.setAttribute('data-copied',ok?'yes':'no');
    clearTimeout(b._t);b._t=setTimeout(function(){if(label)label.textContent=original;b.removeAttribute('data-copied')},2200);
  }
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function(){done(true)},function(){done(false)})}
  else done(false);
});
})()`;
