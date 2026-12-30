import * as THREE from '../vendor/three.module.min.js';
import { createSky, skyDome, SUN_DIR, SUN_COL } from './sky.js';
import { createLandMaps, createNoise, createTerrain, createGrass, createProps } from './land.js';
import { createSea } from './sea.js';
import { createGlider } from './glider.js';
import { createFlight } from './flight.js';
import { createBody } from './pose.js';
import { createSound } from './sound.js';
import { createPost } from './post.js';
import { pass, draw, rt } from './gpu.js';
import { SKYMAP } from './glsl.js';

const $ = id => document.getElementById(id), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), damp = (k, dt) => 1 - Math.exp(-k * dt);
const params = new URLSearchParams(location.search), low = params.get('q') === 'low', still = params.has('still');
const Q = low ? { sky: 1024, skySteps: 26, waves: 128, rings: 90, segs: 120, grass: .55, msaa: 0, shadow: 1024, max: 1 }
  : { sky: 4096, skySteps: 72, waves: 256, rings: 190, segs: 220, grass: 1, msaa: 4, shadow: 2048, max: 1.5 };

const canvas = $('view');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still }); }
catch (e) { $('say').textContent = 'This flight needs WebGL 2. Try Chrome, Edge or Safari on a computer.'; throw e; }
renderer.getContext().getExtension('EXT_color_buffer_float'); renderer.getContext().getExtension('EXT_color_buffer_half_float');
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.info.autoReset = true;

const A = { uSky: { value: null }, uNoise: { value: null }, uSunDir: { value: SUN_DIR }, uSunCol: { value: SUN_COL }, uHaze: { value: 1 / 3600 }, uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uAmb: { value: new THREE.Vector3(.5, .55, .6) }, uGround: { value: new THREE.Vector3(.24, .24, .22) }, uGust: { value: 0 }, uPlane: { value: new THREE.Vector4() } };
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .12, 14000);
const sky = createSky(renderer, Q), post = createPost(renderer, Q), body = createBody(), sound = createSound();
let clouds, maps, terrain, sea, glider, F, dust, birds, gulls, pelicans, escort, grass, sun, ready = false;

