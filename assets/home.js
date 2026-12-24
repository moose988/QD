/* QD Systems homepage behaviour (redesign Dec 2026).
   No libraries. Animations are CSS; this file only switches them on when they are on screen,
   runs the services tabs, the steps rail, the sticky booking pill, FAQ, menu and the booking form. */
(function(){
'use strict';
var reduceMotion=false;
var body=document.body;
function onFrame(fn){var t=false;return function(){if(t)return;t=true;requestAnimationFrame(function(){t=false;fn();});};}

/* ---- hero entrance (one orchestrated moment) ---- */
requestAnimationFrame(function(){requestAnimationFrame(function(){body.classList.add('ready');});});

/* ---- nav: solid background after scrolling, active link ---- */
var nav=document.getElementById('siteNav');
function navState(){if(nav)nav.classList.toggle('scrolled',scrollY>12);}
addEventListener('scroll',onFrame(navState),{passive:true});navState();
var links=[].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
if('IntersectionObserver' in window&&links.length){
  var secIO=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id);});});},{rootMargin:'-45% 0px -50% 0px'});
  ['build','how','work','contact'].forEach(function(id){var el=document.getElementById(id);if(el)secIO.observe(el);});
}

/* ---- mobile menu ---- */
window.navMobileOverlay=document.getElementById('navMobileOverlay');
var navMobileOverlay=window.navMobileOverlay;
var menuBtn=document.getElementById('navMenuBtn'),menuClose=document.getElementById('navMobileClose'),menuLast=null;
function openMenu(){if(!navMobileOverlay)return;var ls=document.getElementById('langSwitch');if(ls)ls.classList.remove('open');menuLast=document.activeElement;navMobileOverlay.classList.add('open');navMobileOverlay.setAttribute('aria-hidden','false');if(menuBtn)menuBtn.setAttribute('aria-expanded','true');body.classList.add('menu-open');setTimeout(function(){if(menuClose)menuClose.focus();},60);}
function closeMenu(){if(!navMobileOverlay)return;navMobileOverlay.classList.remove('open');navMobileOverlay.setAttribute('aria-hidden','true');if(menuBtn)menuBtn.setAttribute('aria-expanded','false');body.classList.remove('menu-open');if(menuLast&&menuLast.focus)menuLast.focus();}
if(menuBtn)menuBtn.addEventListener('click',openMenu);
if(menuClose)menuClose.addEventListener('click',closeMenu);
if(navMobileOverlay){
  navMobileOverlay.addEventListener('click',function(e){if(e.target===navMobileOverlay)closeMenu();});
  navMobileOverlay.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){closeMenu();});});
}
addEventListener('keydown',function(e){if(e.key==='Escape'&&navMobileOverlay&&navMobileOverlay.classList.contains('open'))closeMenu();});

/* ---- reveal blocks + play mockups only while on screen ---- */
var hasIO='IntersectionObserver' in window;
if(hasIO){
  var rvIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  document.querySelectorAll('.rv').forEach(function(el){rvIO.observe(el);});
}else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});

var playIO=hasIO?new IntersectionObserver(function(es){es.forEach(function(e){
  e.target.classList.toggle('is-on',e.isIntersecting&&!reduceMotion);
  if(e.isIntersecting)countIn(e.target);
});},{threshold:.25}):null;
document.querySelectorAll('#heroStage,.mock-area').forEach(function(el){if(playIO)playIO.observe(el);else el.classList.add('is-on');});

/* count numbers up once, the first time a mockup is seen */
function countIn(root){
  root.querySelectorAll('[data-count]').forEach(function(el){
    if(el.dataset.done)return;el.dataset.done='1';
    var to=+el.dataset.count;if(reduceMotion){el.textContent=to.toLocaleString('en-US');return;}
    var t0=null,dur=1400;
    (function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur);var v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString('en-US');if(p<1)requestAnimationFrame(step);})(performance.now());
  });
}

