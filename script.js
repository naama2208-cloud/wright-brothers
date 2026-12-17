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

/* ===== the air: a live wind tunnel ===== */
const air=$('air'),ax=air.getContext('2d');let W=0,H=0,DPR=1;
function sizeAir(){DPR=Math.min(2,devicePixelRatio);W=innerWidth;H=innerHeight;air.width=W*DPR;air.height=H*DPR;ax.setTransform(DPR,0,0,DPR,0,0);ax.fillStyle='#0D0D0D';ax.fillRect(0,0,W,H)}
sizeAir();
const N=Math.round(cl(innerWidth*innerHeight/900,700,2200));
const pts=[];for(let i=0;i<N;i++)pts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:.6+Math.random()*.8,a:Math.random()});
/* obstacles: the wing (an ellipse that follows the glider) and the cursor */
const wing={x:innerWidth/2,y:innerHeight/2,rx:0,ry:0};
function flow(x,y,U){let u=U,v=0;
 /* potential flow round a cylinder, stretched into an ellipse for the wing */
 const add=(ox,oy,rx,ry)=>{if(rx<2)return;const k=ry/rx,dx=(x-ox),dy=(y-oy)/k,r2=dx*dx+dy*dy,a2=rx*rx;if(r2<a2*.6)return;const r4=r2*r2;u+=-U*a2*(dx*dx-dy*dy)/r4;v+=-U*a2*2*dx*dy/r4*k};
 add(wing.x,wing.y,wing.rx,wing.ry);if(mIn)add(mx,my,46,46);return[u,v]}
let density=0,airSpeed=1;
function drawAir(dt){ax.fillStyle='rgba(13,13,13,.16)';ax.fillRect(0,0,W,H);
 ax.lineWidth=1;const U=(110+airSpeed*120)*airSpeed;const n=Math.floor(N*density);
 ax.beginPath();for(let i=0;i<n;i++){const p=pts[i];const[u,v]=flow(p.x,p.y,U*p.s);const nx=p.x+u*dt,ny=p.y+v*dt;
  ax.moveTo(p.x,p.y);ax.lineTo(nx,ny);p.x=nx;p.y=ny;
  if(p.x>W+10||p.y<-20||p.y>H+20||!isFinite(p.x)){p.x=-10-Math.random()*60;p.y=Math.random()*H}}
 ax.strokeStyle='rgba(230,230,230,.5)';ax.stroke()}

