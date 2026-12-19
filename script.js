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

/* ===== the air: sky meets sand, as a computed fluid =====
   A slow, soft gradient — Kitty Hawk night-blue on the left, dune sand on the right —
   drifting left→right like wind, and pushed aside a little by the wing and the cursor. */
const air=$('air'),ga=air.getContext('webgl');let W=0,H=0;const AS=.5; /* drawn at half size: it is soft anyway */
const FS=`precision highp float;
uniform vec2 R;uniform float T,K;uniform vec4 Wg;uniform vec3 M;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.45;}return s/.85;}
float th(float v){float e=exp(2.*clamp(v,-9.,9.));return (e-1.)/(e+1.);}
float defl(vec2 p,vec2 o,float w,float a){return a*R.y*th((p.y-o.y)/(R.y*.1))*exp(-pow((p.x-o.x)/w,2.));}
vec3 C(float r,float g,float b){return vec3(r,g,b)/255.;}
vec3 pal(float v){
 vec3 c=mix(C(14.,30.,80.),C(40.,78.,140.),smoothstep(0.,.3,v));
 c=mix(c,C(110.,140.,175.),smoothstep(.3,.52,v));c=mix(c,C(196.,192.,184.),smoothstep(.52,.72,v));
 c=mix(c,C(222.,208.,186.),smoothstep(.72,.88,v));return mix(c,C(240.,230.,214.),smoothstep(.88,1.,v));}
void main(){vec2 p=gl_FragCoord.xy;
 float y=p.y-step(2.,Wg.z)*defl(p,Wg.xy,R.x*.22,.06)-M.z*defl(p,M.xy,R.y*.15,.03);
 /* the air as a computed fluid: noise warped by noise warped by noise, drifting left→right */
 vec2 q=vec2((p.x-T*R.y*.16)/R.y*.42,y/R.y*1.15); /* stretched along the wind */
 vec2 a=vec2(fbm(q+vec2(T*.09,0.)),fbm(q+vec2(5.2,1.3)+vec2(T*.06,-T*.02)));
 vec2 b=vec2(fbm(q+3.5*a+vec2(1.7,9.2)+T*.05),fbm(q+3.5*a+vec2(8.3,2.8)-T*.04));
 vec2 qb=q+3.*b;float f=fbm(qb);
 /* light it like a sculpted surface: the folds catch the light */
 float e=.012;vec3 nn=normalize(vec3(-(fbm(qb+vec2(e,0.))-f)/e*.15,-(fbm(qb+vec2(0.,e))-f)/e*.15,1.)); /* smooth normals from the field itself */
 vec3 L=normalize(vec3(-.4,.6,.7));float dif=max(dot(nn,L),0.);float spec=pow(max(dot(reflect(-L,nn),vec3(0,0,1)),0.),14.);
 float g=pow(clamp((p.x/R.x-.15)/.85,0.,1.),1.05);
 float v=clamp(f*.9+.8*g-.42+.12*(b.x-.5),0.,1.);
 vec3 c=pal(v)*(.7+.46*dif)+spec*.3*vec3(1.,.97,.92);
 /* fine flow lines inside the fluid, like data */
 float rid=1.-abs(2.*fract(f*5.+b.y*1.5)-1.);c+=smoothstep(.965,1.,rid)*.045*vec3(.85,.9,1.);
 c=mix(C(14.,30.,80.),c,K);
 c+=(h(p+fract(T))-.5)*.02;gl_FragColor=vec4(c,1.);}`;
let U={};
if(ga){const sh=(t,src)=>{const s=ga.createShader(t);ga.shaderSource(s,src);ga.compileShader(s);return s},pr=ga.createProgram();
 ga.attachShader(pr,sh(ga.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));ga.attachShader(pr,sh(ga.FRAGMENT_SHADER,FS));ga.linkProgram(pr);ga.useProgram(pr);
 ga.bindBuffer(ga.ARRAY_BUFFER,ga.createBuffer());ga.bufferData(ga.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),ga.STATIC_DRAW);ga.enableVertexAttribArray(0);ga.vertexAttribPointer(0,2,ga.FLOAT,false,0,0);
 ['R','T','K','Wg','M'].forEach(k=>U[k]=ga.getUniformLocation(pr,k))}
function sizeAir(){W=innerWidth;H=innerHeight;air.width=W*AS|0;air.height=H*AS|0;if(ga)ga.viewport(0,0,air.width,air.height)}
sizeAir();
/* obstacles: the wing (an ellipse that follows the glider) and the cursor */
const wing={x:innerWidth/2,y:innerHeight/2,rx:0,ry:0};
let density=0,airSpeed=1;
function drawAir(t){if(!ga)return;
 ga.uniform2f(U.R,air.width,air.height);ga.uniform1f(U.T,t*airSpeed);ga.uniform1f(U.K,density);
 ga.uniform4f(U.Wg,wing.x*AS,(H-wing.y)*AS,wing.rx*AS,wing.ry*AS);ga.uniform3f(U.M,mx*AS,(H-my)*AS,mIn?1:0);
 ga.drawArrays(ga.TRIANGLES,0,3)}

