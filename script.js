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

/* ===== the air: Kitty Hawk as the wind tunnel =====
   A shader paints an overcast sky, two dune ridges, and blowing sand haze.
   The haze drifts left→right and is pushed up/down round the wing and the cursor. */
const air=$('air'),ga=air.getContext('webgl');let W=0,H=0;const AS=.5; /* drawn at half size: it is soft anyway */
const FS=`precision highp float;
uniform vec2 R;uniform float T,K;uniform vec4 Wg;uniform vec3 M;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+17.;a*=.55;}return s/.94;}
float th(float v){float e=exp(2.*clamp(v,-9.,9.));return (e-1.)/(e+1.);}
float defl(vec2 p,vec2 o,float w,float a){return a*R.y*th((p.y-o.y)/(R.y*.07))*exp(-pow((p.x-o.x)/w,2.));}
vec3 C(float r,float g,float b){return vec3(r,g,b)/255.;}
float ridge(float x,float base,float amp,float s){return base+amp*(.6*sin(x*3.2+s)+.4*(n(vec2(x*4.+s,s))-.5)*2.);}
void main(){vec2 p=gl_FragCoord.xy;float x=p.x/R.x,yt=1.-p.y/R.y;
 vec3 c=mix(C(186.,184.,178.),C(230.,226.,218.),pow(clamp(yt/.7,0.,1.),1.2));
 float r1=ridge(x,.72,.018,3.),r2=ridge(x,.82,.028,7.);
 float m1=smoothstep(r1-.002,r1+.002,yt),m2=smoothstep(r2-.0015,r2+.0015,yt);
 float rip=fbm(vec2(x*3.,yt*60.));
 c=mix(c,C(220.,210.,192.)*(1.-.14*clamp((yt-r1)/.3,0.,1.))*(1.+.06*(rip-.5)),m1);
 c=mix(c,C(208.,194.,170.)*(1.-.14*clamp((yt-r2)/.3,0.,1.))*(1.+.06*(rip-.5)),m2);
 float on=step(2.,Wg.z);
 float y=p.y-on*defl(p,Wg.xy,R.x*.2,.1)-M.z*defl(p,M.xy,R.y*.12,.03);
 float hz=0.;
 for(int k=0;k<2;k++){float fk=float(k);
  vec2 q=vec2((p.x-T*R.y*(.06+.03*fk))/R.y*(.7+.6*fk),y/R.y*(4.+3.*fk)+fk*9.);
  q.x+=.6*fbm(q*.5+T*.03);
  float d=fbm(q);float yy=1.-y/R.y;
  float band=.8*exp(-pow((yy-.45)/.2,2.))+1.2*exp(-pow((yy-.68)/.07,2.));
  hz+=clamp((d-.47-.03*fk)*3.,0.,1.)*band*(.6-.1*fk);}
 vec2 g=(p-Wg.xy)/vec2(R.x*.2,R.y*.08);hz*=1.-.7*on*exp(-dot(g,g));
 c=mix(c,C(242.,238.,230.),clamp(hz*K,0.,1.));
 vec2 v=p/R-.5;c*=1.-.18*(v.x*v.x*1.44+v.y*v.y*1.96);
 c+=(h(p+fract(T))-.5)*.012;gl_FragColor=vec4(c,1.);}`;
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
const ok3d=!!window.THREE;let R,sc,cam,GL,GS=.3,key;
if(ok3d){
const texCanvas=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
const muslinTex=span=>texCanvas(2048,320,(x,w,h)=>{x.fillStyle='#2b2a28';x.fillRect(0,0,w,h);for(let i=1;i<span;i++){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(i/span*w-1,0,2,h)}x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3)});
const rod=(a,b,r,mat)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;return m};
function wingMesh(span,chord,cam,mat){const g=new THREE.PlaneGeometry(span,chord,64,10);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),u=(chord/2-z)/chord,x=p.getX(i),tip=Math.max(0,(Math.abs(x)-(span/2-1.2))/1.2);p.setY(i,chord*(1/cam)*4*u*(1-u));p.setZ(i,z*(1-.25*tip*tip))}g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;return m}
function makeGlider3(){const S=P.span/2,y1=1.2,y2=y1+P.gap,G=new THREE.Group(),sc=P.span/32;
 const skin=o=>new THREE.MeshPhysicalMaterial(Object.assign({color:0xffffff,metalness:.35,roughness:.35,clearcoat:1,clearcoatRoughness:.12,side:THREE.DoubleSide},o));const mus=skin({map:muslinTex(P.span)}),spr=new THREE.MeshStandardMaterial({color:0x3a3936,metalness:1,roughness:.3}),wireM=new THREE.MeshStandardMaterial({color:0x55534f,metalness:1,roughness:.25}),dark=new THREE.MeshPhysicalMaterial({color:0x2a2927,metalness:1,roughness:.22,clearcoat:.6});
 const w1=wingMesh(P.span,5,P.cam,mus);w1.position.y=y1;G.add(w1);const w2=wingMesh(P.span,5,P.cam,mus);w2.position.y=y2;G.add(w2);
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
GL=makeGlider3();sc.add(GL);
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
let last=performance.now(),enter=0,roomK=0,airT=0;const V=ok3d?new THREE.Vector3():null;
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
  /* starts side-on in the stream, turns toward you, then rises away */
  const gx=lerp(lerp(3.5,0,show),-1.2,away)*(1-roomK)+roomK*-6,gy=lerp(-1,0,enter)+(still?0:Math.sin(t*1.1)*.18)+away*11;
  GL.position.set(gx,gy,lerp(0,-24,away));
  GL.rotation.set(lerp(.12,.62,show)-away*.35+ux,lerp(-.9,-.15,show)+(still?0:Math.sin(t*.45)*.06)+uy+roomK*.5,lerp(-.06,.03,show));
  GL.scale.setScalar(Math.max(.0001,GS*enter*lerp(1,.55,away)*(1-sm(.84,.94,p)*(1-roomK))));
  R.render(sc,cam);
  /* project the wing to screen to steer the air around it */
  V.set(0,1.2+P.gap/2,0).applyMatrix4(GL.matrixWorld).project(cam);
  wing.x=(V.x*.5+.5)*W;wing.y=(-V.y*.5+.5)*H;const s=GL.scale.x*enter;wing.rx=W*.2*s/.3*lerp(1,.75,show)*(1-away*.4);wing.ry=wing.rx*lerp(.18,.42,show);
 }
 airT+=dt*airSpeed;drawAir(airT);
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
if(!ok3d)document.body.insertAdjacentHTML('beforeend','<p class="no3d">The 3D view could not load here.</p>');
}