/* ===== the machine (3D glider) ===== */
const ok3d=!!window.THREE;let R,sc,cam,GL,GS=.3,key;
if(ok3d){
const texCanvas=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
const muslinTex=(span,name)=>texCanvas(2048,320,(x,w,h)=>{x.fillStyle='#f4f5f7';x.fillRect(0,0,w,h);for(let i=1;i<span;i++){x.fillStyle='rgba(150,156,166,.35)';x.fillRect(i/span*w-1,0,2,h)}x.fillStyle='rgba(150,156,166,.5)';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3);if(name){x.save();x.translate(w/2,h/2);x.fillStyle='rgba(40,44,52,.85)';x.font='300 190px "Afek DL v2 AAA","Heebo",sans-serif';x.textAlign='center';x.textBaseline='middle';if('letterSpacing' in x)x.letterSpacing='18px';x.fillText(name.toUpperCase(),0,8);x.restore()}});
const rod=(a,b,r,mat)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;return m};
function wingMesh(span,chord,cam,mat){const g=new THREE.PlaneGeometry(span,chord,64,10);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),u=(chord/2-z)/chord,x=p.getX(i),tip=Math.max(0,(Math.abs(x)-(span/2-1.2))/1.2);p.setY(i,chord*(1/cam)*4*u*(1-u));p.setZ(i,z*(1-.25*tip*tip))}g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;return m}
function makeGlider3(name){const S=P.span/2,y1=1.2,y2=y1+P.gap,G=new THREE.Group(),sc=P.span/32;
 const skin=o=>new THREE.MeshPhysicalMaterial(Object.assign({color:0xffffff,metalness:.15,roughness:.28,clearcoat:1,clearcoatRoughness:.12,side:THREE.DoubleSide},o));const mus=skin({map:muslinTex(P.span)}),spr=new THREE.MeshStandardMaterial({color:0xcfd3d9,metalness:1,roughness:.28}),wireM=new THREE.MeshStandardMaterial({color:0xe6e9ee,metalness:1,roughness:.18}),dark=new THREE.MeshPhysicalMaterial({color:0x9aa0a8,metalness:1,roughness:.22,clearcoat:.6});
 const musN=name?skin({map:muslinTex(P.span,name)}):mus;const w1=wingMesh(P.span,5,P.cam,mus);w1.position.y=y1;G.add(w1);const w2=wingMesh(P.span,5,P.cam,musN);w2.position.y=y2;G.add(w2);
 [y1,y2].forEach(y=>[2.2,-2.2].forEach(z=>G.add(rod([-S+.3,y+.02,z],[S-.3,y+.02,z],.09,spr))));
 const st=[1.3,4.6,8,11.4,14.8].map(v=>v*sc);st.forEach(x=>[-1,1].forEach(k=>[2.1,-2.1].forEach(z=>G.add(rod([k*x,y1,z],[k*x,y2,z],.08,spr)))));
 for(let i=0;i<st.length-1;i++)[-1,1].forEach(k=>[2.1,-2.1].forEach(z=>{G.add(rod([k*st[i],y1+.1,z],[k*st[i+1],y2-.1,z],.018,wireM));G.add(rod([k*st[i],y2-.1,z],[k*st[i+1],y1+.1,z],.018,wireM))}));
 const el=wingMesh(8,1.9,P.cam,mus);el.position.set(0,y1+1.25,7.45);G.add(el);
 [-1,1].forEach(k=>{G.add(rod([k*1.3,y1,2.4],[k*1.1,y1+1.25,6.6],.06,spr));G.add(rod([k*1.3,y2,2.4],[k*1.1,y1+1.3,6.6],.05,spr));G.add(rod([k*1.3,y1,-2.4],[0,y1+.4,-4.8],.05,spr));G.add(rod([k*1.3,y2,-2.4],[0,y2-.1,-4.8],.05,spr));G.add(rod([k*1.1,.12,-3],[k*1.1,.12,7.2],.08,spr));G.add(rod([k*1.1,.12,7.2],[k*1.1,.9,8.3],.07,spr))});
 const rg=new THREE.PlaneGeometry(2.3,P.gap*.86);rg.rotateY(Math.PI/2);const rud=new THREE.Mesh(rg,mus);rud.position.set(0,y1+P.gap/2+.1,-5.95);rud.castShadow=true;G.add(rud);G.add(rod([0,y1+.4,-4.8],[0,y1+.4,-7.1],.05,spr));G.add(rod([0,y2-.1,-4.8],[0,y2-.1,-7.1],.05,spr));
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.42,.36,4.6,14),dark);body.rotation.x=Math.PI/2;body.position.set(0,y1+.55,.2);body.castShadow=true;G.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),dark);head.position.set(0,y1+.75,2.7);head.castShadow=true;G.add(head);return G}
R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});R.setClearColor(0x000000,0);R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
sc=new THREE.Scene();
/* studio reflections for the silver */
{const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.background=new THREE.Color(0x0b0d11);const pm2=(w,h,x,y,z,ry,rx,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);es.add(m)};pm2(30,4,0,14,0,0,Math.PI/2,0xffffff);pm2(6,14,-16,4,0,Math.PI/2,0,0x8a93a3);pm2(6,14,16,4,-4,-Math.PI/2,0,0xc9d0db);pm2(40,6,0,2,-18,0,0,0x3a404a);pm2(40,40,0,-6,0,0,-Math.PI/2,0x15171b);sc.environment=pm.fromScene(es,.03).texture;pm.dispose()}
cam=new THREE.PerspectiveCamera(36,1,.1,300);cam.position.set(0,1.2,30);cam.lookAt(0,1.2,0);
sc.add(new THREE.AmbientLight(0xffffff,.15));key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-8,14,10);sc.add(key);const rim=new THREE.DirectionalLight(0xdde4ff,.9);rim.position.set(10,4,-12);sc.add(rim);
GL=makeGlider3(NAME);sc.add(GL);
}
function size(){sizeAir();if(!ok3d)return;const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?58:36;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

/* ===== drag to turn the machine ===== */
let drag=null,ux=0,uy=0;const gc=$('gl');
gc.addEventListener('pointerdown',e=>{if(room!=='launch')return;drag={x:e.clientX,y:e.clientY,t:e.pointerType};gc.setPointerCapture(e.pointerId)});
gc.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;uy+=dx*.008;if(drag.t!=='touch')ux=cl(ux+dy*.006,-1.1,1.1)});
const up=()=>{drag=null};gc.addEventListener('pointerup',up);gc.addEventListener('pointercancel',up);

/* ===== rooms ===== */
let room='launch';const navB=[...document.querySelectorAll('nav button')];
function go(r){room=r;navB.forEach(b=>b.setAttribute('aria-current',b.dataset.room===r));document.querySelectorAll('.room').forEach(el=>el.classList.toggle('on',el.id===r));const el=$(r);if(el&&r!=='launch')el.querySelector('.x').focus({preventScroll:true})}
navB.forEach(b=>b.onclick=()=>go(b.dataset.room));
document.querySelectorAll('.room .x').forEach(b=>b.onclick=()=>go('launch'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&room!=='launch')go('launch')});
$('rsvp').onclick=e=>{e.currentTarget.textContent='See you on the 25th'};