/* ---- services: tabs on desktop, stacked cards on phones ---- */
var wrap=document.getElementById('svcWrap');
if(wrap){
  var tabs=[].slice.call(wrap.querySelectorAll('[role="tab"]'));
  var panels=tabs.map(function(t){return document.getElementById(t.getAttribute('aria-controls'));});
  var desk=matchMedia('(min-width:941px)');
  var MS=7000,timer=null,idx=0,userPicked=false,inView=false;
  wrap.style.setProperty('--svc-ms',MS+'ms');
  function select(i,focus){
    idx=(i+tabs.length)%tabs.length;
    tabs.forEach(function(t,j){var on=j===idx;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;
      /* restart the progress bar */
      var bar=t.querySelector('.prog i');if(bar&&on){bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';}});
    if(desk.matches)panels.forEach(function(p,j){p.hidden=j!==idx;});
    if(focus)tabs[idx].focus();
    schedule();
  }
  function schedule(){
    clearTimeout(timer);
    var auto=desk.matches&&!userPicked&&!reduceMotion&&inView;
    wrap.classList.toggle('auto',auto);
    if(auto)timer=setTimeout(function(){select(idx+1);},MS);
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){userPicked=true;select(i);});
    t.addEventListener('keydown',function(e){
      var k=e.key,rtl=document.documentElement.dir==='rtl';
      if(k==='ArrowDown'||k===(rtl?'ArrowLeft':'ArrowRight')){e.preventDefault();userPicked=true;select(idx+1,true);}
      else if(k==='ArrowUp'||k===(rtl?'ArrowRight':'ArrowLeft')){e.preventDefault();userPicked=true;select(idx-1,true);}
      else if(k==='Home'){e.preventDefault();userPicked=true;select(0,true);}
      else if(k==='End'){e.preventDefault();userPicked=true;select(tabs.length-1,true);}
    });
  });
  /* hovering the panel pauses auto-advance so people can read */
  var pnl=wrap.querySelector('.svc-panels');
  if(pnl){pnl.addEventListener('pointerenter',function(){wrap.classList.add('paused');clearTimeout(timer);});
    pnl.addEventListener('pointerleave',function(){wrap.classList.remove('paused');schedule();});}
  function layout(){if(desk.matches){panels.forEach(function(p,j){p.hidden=j!==idx;});}else{panels.forEach(function(p){p.hidden=false;});}schedule();}
  if(desk.addEventListener)desk.addEventListener('change',layout);else desk.addListener(layout);
  if(hasIO)new IntersectionObserver(function(es){inView=es[0].isIntersecting;schedule();},{threshold:.3}).observe(wrap);
  layout();
}

/* ---- how we work: the rail fills as you scroll through the steps ---- */
var steps=document.getElementById('howSteps');
if(steps){
  var items=[].slice.call(steps.querySelectorAll('.step'));
  var railUpd=function(){
    var r=steps.getBoundingClientRect(),vh=innerHeight;
    var p=reduceMotion?1:Math.max(0,Math.min(1,(vh*.7-r.top)/Math.max(1,r.height)));
    steps.style.setProperty('--p',p.toFixed(3));
    items.forEach(function(s,i){var on=reduceMotion||p>=(i/(items.length))+0.02;s.classList.toggle('on',on);});
  };
  addEventListener('scroll',onFrame(railUpd),{passive:true});addEventListener('resize',onFrame(railUpd),{passive:true});railUpd();
}