/* ===== the machine (3D glider) ===== */
const ok3d=!!window.THREE;let R,sc,cam,GL,GS=.45,key;
if(ok3d){
const texCanvas=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
const muslinTex=span=>texCanvas(2048,320,(x,w,h)=>{x.fillStyle='#2b2a28';x.fillRect(0,0,w,h);for(let i=1;i<span;i++){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(i/span*w-1,0,2,h)}x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3)});
const rod=(a,b,r,mat)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;return m};
function wingMesh(span,chord,cam,mat){const g=new THREE.PlaneGeometry(span,chord,64,10);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),u=(chord/2-z)/chord,x=p.getX(i),tip=Math.max(0,(Math.abs(x)-(span/2-1.2))/1.2);p.setY(i,chord*(1/cam)*4*u*(1-u));p.setZ(i,z*(1-.25*tip*tip))}g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;return m}
function makeGlider3(){const S=P.span/2,y1=1.2,y2=y1+P.gap,G=new THREE.Group(),sc=P.span/32;
 const skin=o=>new THREE.MeshPhysicalMaterial(Object.assign({color:0xffffff,metalness:.35,roughness:.35,clearcoat:1,clearcoatRoughness:.12,side:THREE.DoubleSide},o));const mus=skin({map:muslinTex(P.span)}),spr=new THREE.MeshStandardMaterial({color:0x3a3936,metalness:1,roughness:.3}),wireM=new THREE.MeshStandardMaterial({color:0x55534f,metalness:1,roughness:.25});
 const w1=wingMesh(P.span,5,P.cam,mus);w1.position.y=y1;G.add(w1);const w2=wingMesh(P.span,5,P.cam,mus);w2.position.y=y2;G.add(w2);
 [y1,y2].forEach(y=>[2.2,-2.2].forEach(z=>G.add(rod([-S+.3,y+.02,z],[S-.3,y+.02,z],.09,spr))));
 const st=[1.3,4.6,8,11.4,14.8].map(v=>v*sc);st.forEach(x=>[-1,1].forEach(k=>[2.1,-2.1].forEach(z=>G.add(rod([k*x,y1,z],[k*x,y2,z],.08,spr)))));
 for(let i=0;i<st.length-1;i++)[-1,1].forEach(k=>[2.1,-2.1].forEach(z=>{G.add(rod([k*st[i],y1+.1,z],[k*st[i+1],y2-.1,z],.018,wireM));G.add(rod([k*st[i],y2-.1,z],[k*st[i+1],y1+.1,z],.018,wireM))}));
 const el=wingMesh(8,1.9,P.cam,mus);el.position.set(0,y1+1.25,7.45);G.add(el);
 [-1,1].forEach(k=>{G.add(rod([k*1.3,y1,2.4],[k*1.1,y1+1.25,6.6],.06,spr));G.add(rod([k*1.3,y2,2.4],[k*1.1,y1+1.3,6.6],.05,spr));G.add(rod([k*1.3,y1,-2.4],[0,y1+.4,-4.8],.05,spr));G.add(rod([k*1.3,y2,-2.4],[0,y2-.1,-4.8],.05,spr));G.add(rod([k*1.1,.12,-3],[k*1.1,.12,7.2],.08,spr));G.add(rod([k*1.1,.12,7.2],[k*1.1,.9,8.3],.07,spr))});
 const rg=new THREE.PlaneGeometry(2.3,P.gap*.86);rg.rotateY(Math.PI/2);const rud=new THREE.Mesh(rg,mus);rud.position.set(0,y1+P.gap/2+.1,-5.95);rud.castShadow=true;G.add(rud);G.add(rod([0,y1+.4,-4.8],[0,y1+.4,-7.1],.05,spr));G.add(rod([0,y2-.1,-4.8],[0,y2-.1,-7.1],.05,spr));
 return G}
R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});R.setClearColor(0x000000,0);R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
sc=new THREE.Scene();
/* studio reflections for the silver */
{const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.background=new THREE.Color(0x0b0d11);const pm2=(w,h,x,y,z,ry,rx,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);es.add(m)};pm2(30,4,0,14,0,0,Math.PI/2,0xffffff);pm2(6,14,-16,4,0,Math.PI/2,0,0x8a93a3);pm2(6,14,16,4,-4,-Math.PI/2,0,0xc9d0db);pm2(40,6,0,2,-18,0,0,0x3a404a);pm2(40,40,0,-6,0,0,-Math.PI/2,0x15171b);sc.environment=pm.fromScene(es,.03).texture;pm.dispose()}
cam=new THREE.PerspectiveCamera(36,1,.1,300);cam.position.set(0,1.2,30);cam.lookAt(0,1.2,0);
sc.add(new THREE.AmbientLight(0xffffff,.15));key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-8,14,10);sc.add(key);const rim=new THREE.DirectionalLight(0xdde4ff,.9);rim.position.set(10,4,-12);sc.add(rim);
GL=makeGlider3();sc.add(GL);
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