/* ===== scroll is the launch ===== */
let target=0,p=0,ready=false,started=false;
const push=d=>{if(!ready||room!=='launch')return;target=cl(target+d,0,1);if(!started&&d>0){started=true;$('scrollHint').style.opacity=0}};
addEventListener('wheel',e=>{if(room!=='launch')return;e.preventDefault();push(e.deltaY*.0004)},{passive:false});
let ty=null;addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
addEventListener('touchmove',e=>{if(ty===null||room!=='launch'||drag)return;const y=e.touches[0].clientY;push((ty-y)*.0016);ty=y;e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(room!=='launch')return;if(['ArrowDown','PageDown',' '].includes(e.key)&&e.target.tagName!=='BUTTON'){e.preventDefault();push(.07)}if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();push(-.07)}});

/* ===== loading: the tunnel spins up ===== */
let t0=performance.now(),loadT=0,phase=0;const LOAD=still?.2:3.2;
function finishLoad(){phase=1;$('load').classList.add('big');setTimeout(()=>{$('load').style.opacity=0;['hdr','hudL','hudR'].forEach(i=>$(i).style.opacity=1);$('scrollHint').style.opacity=.8;ready=true;phase=2},still?50:1500)}

/* ===== main loop ===== */
let last=performance.now(),enter=0,roomK=0;const V=ok3d?new THREE.Vector3():null;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;const t=now/1000;
 cx+=(mx-cx)*Math.min(1,dt*18);cy+=(my-cy)*Math.min(1,dt*18);cur.style.transform=`translate(${cx}px,${cy}px)`;
 if(phase===0){loadT=Math.min(1,(now-t0)/1000/LOAD);$('pct').textContent=String(Math.round(loadT*100)).padStart(3,'0');density=.15+loadT*.85;airSpeed=.3+loadT*.7;if(loadT>=1)finishLoad()}
 p+=(target-p)*(still?1:Math.min(1,dt*3));
 if(phase===2)enter+=(1-enter)*Math.min(1,dt*1.4);
 roomK+=((room==='launch'?0:1)-roomK)*Math.min(1,dt*3);
 /* beats */
 $('b1').style.opacity=enter*(1-sm(.12,.24,p))*(1-roomK);
 $('b2').style.opacity=sm(.3,.4,p)*(1-sm(.5,.6,p))*(1-roomK);
 const inv=sm(.78,.95,p)*(1-roomK);$('inv').style.opacity=inv;$('inv').style.pointerEvents=inv>.9?'auto':'none';if(phase>0)density=1-.6*Math.max(inv,roomK*.6);
 $('vel').textContent='v '+(9.8+airSpeed*1.4+Math.sin(t*.7)*.3).toFixed(1).padStart(4,'0')+' m/s';
 if(ok3d){
  if(!drag){ux*=1-Math.min(1,dt*1.6);uy*=1-Math.min(1,dt*1.6)}
  const show=sm(.3,.62,p),away=sm(.72,.92,p);
  /* starts side-on in the stream, turns to show the name on the wing, then rises away */
  const gx=lerp(lerp(3.5,0,show),-1.2,away)*(1-roomK)+roomK*-6,gy=lerp(-1,0,enter)+(still?0:Math.sin(t*1.1)*.18)+away*11;
  GL.position.set(gx,gy,lerp(0,-24,away));
  GL.rotation.set(lerp(.12,.62,show)-away*.35+ux,lerp(-.9,-.15,show)+(still?0:Math.sin(t*.45)*.06)+uy+roomK*.5,lerp(-.06,.03,show));
  GL.scale.setScalar(Math.max(.0001,GS*enter*lerp(1,.55,away)*(1-sm(.84,.94,p)*(1-roomK))));
  R.render(sc,cam);
  /* project the wing to screen to steer the air around it */
  V.set(0,1.2+P.gap/2,0).applyMatrix4(GL.matrixWorld).project(cam);
  wing.x=(V.x*.5+.5)*W;wing.y=(-V.y*.5+.5)*H;const s=GL.scale.x*enter;wing.rx=W*.2*s/.3*lerp(1,.75,show)*(1-away*.4);wing.ry=wing.rx*lerp(.18,.42,show);
 }
 drawAir(dt);
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
if(!ok3d)document.body.insertAdjacentHTML('beforeend','<p class="no3d">The 3D view could not load here.</p>');
}