// ---------- small things in the air
function createDust() {
  const N = 420, g = new THREE.BufferGeometry(), p = new Float32Array(N * 3), a = new Float32Array(N * 4), v = [], life = new Float32Array(N); let k = 0;
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aA', new THREE.BufferAttribute(a, 4)); for (let i = 0; i < N; i++) v.push([0, 0, 0, 1]);
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    uniforms: { ...A, uH: { value: 800 } }, vertexShader: `attribute vec4 aA;varying vec4 vA;uniform float uH;void main(){vA=aA;vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(aA.y*uH/max(-q.z,.3),uH*.6);}`,
    fragmentShader: `varying vec4 vA;uniform sampler2D uNoise;uniform vec3 uAmb,uSunCol;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;float n=texture2D(uNoise,gl_PointCoord*.35+vA.w).r;float a=smoothstep(1.,.1,r+(n-.5)*1.3)*vA.x;if(a<.004)discard;vec3 c=mix(vec3(.56,.50,.40),vec3(.86,.90,.90),vA.z)*(uAmb+uSunCol*.13);gl_FragColor=vec4(c,a);}` }));
  m.frustumCulled = false; m.renderOrder = 5;
  return { mesh: m, emit(x, y, z, vx, vy, vz, size, alpha, wet, L) { const i = k++ % N; p.set([x, y, z], i * 3); a.set([alpha, size, wet, Math.random()], i * 4); v[i] = [vx, vy, vz, wet, alpha, size, L]; life[i] = L; },
    step(dt) { for (let i = 0; i < N; i++) { if (life[i] <= 0) { a[i * 4] = 0; continue; } life[i] -= dt; const q = v[i], t = Math.max(life[i] / q[6], 0); p[i * 3] += q[0] * dt; p[i * 3 + 1] += q[1] * dt; p[i * 3 + 2] += q[2] * dt; q[1] -= (q[3] ? 7.5 : .7) * dt; q[0] += ((q[3] ? 0 : 1.6) - q[0]) * dt * 1.2; q[2] += ((q[3] ? 0 : 2.4) - q[2]) * dt * 1.2; a[i * 4] = q[4] * t * Math.min(1, (1 - t) * 8); a[i * 4 + 1] = q[5] * (1 + (1 - t) * 2.2); } g.attributes.position.needsUpdate = g.attributes.aA.needsUpdate = true; } };
}
const ESC = new THREE.Vector3();
// ---------- the prelude: before the flight, the site — you come down through the clouds to the dune (same world, same sky)
const PRE = /[?&]prelude\b/.test(location.search);
function createClouds(G) {
  const n = 170, d = new Float32Array(n * 4), rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < n; i++) { const t = Math.random(), z = G.z - 1900 + t * 1500, side = (Math.random() < .5 ? -1 : 1) * Math.pow(Math.random(), .7) * 420;
    d.set([G.x + 200 * (1 - t) + side, rnd(170, 330) - t * 30, z, rnd(40, 110)], i * 4); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('aC', new THREE.InstancedBufferAttribute(d, 4)); g.instanceCount = n;
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...A, uOp: { value: 1 } },
    vertexShader: `attribute vec4 aC;uniform vec3 uEye;varying vec2 vU;varying float vD,vS;void main(){vU=position.xy;vS=aC.x*.013+aC.z*.007;
      vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      vec3 w=aC.xyz+(r*position.x+u*position.y*.62)*aC.w;vD=distance(w,uEye);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: `uniform vec3 uAmb,uSunCol;uniform float uTime,uOp;varying vec2 vU;varying float vD,vS;
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
      void main(){vec2 p=vU;float f=fbm(p*1.7+vS+vec2(uTime*.01,0.)),d=length(p*vec2(1.,1.25));
        float a=smoothstep(1.,.15,d+(f-.5)*.9)*smoothstep(-1.,-.35,p.y+(f-.5)*.5);   /* flat-ish base, billowing top */
        float lit=clamp(.5+p.y*.45+(f-.5)*.6,0.,1.);vec3 c=uAmb*(.75+.5*lit)+uSunCol*.07*lit*lit;
        a*=smoothstep(4.,45.,vD)*uOp;if(a<.004)discard;gl_FragColor=vec4(c,a*.92);}` });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 5; return mesh;
}
function createBirds(n = 11, C = [-60, 34, -330], R0 = 28, Rs = 60, Ys = 16, S = 1.05, beat = 1) {   /* a flock circling a centre; the centre can move (uC) */
  const P = [0, 0, -.28, .07, .02, 0, -.07, .02, 0, 0, .04, 0, 0, 0, .30, .33, .0, -.12, .34, 0, .06, .72, 0, .04, -.33, 0, -.12, -.34, 0, .06, -.72, 0, .04, .05, 0, -.1, .05, 0, .1, -.05, 0, -.1, -.05, 0, .1], I = [0, 2, 3, 0, 3, 1, 1, 3, 4, 3, 2, 4, 0, 1, 2, 1, 4, 2, 11, 5, 6, 11, 6, 12, 5, 7, 6, 13, 9, 8, 13, 14, 9, 8, 9, 10];
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const d = new Float32Array(n * 4); for (let i = 0; i < n; i++) d.set([Math.random() * 6.28, R0 + Math.random() * Rs, (Math.random() - .5) * Ys, (.8 + Math.random() * .5) * beat], i * 4); g.setAttribute('aI', new THREE.InstancedBufferAttribute(d, 4)); g.instanceCount = n;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...A, uC: { value: new THREE.Vector3(...C) }, uS: { value: S } }, vertexShader: `attribute vec4 aI;uniform vec3 uC;uniform float uTime,uS;varying vec3 vN;varying float vX;void main(){float a=aI.x+uTime*6.5/aI.y*aI.w;vec3 c=uC+vec3(cos(a)*aI.y,aI.z+sin(uTime*.3+aI.x)*3.,sin(a)*aI.y*.7);
    float f=sin(uTime*7.*aI.w+aI.x*9.)*smoothstep(.1,.7,sin(uTime*.45+aI.x*3.));vec3 p=position;float ax=abs(p.x);p.y+=ax*(.22+.55*f)-ax*ax*(.25+.35*f);float r=-a;p.xy=mat2(.92,.38,-.38,.92)*p.xy;p.xz=mat2(cos(r),-sin(r),sin(r),cos(r))*p.xz;vX=ax;vec4 w=vec4(c+p*uS,1.);vN=normalize(vec3(0.,1.,0.));gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying float vX;uniform vec3 uAmb;void main(){vec3 c=mix(vec3(.62),vec3(.05),smoothstep(.52,.62,vX));gl_FragColor=vec4(c*uAmb*(gl_FrontFacing?.8:1.05),1.);}` })); m.frustumCulled = false; return m;
}

// ---------- building the world, one piece per frame
const nextFrame = () => new Promise(r => still ? setTimeout(r, 0) : requestAnimationFrame(r));
async function build() {
  const bar = v => { $('bar').style.transform = `scaleX(${v})`; }; let p = 0;
  while ((p = sky.bake()) < 1) { bar(p * .6); await nextFrame(); }
  A.uSky.value = sky.texture; A.uNoise.value = createNoise(renderer); bar(.65); await nextFrame();
  const one = rt(1, 1), am = pass(`out vec4 o;uniform sampler2D uSky;${SKYMAP}void main(){vec3 s=vec3(0);float w=0.;for(int i=0;i<16;i++)for(int j=0;j<48;j++){float y=(float(i)+.5)/16.,a=float(j)/48.*6.283,c=sqrt(1.-y*y);s+=min(textureLod(uSky,skyUV(vec3(cos(a)*c,y,sin(a)*c)),4.).rgb,vec3(4.))*y;w+=y;}o=vec4(s/w,1.);}`, { uSky: A.uSky }); draw(renderer, am, one);
  const b = new Uint16Array(4); renderer.readRenderTargetPixels(one, 0, 0, 1, 1, b); A.uAmb.value.set(...[0, 1, 2].map(i => THREE.DataUtils.fromHalfFloat(b[i])));
  const E = A.uAmb.value; A.uGround.value.set(E.x * .36, E.y * .33, E.z * .27);
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(); es.add(skyDome(A, 5)); scene.environment = pm.fromScene(es, 0, .1, 200).texture; bar(.7); await nextFrame();
  maps = createLandMaps(renderer); bar(.78); await nextFrame();
  sun = new THREE.DirectionalLight(SUN_COL, 1); sun.castShadow = true; sun.shadow.mapSize.set(Q.shadow, Q.shadow); const sc = sun.shadow.camera; sc.left = sc.bottom = -8; sc.right = sc.top = 8; sc.near = 1; sc.far = 280; sun.shadow.radius = 3; sun.shadow.bias = -.00016; sun.shadow.normalBias = .02; scene.add(sun, sun.target);
  terrain = createTerrain(maps, A); sea = createSea(renderer, maps, A, Q); scene.add(skyDome(A), terrain.group, grass = createGrass(maps, A, Q, renderer), createProps(maps, A), sea.mesh); bar(.86); await nextFrame();
  glider = createGlider(A); scene.add(glider.root); dust = createDust(); birds = createBirds(); gulls = createBirds(16, [20, 20, -240], 14, 38, 10, 1.1, 1.1); pelicans = createBirds(5, [0, 5, -300], 70, 25, 3, 1.9, .35); escort = createBirds(6, [0, 30, 0], 9, 16, 6, 1.15, 1.2);
  scene.add(dust.mesh, birds, gulls, pelicans, escort);   /* gulls over the beach, pelicans low over the waves, a few that keep you company */ bar(.94); await nextFrame();
  F = createFlight(maps); F.s.up.set(0, 1, 0); if (PRE) { clouds = createClouds(F.s.p.clone()); scene.add(clouds); } resize(); frame(1 / 60, true); bar(1); ready = true; await nextFrame();
  document.body.dataset.state = 'intro'; loop.last = performance.now(); if (!still) requestAnimationFrame(loop);
}

// ---------- input
const mouse = { x: 0, y: 0 }, keys = {}, inp = { x: 0, y: 0 }; let mode = 'mouse', view = 'chase', touch = null;
addEventListener('pointermove', e => { if (e.pointerType === 'touch') { if (touch) { mouse.x = clamp((e.clientX - touch.x) / 110, -1, 1); mouse.y = clamp((touch.y - e.clientY) / 110, -1, 1); } } else { mouse.x = clamp((e.clientX / innerWidth * 2 - 1) * 1.25, -1, 1); mouse.y = clamp(-(e.clientY / innerHeight * 2 - 1) * 1.25, -1, 1); } });
canvas.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') touch = { x: e.clientX, y: e.clientY }; }); addEventListener('pointerup', () => { if (touch) { touch = null; mouse.x = mouse.y = 0; } });
addEventListener('keydown', e => { if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return; const k = e.key.toLowerCase(); keys[k] = 1; if (k.startsWith('arrow') || k === ' ') e.preventDefault(); if (!ready || e.repeat) return; if (k === 'c') toggleView(); if (k === 'm') toggleSound(); if (k === 'r' && document.body.dataset.state !== 'intro') again(); if (k === 'f') full(); });
addEventListener('keyup', e => keys[e.key.toLowerCase()] = 0); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
const soft = x => { const a = Math.abs(x); return Math.sign(x) * clamp((a - .05) / .95, 0, 1) ** 1.35; };
function readInput(dt) {
  let x = 0, y = 0; if (mode === 'body') { const fresh = performance.now() - body.seen < 700; x = fresh ? body.roll : 0; y = fresh ? body.pitch : 0; } else { x = soft(mouse.x); y = soft(mouse.y); }
  const kx = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0), ky = (keys.arrowup || keys.w ? 1 : 0) - (keys.arrowdown || keys.s ? 1 : 0); if (kx || ky) { x = kx * .8; y = ky * .75; }
  if (test.input) [x, y] = test.input; const k = damp(mode === 'body' ? 11 : 7, dt); inp.x += (x - inp.x) * k; inp.y += (y - inp.y) * k;
}

// ---------- camera
const C = { p: new THREE.Vector3(), l: new THREE.Vector3(), r: 0, f: 50, t: 0 }, v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
function camera(dt, snap) {
  const s = F.s, st = document.body.dataset.state; C.t += dt; const sh = s.shake * .030 + s.hit * .10, n = (a, b) => Math.sin(C.t * a) * Math.sin(C.t * b + a);
  if (view === 'cradle' && s.state !== 'ready') {
    v1.set(0, .66, -.30).applyQuaternion(glider.root.quaternion).add(glider.root.position); cam.position.copy(v1); cam.position.y += n(31, 19) * sh * .35;
    q1.setFromEuler(new THREE.Euler(-.10 + inp.y * .05, -inp.x * .16, n(23, 13) * sh * .25)); cam.quaternion.copy(glider.root.quaternion).multiply(q1); C.f += (72 - C.f) * (snap ? 1 : damp(4, dt)); C.p.copy(cam.position); C.l.copy(s.p); C.r = 0;
  } else {
    const c = Math.cos(s.psi), sn = Math.sin(s.psi), fast = clamp((s.V - 12) / 10, 0, 1), done = s.done || st === 'intro' || st === 'calib';
    const orb = done ? (st === 'intro' || st === 'calib' ? .55 + .22 * Math.sin(C.t * .10) : .45 * Math.sin(C.t * .12)) : 0, D = done ? 12.4 : 13.2 + fast * 1.4, H = done ? 2.5 : 3.0 - s.th * 3.2;
    const a = s.psi + orb - s.ph * .10; v1.set(Math.sin(a) * D, H, Math.cos(a) * D).add(s.p); const g = Math.max(maps.heightAt(v1.x, v1.z), 0) + 1.05; if (v1.y < g) v1.y = g;
    v2.set(s.p.x - sn * 9 * (done ? .25 : 1), s.p.y + (done ? 1.35 : 1.25) + s.th * 5, s.p.z - c * 9 * (done ? .25 : 1));
    if (snap) { C.p.copy(v1); C.l.copy(v2); } else { const k = damp(done ? 1.6 : 5.2, dt); if (!done) C.p.addScaledVector(s.v, dt); if (!done) C.l.addScaledVector(s.v, dt); C.p.lerp(v1, k); C.l.lerp(v2, damp(done ? 2 : 7, dt)); const g2 = Math.max(maps.heightAt(C.p.x, C.p.z), 0) + .9; if (C.p.y < g2) C.p.y = g2; }
    C.r += ((done ? 0 : -s.ph * .34) - C.r) * (snap ? 1 : damp(4, dt)); cam.position.copy(C.p); cam.position.x += n(17, 11) * sh; cam.position.y += n(21, 13) * sh;
    cam.quaternion.setFromRotationMatrix(m4.lookAt(cam.position, C.l, UP)); cam.quaternion.multiply(q1.setFromAxisAngle(v2.set(0, 0, 1), C.r + n(9, 7) * sh * .2)); C.f += ((done ? 44 : 50 + fast * 7) - C.f) * (snap ? 1 : damp(2, dt));
  }
  if (PRE && pre.on) preCam(dt);
  const asp = innerWidth / innerHeight; cam.fov = asp < 1 ? clamp(C.f * 1.35, 40, 84) : C.f; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
// the prelude's flight: scroll carries you from high over the sea, through the clouds, down to the dune where the glider waits
const pre = { on: PRE, T: 0, P: 0 }, PK = [[0, 260, 330, -1750], [1, 190, 300, -1450], [2.2, 160, 285, -1300], [3, 60, 190, -760], [3.8, 18, 70, -330], [4.4, 0, 0, 0]];   /* [P, x, y, z] relative to the glider */
const pa = new THREE.Vector3(), pb = new THREE.Vector3(), pl = new THREE.Vector3();
function prePos(P, out) { let i = 0; while (i < PK.length - 2 && P > PK[i + 1][0]) i++; const [a, ...A0] = PK[i], [b, ...B0] = PK[i + 1], u = clamp((P - a) / (b - a), 0, 1), e = u * u * (3 - 2 * u), k = .4 * u + .6 * e;
  return out.set(A0[0] + (B0[0] - A0[0]) * k, A0[1] + (B0[1] - A0[1]) * k, A0[2] + (B0[2] - A0[2]) * k); }
function preCam(dt) {
  pre.P += (pre.T - pre.P) * damp(2.2, dt); const P = pre.P, s = F.s, land = clamp((P - 3.85) / .55, 0, 1), L = land * land * (3 - 2 * land);
  prePos(P, pa).add(s.p); prePos(Math.min(P + .12, 4.4), pb).add(s.p); pb.y -= 14 + 30 * (1 - L);   /* look ahead along the path, a little down */
  const sway = Math.sin(A.uTime.value * .35) * 2.5 * (1 - L);
  pa.x += sway; pa.y += Math.sin(A.uTime.value * .27) * 1.4 * (1 - L);
  cam.position.lerpVectors(pa, C.p, L); pl.lerpVectors(pb, C.l, L);
  cam.quaternion.setFromRotationMatrix(m4.lookAt(cam.position, pl, UP)); cam.quaternion.multiply(q1.setFromAxisAngle(v2.set(0, 0, 1), Math.sin(A.uTime.value * .3) * .035 * (1 - L)));
  C.f = 52; post.U.uBlue.value = 1 - clamp((P - 3.5) / .8, 0, 1);   /* the blue sky gives way to the real colours as you land */
  if (clouds) clouds.material.uniforms.uOp.value = 1 - clamp((P - 3.8) / .4, 0, 1);
  preWords(P); if (P > 4.35 && pre.T >= 4.4) endPrelude();
}
let ink = null;
function preWords(P) { const q = $('preQuote'), l = $('preLetter'); if (!q) return;
  if (!ink) { ink = []; l.querySelectorAll('.type p').forEach(p => { p.innerHTML = p.textContent.split(' ').map(w => `<span class="w">${[...w].map(c => `<span class="c">${c}</span>`).join('')}</span>`).join(' '); ink.push(...p.querySelectorAll('.c')); }); ink.forEach(c => c.style.setProperty('--k', (.72 + Math.random() * .28).toFixed(2))); }   /* the nib carries more or less ink */
  const vis = (a, b, x) => clamp(Math.min((x - a) / .25, (b - x) / .25), 0, 1), lv = vis(.85, 2.45, P);
  q.style.opacity = vis(-1, .75, P); q.style.transform = `translateY(${-P * 30}px)`;
  l.style.opacity = lv; const sc = Math.min(1, innerHeight * .86 / (l.offsetHeight || 1), innerWidth * .92 / (l.offsetWidth || 1));
  l.style.transform = `translate(-50%,-50%) scale(${sc}) translateY(${(1 - lv) * (P < 1.5 ? 60 : -60)}px) rotate(${-.6 + Math.sin(A.uTime.value * .4) * .25}deg)`;   /* the sheet floats in the wind */
  const n = Math.round(clamp((P - 1) / 1, 0, 1) * ink.length); ink.forEach((c, i) => c.classList.toggle('t', i < n));   /* the ink follows the scroll */
  l.querySelector('.sign').classList.toggle('on', n >= ink.length); }
function endPrelude() { pre.on = false; post.U.uBlue.value = 0; if (clouds) clouds.visible = false; $('pre')?.remove(); document.body.classList.remove('pre'); }
if (PRE) { document.body.classList.add('pre');
  const step = d => { if (pre.on) pre.T = clamp(pre.T + d, 0, 4.4); };
  addEventListener('wheel', e => { e.preventDefault(); step(e.deltaY / innerHeight * .9); }, { passive: false });
  let ty = null; addEventListener('touchstart', e => ty = e.touches[0].clientY); addEventListener('touchmove', e => { if (ty == null) return; step((ty - e.touches[0].clientY) / innerHeight * 1.4); ty = e.touches[0].clientY; });
  addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === ' ') step(.25); if (e.key === 'ArrowUp') step(-.25); });
}

// ---------- one frame
const prevVP = new THREE.Matrix4(), vp = new THREE.Matrix4(); let fade = 0, fadeTo = 0, puff = 0;
function frame(dt, snap) {
  A.uTime.value += dt; readInput(dt); const n = Math.max(1, Math.ceil(dt / .012)); let ev = null;
  const control = document.body.dataset.state === 'fly' || document.body.dataset.state === 'done';
  for (let i = 0; i < n; i++) { F.step(dt / n, control ? inp.x : inp.x * .7, control ? inp.y : 0); if (F.s.event) ev = F.s.event; }
  const s = F.s; if (ev) onEvent(ev);
  glider.root.position.copy(s.p); glider.root.quaternion.copy(s.q); if (escort) { const e = escort.material.uniforms.uC.value; if (!e.ready) { e.copy(s.p); e.ready = 1; } e.lerp(ESC.set(s.p.x, s.p.y + 4, s.p.z), .004); }   /* they lag behind, so you pass them and they catch up */ glider.set(s.warp, s.flex, s.warp); glider.cut.value = view === 'cradle' && s.state !== 'ready' ? 1 : 0;
  puff -= dt; if ((s.state === 'run' || s.state === 'slide' || s.state === 'crash') && s.V > 1.5 && puff < 0) { puff = .016; for (const e of [-.43, .43]) { v1.set(e + (Math.random() - .5) * .2, -.38, .6 + Math.random() * .5).applyQuaternion(s.q).add(s.p); dust.emit(v1.x, v1.y + .03, v1.z, s.v.x * .3 + Math.random() - .5, .4 + Math.random() * .8, s.v.z * .3 + Math.random(), .28 + Math.random() * .4, (s.state === 'run' ? .10 : .26) * clamp(s.V / 9, 0, 1), 0, .9 + Math.random()); } }
  if (s.state === 'water' && s.V > 1.5 && s.t < 1.3) for (let i = 0; i < 5; i++) { v1.set((Math.random() - .5) * 7, -.1, (Math.random() - .9) * 1.3).applyQuaternion(s.q).add(s.p); dust.emit(v1.x, .15, v1.z, s.v.x * .35 + (Math.random() - .5) * 3, 1.5 + Math.random() * 3.2, s.v.z * .35 + (Math.random() - .5) * 3, .22 + Math.random() * .4, .42, 1, .7 + Math.random() * .5); }
  dust.step(dt); camera(dt, snap); A.uEye.value.copy(cam.position);
  sun.target.position.copy(s.p); sun.position.copy(s.p).addScaledVector(SUN_DIR, 40); sun.target.updateMatrixWorld();
  const G = Math.max(maps.heightAt(s.p.x, s.p.z), 0); sea.plane.set(s.p.x - SUN_DIR.x / SUN_DIR.y * s.p.y, s.p.z - SUN_DIR.z / SUN_DIR.y * s.p.y, s.psi, s.p.y);
  terrain.update(cam); sea.update();
  vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const U = post.U; U.uInv.value.copy(vp).invert(); U.uPrev.value.copy(snap ? vp : prevVP); prevVP.copy(vp); U.uBlur.value = Math.min(1.6, (1 / 50) / dt); U.uT.value = A.uTime.value % 100;
  v1.copy(SUN_DIR).multiplyScalar(1000).add(cam.position).project(cam); const front = v2.copy(SUN_DIR).dot(cam.getWorldDirection(new THREE.Vector3())); U.uSun.value.set(v1.x * .5 + .5, v1.y * .5 + .5, clamp((front - .25) * 2, 0, 1) * clamp(2.2 - Math.max(Math.abs(v1.x), Math.abs(v1.y)), 0, 1), 0);
  fade += (fadeTo - fade) * damp(7, dt); U.uFade.value = fade;
  renderer.setRenderTarget(post.target); renderer.render(scene, cam); renderer.setRenderTarget(null); post.finish();
  const shore = Math.exp(-Math.max(0, Math.abs(s.p.z + 235) - 30) / 160) * .8 + (s.p.z < -200 ? .3 : 0); sound.update(A.uTime.value, s.state === 'ready' ? 5 + Math.sin(A.uTime.value * .4) : s.V, s.p.y - G, shore, s.hit, /run|slide|crash/.test(s.state) ? s.V / 14 : 0);
}

// ---------- resolution follows the machine
let scale = Math.min(devicePixelRatio || 1, Q.max), slow = 0, tick = 0;
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(1); const W = Math.max(2, Math.round(w * scale)), H = Math.max(2, Math.round(h * scale)); renderer.setSize(W, H, false); post.size(W, H); if (dust) dust.mesh.material.uniforms.uH.value = H * .9; cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', () => { if (ready) resize(); });
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - loop.last) / 1000; loop.last = t; if (raw <= 0) return; const dt = Math.min(raw, .05); frame(dt); figure(); flow(dt);
  if (raw < .25) { slow += raw; if (++tick === 50) { const ms = slow / 50 * 1000, top = Math.min(devicePixelRatio || 1, Q.max); let s = scale; if (ms > 21) s = Math.max(.5, scale * clamp(17 / ms, .72, .92)); if (ms > 24 && scale <= .72) for (const g of grass.children) g.geometry.instanceCount = Math.max(1200, g.geometry.instanceCount * .7 | 0); else if (ms < 13 && scale < top) s = Math.min(top, scale * 1.08); if (Math.abs(s - scale) > .02) { scale = s; resize(); } slow = 0; tick = 0; } }
}

// ---------- the visit: ask, stand, fly, land
const say = (a, b = '') => { $('say').textContent = a; $('sub').textContent = b; };
const setState = s => { document.body.dataset.state = s; }; let hintT = 0, waitT = 0;
function begin() { PATH.length = 0; FLOW.on = false; $('mark')?.classList.remove('on'); say('', ''); setState('fly'); F.launch(); hintT = 7; $('hint').textContent = mode === 'body' ? 'Tilt your arms to turn. Raise them to climb, lower them to land.' : 'Move the mouse to the sides to turn, up to climb, down to land.'; if (matchMedia('(pointer:coarse)').matches && mode !== 'body') $('hint').textContent = 'Drag to the sides to turn, up to climb, down to land.'; }
async function withBody() {
  sound.start(); setState('calib'); say('Getting the camera ready'); $('bodyBtn').disabled = true;
  document.body.dataset.cam = 'on';
  try { if (!body.on) await body.start(); mode = 'body'; body.recalibrate(); say('Open your arms like wings', 'Step back until your hands are in the picture.'); }
  catch (e) { delete document.body.dataset.cam; if (e?.name === 'CameraOff') { $('bodyBtn').disabled = false; return; } console.warn(e); body.stop(); mode = 'mouse'; setState('intro'); say('Anyone want to fly?', e?.name === 'NotAllowedError' ? 'The camera is blocked here. Allow it in the browser, or fly with the mouse.' : e?.name === 'NotFoundError' ? 'No camera found. Fly with the mouse.' : 'Body tracking did not load. Fly with the mouse.'); }
  $('bodyBtn').disabled = false;
}
function cameraOff() { // releases the camera at once; the flight goes on with the mouse
  body.stop(); mode = 'mouse'; delete document.body.dataset.cam; figure(); $('againTip').textContent = '';
  if (document.body.dataset.state === 'calib') { setState('intro'); say('Anyone want to fly?', 'The camera is off.'); }
}
addEventListener('pagehide', () => body.stop());
function withMouse() { sound.start(); cameraOff(); begin(); }
function again() { fadeTo = 1; setTimeout(() => { F.reset(); view === 'chase' || 0; frame(1 / 60, true); fadeTo = 0; if (mode === 'body') { body.recalibrate(); setState('calib'); say('Open your arms like wings', ''); } else begin(); }, 480); }
function onEvent(e) {
  if (e === 'landed') { setState('done'); say('You flew. You landed.', 'It’s true: people can fly.'); }
  if (e === 'crashed') { setState('done'); say('Too hard.', 'Come in slower, with your wings level.'); }
  if (e === 'ditched') { setState('done'); say('In the water.', 'Turn back before you’re low, and land on the sand.'); }
  if (/landed|crashed|ditched/.test(e)) showMark(e === 'landed' ? '' : e === 'crashed' ? 'a hard landing' : 'in the water');
  if (/landed|crashed|ditched/.test(e)) { waitT = 0; if (mode === 'body') $('againTip').textContent = 'or open your arms to fly again'; else $('againTip').textContent = ''; }
}
/* ---------- the mark (30.12): your flight, drawn as one line — your own sign, printed at the end ---------- */
const PATH = []; let pathT = 0;
function record(dt) {
  const s = F.s; if (document.body.dataset.state !== 'fly' || s.state === 'ready') return;
  pathT -= dt; if (pathT > 0 || PATH.length > 6000) return; pathT = .04; PATH.push([s.p.x, s.p.y - (maps.heightAt ? maps.heightAt(s.p.x, s.p.z) : 0), s.p.z]);
}
function markPath(W, H, pad) {   /* drawn like a page of the brothers' notes: the ground track, the flight above it, and the stems of height between */
  if (PATH.length < 4) return null;
  const a = PATH[0], b = PATH[PATH.length - 1]; let ux = b[0] - a[0], uz = b[2] - a[2]; const L = Math.hypot(ux, uz) || 1; ux /= L; uz /= L;
  const P3 = PATH.map(p => { const dx = p[0] - a[0], dz = p[2] - a[2], al = dx * ux + dz * uz, la = -dx * uz + dz * ux; return [al + la * .35, la * .45, Math.max(0, p[1]) * 1.5]; });
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, g, h] of P3) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, g - h, g); y1 = Math.max(y1, g); }
  const k = Math.min((W - pad * 2) / Math.max(1e-3, x1 - x0), (H - pad * 2) / Math.max(1e-3, y1 - y0)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const G = P3.map(([x, g]) => [ox + (x - x0) * k, oy + (g - y0) * k]), F = P3.map(([x, g, h]) => [ox + (x - x0) * k, oy + (g - h - y0) * k]);
  const line = q => { let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`; for (let i = 1; i < q.length - 1; i++) { const mx = (q[i][0] + q[i + 1][0]) / 2, my = (q[i][1] + q[i + 1][1]) / 2; d += ` Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; } return d; };
  let stems = ''; const every = Math.max(1, Math.round(PATH.length / 26)); for (let i = every; i < G.length - 1; i += every) if (F[i][1] < G[i][1] - 1.5) stems += `M${G[i][0].toFixed(1)} ${G[i][1].toFixed(1)}V${F[i][1].toFixed(1)}`;
  const e = F[F.length - 1];
  return { fly: line(F), ground: line(G), stems, start: G[0], end: e, F };
}
/* the flight in the wind tunnel (30.12): smoke lines stream from a rake on the left; the path you flew sits in the stream,
   the air parts around it, curls where you turned, and boils where you dropped. It keeps moving, like the tunnel. */
const FLOW = { on: false, raf: 0 };
function showMark(how) {
  const el = $('mark'); if (!el) return; const cw = 640, ch = 360, M = markPath(cw, ch, 70); if (!M) return;
  let who = ''; try { who = JSON.parse(localStorage.getItem('wb-pass') || '{}').name || ''; } catch (e) { }
  who = who || decodeURIComponent((location.hash || '').slice(1)) || '';
  const t = new Date(), date = `${t.getDate()}.${String(t.getMonth() + 1).padStart(2, '0')}.${t.getFullYear()}`;
  el.querySelector('.mk-who').textContent = who ? `The first flight of ${who}` : 'Your first flight';
  el.querySelector('.mk-when').textContent = `Kitty Hawk · ${date}${how ? ' · ' + how : ''}`;
  /* the path as obstacles: ~70 points, each with its own swirl from how sharply you turned or dropped there */
  const src = M.F, n = Math.min(70, src.length), O = [];
  for (let i = 0; i < n; i++) {
    const j = Math.round(i / (n - 1) * (src.length - 1)), p = src[j], a = src[Math.max(0, j - 3)], b = src[Math.min(src.length - 1, j + 3)];
    const t1x = p[0] - a[0], t1y = p[1] - a[1], t2x = b[0] - p[0], t2y = b[1] - p[1], turn = (t1x * t2y - t1y * t2x) / ((Math.hypot(t1x, t1y) * Math.hypot(t2x, t2y)) || 1);
    O.push({ x: p[0], y: p[1], g: turn * 900 + (b[1] - a[1]) * 2.2 });
  }
  const c = el.querySelector('canvas'), x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
  c.width = cw * dpr; c.height = ch * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const RAKE = 60, parts = []; let Y0 = 1e9, Y1 = -1e9; for (const o of O) { Y0 = Math.min(Y0, o.y); Y1 = Math.max(Y1, o.y); } Y0 = Math.max(10, Y0 - 34); Y1 = Math.min(ch - 10, Y1 + 34);   /* only the air the flight touched */
  function vel(px, py, T) {
    let vx = 1.6, vy = 0, wake = 0;
    for (const o of O) {
      const dx = px - o.x, dy = py - o.y, r2 = dx * dx + dy * dy + 220, r = Math.sqrt(r2), w = Math.exp(-r2 / 700);
      vx += dx / r * w * 1.1; vy += dy / r * w * 1.1;                                                  /* the air parts around the path */
      const s = clamp(o.g, -6, 6) * Math.exp(-r2 / 1800) / r2 * 9; vx += -dy * s; vy += dx * s;          /* and curls where you turned or fell */
      if (dx > 0) wake = Math.max(wake, Math.exp(-(dy * dy) / 260) * Math.exp(-dx / 260));
    }
    vy += Math.sin(px * .045 - T * 3.1 + py * .02) * .55 * wake + Math.sin(px * .012 + T * .9) * .05;   /* the wake breaks up behind you */
    const sp = Math.hypot(vx, vy); if (sp > 3) { vx *= 3 / sp; vy *= 3 / sp; }
    return [vx, vy];
  }
  const BG = '5,7,11'; x.fillStyle = `rgb(${BG})`; x.fillRect(0, 0, cw, ch);
  let T = 0, last = performance.now();
  function tick(now) {
    if (!FLOW.on) return; FLOW.raf = requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000); last = now; step(dt);
  }
  function step(dt) {
    T += dt;
    x.globalCompositeOperation = 'source-over'; x.fillStyle = `rgba(${BG},.05)`; x.fillRect(0, 0, cw, ch);          /* the smoke fades behind itself */
    for (let k = 0; k < RAKE; k++) if (Math.random() < .7) parts.push({ x: 0, y: Y0 + k * (Y1 - Y0) / (RAKE - 1) + (Math.random() - .5) * 2.5, a: 1 });
    x.globalCompositeOperation = 'lighter'; x.strokeStyle = 'rgba(140,175,255,.06)'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath();   /* glowing blue smoke, as in the tunnel photographs */
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i], [vx, vy] = vel(p.x, p.y, T), nx = p.x + vx * 60 * dt, ny = p.y + vy * 60 * dt;
      x.moveTo(p.x, p.y); x.lineTo(nx, ny); p.x = nx; p.y = ny;
      if (p.x > cw + 4 || p.y < -20 || p.y > ch + 20) parts.splice(i, 1);
    }
    x.stroke();
    /* the path itself is not drawn: only the air it moved */
  }
  for (let i = 0; i < 360; i++) step(1 / 30);   /* the tunnel is already running when you see it */
  FLOW.on = true; cancelAnimationFrame(FLOW.raf); FLOW.raf = requestAnimationFrame(tick);
  el.classList.add('on');
}
if (/[?&]preview\b/.test(location.search)) window.__mark = (pts, how) => { PATH.length = 0; PATH.push(...pts); showMark(how); };   /* test hook */
function flow(dt) {
  record(dt);
  hintT -= dt; $('hint').style.opacity = document.body.dataset.state === 'fly' && hintT > 0 && F.s.state !== 'ready' ? 1 : 0;
  if (document.body.dataset.state === 'calib' && body.on) { const m = body.m; $('ring').style.transform = `scaleX(${clamp(body.hold / 1.6, 0, 1)})`; if (body.zero) { $('ring').style.transform = 'scaleX(0)'; begin(); } else if (!body.pts) say('Open your arms like wings', 'I can’t see you yet. Stand in front of the camera.'); else if (!m || !m.visible) say('Open your arms like wings', 'Step back until your hands are in the picture.'); else say(m.open ? 'Hold it' : 'Open your arms like wings', ''); }
  if (document.body.dataset.state === 'done' && mode === 'body') { waitT += dt; if (waitT > 4 && body.openFor > 1.2) { waitT = -99; again(); } }
}
// your outline, drawn in ink: the only instrument on board
const fc = $('figure'), fx = fc.getContext('2d');
function figure() {
  const show = mode === 'body' && body.on; fc.style.opacity = show ? (document.body.dataset.state === 'fly' ? .75 : 1) : 0; if (!show) return; const W = fc.width, H = fc.height; fx.clearRect(0, 0, W, H); const p = body.pts; if (!p) return;
  const X = i => (1 - p[i][0]) * W, Y = i => p[i][1] * H; fx.strokeStyle = fx.fillStyle = '#1414B4'; fx.lineWidth = 5; fx.lineCap = fx.lineJoin = 'round'; const line = a => { fx.beginPath(); a.forEach((i, k) => k ? fx.lineTo(X(i), Y(i)) : fx.moveTo(X(i), Y(i))); fx.stroke(); };
  line([15, 13, 11, 12, 14, 16]); line([11, 23, 24, 12]); if (p[25][2] > .5) line([23, 25]); if (p[26][2] > .5) line([24, 26]); fx.beginPath(); fx.arc(X(0), Y(0), Math.hypot(X(11) - X(12), Y(11) - Y(12)) * .28, 0, 7); fx.stroke();
}
function toggleView() { view = view === 'chase' ? 'cradle' : 'chase'; $('viewBtn').textContent = view === 'chase' ? 'Lie in the cradle' : 'Watch from behind'; if (ready) camera(1 / 60, true), prevVP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); }
function toggleSound() { $('soundBtn').textContent = sound.toggle() ? 'Sound off' : 'Sound on'; }
function full() { const p = document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.(); p?.catch?.(() => { }); }
$('bodyBtn').onclick = withBody; $('mouseBtn').onclick = withMouse; $('cancelBtn').onclick = withMouse; $('againBtn').onclick = again; $('camBtn').onclick = cameraOff; $('viewBtn').onclick = toggleView; $('soundBtn').onclick = toggleSound; $('fullBtn').onclick = full;
for (const b of document.querySelectorAll('button')) b.addEventListener('click', () => b.blur());

const test = { input: null }; if (still || params.has('test')) window.__fly = { frame, get F() { return F; }, A, cam, C, body, test, setState, begin, toggleView, get maps() { return maps; }, get ready() { return ready; }, renderer, scene, flow, figure, setMode: m => mode = m };
build().catch(e => { console.error(e); $('say').textContent = 'The flight could not load on this computer.'; $('sub').textContent = String(e.message || e); });
