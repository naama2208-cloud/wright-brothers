// Wright Brothers · 04 FLY
// After the drone product page the brief points to: a real photograph behind,
// one model in front, steered with the mouse. Kitty Hawk, December 17, 1903.
//
// The Flyer model follows the verified 1903 numbers (span 40 ft 4 in,
// 510 sq ft, ~750 lb with pilot, 12 hp, front elevator, twin rudders, skids).
// The handling is a calm, readable model: the Flyer flies when you guide it,
// and fails only when you push it too far, too high or land too hard.

import * as THREE from "three";

const FIRST = { t: 12, d: 120 };     // Orville, 10:35

/* ------------------------------------------------------------------ */
/* renderer over the photograph                                         */
/* ------------------------------------------------------------------ */
const frameEl = document.getElementById("frame");
const host = document.getElementById("view3d");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 1, 2000);
camera.position.set(0, 14, 92);
camera.lookAt(0, 2, 0);

scene.add(new THREE.HemisphereLight(0xf2f2ee, 0x9a9488, 2.0));
const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-40, 60, 40); scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 1.0); rim.position.set(40, 20, -60); scene.add(rim);

/* ------------------------------------------------------------------ */
/* the 1903 Flyer (feet). forward = -Z, span = X, up = Y                */
/* ------------------------------------------------------------------ */
function muslinTexture() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "#efe6d2"; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(120,100,70,${Math.random() * 0.05})`; g.fillRect(Math.random() * 512, Math.random() * 128, 2, 1); }
  g.strokeStyle = "rgba(140,115,80,0.35)"; g.lineWidth = 2;
  for (let x = 0; x <= 512; x += 512 / 38) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); } // ribs ~1 ft apart
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const MAT = {
  muslin: new THREE.MeshStandardMaterial({ map: muslinTexture(), roughness: 0.95, side: THREE.DoubleSide }),
  spruce: new THREE.MeshStandardMaterial({ color: 0xc9a777, roughness: 0.7 }),
  dark:   new THREE.MeshStandardMaterial({ color: 0x3b3a38, roughness: 0.5, metalness: 0.5 }),
  wire:   new THREE.MeshStandardMaterial({ color: 0x6c6a66, roughness: 0.4, metalness: 0.7 }),
  prop:   new THREE.MeshStandardMaterial({ color: 0xc8c8c4, roughness: 0.35, metalness: 0.6 }),   // aluminum paint
  coat:   new THREE.MeshStandardMaterial({ color: 0x1f1f22, roughness: 0.9 }),
};
const shd = m => { m.castShadow = true; m.receiveShadow = true; return m; };
function rod(a, b, r, mat) {
  const d = new THREE.Vector3().subVectors(b, a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return shd(m);
}
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function wingPanel(x0, x1, y) {          // cambered panel, chord 6.5 ft along z
  const geo = new THREE.PlaneGeometry(x1 - x0, 6.5, 8, 8);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setY(i, Math.sin(((z + 3.25) / 6.5) * Math.PI) * 0.325); } // 1:20
  geo.computeVertexNormals();
  const m = shd(new THREE.Mesh(geo, MAT.muslin));
  m.position.set((x0 + x1) / 2, y, 0);
  return m;
}

const flyer = new THREE.Group();          // moves and rotates
const body = new THREE.Group(); flyer.add(body);
const LOW = 2.2, UP = LOW + 6.2, HALF = 20.17;
const warpL = new THREE.Group(), warpR = new THREE.Group();
for (const y of [LOW, UP]) {
  body.add(wingPanel(-6, 6, y));
  const l = wingPanel(-HALF, -6, y), r = wingPanel(6, HALF, y);
  warpL.add(l); warpR.add(r);
  body.add(rod(V3(-HALF, y, -3.2), V3(HALF, y, -3.2), 0.1, MAT.spruce));  // spars
  body.add(rod(V3(-HALF, y, 3.2), V3(HALF, y, 3.2), 0.08, MAT.spruce));
}
body.add(warpL, warpR);
for (const x of [-18, -13, -8.5, -4, 4, 8.5, 13, 18]) for (const z of [-3.1, 3.1])      // struts
  body.add(rod(V3(x, LOW, z), V3(x, UP, z), 0.09, MAT.spruce));
for (const x of [-13, -8.5, 8.5, 13]) body.add(rod(V3(x, LOW, -3.1), V3(x + (x > 0 ? 4.5 : -4.5), UP, -3.1), 0.02, MAT.wire));
// skids
for (const x of [-1.2, 1.2]) {
  body.add(rod(V3(x, 0, 6), V3(x, 0, -9), 0.12, MAT.spruce));
  body.add(rod(V3(x, 0, -9), V3(x, 1.2, -10.5), 0.1, MAT.spruce));
  body.add(rod(V3(x, 0, -2), V3(x, LOW, -3), 0.08, MAT.spruce));
}
// front elevator: two surfaces, 48 sq ft
const elevator = new THREE.Group();
for (const y of [1.6, 3.3]) {
  const e = shd(new THREE.Mesh(new THREE.PlaneGeometry(14, 1.7).rotateX(-Math.PI / 2), MAT.muslin));
  e.position.y = y; elevator.add(e);
}
elevator.position.set(0, 0.6, -10.5); body.add(elevator);
for (const x of [-1.2, 1.2]) body.add(rod(V3(x, 2.2, -10.5), V3(x, LOW, -3.2), 0.07, MAT.spruce));
// rear rudders: two surfaces, 20 sq ft
const rudder = new THREE.Group();
for (const x of [-0.5, 0.5]) {
  const r = shd(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 5.8).rotateY(Math.PI / 2), MAT.muslin));
  r.position.set(x, 4.2, 0); rudder.add(r);
}
rudder.position.set(0, 0.6, 12); body.add(rudder);
for (const y of [LOW, UP]) body.add(rod(V3(0, y, 3.2), V3(0, y - 0.6, 12), 0.06, MAT.spruce));
// engine, right of the pilot; pilot lying in the hip cradle, left of centre
const engine = shd(new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 1.6), MAT.dark));
engine.position.set(1.7, LOW + 0.75, 0.2); body.add(engine);
const pilot = new THREE.Group();
const torso = shd(new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 2.4, 4, 8), MAT.coat));
torso.rotation.x = Math.PI / 2; pilot.add(torso);
const legs = shd(new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 2.4, 4, 8), MAT.coat));
legs.rotation.x = Math.PI / 2; legs.position.z = 2.6; pilot.add(legs);
const head = shd(new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), MAT.coat)); head.position.set(0, 0.25, -2.1); pilot.add(head);
pilot.position.set(-1.1, LOW + 0.6, 0); body.add(pilot);
// two pusher propellers, counter-rotating, behind the wings
const props = [];
for (const [x, dir] of [[-5.3, 1], [5.3, -1]]) {
  const p = new THREE.Group();
  for (const a of [0, Math.PI]) {
    const bl = shd(new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.1, 0.12), MAT.prop));
    bl.position.y = 2.05; bl.rotation.y = 0.35 * dir;
    const h = new THREE.Group(); h.add(bl); h.rotation.z = a; p.add(h);
  }
  p.position.set(x, LOW + 3.1, 4.2); p.userData.dir = dir; body.add(p); props.push(p);
}
body.position.y = 0.15;
scene.add(flyer);


/* monochrome treatment, like a product shot: pale cloth, pale wood, soft darks */
MAT.spruce.color.set(0xd8d2c6);
MAT.prop.color.set(0xe6e4df); MAT.prop.metalness = 0.2;
MAT.dark.color.set(0x55534f);
MAT.coat.color.set(0x3a3a3a);
MAT.wire.color.set(0x8a8884);
const BASE_YAW = 0.62;               // three-quarter view from behind
flyer.rotation.order = "YXZ";

/* blowing sand, drifting past the Flyer */
const DUST = 600, dustPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) { dustPos[i * 3] = (Math.random() - 0.5) * 220; dustPos[i * 3 + 1] = -30 + Math.random() * 60; dustPos[i * 3 + 2] = (Math.random() - 0.5) * 120; }
const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
scene.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf1ece0, size: 0.35, transparent: true, opacity: 0.6 })));

/* ------------------------------------------------------------------ */
/* state + mouse                                                        */
/* ------------------------------------------------------------------ */
let S;
const mouse = { x: 0, y: 0 };
frameEl.addEventListener("pointermove", e => {
  const r = frameEl.getBoundingClientRect();
  mouse.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
  mouse.y = THREE.MathUtils.clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1, 1);
});
frameEl.addEventListener("click", () => {
  if (S.phase === "ready") { S.phase = "run"; S.t = 0; hud(); }
});
document.getElementById("again").addEventListener("click", e => { e.stopPropagation(); reset(); });

function reset() {
  S = { phase: "ready", t: 0, tAir: 0, alt: 0, vs: 0, dist: 0, side: 0, pitch: 0, bank: 0, wind: 24, msg: "", beat: false };
  hud();
}

/* ------------------------------------------------------------------ */
/* flight: calm and readable                                            */
/* ------------------------------------------------------------------ */
const deg = THREE.MathUtils.degToRad;
const wave = t => Math.sin(t * 1.3) * 0.5 + Math.sin(t * 2.7 + 1) * 0.3 + Math.sin(t * 4.1 + 2) * 0.2;
let clock = 0;

function step(dt) {
  clock += dt;
  S.wind = 24 + 3 * Math.sin(clock * 0.5) + 1.5 * wave(clock * 0.7);
  const gust = wave(clock * 0.9);

  if (S.phase === "ready") {                     // look around: the Flyer follows the mouse a little
    S.pitch += (mouse.y * deg(6) - S.pitch) * dt * 2;
    S.bank += (-mouse.x * deg(8) - S.bank) * dt * 2;
    return;
  }
  if (S.phase === "run") {                       // 60-ft rail, about 40 ft of run
    S.t += dt;
    S.dist += 9 * dt;
    S.pitch += (deg(2) - S.pitch) * dt * 3; S.bank += (0 - S.bank) * dt * 3;
    if (S.t > 3.2) { S.phase = "air"; S.tAir = 0; S.dist = 0; S.alt = 0.4; S.vs = 2.5; hud(); }
    return;
  }
  if (S.phase !== "air") return;

  S.tAir += dt;
  // the mouse sets a height to hold: centre ≈ 8 ft, top ≈ 20 ft, bottom = land
  const wantAlt = THREE.MathUtils.clamp(8 + mouse.y * 12, -3, 20);
  const wantVs = THREE.MathUtils.clamp((wantAlt - S.alt) * 0.9, -7, 5);
  S.vs += (wantVs + gust * 0.8 - S.vs) * dt * 2.2;
  S.alt += S.vs * dt;
  S.pitch += (deg(S.vs * 1.3) - S.pitch) * dt * 3;
  S.bank += (-mouse.x * deg(26) - S.bank) * dt * 1.6 + deg(4) * wave(clock * 1.1 + 4) * dt;

  const gs = Math.max(6, 10.5 + (24 - S.wind) * 1.1);   // ft/s over the sand, into the wind
  S.dist += gs * dt;
  S.side += Math.sin(S.bank) * gs * dt;
  S.beat = S.tAir >= FIRST.t && S.dist >= FIRST.d;

  if (S.alt <= 0 && S.tAir > 1.5) {
    if (S.vs < -5.5) return end("crashed", "It hit the sand too fast. Bring the mouse down slowly.");
    if (Math.abs(S.bank) > deg(14)) return end("crashed", "A wingtip caught the sand. Level the wings before landing.");
    return end("landed");
  }
  if (S.alt < 0) { S.alt = 0; S.vs = Math.max(0, S.vs); }
}

function end(kind, reason = "") {
  S.phase = kind; S.msg = reason; S.alt = Math.max(0, S.alt); hud();
}

/* ------------------------------------------------------------------ */
/* HUD                                                                  */
/* ------------------------------------------------------------------ */
const $ = s => document.querySelector(s);
function hud() {
  document.body.dataset.state = S.phase;
  const ok = S.phase === "landed" && S.beat;
  $("#status").textContent = ok ? "CONFIRMED" : "UNCONFIRMED";
  $("#signal").classList.toggle("on", ok);
  if (S.phase === "landed" || S.phase === "crashed") {
    $("#res-num").textContent = `${S.tAir.toFixed(1)} S · ${Math.round(S.dist)} FT`;
    $("#res-line").textContent = S.phase === "crashed" ? S.msg
      : ok ? "Longer than Orville at 10:35. It's not a rumor anymore."
      : "Down safely. Orville flew 12 seconds and 120 feet. Stay up longer.";
  }
}
function live() {
  $("#d-time").textContent = S.tAir.toFixed(1);
  $("#d-dist").textContent = Math.round(S.dist);
  $("#d-alt").textContent = Math.max(0, S.alt).toFixed(1);
  $("#wind").textContent = S.wind.toFixed(0) + " MPH";
  const land = S.phase === "air" && S.beat;
  $("#cue").textContent = S.phase === "air" ? (land ? "YOU BEAT 10:35 · KEEP FLYING, OR MOUSE TO THE BOTTOM TO LAND" : "MOUSE UP CLIMBS · DOWN DESCENDS · SIDEWAYS WARPS THE WINGS · BOTTOM EDGE LANDS") : "";
}

/* ------------------------------------------------------------------ */
/* loop                                                                 */
/* ------------------------------------------------------------------ */
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

let last = performance.now(), acc = 0, spin = 0, travel = 0;
const sky = document.getElementById("sky"), ground = document.getElementById("ground");
const GRASS = 90;
const bladeGeo = new THREE.ConeGeometry(0.18, 6, 3); bladeGeo.translate(0, 3, 0);
const grass = new THREE.InstancedMesh(bladeGeo, new THREE.MeshStandardMaterial({ color: 0x5f5f4c, roughness: 1 }), GRASS);
scene.add(grass);
const grassData = Array.from({ length: GRASS }, () => ({ x: (Math.random() - 0.5) * 120, z: 40 + Math.random() * 22, s: 0.8 + Math.random() * 0.5, k: 0.6 + Math.random() * 1.1 }));
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s3 = new THREE.Vector3(), v3 = new THREE.Vector3(), e3 = new THREE.Euler();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  acc += dt; while (acc > 1 / 120) { step(1 / 120); acc -= 1 / 120; }

  // the Flyer stays near the centre; altitude and drift move it in the frame
  const y = -9 + Math.min(S.alt, 20) * 0.7 + (S.phase === "air" ? 0.25 * wave(clock * 5) : 0);
  const x = THREE.MathUtils.clamp(S.side * 0.25, -14, 14);
  flyer.position.set(x, y, 0);
  flyer.rotation.set(S.pitch, BASE_YAW + (S.phase === "ready" ? mouse.x * 0.35 : -S.bank * 0.35), -S.bank, "YXZ");
  warpL.rotation.x = S.bank * 0.25; warpR.rotation.x = -S.bank * 0.25;
  elevator.rotation.x = -(S.pitch) * 1.5;
  spin += dt * (S.phase === "landed" || S.phase === "crashed" ? 2 : 34);
  for (const p of props) p.rotation.z = spin * p.userData.dir;

  // the photograph: endless, sky slow and dunes fast (parallax); height lowers the ground
  const moving = S.phase === "run" || S.phase === "air";
  travel += dt * (moving ? (S.phase === "run" ? 40 : 95) : 6);
  const lift = Math.min(S.alt, 20);
  sky.style.backgroundPositionX = `${travel * 0.18}px`;
  ground.style.backgroundPositionX = `${travel}px`;
  sky.style.transform = `translateY(${lift * 1.2}px)`;
  ground.style.transform = `translateY(${lift * 6}px)`;
  camera.position.y = 14 + 0.25 * wave(clock * 7) * (S.phase === "air" ? 1 : 0);
  camera.rotation.z = -S.bank * 0.08;

  // grass close to the lens, rushing past
  for (let i = 0; i < GRASS; i++) {
    const g = grassData[i];
    g.x += dt * (moving ? (S.phase === "run" ? 30 : 70) : 3) * g.s;
    if (g.x > 60) g.x = -60;
    m4.compose(v3.set(g.x, -5.5 - lift * 0.6, g.z), q4.setFromEuler(e3.set(0.25 * Math.sin(clock * 3 + i), 0, -0.3)), s3.setScalar(g.k));
    grass.setMatrixAt(i, m4);
  }
  grass.instanceMatrix.needsUpdate = true;

  // sand drifting past, faster in the wind
  const arr = dustGeo.attributes.position.array, w = (S.wind * 1.4667 + 10) * dt;
  for (let i = 0; i < DUST; i++) {
    arr[i * 3] += w * (0.6 + (i % 5) * 0.12);
    if (arr[i * 3] > 110) { arr[i * 3] = -110; arr[i * 3 + 1] = -30 + Math.random() * 60; }
  }
  dustGeo.attributes.position.needsUpdate = true;

  live();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
reset();
window.__fly = { get S() { return S; }, mouse };   // for testing
requestAnimationFrame(frame);
