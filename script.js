/* The invitation. Native scrolling drives one continuous camera:
   the line → the brothers' declaration → into the workshop → out to the dunes → the invitation.
   Everything you can tune lives in src/config.js. */
const $=id=>document.getElementById(id),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const air=$('air'),A=WB.makeAir(air);let W=innerWidth,H=innerHeight;
const CFG=WB_CONFIG,KH=CFG.journey.mode==='kh',HANGAR=CFG.journey.mode==='hangar'||CFG.journey.mode==='scene'||KH,SCENE=CFG.journey.mode==='scene'||KH,ROOMS=CFG.journey.mode==='rooms'||HANGAR,WORLD=CFG.journey.on!==false&&(CFG.journey.mode==='world'||ROOMS),JON=CFG.journey.on!==false&&!WORLD,
 WPH=WORLD&&!ROOMS?CFG.journey.stills.filter(s=>s.world!==false).map((s,i)=>({stop:2+i,src:s.src,depth:s.depth||s.src.replace('.jpg','-depth.png'),relief:s.relief,chapter:s.chapter})):[],
 ST=JON?CFG.stops:KH?{quote:0,declaration:1,journeyFrom:99,journeyTo:100,invitation:3}:HANGAR?{quote:0,declaration:1,journeyFrom:99,journeyTo:100,invitation:4}:ROOMS?{quote:0,declaration:1,journeyFrom:99,journeyTo:100,invitation:6}:WORLD?{quote:0,declaration:1,journeyFrom:99,journeyTo:100,invitation:4}:{quote:0,declaration:1,journeyFrom:99,journeyTo:100,invitation:2},J0=ST.journeyFrom,J1=ST.journeyTo,MODE=CFG.journey.mode;
/* depth mode reuses the WebGL photo walk, with a straight-ahead path built from the stills */
if(MODE==='depth'){const s=CFG.journey.stills;WB.BEATS=[{img:0,c:s[0].focus,z:s[0].from,cool:0},{img:0,c:s[0].focus,z:s[0].to,cool:.2,bloom:1},{img:1,c:s[1].focus,z:s[1].from,cool:.2},{img:1,c:s[1].focus,z:s[1].to,cool:.2}]}
const SKY=KH?WB.makeDunes($('sky'),CFG.journey):SCENE?WB.makeScene($('sky'),CFG.journey):HANGAR?WB.makeHangar($('sky'),CFG.journey):ROOMS?WB.makeRooms($('sky'),CFG.journey):WORLD?WB.makeWorld($('sky'),CFG.journey):WB.makeSky($('sky'),JON?2:3),JR=MODE==='depth'?WB.makeJourney($('jr')):{size(){},draw(){}},SC=WB.makeScrub($('ph'),$('pt'),CFG),SND=WB.makeAudio(CFG);
if(ROOMS)document.body.classList.add('rooms');if(KH)document.body.classList.add('kh');
const BW=HANGAR&&!SCENE?WB.makeBikeWing():null;
/* launch day (or ?launch to preview): the curtain falls on the glider, and one question */
const FLYQ=(ROOMS||KH)&&SKY.launched?(()=>{const d=document.createElement('div');d.id='flyq';
  d.innerHTML=`<p>Anyone want to fly?</p><a class="mono" href="fly/${/[?&]launch\b/.test(location.search)?'?preview':''}">Fly</a>`;document.body.appendChild(d);return d})():null;
function size(){W=innerWidth;H=innerHeight;A.size(W,H);SKY.size(W,H);JR.size(W,H);SC.size(W,H)}addEventListener('resize',size);size();

/* ===== who is invited: naamaschwarz.com/#eden ===== */
const guest=decodeURIComponent(location.hash.slice(1)).replace(/[-_]/g,' ').trim();
if(guest)$('who').textContent=guest.replace(/\b\w/g,c=>c.toUpperCase())+', you are';

