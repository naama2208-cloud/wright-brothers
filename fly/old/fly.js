if(window.WB_LOCKED)throw new Error('locked until the launch');
/* /fly — fly the 1902 glider over the dunes at Kitty Hawk, with your arms.
   Webcam → MediaPipe Pose (in the browser, nothing leaves the computer) → shoulders & wrists → the glider.
   Arms out = the wind lifts it · tilt the arms = bank and turn (the brothers warped the wings)
   · tilt the palms = climb or descend (their front elevator) · arms down = land.
   If the palms can't be seen, the height of the arms does the climbing instead.
   No camera? The mouse: left/right = bank, wheel = the palms. */
const $=id=>document.getElementById(id);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;

/* ===== the world: overcast sky, dunes, blowing sand ===== */
const R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.95;
const sc=new THREE.Scene();WB.studio(THREE,R,sc);
const HORIZON=new THREE.Color(0xd9d3c7).convertSRGBToLinear();sc.fog=new THREE.Fog(HORIZON,90,480);
/* sky: the site's palette — night blue overhead, pale sand at the horizon */
sc.add(new THREE.Mesh(new THREE.SphereGeometry(900,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 v;void main(){float h=clamp(v.y,0.,1.);vec3 top=vec3(.06,.12,.31),mid=vec3(.44,.55,.69),hor=vec3(.85,.83,.78);vec3 c=mix(hor,mid,smoothstep(0.,.25,h));c=mix(c,top,smoothstep(.25,.9,h));gl_FragColor=vec4(c,1.);}'})));
sc.add(new THREE.HemisphereLight(0xb8c8e0,0x8a7050,.55));
const sun=new THREE.DirectionalLight(0xffe9cc,1.9);sun.position.set(-80,28,-20); /* low sun: the dunes get their shadows */sc.add(sun);

/* dunes: long ridges across the wind + small ripples; the patch follows the glider */
const ground=(x,z)=>{const a=x*.8+z*.6,b=x*-.3+z*1.;
 const ridge=Math.pow(1-Math.abs(Math.sin(a*.012)),2.2)*16+Math.pow(1-Math.abs(Math.sin(b*.021+1.3)),2)*7;
 return ridge+Math.sin(x*.05)*Math.cos(z*.04)*3+Math.sin((x+z)*.6)*.08};
const SIZE=640,SEG=160,CELL=SIZE/SEG;
const tg=new THREE.PlaneGeometry(SIZE,SIZE,SEG,SEG);tg.rotateX(-Math.PI/2);
const terrain=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({color:new THREE.Color(0xc9ab7e).convertSRGBToLinear(),roughness:1,metalness:0}));sc.add(terrain);
let tx=1e9,tz=1e9;
function placeTerrain(x,z){const sx=Math.round(x/CELL)*CELL,sz=Math.round(z/CELL)*CELL;if(Math.abs(sx-tx)<CELL*4&&Math.abs(sz-tz)<CELL*4)return;tx=sx;tz=sz;
 terrain.position.set(sx,0,sz);const p=tg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,ground(p.getX(i)+sx,p.getZ(i)+sz));
 p.needsUpdate=true;tg.computeVertexNormals()}

/* blowing sand: grains streaming low over the dunes, with the wind */
const NS=1400,sg=new THREE.BufferGeometry(),sp=new Float32Array(NS*3);
for(let i=0;i<NS;i++){sp[i*3]=(Math.random()-.5)*160;sp[i*3+1]=Math.random()*6;sp[i*3+2]=(Math.random()-.5)*160}
sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
const sand=new THREE.Points(sg,new THREE.PointsMaterial({color:0xf3ead9,size:.12,transparent:true,opacity:.5,depthWrite:false}));sc.add(sand);

/* the machine, and its soft shadow on the sand (it tells you how high you are) */
const GL=WB.makeGlider(THREE,{span:32,gap:4.8,cam:24});GL.scale.setScalar(.38);GL.rotation.y=Math.PI;
const rig=new THREE.Group();rig.add(GL);sc.add(rig);
const shTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(40,30,20,.55)');g.addColorStop(1,'rgba(40,30,20,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(14,6),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false,depthTest:false}));shadow.rotation.x=-Math.PI/2;shadow.renderOrder=2;sc.add(shadow);

