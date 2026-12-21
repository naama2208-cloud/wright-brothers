/* The invitation — three moments: teased · the declaration · I'm in.
   One gesture = one moment. Between moments the wind rushes: the visitor is already flying. */
const $=id=>document.getElementById(id),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const air=$('air'),A=WB.makeAir(air);let W=innerWidth,H=innerHeight;
function size(){W=innerWidth;H=innerHeight;A.size(W,H)}addEventListener('resize',size);size();

/* ===== who is invited: naamaschwarz.com/#eden ===== */
const guest=decodeURIComponent(location.hash.slice(1)).replace(/[-_]/g,' ').trim();
if(guest)$('who').textContent=guest.replace(/\b\w/g,c=>c.toUpperCase())+', you are';

/* ===== the line, word by word (each word reads the air under it) ===== */
const q=$('quote');q.innerHTML=q.textContent.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`).join(' ');

/* ===== the moments ===== */
const M=[...document.querySelectorAll('.m')],LAST=M.length-1;let S=0,lock=0,boost=0;
function go(n){n=cl(n,0,LAST);if(n===S||performance.now()<lock)return;
 const d=Math.sign(n-S);lock=performance.now()+1500;boost=1;
 M[S].classList.remove('on');M[S].classList.toggle('gone',d>0);
 M[n].classList.remove('gone');M[n].classList.add('on');S=n;
 document.body.classList.toggle('at0',S===0);$('stepN').textContent=String(S+1).padStart(2,'0');
 document.body.classList.add('moved');
 if(S===1)typeDecl();}

/* wheel / trackpad: one flick = one step; the trackpad's long tail is ignored */
let quietT=0;
addEventListener('wheel',e=>{e.preventDefault();const now=performance.now(),v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 const quiet=now-quietT>350;quietT=now;if(Math.abs(v)<8||!ready)return;
 if(now>lock&&(quiet||now>lock+250))go(S+Math.sign(v))},{passive:false});
let tx=null,ty=0;
addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;
 const v=Math.abs(dx)>Math.abs(dy)?-dx:-dy;if(Math.abs(v)>50)go(S+Math.sign(v))});
let dx0=null,dragged=false;
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('button'))dx0=e.clientX;dragged=false});
addEventListener('pointerup',e=>{if(dx0===null)return;const d=e.clientX-dx0;dx0=null;if(Math.abs(d)>70){dragged=true;go(S-Math.sign(d))}});
addEventListener('keydown',e=>{if(!ready||tz.classList.contains('on'))return;
 if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();go(S+1)}
 if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(S-1)}});

/* the cursor is the arrow: it says where a click takes you */
const cur=$('cur');let mx=W/2,my=H/2,cx=mx,cy=my,mIn=false,dir='';
function zone(){return S>0&&mx<W*.28?'back':S<LAST?'fwd':''}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;mIn=true});
document.addEventListener('pointerleave',()=>mIn=false);
addEventListener('click',e=>{if(dragged){dragged=false;return}if(!ready||e.target.closest('button,a,#teaser'))return;const z=zone();if(z==='fwd')go(S+1);if(z==='back')go(S-1)});

/* ===== 2 · the brothers type their declaration ===== */
const decl=$('decl'),chars=[];let typed=false;
decl.querySelectorAll('p').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="c">${c}</span>`).join('')}</span>`).join(' ');chars.push(...p.querySelectorAll('.c'))});
const caret=document.createElement('span');caret.className='caret';
function typeDecl(){if(typed)return;typed=true;
 if(still){chars.forEach(c=>c.classList.add('t'));document.querySelector('.sign').classList.add('on');return}
 let i=0;(function k(){if(i<chars.length&&chars[chars.length-1].classList.contains('t'))i=chars.length;if(i>=chars.length){caret.remove();document.querySelector('.sign').classList.add('on');return}
  const c=chars[i++];c.classList.add('t');c.after(caret);
  setTimeout(k,/[.,]/.test(c.textContent)?180:6+Math.random()*12)})()}

/* ===== 3 · countdown to the launch: 25.01.2027, 12:00 Israel time (change when the hour is set) ===== */
const LAUNCH=Date.parse('2027-01-25T12:00:00+02:00'),cds=[...document.querySelectorAll('.cd')],cds2=[...document.querySelectorAll('.cd2')];
function countdown(){let d=Math.max(0,LAUNCH-Date.now())/1000;const D=Math.floor(d/86400);d-=D*86400;const h=Math.floor(d/3600);d-=h*3600;const m=Math.floor(d/60),s=Math.floor(d-m*60);
 const p=n=>String(n).padStart(2,'0');cds.forEach(el=>el.textContent=`${D} days · ${p(h)}:${p(m)}:${p(s)}`);cds2.forEach(el=>el.textContent=`T − ${D}d ${p(h)}:${p(m)}:${p(s)}`)}
countdown();setInterval(countdown,1000);

/* I'll be there: the invitation is accepted — nothing flies yet; that happens at the launch */
const rsvp=$('rsvp'),KEY='wb-rsvp';
function accepted(){rsvp.classList.add('done');rsvp.querySelector('span').textContent="You're in · see you on the 25th"}
try{if(localStorage.getItem(KEY))accepted()}catch(e){}
rsvp.onclick=()=>{accepted();boost=.6;try{localStorage.setItem(KEY,'1')}catch(e){}};

/* ===== teaser: the logo plays the film ===== */
const tz=$('teaser'),tv=tz.querySelector('video');
function teaser(on){tz.classList.toggle('on',on);tz.setAttribute('aria-hidden',!on);if(on){tv.currentTime=0;tv.play().catch(()=>{})}else tv.pause()}
$('logo').onclick=()=>teaser(true);tz.querySelector('.x').onclick=()=>teaser(false);tv.onended=()=>teaser(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&tz.classList.contains('on'))teaser(false)});

/* ===== ink follows the air: dark on sand, light on blue ===== */
const INK={dark:'#1d1b18',light:'#F4F4F6'},px=new Uint8Array(4);
function inkOf(x,y,el){const g=A.gl;if(!g)return;g.readPixels(cl(x*A.AS|0,0,air.width-1),cl((H-y)*A.AS|0,0,air.height-1),1,1,g.RGBA,g.UNSIGNED_BYTE,px);
 const lum=(.2126*px[0]+.7152*px[1]+.0722*px[2])/255,k=lum>(el.dataset.ink==='dark'?.5:.62)?'dark':'light';
 if(el.dataset.ink!==k){el.dataset.ink=k;return k}}
function sampleInk(){
 document.querySelectorAll('.ink,.quote .w,.type .w,#hint').forEach(el=>{const r=el.getBoundingClientRect();if(!r.width)return;
  const k=inkOf(r.left+r.width/2,r.top+r.height/2,el);if(k)el.style.color=INK[k]});
 const r=rsvp.getBoundingClientRect();if(r.width){const k=inkOf(r.left+r.width/2,r.top+r.height/2,rsvp);if(k){rsvp.style.background=INK[k];rsvp.style.color=INK[k==='dark'?'light':'dark']}}
 const k=inkOf(cx,cy,cur);if(k)cur.style.color=INK[k];
}

/* ===== the loop ===== */
let ready=false,t0=performance.now(),last=t0,airT=0,K=0,tick=0;
const hint=$('hint');let hx=W*.62,hy=H*.2;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(!ready){ready=true;document.body.classList.add('ready','at0');M[0].classList.add('on')}
 K=Math.min(1,K+dt*.8);   /* the air simply fades in */
 boost*=1-Math.min(1,dt*1.3);
 const gust=.5+.28*Math.sin(now/1000*.37)+.16*Math.sin(now/1000*.91+1.3);
 $('vel').textContent='v '+(7+gust*9+boost*40).toFixed(1).padStart(4,'0')+' m/s';
 airT+=dt*(still?.2:(.45+gust*.9)+boost*9);   /* between moments the wind rushes */
 A.draw(airT,K,{x:0,y:0,rx:0,ry:0},{x:cx,y:cy,on:mIn});
 /* the hint drifts with the wind, far away; a rush carries it off and it comes back from the left */
 hx+=dt*(18+boost*W*1.4);if(hx>W+200){hx=-420;hy=H*(.12+Math.random()*.2)}
 hint.style.transform=`translate(${hx}px,${hy+Math.sin(now/1300)*8}px) rotate(${-2+Math.sin(now/2100)*2.5}deg)`;
 cx+=(mx-cx)*Math.min(1,dt*18);cy+=(my-cy)*Math.min(1,dt*18);cur.style.transform=`translate(${cx}px,${cy}px)`;
 const z=ready?zone():'';if(z!==dir){dir=z;cur.className=z}
 if(++tick%6===0)sampleInk();
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
/* a click on the sheet finishes the typing at once */
document.querySelector('.decl').addEventListener('click',e=>{e.stopPropagation();chars.forEach(c=>c.classList.add('t'));caret.remove();document.querySelector('.sign').classList.add('on')});
