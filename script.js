{
/* ===== helpers ===== */
const $=id=>document.getElementById(id);
const fromHash=()=>{const h=decodeURIComponent((location.hash||'').slice(1));return h?h.split(/[-_ ]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1).toLowerCase()).join(' '):''};
const NAME=fromHash();if(NAME)$('who').textContent=NAME+", you're";
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P={span:32,gap:4.8,cam:24};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};

/* ===== cursor ===== */
const cur=$('cur');let cx=-100,cy=-100,mx=-9999,my=-9999,mIn=false;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;mIn=true;if(e.pointerType==='mouse')cur.style.opacity=1});
document.documentElement.addEventListener('pointerleave',()=>{mIn=false;cur.style.opacity=0});
document.addEventListener('pointerover',e=>cur.classList.toggle('hov',!!e.target.closest('button,a')));

/* ===== the air (shared/air.js) ===== */
const air=$('air'),A=WB.makeAir(air),ga=A.gl,AS=A.AS;let W=innerWidth,H=innerHeight;
function sizeAir(){W=innerWidth;H=innerHeight;A.size(W,H)}
sizeAir();
/* obstacles: the wing (an ellipse that follows the glider) and the cursor */
const wing={x:innerWidth/2,y:innerHeight/2,rx:0,ry:0};
let density=0,airSpeed=1;
function drawAir(t){A.draw(t*airSpeed,density,wing,{x:mx,y:my,on:mIn})}

/* ===== the machine (3D glider) ===== */
const ok3d=!!window.THREE;let R,sc,cam,GL,GS=.45,key;
if(ok3d){
R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});R.setClearColor(0x000000,0);R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
sc=new THREE.Scene();
WB.studio(THREE,R,sc);
cam=new THREE.PerspectiveCamera(36,1,.1,300);cam.position.set(0,1.2,30);cam.lookAt(0,1.2,0);
sc.add(new THREE.AmbientLight(0xffffff,.15));key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-8,14,10);sc.add(key);const rim=new THREE.DirectionalLight(0xdde4ff,.9);rim.position.set(10,4,-12);sc.add(rim);
GL=WB.makeGlider(THREE,P);sc.add(GL);
}
function size(){sizeAir();if(!ok3d)return;const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?58:36;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

let ux=0,uy=0,drag=null;

/* ===== the track: one sideways flight =====
   Q runs 0→1 through the launch, then each whole number is one screen to the right:
   2 About · 3 Gift Shop · 4 Events (the events themselves slide inside that screen). The logo's arrow points right; so does the site. */
const STOPS={launch:0,about:2,shop:3,events:4},LAST=4,track=$('track');
const navB=[...document.querySelectorAll('nav button')];
navB.forEach(b=>b.onclick=()=>{if(play)tunnel(false);target=STOPS[b.dataset.room];started=true});
document.querySelectorAll('.evt .nx').forEach(b=>b.onclick=()=>{const t=Math.round(target)+1;target=t>LAST?0:t;lock=performance.now()+1100});

/* ===== teaser: the logo plays the film ===== */
const tz=$('teaser'),tv=tz.querySelector('video');
function teaser(on){tz.classList.toggle('on',on);tz.setAttribute('aria-hidden',!on);if(on){tv.currentTime=0;tv.play().catch(()=>{})}else tv.pause()}
$('logo').onclick=()=>teaser(true);tz.querySelector('.x').onclick=()=>teaser(false);tv.onended=()=>teaser(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&tz.classList.contains('on'))teaser(false)});
/* ===== after "I'll be there": the wind tunnel is yours =====
   The invitation steps aside, the machine comes back to the middle, and dragging turns it in the air. */
let play=false,playK=0;
function tunnel(on){play=on;document.body.classList.toggle('in-tunnel',on);if(on){ux=0;uy=0}}
$('rsvp').onclick=e=>{e.currentTarget.firstChild.textContent="See you on the 25th ";setTimeout(()=>tunnel(true),900)};
$('backInv').onclick=()=>tunnel(false);