/* ---- FAQ accordion ---- */
document.querySelectorAll('.qa > button').forEach(function(b){
  b.addEventListener('click',function(){
    var qa=b.parentElement,ans=qa.querySelector('.ans'),open=qa.classList.contains('open');
    document.querySelectorAll('.qa.open').forEach(function(o){o.classList.remove('open');o.querySelector('.ans').style.maxHeight='';o.querySelector('button').setAttribute('aria-expanded','false');});
    if(!open){qa.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';b.setAttribute('aria-expanded','true');}
  });
});
addEventListener('resize',function(){var o=document.querySelector('.qa.open .ans');if(o)o.style.maxHeight=o.scrollHeight+'px';},{passive:true});

/* ---- proof items really do the thing ---- */
document.querySelectorAll('[data-open-chat]').forEach(function(b){b.addEventListener('click',function(){
  if(window.__qdChat&&window.__qdChat.open){window.__qdChat.open();return;}
  var l=document.querySelector('.qd-chat-launcher');if(l)l.click();
});});
document.querySelectorAll('[data-flip-lang]').forEach(function(b){b.addEventListener('click',function(){if(window.qdSetLang)window.qdSetLang(window.QD_LANG==='ar'?'en':'ar');});});

/* ---- sticky booking pill on phones: after the hero buttons scroll away, hidden at the contact section ---- */
var bar=document.getElementById('qdMbar'),heroCta=document.querySelector('.hero-cta'),contact=document.getElementById('contact');
if(bar&&heroCta&&contact&&hasIO){
  var heroGone=false,ctaIn=false,a=bar.querySelector('a');
  var sync=function(){var show=heroGone&&!ctaIn;bar.classList.toggle('show',show);if(a)a.tabIndex=show?0:-1;};
  new IntersectionObserver(function(es){heroGone=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;sync();}).observe(heroCta);
  new IntersectionObserver(function(es){ctaIn=es[0].isIntersecting;sync();},{threshold:.15}).observe(contact);
}

/* ---- WhatsApp link default text ---- */
var ccta=document.getElementById('contactCta');
if(ccta&&!/text=/.test(ccta.href))ccta.href='https://wa.me/971504611123?text='+encodeURIComponent('Hi QD — I\'d like to discuss a project with you.');

/* booking modal — collect a call request and email the customer a receipt */
const bookModal=document.getElementById('bookModal');let bookLast=null;
const bPhoneEl=document.getElementById('bPhone');
const bDateEl=document.getElementById('bDate');
const bTimeEl=document.getElementById('bTime');
function qdDigitsOnly(el,max){if(!el)return;el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'').slice(0,max);});el.addEventListener('paste',e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text').replace(/\D/g,'').slice(0,max);el.value=t;});}
qdDigitsOnly(bPhoneEl,15);
qdSetBookDateMin();
function qdFormatBookSlot(date,time){const parts=[];if(date)parts.push(date);if(time)parts.push(time);return parts.join(' at ');}
function qdSetBookDateMin(){if(!bDateEl)return;const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const values=Object.fromEntries(parts.filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));bDateEl.min=values.year+'-'+values.month+'-'+values.day;}
function qdIsMobileOverlay(){return innerWidth<=768;}
function qdSyncMobileOverlayLayout(){
  const vv=window.visualViewport;if(!bookModal)return;
  if(!vv||!qdIsMobileOverlay()){
    bookModal.style.top=bookModal.style.height=bookModal.style.bottom=bookModal.style.left=bookModal.style.right=bookModal.style.width='';
    const modal=bookModal.querySelector('.modal');if(modal)modal.style.maxHeight='';
    return;
  }
  if(bookModal.classList.contains('open')){
    bookModal.style.inset='auto';bookModal.style.left='0';bookModal.style.right='0';bookModal.style.width='100%';
    bookModal.style.top=vv.offsetTop+'px';bookModal.style.height=vv.height+'px';bookModal.style.bottom='auto';
    const modal=bookModal.querySelector('.modal');
    if(modal)modal.style.maxHeight=Math.max(220,vv.height-8)+'px';
  }else{
    bookModal.style.top=bookModal.style.height=bookModal.style.bottom=bookModal.style.left=bookModal.style.right=bookModal.style.width=bookModal.style.inset='';
    const modal=bookModal.querySelector('.modal');if(modal)modal.style.maxHeight='';
  }
}
function openBooking(){if(!bookModal)return;const bf=document.getElementById('bookForm');const bd=document.getElementById('bookDone');if(bf)bf.style.display='';if(bd)bd.style.display='none';if(typeof qdSetBookSubmit==='function')qdSetBookSubmit(Boolean(bSubmitInFlight));const be=document.getElementById('bErr');if(be)be.style.display='none';qdSetBookDateMin();bookModal.classList.add('open');document.body.classList.add('modal-open');bookLast=document.activeElement;qdSyncMobileOverlayLayout();if(matchMedia('(pointer:fine)').matches)setTimeout(()=>{const n=document.getElementById('bName');if(n)n.focus();},120);}
function closeBooking(){if(!bookModal)return;bookModal.classList.remove('open');bookModal.style.top=bookModal.style.height=bookModal.style.bottom=bookModal.style.left=bookModal.style.right=bookModal.style.width=bookModal.style.inset='';const modal=bookModal.querySelector('.modal');if(modal)modal.style.maxHeight='';if(!navMobileOverlay||!navMobileOverlay.classList.contains('open'))document.body.classList.remove('modal-open');if(bookLast)bookLast.focus();}
if(window.visualViewport){visualViewport.addEventListener('resize',qdSyncMobileOverlayLayout);visualViewport.addEventListener('scroll',qdSyncMobileOverlayLayout);}
addEventListener('resize',qdSyncMobileOverlayLayout);
window.qdOpenBooking=openBooking;
document.querySelectorAll('[data-book]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openBooking();}));
const bookingRouteParams=new URLSearchParams(location.search);if(bookingRouteParams.get('book')==='1'){const bookTopic=(bookingRouteParams.get('topic')||'').toLowerCase();bookingRouteParams.delete('book');bookingRouteParams.delete('topic');if(bookTopic){const sel=document.getElementById('bPurpose');const opt=sel&&Array.from(sel.options).find(o=>o.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')===bookTopic);if(opt)sel.value=opt.value;}history.replaceState(null,'',location.pathname+(bookingRouteParams.size?'?'+bookingRouteParams.toString():'')+location.hash);setTimeout(openBooking,0);}
const bookClose=document.getElementById('bookClose');if(bookClose)bookClose.addEventListener('click',closeBooking);
if(bookModal){bookModal.addEventListener('click',e=>{if(e.target===bookModal)closeBooking();});}
addEventListener('keydown',e=>{if(e.key==='Escape'&&bookModal&&bookModal.classList.contains('open'))closeBooking();});
const bForm=document.getElementById('bForm');
let bSubmitInFlight=false;
function qdBookText(key,fallback){return(window.qdT&&window.qdT('book.'+key))||fallback;}
function qdSetBookSubmit(sending){const btn=bForm&&bForm.querySelector('button[type="submit"]');if(!btn)return;btn.disabled=Boolean(sending);btn.textContent=qdBookText(sending?'sending':'submit',sending?'Sending…':'Send my request →');}
function qdBookIdempotencyKey(data){
  const signature=JSON.stringify([data.name,data.email.toLowerCase(),data.phone,data.purpose,data.preferredDate,data.preferredTime]);
  const storageKey='qd-booking-retry-v1';
  try{
    const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');
    if(saved&&saved.signature===signature&&saved.key)return saved.key;
    const key=(crypto.randomUUID?crypto.randomUUID():('qd'+Date.now().toString(36)+Math.random().toString(36).slice(2)));
    sessionStorage.setItem(storageKey,JSON.stringify({signature,key}));
    return key;
  }catch(_){return (crypto.randomUUID?crypto.randomUUID():('qd'+Date.now().toString(36)+Math.random().toString(36).slice(2)));}
}
if(bForm)bForm.addEventListener('submit',async e=>{e.preventDefault();
  if(bSubmitInFlight)return;
  if(!bForm.reportValidity())return;
  bSubmitInFlight=true;
  const preferredDate=bDateEl?bDateEl.value:'';
  const preferredTime=bTimeEl?bTimeEl.value:'';
  const slot=qdFormatBookSlot(preferredDate,preferredTime);
  const data={name:(document.getElementById('bName').value||'').trim(),email:document.getElementById('bEmail').value.trim(),phone:(bPhoneEl&&bPhoneEl.value)||'',purpose:document.getElementById('bPurpose').value,preferredDate,preferredTime,timezone:'Asia/Dubai',source:'website'};
  data.idempotencyKey=qdBookIdempotencyKey(data);
  qdSetBookSubmit(true);
  console.log('[book-email] request started');
  const bErr=document.getElementById('bErr');if(bErr)bErr.style.display='none';
  let bookedOk=false;
  try{
    const res=await fetch('/api/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const result=await res.json().catch(()=>({}));
    if(res.ok&&result.ok&&result.emailAccepted===true){
      bookedOk=true;
      console.log('[book-email] success',{emailAccepted:true});
    }else{
      console.warn('[book-email] failed',{status:res.status,code:result.code||'BOOKING_FAILED'});
    }
  }catch(err){console.warn('[book-email] failed',{code:'NETWORK_ERROR'});}
  qdSetBookSubmit(false);
  if(!bookedOk){
    bSubmitInFlight=false;
    /* Only provider-accepted mail reaches the success state. */
    if(bErr){
      const wa=bErr.querySelector('a');
      if(wa)wa.href='https://wa.me/971504611123?text='+encodeURIComponent('Hi QD — I’m '+data.name+', I tried to book a call ('+data.purpose+') but the form failed.'+(data.phone?(' Phone: '+data.phone+'.'):'')+(slot?(' Preferred: '+slot+'.'):''));
      bErr.style.display='block';
    }
    return;
  }
  var doneTpl=(window.qdT&&window.qdT('book.done.msg'))||'We sent a confirmation to {email}. Our team will contact you to arrange the call. Your preferred date and time are preferences only, not a confirmed appointment.';
  const safeEmail=data.email.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.getElementById('bDoneMsg').innerHTML=doneTpl.replace('{email}','<b>'+safeEmail+'</b>');
  document.getElementById('bWa').href='https://wa.me/971504611123?text='+encodeURIComponent('Hi QD — I’m '+data.name+', I sent a request for a call ('+data.purpose+') and would like to arrange it.'+(data.phone?(' Phone: '+data.phone+'.'):'')+(slot?(' Preferred: '+slot+'.'):''));
  document.getElementById('bookForm').style.display='none';
  document.getElementById('bookDone').style.display='block';
  bSubmitInFlight=false;
  try{sessionStorage.removeItem('qd-booking-retry-v1');}catch(_){}
  bForm.reset();
  qdSetBookDateMin();
  if(window.qdDemoChat){
    window.qdDemoChat.msg({who:'them',t:'Book a free call — '+data.purpose+(slot?(' ('+slot+')'):'')});
    window.qdDemoChat.booked('Thanks, '+data.name+'. We received your call request and will contact you to arrange it.');
  }
});


})();

/* Tapping a service on the homepage: fade to black, then the service page plays its own intro */
(function(){
  var re=/^\/(?:ar\/)?(website-development|ai-automation|business-dashboards|restaurant-nfc|event-management)\/?$/;
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;
    var u;try{u=new URL(a.href,location.href)}catch(_){return}
    if(u.origin!==location.origin||!re.test(u.pathname))return;
    e.preventDefault();
    try{sessionStorage.setItem('qd_go_intro','1')}catch(_){}
    document.documentElement.classList.add('qd-leaving');
    setTimeout(function(){location.href=u.href},320);
  });
  window.addEventListener('pageshow',function(){document.documentElement.classList.remove('qd-leaving')});
})();