/* ===== the line, word by word (each word reads the air under it) ===== */
const q=$('quote');q.innerHTML=q.textContent.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`+(i===1?'<br>':'')).join(' ');   /* Everything is / possible if you try — as in the Figma */

/* ===== the flight: scroll flies the camera forward; the three moments wait along the way =====
   Continuous like a camera move, but when you stop it settles softly on the nearest moment (no seasickness). */
const M=[...document.querySelectorAll('.m')],LAST=ST.invitation;$('m3').dataset.at=LAST;let P=0,PV=0,PT=0,boost=0,S=0;
if('scrollRestoration' in history)history.scrollRestoration='manual';
const HOLD=ROOMS?1.4:0;   /* the letter: the screen rests on it for a stretch of scrolling before moving on */
const toP=r=>r<1?r:r<1+HOLD?1:r-HOLD,toR=p=>p<=1?p:p+HOLD;
$('scroll').style.height=`${(LAST+1+HOLD)*100}vh`;   /* one screen of scroll per stop */
const stopY=n=>toR(cl(n,0,LAST))*innerHeight;
function go(n){scrollTo({top:stopY(Math.round(n)),behavior:'smooth'})}
/* chapter ticks: the line, the declaration, each journey chapter, the invitation */
const NCH=SC.chapters.length,TICKS=JON?[ST.quote,ST.declaration,...SC.chapters.map((c,i)=>J0+i*(J1-J0)/NCH),ST.invitation]:KH?[0,1,2,3]:HANGAR?[0,1,2,3,4]:ROOMS?[0,1,2,3,4,5,6]:WORLD?[0,1,2,3,4]:[ST.quote,ST.declaration,ST.invitation];
const rail=$('rail'),labels=JON?['The line','The declaration',...SC.chapters,'The invitation']:KH?['The line','The letter','Kitty Hawk','The invitation']:HANGAR?['The line','The declaration','The bicycle','The hangar','The invitation']:ROOMS?['The line','The declaration','The street','The shop','The back door','The workshop','The invitation']:WORLD?['The line','The declaration','The door','The workshop','The invitation']:['The line','The declaration','The invitation'];
TICKS.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.style.top=`${t/LAST*100}%`;b.setAttribute('aria-label',labels[i]);
 b.onclick=e=>{e.stopPropagation();scrollTo({top:toR(t)*innerHeight,behavior:'smooth'})};rail.appendChild(b)});
const ticks=[...rail.querySelectorAll('button')];
$('snd').onclick=e=>{e.stopPropagation();const on=SND.toggle();$('snd').textContent=on?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',on)};
/* each moment comes from far away, holds, then flies past you */
function place(){M.forEach(el=>{const r=P-(+el.dataset.at),a=Math.abs(r);
 if(WORLD&&el.id==='m3'){   /* the ending: once the dunes have settled, the invitation rises gently into place (no flying in) */
  const k=cl((P-(LAST-.38))/.33,0,1),e=k*k*(3-2*k);
  el.style.visibility=e>0?'visible':'hidden';el.style.opacity=e.toFixed(3);el.style.filter=e<.98?`blur(${((1-e)*5).toFixed(1)}px)`:'none';
  el.style.transform=`translate3d(0,${((1-e)*26).toFixed(1)}px,0)`;el.classList.toggle('on',e>.5);return}
 if(a>=1){el.style.visibility='hidden';el.style.opacity=0;el.classList.remove('on');return}
 const sc=r<0?Math.pow(2,r*2.6):1+r*r*5+r*1.5,op=r<0?cl(1+r*1.35,0,1):cl(1-r*1.6,0,1),bl=r<0?-r*6:r*18;   /* from deep in the air, then past you */
 el.style.visibility='visible';el.style.opacity=op;el.style.filter=bl>.2?`blur(${bl.toFixed(1)}px)`:'none';
 el.style.transform=`translate3d(0,${(r*-3).toFixed(2)}vh,0) scale(${sc.toFixed(4)})`;
 if(a<.35&&!el.classList.contains('on')){el.classList.add('on');if(el.id==='m2')letterArrives()}else if(a>.6&&el.classList.contains('on')){el.classList.remove('on');if(el.id==='m2'&&PL&&!opened)PL.leave()}});
 document.body.classList.toggle('at0',P<.5);if(P>.15)document.body.classList.add('moved')}

/* the cursor is the arrow: it says where a click takes you */
const cur=$('cur');let mx=W/2,my=H/2,cx=mx,cy=my,mIn=false,dir='';
function zone(){if(KH&&P>LAST-.5)return '';return P>.5&&mx<W*.28?'back':P<LAST-.5?'fwd':''}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;mIn=true});
document.addEventListener('pointerleave',()=>mIn=false);
addEventListener('click',e=>{if(!ready||e.target.closest('button,a,#teaser,.decl,#rail'))return;const z=zone();if(z==='fwd')go(Math.round(P)+1);if(z==='back')go(Math.round(P)-1)});

/* ===== 2 · the brothers type their declaration ===== */
const decl=$('decl'),chars=[];let typed=false;
decl.querySelectorAll('p').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="c">${c}</span>`).join('')}</span>`).join(' ');chars.push(...p.querySelectorAll('.c'))});chars.forEach(c=>c.style.setProperty('--k',(.72+Math.random()*.28).toFixed(2)));
const caret=document.createElement('span');caret.className='caret';
/* the letter comes as a paper plane: click it (or keep scrolling) and it unfolds into the letter, then the ink writes (29.12) */
const LINES=SCENE&&WB.makeLines?WB.makeLines($('lines'),'#quote .w'):null;if(LINES)document.body.classList.add('lines');
const PL=window.__PL=SCENE&&WB.makePlane?WB.makePlane($("plane")):null,DECL=document.querySelector('.decl');let opened=!PL;if(PL)DECL.classList.add('sealed');
function letterArrives(){if(opened)typeDecl();else PL.arrive()}
function openLetter(){if(opened||!PL)return;PL.open(()=>{const r=DECL.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}},()=>{opened=true;DECL.classList.remove('sealed');document.body.classList.remove('hand');typeDecl()})}
if(PL){addEventListener('click',e=>{if(!opened&&PL.hit(e.clientX,e.clientY)){e.stopImmediatePropagation();e.preventDefault();openLetter()}},true);
 addEventListener('mousemove',e=>{if(opened)return;const h=PL.hit(e.clientX,e.clientY);PL.hover(h);document.body.classList.toggle('hand',h)});
 addEventListener('scroll',()=>{if(!opened&&PL.state==='idle'&&scrollY/innerHeight>1.75)openLetter()},{passive:true})}
function typeDecl(){if(typed)return;typed=true;
 if(still){chars.forEach(c=>c.classList.add('t'));document.querySelector('.sign').classList.add('on');return}
 let i=0;(function k(){if(i<chars.length&&chars[chars.length-1].classList.contains('t'))i=chars.length;if(i>=chars.length){caret.remove();document.querySelector('.sign').classList.add('on');return}
  const c=chars[i++];c.classList.add('t');c.after(caret);
  setTimeout(k,/[.,]/.test(c.textContent)?180:6+Math.random()*12)})()}

/* ===== 3 · countdown to the launch: 25.01.2027, 12:00 Israel time (change when the hour is set) ===== */
const LAUNCH=Date.parse(CFG.launch),cds=[...document.querySelectorAll('.cd')],cds2=[...document.querySelectorAll('.cd2')];
function countdown(){let d=Math.max(0,LAUNCH-Date.now())/1000;const D=Math.floor(d/86400);d-=D*86400;const h=Math.floor(d/3600);d-=h*3600;const m=Math.floor(d/60),s=Math.floor(d-m*60);
 const p=n=>String(n).padStart(2,'0');cds.forEach(el=>el.textContent=`${D} days · ${p(h)}:${p(m)}:${p(s)}`);cds2.forEach(el=>el.textContent=`T − ${D}d ${p(h)}:${p(m)}:${p(s)}`)}
countdown();setInterval(countdown,1000);

/* I'll be there: the invitation is accepted — nothing flies yet; that happens at the launch */
const rsvp=$('rsvp'),KEY='wb-rsvp';
function accepted(){rsvp.classList.add('done');rsvp.querySelector('span').textContent="You're in · see you on the 25th"}
try{if(localStorage.getItem(KEY))accepted()}catch(e){}
rsvp.onclick=()=>openSign();
/* the answer is a signature: the guest signs a small card in ink; the signature is then printed on the curtain */
const SIGN=$('sign'),pad=$('pad'),px_=pad.getContext('2d');let inked=false,lastPt=null;
try{const d=localStorage.getItem('wb-sign');if(d){const im=new Image();im.src=d;window.WB_SIGN=im;im.onload=()=>SKY.refresh&&SKY.refresh()}}catch(e){}
function openSign(){if(rsvp.classList.contains('done'))return;SIGN.hidden=false;requestAnimationFrame(()=>SIGN.classList.add('on'));const r=pad.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
  pad.width=r.width*d;pad.height=r.height*d;px_.setTransform(d,0,0,d,0,0);px_.clearRect(0,0,r.width,r.height);inked=false;$('padOk').disabled=true}
function closeSign(){SIGN.classList.remove('on');setTimeout(()=>SIGN.hidden=true,500)}
const ptOf=e=>{const r=pad.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()}};
pad.addEventListener('pointerdown',e=>{pad.setPointerCapture(e.pointerId);lastPt=ptOf(e)});
pad.addEventListener('pointermove',e=>{if(!lastPt)return;const p=ptOf(e),d=Math.hypot(p.x-lastPt.x,p.y-lastPt.y),v=d/Math.max(1,p.t-lastPt.t);
  px_.strokeStyle='#1f1a14';px_.lineCap='round';px_.lineWidth=Math.max(1.1,3.2-v*1.6);   /* a dip pen: slow is thick, fast is thin */
  px_.beginPath();px_.moveTo(lastPt.x,lastPt.y);px_.lineTo(p.x,p.y);px_.stroke();lastPt=p;if(!inked&&d>0){inked=true;bpOk()}});
['pointerup','pointercancel','pointerleave'].forEach(t=>pad.addEventListener(t,()=>lastPt=null));
$('padClear').onclick=()=>{px_.clearRect(0,0,pad.width,pad.height);inked=false;$('padOk').disabled=true};
$('signX').onclick=closeSign;SIGN.addEventListener('click',e=>{if(e.target===SIGN)closeSign()});
const bpOk=()=>{$('padOk').disabled=!(inked&&$('bpName').value.trim()&&$('bpTel').value.replace(/\D/g,'').length>=7)};
['bpName','bpTel'].forEach(i=>$(i).addEventListener('input',()=>{bpOk();if(i==='bpName')$('stubName').textContent=$('bpName').value.trim()||'—'}));
pad.addEventListener('pointerup',bpOk);
$('bp').onsubmit=e=>{e.preventDefault();$('padOk').click()};
$('padOk').onclick=()=>{bpOk();if($('padOk').disabled)return;const d=pad.toDataURL('image/png');try{localStorage.setItem('wb-sign',d);localStorage.setItem(KEY,'1');localStorage.setItem('wb-pass',JSON.stringify({name:$('bpName').value.trim(),tel:$('bpTel').value.trim(),flight:REC}))}catch(e){}   /* (the reminder text message is the next step: it needs a sending service) */
  const im=new Image();im.src=d;window.WB_SIGN=im;im.onload=()=>SKY.refresh&&SKY.refresh();accepted();boost=.6;closeSign()};
/* Kitty Hawk: hold to launch the glider; its flight goes on your boarding pass (29.12) */
let REC=null;
if(KH){const hold=$('hold'),bar=hold.querySelector('i'),txt=hold.querySelector('span'),canHold=e=>P>LAST-.25&&SIGN.hidden&&!e.target.closest('button,a,input,#sign,#rail,#teaser,#flyq');
 addEventListener('pointerdown',e=>{if(canHold(e)){SKY.hold(true);hold.classList.add('on')}});
 addEventListener('pointerup',()=>{if(SKY.state==='charge'){SKY.hold(false);hold.classList.remove('on');txt.textContent='Up she goes…'}});
 (function tick(){bar.style.transform=`scaleX(${SKY.state==='charge'?SKY.charge:0})`;requestAnimationFrame(tick)})();
 SKY.onLand(r=>{REC=r;const s=r.seconds.toFixed(1),f=Math.round(r.feet);txt.textContent=`${s} seconds · ${f} feet. Hold to fly again`;
  const b=$('bpRec');if(b)b.textContent=`${s} seconds, ${f} feet`;if(!rsvp.classList.contains('done'))setTimeout(()=>{if(SIGN.hidden&&!rsvp.classList.contains('done'))openSign()},1400)})}
if(ROOMS){addEventListener('click',e=>{if(P>LAST-.3&&SKY.onCloth(e.clientX,e.clientY))rsvp.click()});
 addEventListener('mousemove',e=>{if(P>LAST-1)document.body.classList.toggle('hand',P>LAST-.3&&SKY.onCloth(e.clientX,e.clientY))})}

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
 document.querySelectorAll('.ink').forEach(el=>{const r=el.getBoundingClientRect();if(!r.width)return;
  const k=inkOf(r.left+r.width/2,r.top+r.height/2,el);if(k)el.style.color=INK[k]});
 const r=rsvp.getBoundingClientRect();if(r.width){const k=inkOf(r.left+r.width/2,r.top+r.height/2,rsvp);if(k){rsvp.style.background=INK[k];rsvp.style.color=INK[k==='dark'?'light':'dark']}}
 const k=inkOf(cx,cy,cur);if(k)cur.style.color=INK[k];
}


/* ===== the loop ===== */
let WREV=0,WMIST=0,WCALM=1,bank=0,zf=0,pxs=0,pys=0,ready=false,t0=performance.now(),last=t0,airT=0,K=0,tick=0;

function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(!ready){ready=true;document.body.classList.add('ready','at0')}
 PT=toP(scrollY/innerHeight);if(BW)BW.set(P);const P0=P;P+=(PT-P)*(1-Math.exp(-dt*CFG.scroll.smoothing));if(Math.abs(PT-P)<1e-4)P=PT;   /* time-independent smoothing of native scroll */
 PV=(P-P0)/Math.max(dt,1e-3);const speed=Math.abs(PV);boost=Math.max(boost*(1-Math.min(1,dt*2)),Math.min(1,speed*.8));place();
 bank+=(PV*5-bank)*Math.min(1,dt*3);const sp=Math.min(1,Math.abs(PV)*.9);
 $('stage').style.transform=`perspective(1200px) rotateX(${(sp*7*WCALM).toFixed(2)}deg) rotate(${cl(-bank*.5*WCALM,-5,5).toFixed(2)}deg)`;
 air.style.transform=`rotate(${cl(-bank*.7*WCALM,-6,6).toFixed(2)}deg) scale(${(1.08+sp*.22*WCALM).toFixed(3)})`;   /* in flight: the view banks into the turn, pitches, and the field of view opens up */
 $('rush').style.opacity=(sp*WCALM).toFixed(3);
 const ja=JON?cl((P-1.25)/.75,0,1):0;
 $('sky').style.opacity=(1-ja).toFixed(3);if(ja<1){const r=SKY.draw(P,sp,bank,pxs,pys,now/1000);if(r){$('bloom').style.opacity=(r.bloom||0).toFixed(3);WCALM=r.calm??1;WMIST=r.mist||0;WREV=r.reveal||0}}   /* the 3D sky you fly through */
 const js=cl((P-J0)/(J1-J0),0,1);   /* 0…1 through the journey */
 rail.style.setProperty('--p',(P/LAST).toFixed(4));let near=0;TICKS.forEach((t,i)=>{if(Math.abs(P-t)<Math.abs(P-TICKS[near]))near=i});ticks.forEach((b,i)=>b.classList.toggle('here',i===near));
 if(SND.on&&ROOMS)SND.set({air:.35,room:1,hum:0,coast:0});else if(SND.on&&WORLD){const ss=(a,b)=>cl((P-a)/(b-a),0,1);SND.set({air:1-ss(2.1,2.5),room:ss(2.1,2.5)*(1-ss(3.3,3.6)),hum:0,coast:ss(3.3,3.6)})}
 else if(SND.on){const ch=SC.chapterAt(js);SND.set({air:1-ja,room:ja*((ch.workshop||0)+(ch.departure||0)),hum:ja*(ch.windbox||0),coast:ja*(ch.dunes||0)})}   /* the sound follows the picture */
 if(MODE==='depth')JR.draw(js*(WB.BEATS.length-1)-(1-ja)*.6,pxs,pys,now/1000,ja);
 SC.draw(js,MODE==='depth'?0:sp,pxs,pys,now/1000,MODE==='depth'?0:ja);
 if(MODE==='depth')SC.draw(js,sp,pxs,pys,now/1000,0);   /* (particles only drawn with the 2D layer) */
 K=Math.min(1,K+dt*.8);   /* the air simply fades in */
 const gust=.5+.28*Math.sin(now/1000*.37)+.16*Math.sin(now/1000*.91+1.3);
 $('vel').textContent='v '+(7+gust*9+boost*40).toFixed(1).padStart(4,'0')+' m/s';
 airT+=dt*(still?.1:(.2+gust*.4)+boost*1.4)+(ROOMS?dt*.45:0);   /* the fog keeps drifting even when you stop */   /* between moments the wind rushes */
 pxs+=((mx/W-.5)-pxs)*Math.min(1,dt*2.5);pys+=((.5-my/H)-pys)*Math.min(1,dt*2.5);
 zf+=dt*.022+(P-P0)*4.2;   /* each moment is far away: a real stretch of flying between them */   /* always flying in; scrolling flies further (or back) */
 if(FLYQ&&KH){const k=cl((P-(LAST-.15))/.15,0,1);FLYQ.style.opacity=k.toFixed(3);FLYQ.style.pointerEvents=k>.5?'auto':'none'}
 else if(FLYQ){const k=cl((WREV-.9)/.1,0,1);document.body.classList.toggle('revealed',WREV>.5);FLYQ.style.opacity=k.toFixed(3);FLYQ.style.pointerEvents=k>.5?'auto':'none'}
 if(SCENE){const u=cl((P-1.95)/.5,0,1),b=1-u*u*(3-2*u);air.style.opacity=0;document.body.classList.remove('onblue');LINES&&LINES.draw(performance.now()/1000,b)}   /* the opening is the field of blue lines now (30.12) */   /* the blue sky of the opening; it gives way to the fog as you fly in */
 else if(ROOMS){air.style.opacity=WMIST.toFixed(3);if(WMIST>.002)A.draw(airT,K,{x:0,y:0,rx:0,ry:0},{x:cx,y:cy,on:mIn},zf,pxs,pys,1)}   /* the morning mist the street comes out of */
 else if(ja<1&&!(WORLD&&P>2.34&&P<3.38))A.draw(airT,K,{x:0,y:0,rx:0,ry:0},{x:cx,y:cy,on:mIn},zf,pxs,pys,WMIST);   /* the air rests while you are inside the photographs */
 cx+=(mx-cx)*Math.min(1,dt*18);cy+=(my-cy)*Math.min(1,dt*18);cur.style.transform=`translate(${cx}px,${cy}px)`;
 const z=ready?zone():'';if(z!==dir){dir=z;cur.className=z}
 /* no dark text: everything stays white (Naama, 22.12) */
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
/* a click on the sheet finishes the typing at once */
document.querySelector('.decl').addEventListener('click',e=>{e.stopPropagation();chars.forEach(c=>c.classList.add('t'));caret.remove();document.querySelector('.sign').classList.add('on')});