/* ===== scroll is the launch ===== */
let target=0,Q=0,p=0,ready=false,started=false,lastIn=0;
/* one gesture = one screen. The site moves, lands, and stays — no drifting.
   Stops: 0 opening · 1 invitation · 2 About · 3 Gift Shop · 4 Events */
let lock=0,acc=0,quietT=0,waitQuiet=false;
function step(d){if(!ready||play||performance.now()<lock)return;const t=cl(Math.round(target)+d,0,LAST);if(t===target)return;
 target=t;lock=performance.now()+1100;acc=0;if(!started&&d>0){started=true;$('scrollHint').style.opacity=0}}
const push=step; /* kept for the old callers */
const strip=$('evstrip'),fill=$('evfill'),tag=$('dragTag');
const stripMax=()=>strip.scrollWidth-strip.clientWidth;
function stripFill(){const m=stripMax(),w=Math.max(.12,strip.clientWidth/strip.scrollWidth);fill.style.width=(w*100)+'%';fill.style.left=(m>0?strip.scrollLeft/m*(1-w)*100:0)+'%'}
strip.addEventListener('scroll',stripFill);addEventListener('resize',stripFill);stripFill();
addEventListener('wheel',e=>{if(tz.classList.contains('on'))return;e.preventDefault();const now=performance.now(),d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 /* in Events, the wheel slides the events; only past the first one does it travel back */
 if(target===4&&Q>3.98&&e.target.closest('#events')&&!(d<0&&strip.scrollLeft<=0)&&!(d>0&&strip.scrollLeft>=stripMax()-1)){strip.scrollLeft+=d;quietT=now;waitQuiet=true;return}
 /* a trackpad keeps sending wheel events after the fingers lift: wait for a quiet moment before the next step */
 const gap=now-quietT;quietT=now;
 if(gap>350){acc=0;waitQuiet=false} /* a new gesture */
 if(waitQuiet||now<lock)return;acc+=d;if(Math.abs(acc)>30){step(Math.sign(acc));waitQuiet=true}},{passive:false});
