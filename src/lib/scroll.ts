/**
 * Scroll handling for the one-page site, as plain inline scripts so they run before React loads.
 *
 * - `scrollHead` (in <head>): turns off the browser's own, late scroll restoration.
 * - `scrollBody` (end of <body>): puts the page where it should be before the first paint,
 *   and handles in-page links.
 *
 * Rules:
 * - Reload or back/forward: return to the exact spot the visitor left.
 * - A fresh visit to /#section: land on that section instantly (no slow scroll through the page).
 * - Clicking a section link: smooth scroll; the URL hash is replaced, not stacked in history,
 *   so the Back button leaves the site instead of stepping through sections.
 * - Content above can still shift while images and fonts load, so the position is re-applied a few
 *   times, stopping as soon as the visitor scrolls on their own.
 */

export const scrollHead = `try{history.scrollRestoration='manual'}catch(e){}`;

export const scrollBody = `(function(){
var KEY='y:'+location.pathname,moved=false,nav;
try{nav=performance.getEntriesByType('navigation')[0]}catch(e){}
var type=nav&&nav.type;
function el(id){try{return id?document.getElementById(decodeURIComponent(id)):null}catch(e){return null}}
var saved=null;
if(type==='reload'||type==='back_forward'){try{var v=sessionStorage.getItem(KEY);if(v!==null)saved=+v}catch(e){}}
var hashEl=el(location.hash.slice(1));
function place(){
  if(moved)return;
  if(saved!==null){window.scrollTo(0,saved)}
  else if(hashEl){hashEl.scrollIntoView({block:'start'})}
}
place();
requestAnimationFrame(place);
addEventListener('load',function(){place();setTimeout(place,300);setTimeout(place,1000);setTimeout(function(){moved=true},1600)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
['wheel','touchstart','keydown','pointerdown'].forEach(function(t){addEventListener(t,function(){moved=true},{passive:true,once:true})});
function save(){try{sessionStorage.setItem(KEY,String(Math.round(scrollY)))}catch(e){}}
addEventListener('pagehide',save);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')save()});
var t;addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(save,200)},{passive:true});
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target&&e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a)return;
  var id=a.getAttribute('href').slice(1),target=el(id);
  if(id&&!target)return;
  e.preventDefault();moved=true;
  if(!id||id==='home'){window.scrollTo({top:0,behavior:'smooth'})}
  else{target.scrollIntoView({behavior:'smooth',block:'start'})}
  var url=(!id||id==='home')?location.pathname+location.search:'#'+id;
  try{history.replaceState(history.state,'',url)}catch(e){}
  if(id==='main'){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}
});
addEventListener('hashchange',function(){var x=el(location.hash.slice(1));if(x)x.scrollIntoView({block:'start'})});
})();`;
