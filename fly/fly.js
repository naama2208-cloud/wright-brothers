/* /fly — fly the 1902 glider with your arms.
   Webcam → MediaPipe Pose (in the browser, nothing leaves the computer) → shoulders & wrists → the glider.
   Arms tilted = bank (the brothers steered by warping the wings), arms raised = climb, arms down = land.
   No camera? The mouse does the same: left/right = bank, up/down = climb. */
const $=id=>document.getElementById(id);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;

/* ===== scene: the same air and the same machine as the site ===== */
const A=WB.makeAir($('air'));let W=0,H=0;
const R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});R.setClearColor(0,0);R.setPixelRatio(Math.min(2,devicePixelRatio));
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const sc=new THREE.Scene();WB.studio(THREE,R,sc);
sc.add(new THREE.AmbientLight(0xffffff,.15));const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-8,14,10);sc.add(key);
const cam=new THREE.PerspectiveCamera(36,1,.1,300);cam.position.set(0,6,34);cam.lookAt(0,0,0);
const GL=WB.makeGlider(THREE,{span:32,gap:4.8,cam:24});GL.scale.setScalar(.42);
const rig=new THREE.Group();rig.add(GL);GL.rotation.y=Math.PI; /* seen from behind: you fly it */
sc.add(rig);
function size(){W=innerWidth;H=innerHeight;A.size(W,H);R.setSize(W,H,false);cam.aspect=W/H;cam.fov=W/H<1?58:36;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

/* ===== controls: what the arms (or the mouse) say ===== */
const ctl={roll:0,lift:0,open:false,src:'none'};
let mx=W/2,my=H/2;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
function fromMouse(){ctl.roll=cl((mx/W-.5)*1.8,-.8,.8);ctl.lift=cl((.5-my/H)*2.2,-1,1);ctl.open=true}

/* ===== body tracking ===== */
const video=$('cam'),sk=$('skel'),sx=sk.getContext('2d');let pose=null,lastVT=-1;
const BONES=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24]];
async function startCamera(){
 $('status').textContent='Loading body tracking…';
 try{
  const v=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
  const files=await v.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
  pose=await v.PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',delegate:'GPU'},runningMode:'VIDEO',numPoses:1});
  video.srcObject=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480,facingMode:'user'},audio:false});await video.play();
  ctl.src='body';$('skelBox').classList.add('on');begin();
 }catch(err){console.warn(err);$('status').textContent='The camera could not start here — flying with the mouse instead.';ctl.src='mouse';setTimeout(begin,1200)}
}
function readBody(){
 if(!pose||video.readyState<2||video.currentTime===lastVT)return;lastVT=video.currentTime;
 const r=pose.detectForVideo(video,performance.now()),p=r.landmarks&&r.landmarks[0];
 sx.clearRect(0,0,sk.width,sk.height);
 if(!p){ctl.open=false;return}
 /* mirror for display, so it moves like a mirror */
 const X=i=>(1-p[i].x)*sk.width,Y=i=>p[i].y*sk.height;
 sx.strokeStyle='rgba(244,244,246,.9)';sx.lineWidth=3;sx.lineCap='round';
 BONES.forEach(([a,b])=>{sx.beginPath();sx.moveTo(X(a),Y(a));sx.lineTo(X(b),Y(b));sx.stroke()});
 [15,16].forEach(i=>{sx.fillStyle='#F4F4F6';sx.beginPath();sx.arc(X(i),Y(i),5,0,7);sx.fill()});
 const sh=Math.hypot(p[11].x-p[12].x,p[11].y-p[12].y)||.2;
 /* the line from the right wrist to the left wrist (in the mirror: left → right) */
 const dx=(1-p[15].x)-(1-p[16].x),dy=p[15].y-p[16].y;
 const span=Math.hypot(dx,dy)/sh;
 ctl.open=span>1.6;                                                   /* arms out = flying */
 ctl.roll=cl(Math.atan2(-dy,-dx),-.8,.8);                            /* tilt = bank (sign checked by mirror) */
 const shY=(p[11].y+p[12].y)/2,wrY=(p[15].y+p[16].y)/2;
 ctl.lift=cl((shY-wrY)/sh*1.6,-1,1);                                  /* hands above the shoulders = climb */
}

/* ===== the flight ===== */
let rest=1,running=false,air=false,alt=.35,t0=0,flown=0,best=0,landT=0,roll=0,lift=0,T=0,last=performance.now();
function begin(){running=true;$('start').hidden=true}
$('go').onclick=startCamera;
$('mouse').onclick=()=>{ctl.src='mouse';begin()};
function land(){air=false;landT=performance.now();best=Math.max(best,flown);$('flew').textContent=flown.toFixed(1);
 $('cmp').textContent=flown>=12?`Longer than the first flight. On 17 December 1903 it lasted 12 seconds.`:`On 17 December 1903 the first flight lasted 12 seconds. ${(12-flown).toFixed(1)} to go.`;
 $('landed').hidden=false}

function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(running){if(ctl.src==='mouse')fromMouse();else readBody()}
 roll+=(ctl.roll-roll)*Math.min(1,dt*4);lift+=(ctl.lift-lift)*Math.min(1,dt*3);
 if(running){
  if(!air&&ctl.open&&now-landT>1500){air=true;t0=now;alt=Math.max(alt,.3);$('landed').hidden=true}
  if(air){
   alt=cl(alt+(lift*.45-.12-(ctl.open?0:.5))*dt,0,1);                 /* it glides down unless you hold it up */
   flown=(now-t0)/1000;if(alt<=0&&flown>1)land();
  }
  $('time').textContent=(air?flown:0).toFixed(1).padStart(4,'0')+' s';
  $('bank').textContent=Math.round(roll*57)+'°';$('climb').textContent=(lift>0?'+':'')+lift.toFixed(1);
  $('mode').textContent=(ctl.src==='body'?'Body':'Mouse')+(air?' · flying':' · on the ground')+(best?` · best ${best.toFixed(1)} s`:'');
 }
 /* the machine answers */
 const y=lerp(-4.2,4.5,alt);
 rest+=((air?0:1)-rest)*Math.min(1,dt*2); /* on the ground it waits to the right of the text */
 rig.position.set(roll*3+rest*6,y,0);rig.rotation.set(lift*.22,-roll*.35,-roll*1.05); /* positive roll = right wing down, nose right */
 GL.position.y=Math.sin(now/700)*.12*(air?1:0);
 R.render(sc,cam);
 /* the air: faster when you fly, bending round the wing */
 T+=dt*(air?1.4:.5);
 const v=new THREE.Vector3(0,1.2+2.4,0).applyMatrix4(GL.matrixWorld).project(cam);
 A.draw(T,1,{x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*H,rx:W*.16,ry:W*.05},{x:mx,y:my,on:false});
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