const cam=new THREE.PerspectiveCamera(48,1,.1,1200);
function size(){const W=innerWidth,H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

/* ===== controls: what the arms (or the mouse) say ===== */
const ctl={roll:0,lift:0,open:false,src:'none',elev:null,elevT:0};let wheelElev=0;
let mx=innerWidth/2,my=innerHeight/2;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
addEventListener('wheel',e=>{wheelElev=cl(wheelElev-e.deltaY*.0025,-1,1)},{passive:true});
function fromMouse(){ctl.roll=cl((mx/innerWidth-.5)*1.8,-.8,.8);ctl.lift=wheelElev;ctl.elev=wheelElev;ctl.open=true}

/* ===== body tracking ===== */
const video=$('cam'),sk=$('skel'),sx=sk.getContext('2d');let pose=null,hands=null,lastVT=-1,fr=0,handPts=[];
const BONES=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24]];
async function startCamera(){
 $('status').textContent='Loading body tracking…';
 try{
  const v=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
  const files=await v.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
  pose=await v.PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',delegate:'GPU'},runningMode:'VIDEO',numPoses:1});
  /* the palms: 21 points per hand; if this fails we simply fly without them */
  try{hands=await v.HandLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',delegate:'GPU'},runningMode:'VIDEO',numHands:2})}catch(e){console.warn('no hands',e)}
  video.srcObject=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480,facingMode:'user'},audio:false});await video.play();
  ctl.src='body';$('skelBox').classList.add('on');begin();
 }catch(err){console.warn(err);$('status').textContent='The camera could not start here — flying with the mouse instead.';ctl.src='mouse';setTimeout(begin,1200)}
}
function readBody(){
 if(!pose||video.readyState<2||video.currentTime===lastVT)return;lastVT=video.currentTime;
 const r=pose.detectForVideo(video,performance.now()),p=r.landmarks&&r.landmarks[0];
 sx.clearRect(0,0,sk.width,sk.height);
 if(!p){ctl.open=false;return}
 const X=i=>(1-p[i].x)*sk.width,Y=i=>p[i].y*sk.height; /* mirrored, so it moves like a mirror */
 sx.strokeStyle='rgba(244,244,246,.9)';sx.lineWidth=3;sx.lineCap='round';
 BONES.forEach(([a,b])=>{sx.beginPath();sx.moveTo(X(a),Y(a));sx.lineTo(X(b),Y(b));sx.stroke()});
 [15,16].forEach(i=>{sx.fillStyle='#F4F4F6';sx.beginPath();sx.arc(X(i),Y(i),5,0,7);sx.fill()});
 const sh=Math.hypot(p[11].x-p[12].x,p[11].y-p[12].y)||.2;
 const dx=(1-p[15].x)-(1-p[16].x),dy=p[15].y-p[16].y;
 ctl.open=Math.hypot(dx,dy)/sh>1.6;                       /* arms out = flying */
 ctl.roll=cl(Math.atan2(-dy,-dx),-.8,.8);                 /* tilt = bank */
 const shY=(p[11].y+p[12].y)/2,wrY=(p[15].y+p[16].y)/2;
 const armLift=cl((shY-wrY)/sh*1.6,-1,1);                  /* backup: hands above the shoulders = climb */
 /* palms: the angle of wrist → middle knuckle against the horizontal. Fingers up = climb, down = descend */
 const now=performance.now();
 if(hands&&(++fr%2===0)){const h=hands.detectForVideo(video,now);handPts=h.landmarks||[];
  const angs=handPts.map(q=>{const ax=(q[9].x-q[0].x)*640/480,ay=q[0].y-q[9].y;return Math.atan2(ay,Math.abs(ax))*57.3});
  if(angs.length){ctl.elev=angs.reduce((a,b)=>a+b,0)/angs.length;ctl.elevT=now}}
 if(now-ctl.elevT<400&&ctl.elev!==null){const d=ctl.elev,dz=Math.abs(d)<6?0:(d-Math.sign(d)*6);ctl.lift=cl(dz/34,-1,1)}
 else{ctl.elev=null;ctl.lift=armLift}
 /* draw the palms and their angle */
 handPts.forEach(q=>{const X2=i=>(1-q[i].x)*sk.width,Y2=i=>q[i].y*sk.height;
  sx.strokeStyle='rgba(244,244,246,.6)';sx.lineWidth=1.5;[[0,5],[0,17],[5,9],[9,13],[13,17],[5,8],[9,12],[13,16],[17,20]].forEach(([a,b])=>{sx.beginPath();sx.moveTo(X2(a),Y2(a));sx.lineTo(X2(b),Y2(b));sx.stroke()});
  const ang=Math.atan2(q[0].y-q[9].y,Math.abs((q[9].x-q[0].x)*640/480))*57.3;
  sx.fillStyle='#F4F4F6';sx.font='11px "IBM Plex Mono",monospace';sx.fillText((ang>0?'+':'')+Math.round(ang)+'°',X2(0)+6,Y2(0)-6)});
}