/* drag anywhere: a clear pull left goes forward, right goes back */
let sd=null;strip.addEventListener('pointerdown',e=>{sd={x:e.clientX,s:strip.scrollLeft};e.stopPropagation()});
addEventListener('pointermove',e=>{if(sd)strip.scrollLeft=sd.s-(e.clientX-sd.x);const over=!!e.target.closest('#evstrip');tag.classList.toggle('on',over);if(over)tag.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`});
addEventListener('pointerup',()=>{sd=null});
addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a,video,#evstrip'))return;drag={x:e.clientX,y:e.clientY,x0:e.clientX}});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;
 if(play){uy+=dx*.008;ux=cl(ux+dy*.006,-1.2,1.2)}});
addEventListener('pointerup',()=>{if(drag&&!play){const d=drag.x-drag.x0;if(Math.abs(d)>70)step(d<0?1:-1)}drag=null});addEventListener('pointercancel',()=>{drag=null});
let ty=null,tx=null;addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
addEventListener('touchmove',e=>{e.preventDefault()},{passive:false});
addEventListener('touchend',e=>{if(ty===null)return;const t=e.changedTouches[0],d=(ty-t.clientY)+(tx-t.clientX);if(Math.abs(d)>50)step(d>0?1:-1);ty=null});
addEventListener('keydown',e=>{if(tz.classList.contains('on'))return;
 if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)&&e.target.tagName!=='BUTTON'){e.preventDefault();step(1)}
 if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();step(-1)}
 if(e.key==='Escape'){if(play)tunnel(false);else target=0}});

/* ===== loading: the tunnel spins up ===== */
let t0=performance.now(),loadT=0,phase=0;const LOAD=still?.2:3.2;
function finishLoad(){phase=1;$('load').classList.add('big');setTimeout(()=>{$('load').style.opacity=0;['hdr','hudL','hudR'].forEach(i=>$(i).style.opacity=1);$('scrollHint').style.opacity=.8;ready=true;phase=2},still?50:1500)}

/* ===== type follows the background =====
   Every few frames, read the air under each text block: on sand the ink turns dark, on blue it turns light. */
const INK={dark:['#1d1b18','rgba(29,27,24,.66)'],light:['#F4F4F6','rgba(244,244,246,.72)']};
const tracked=['.brand','#hudL','#hudR','#scrollHint','#load','#b1','#inv','#cur'].map(q=>document.querySelector(q));
const px=new Uint8Array(4);let tick=0;
function sampleInk(){if(!ga||Q>1.45)return;
 tracked.forEach(el=>{let x,y;
  if(el===cur){x=cx;y=cy}else{const r=el.getBoundingClientRect();if(!r.width)return;x=r.left+r.width/2;y=r.top+r.height/2}
  ga.readPixels(Math.max(0,x*AS|0),Math.max(0,(H-y)*AS|0),1,1,ga.RGBA,ga.UNSIGNED_BYTE,px);
  const lum=(.2126*px[0]+.7152*px[1]+.0722*px[2])/255,k=lum>(el.dataset.ink==='dark'?.5:.62)?'dark':'light'; /* hysteresis: no flicker at the edge */
  if(el.dataset.ink!==k){el.dataset.ink=k;el.style.setProperty('--fg',INK[k][0]);el.style.setProperty('--mute',INK[k][1]);el.style.setProperty('--on',k==='dark'?'#F4F4F6':'#1d1b18')}})}

/* ===== countdown to the launch: 25.01.2027, 12:00 Israel time (change LAUNCH when the hour is set) ===== */
const LAUNCH=Date.parse('2027-01-25T12:00:00+02:00'),cds=[...document.querySelectorAll('.cd')];
function countdown(){let d=Math.max(0,LAUNCH-Date.now())/1000;const D=Math.floor(d/86400);d-=D*86400;const h=Math.floor(d/3600);d-=h*3600;const m=Math.floor(d/60),s=Math.floor(d-m*60);
 const t=`T − ${D}d ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;cds.forEach(el=>el.textContent=t)}
countdown();setInterval(countdown,1000);

/* ===== gusts: the wind is never steady =====
   gust() is 0 (lull) … 1 (strong gust); the air speeds up with it and the machine answers it. */
const gust=t=>{const v=.5+.28*Math.sin(t*.37)+.16*Math.sin(t*.91+1.3)+.09*Math.sin(t*2.3+.4)+.05*Math.sin(t*4.7);return cl(v,0,1)};
let G=.5,Gp=.5;

/* ===== main loop ===== */
let last=performance.now(),enter=0,roomK=0,airT=0,dir='',dirT=0,mvFrom=0,mvTo=0,mvT=1;const V=ok3d?new THREE.Vector3():null;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;const t=now/1000;
 cx+=(mx-cx)*Math.min(1,dt*18);cy+=(my-cy)*Math.min(1,dt*18);cur.style.transform=`translate(${cx}px,${cy}px)`;
 if(phase===0){loadT=Math.min(1,(now-t0)/1000/LOAD);$('pct').textContent=String(Math.round(loadT*100)).padStart(3,'0');density=.15+loadT*.85;airSpeed=.3+loadT*.7;if(loadT>=1)finishLoad()}
 const prevP=Q;if(target!==mvTo){mvFrom=Q;mvTo=target;mvT=0}mvT=Math.min(1,mvT+dt/(still?.01:1.05));const e2=mvT<.5?4*mvT*mvT*mvT:1-Math.pow(-2*mvT+2,3)/2;Q=lerp(mvFrom,mvTo,e2);p=Math.min(Q,1);
 const v=Q-prevP;if(Math.abs(v)>2e-4){dir=v>0?'fwd':'back';dirT=now}else if(now-dirT>500)dir='';
 cur.style.visibility=tag.classList.contains('on')?'hidden':'';cur.classList.toggle('fwd',dir==='fwd');cur.classList.toggle('back',dir==='back');
 const tk=Math.max(Q-1,0);track.style.transform=`translate3d(${(-tk*100).toFixed(3)}vw,0,0)`;
 document.body.classList.toggle('in-screens',Q>1.45);
 const at=Q<1.5?'launch':Q<2.5?'about':Q<3.5?'shop':'events';navB.forEach(b=>b.setAttribute('aria-current',b.dataset.room===at));
 if(phase===2)enter+=(1-enter)*Math.min(1,dt*1.4);
 roomK=cl(Q-1,0,1);
 /* beats */
 /* beats travel right→left, like the arrow: each one enters from the right and leaves to the left */
 const slide=(el,a,b,c,d,base)=>{const i=sm(a,b,p),o=sm(c,d,p);el.style.opacity=i*(1-o)*(1-roomK);el.style.transform=base+`translateX(${((1-i)*18-o*18).toFixed(2)}vw)`};
 slide($('b1'),-1,0,.3,.45,'translateY(-50%) ');$('b1').style.opacity*=enter;
 const inv=sm(.78,.95,p)*(1-roomK)*(1-playK);$('inv').style.opacity=inv;$('inv').style.transform=`translate(-50%,-50%) translateX(${((1-inv)*18).toFixed(2)}vw)`;$('inv').style.pointerEvents=inv>.9?'auto':'none';if(phase>0)density=1-.6*Math.max(inv,roomK*.6);
 Gp=G;G=still?.5:gust(t);const gv=(G-Gp)/Math.max(dt,1e-3); /* gust strength and how fast it is changing */
 $('vel').textContent='v '+(7+G*9).toFixed(1).padStart(4,'0')+' m/s';
 if(ok3d){
  playK+=((play?1:0)-playK)*Math.min(1,dt*2.2);
  if(!drag&&!play){ux*=1-Math.min(1,dt*1.6);uy*=1-Math.min(1,dt*1.6)}
  const show=sm(.3,.62,p),away=sm(.72,.92,p);
  /* starts side-on in the stream, turns toward you, then rises away */
  const gx=lerp(lerp(3.5,-5.4,show),-1.2,away)-cl(Q-1,0,1.3)*19.5*cam.aspect,gy=lerp(-1,0,enter)+(still?0:(G-.5)*1.4+Math.sin(t*1.1)*.12)+away*11; /* a gust lifts it, a lull lets it sink */
  GL.position.set(lerp(gx,0,playK),lerp(gy,-.4+(still?0:Math.sin(t*1.1)*.25),playK),lerp(lerp(0,-24,away),2,playK));
  GL.rotation.set(lerp(lerp(.12,.62,show)-away*.35,.35,playK)+ux+(still?0:(G-.5)*.22+Math.sin(t*9.)*.012*G*G),lerp(lerp(-.9,-.15,show),-.5,playK)+(still?0:Math.sin(t*.45)*.06)+uy,lerp(-.06,.03,show)+(still?0:Math.sin(t*.8)*.05*playK+cl(gv,-1,1)*.18+(G-.5)*.12)); /* it banks as the wind changes */
  GL.scale.setScalar(Math.max(.0001,lerp(GS*enter*lerp(1,.55,away)*(1-sm(.84,.94,p)),GS*1.05,playK)));
  R.render(sc,cam);
  /* project the wing to screen to steer the air around it */
  V.set(0,1.2+P.gap/2,0).applyMatrix4(GL.matrixWorld).project(cam);
  wing.x=(V.x*.5+.5)*W;wing.y=(-V.y*.5+.5)*H;const s=GL.scale.x*enter;wing.rx=W*.2*s/.3*lerp(1,.75,show)*(1-away*.4);wing.ry=wing.rx*lerp(.18,.42,show);
 }
 airT+=dt*airSpeed*(.45+1.3*G);drawAir(airT);if(++tick%8===0)sampleInk();
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
if(!ok3d)document.body.insertAdjacentHTML('beforeend','<p class="no3d">The 3D view could not load here.</p>');
}