/* ===== the flight ===== */
const S={x:0,z:0,y:0,psi:0,vy:0,v:0,phase:'ground',t0:0,flown:0,best:0,landT:-9e9,boost:0};
S.y=ground(0,0)+.6;
let running=false,roll=0,lift=0,last=performance.now(),camPos=new THREE.Vector3(0,ground(0,26)+8,26);
function begin(){running=true;$('start').hidden=true}
$('go').onclick=startCamera;
/* arriving from the invitation: the RSVP is confirmed, and the logo keeps the guest's name */
if(new URLSearchParams(location.search).has('rsvp'))$('kicker').textContent='Confirmed · see you on 25.01.2027 · now fly it yourself';
document.querySelector('.brand').href='../'+location.hash;
$('mouse').onclick=()=>{ctl.src='mouse';begin()};
function land(){S.phase='landing';S.landT=performance.now();S.best=Math.max(S.best,S.flown);$('flew').textContent=S.flown.toFixed(1);
 $('cmp').textContent=S.flown>=12?'Longer than the first flight. On 17 December 1903 it lasted 12 seconds.':`On 17 December 1903 the first flight lasted 12 seconds. ${(12-S.flown).toFixed(1)} to go.`;
 $('landed').hidden=false}

function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(running){if(ctl.src==='mouse')fromMouse();else readBody()}
 roll+=(ctl.roll-roll)*Math.min(1,dt*3);lift+=(ctl.lift-lift)*Math.min(1,dt*2.5);
 const gnd=ground(S.x,S.z);
 if(running){
  /* take-off: you hold it into the wind, a gust lifts it */
  if(S.phase==='ground'&&ctl.open&&now-S.landT>2200){S.phase='air';S.t0=now;S.boost=2.2;S.v=Math.max(S.v,9);$('landed').hidden=true}
  if(S.phase==='air'){
   S.boost=Math.max(0,S.boost-dt);
   S.psi+=roll*.55*dt;                                             /* bank → turn */
   const target=lift*3.2-1.6+(S.boost>0?5*S.boost/2.2:0)-(ctl.open?0:4); /* it glides down unless you hold it up */
   S.vy+=(target-S.vy)*Math.min(1,dt*1.5);
   S.v+=((11-S.vy*.6)-S.v)*Math.min(1,dt*.5);                     /* diving gains speed, climbing costs it */
   S.flown=(now-S.t0)/1000;
   if(S.y+S.vy*dt<=gnd+.6&&S.flown>1.2)land();
  }
  if(S.phase==='landing'){S.vy=0;S.v*=Math.pow(.25,dt);if(S.v<.4){S.v=0;S.phase='ground'}}  /* skids slide on the sand */
 }
 S.x+=Math.sin(-S.psi)*S.v*dt;S.z-=Math.cos(S.psi)*S.v*dt;
 S.y=S.phase==='air'?Math.max(gnd+.6,S.y+S.vy*dt):lerp(S.y,ground(S.x,S.z)+.6,Math.min(1,dt*6));
 placeTerrain(S.x,S.z);

 /* the machine answers the arms */
 const air=S.phase==='air',g2=ground(S.x,S.z);
 rig.position.set(S.x,S.y,S.z);
 rig.rotation.set(0,0,0);rig.rotateY(-S.psi);rig.rotateX(air?cl(S.vy*.06,-.3,.35):0);rig.rotateZ(air?-roll*.9:0);
 GL.position.y=air?Math.sin(now/600)*.08:0;
 const h=S.y-g2;shadow.position.set(S.x,g2+.08,S.z);shadow.rotation.z=-S.psi;
 shadow.material.opacity=cl(1-h/40,.08,1);shadow.scale.setScalar(1+h*.03);

 /* chase camera: behind and above, a little lazy */
 const bx=S.x+Math.sin(-S.psi)*-26,bz=S.z+Math.cos(S.psi)*26;
 const want=new THREE.Vector3(bx,Math.max(S.y+7,ground(bx,bz)+3),bz);
 camPos.lerp(want,Math.min(1,dt*2.2));cam.position.copy(camPos);cam.lookAt(S.x,S.y+1.5,S.z);

 /* sand grains stream past with the wind, near the ground around you */
 for(let i=0;i<NS;i++){let pz=sp[i*3+2]+(14+S.v*.2)*dt;if(pz>80)pz-=160;sp[i*3+2]=pz;sp[i*3]+=Math.sin(i+now*.001)*.4*dt}
 sand.position.set(S.x,g2,S.z);sg.attributes.position.needsUpdate=true;

 /* numbers */
 if(running){
  $('time').textContent=(air?S.flown:0).toFixed(1).padStart(4,'0')+' s';
  $('bank').textContent=Math.round(roll*57)+'°';$('elev').textContent=ctl.elev===null?'arms':(ctl.elev>0?'+':'')+Math.round(ctl.src==='mouse'?ctl.elev*40:ctl.elev)+'°';$('climb').textContent=Math.max(0,h).toFixed(1)+' m';
  $('mode').textContent=(ctl.src==='body'?'Body':'Mouse')+' · '+(air?'flying':S.phase==='landing'?'landing':'on the sand')+(S.best?` · best ${S.best.toFixed(1)} s`:'');
 }
 R.render(sc,cam);requestAnimationFrame(frame)}
placeTerrain(0,0);requestAnimationFrame(frame);
