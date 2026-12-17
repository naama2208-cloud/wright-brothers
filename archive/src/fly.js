// Wright Brothers · 04 FLY · from the hip cradle
// You lie on the lower wing of the 1903 Flyer and look forward over the front
// elevator. Click to run down the rail, lift off, steer with the mouse.
// Far away: overcast sky and haze. Close by: sand, grass and Kill Devil Hill,
// built so the ground can fall away as you climb.



import * as THREE from "three";

const FIRST = { t: 12, d: 120 };
const deg = THREE.MathUtils.degToRad;

/* ------------------------------------------------------------------ */
/* renderer + world                                                     */
/* ------------------------------------------------------------------ */
const frameEl = document.getElementById("frame");
const host = document.getElementById("view3d");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const HAZE = 0xaeb1ad;
scene.background = new THREE.Color(0x8f9596);
scene.fog = new THREE.Fog(HAZE, 120, 1300);
const camera = new THREE.PerspectiveCamera(84, 1, 0.1, 6000);

scene.add(new THREE.HemisphereLight(0xdfe3e3, 0x8a8170, 1.7));
const sunL = new THREE.DirectionalLight(0xffffff, 0.9); sunL.position.set(-200, 300, 150); scene.add(sunL);

/* the ground: flat strip where they flew, dunes around, Kill Devil Hill to the right */
function groundH(x, z) {
  const flat = Math.exp(-((x / 140) ** 2));
  const dunes = 9 * Math.sin(x * 0.011 + 1.3) * Math.sin(z * 0.008) +
                5 * Math.sin(x * 0.029 + z * 0.015) + 2.5 * Math.sin(z * 0.041 + 2.1);
  const hill = 95 * Math.exp(-(((x - 380) ** 2) + ((z + 520) ** 2)) / (170 ** 2));
  return dunes * (1 - flat) + 0.5 * Math.sin(z * 0.05) * flat + hill;
}
function sandTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#cfc8b8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60000; i++) {
    const v = 150 + Math.random() * 80;
    g.fillStyle = `rgba(${v},${v - 6},${v - 18},${0.25 + Math.random() * 0.3})`;
    g.fillRect(Math.random() * 512, Math.random() * 512, 1.4, 1.4);
  }
  g.strokeStyle = "rgba(120,110,90,0.10)"; g.lineWidth = 3;          // wind ripples
  for (let y = 0; y < 512; y += 14) { g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + y) * 4); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(220, 220);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
{
  const geo = new THREE.PlaneGeometry(4000, 4000, 260, 260); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, groundH(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: sandTexture(), color: 0xe2dccd, roughness: 1 })));
}
/* sky: a soft overcast dome, brighter at the horizon, fading into the haze */
{
  const c = document.createElement("canvas"); c.width = 4; c.height = 256;
  const g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#7e8587"); gr.addColorStop(0.5, "#a3a8a8"); gr.addColorStop(0.5, "#a3a8a8"); gr.addColorStop(1, "#b9bbb6");
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(4500, 32, 16), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })));
}
/* dune grass */
const bladeGeo = new THREE.ConeGeometry(0.09, 2.4, 3); bladeGeo.translate(0, 1.2, 0);
{
  const N = 9000, grass = new THREE.InstancedMesh(bladeGeo, new THREE.MeshStandardMaterial({ color: 0x6f6e55, roughness: 1 }), N);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), e = new THREE.Euler();
  let n = 0, seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  while (n < N) {
    const cx = (rnd() - 0.5) * 1600, cz = -rnd() * 1800 + 200;
    if (Math.abs(cx) < 18 && cz > -900) continue;              // keep the runway strip clear
    for (let k = 0; k < 14 && n < N; k++, n++) {
      const x = cx + (rnd() - 0.5) * 5, z = cz + (rnd() - 0.5) * 5;
      e.set((rnd() - 0.5) * 0.8, rnd() * 6, (rnd() - 0.5) * 0.8); q.setFromEuler(e); s.setScalar(0.6 + rnd());
      m.compose(new THREE.Vector3(x, groundH(x, z) - 0.1, z), q, s); grass.setMatrixAt(n, m);
    }
  }
  scene.add(grass);
}
/* the 60-ft launching rail */
{
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 60), new THREE.MeshStandardMaterial({ color: 0x7c6446, roughness: 0.8 }));
  rail.position.set(0, groundH(0, -30) + 0.15, -30); scene.add(rail);
}
/* blowing sand around you */
const DUST = 1500, dustPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) { dustPos[i * 3] = (Math.random() - 0.5) * 120; dustPos[i * 3 + 1] = Math.random() * 30; dustPos[i * 3 + 2] = -Math.random() * 120; }
const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
scene.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xece6d8, size: 0.08, transparent: true, opacity: 0.7 })));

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


/* you are the pilot: hide the body, sit the camera where his eyes were */
pilot.visible = false;
MAT.spruce.color.set(0xcdb48c);
MAT.dark.color.set(0x6b6a66); MAT.dark.metalness = 0.6; MAT.dark.roughness = 0.4;
engine.scale.set(0.8, 0.8, 0.8);
flyer.rotation.order = "YXZ";
flyer.add(camera);
camera.position.set(-1.6, LOW + 1.25, -1.4);   // the pilot's eyes, near the leading edge
camera.rotation.set(deg(-5), 0, 0);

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
frameEl.addEventListener("click", () => { if (S.phase === "ready") { S.phase = "run"; S.t = 0; hud(); } });
document.getElementById("again").addEventListener("click", e => { e.stopPropagation(); reset(); });

function reset() {
  S = { phase: "ready", t: 0, tAir: 0, x: 0, z: 0, psi: 0, alt: 0, vs: 0, pitch: 0, bank: 0, gs: 0, dist: 0, wind: 24, beat: false, msg: "" };
  hud();
}

/* ------------------------------------------------------------------ */
/* flight                                                               */
/* ------------------------------------------------------------------ */
const wave = t => Math.sin(t * 1.3) * 0.5 + Math.sin(t * 2.7 + 1) * 0.3 + Math.sin(t * 4.1 + 2) * 0.2;
let clock = 0, bump = 0;
const CRUISE = 22;     // ft/s over the sand: faster than 1903 (about 10), so it reads as flying

function step(dt) {
  clock += dt;
  S.wind = 24 + 3 * Math.sin(clock * 0.5) + 1.5 * wave(clock * 0.7);
  const gust = wave(clock * 0.9);

  if (S.phase === "ready") return;
  if (S.phase === "run") {                                   // down the rail, bumping
    S.t += dt;
    S.gs = Math.min(CRUISE * 0.8, S.gs + dt * 7);
    S.z -= S.gs * dt;
    bump = 0.06 * Math.sin(clock * 38) * Math.min(1, S.gs / 8);
    S.pitch += (deg(1.5) - S.pitch) * dt * 3;
    if (-S.z > 40) { S.phase = "air"; S.tAir = 0; S.dist = 0; S.vs = 3; hud(); }
    return;
  }
  if (S.phase !== "air") return;

  S.tAir += dt; bump = 0;
  const wantAlt = THREE.MathUtils.clamp(9 + mouse.y * 14, -3, 24);
  const wantVs = THREE.MathUtils.clamp((wantAlt - S.alt) * 0.9, -7, 6);
  S.vs += (wantVs + gust * 0.9 - S.vs) * dt * 2.2;
  S.alt += S.vs * dt;
  S.pitch += (deg(S.vs * 1.4) - S.pitch) * dt * 3;
  S.bank += (-mouse.x * deg(24) - S.bank) * dt * 1.5 + deg(4) * wave(clock * 1.1 + 4) * dt;
  S.gs += (CRUISE + (24 - S.wind) * 0.8 - S.gs) * dt;
  S.psi += Math.tan(S.bank) * 32.2 / 44 * dt;               // turn rate from bank at ~30 mph airspeed
  S.x += Math.sin(S.psi) * S.gs * dt;
  S.z -= Math.cos(S.psi) * S.gs * dt;
  S.dist += S.gs * dt * 0.45;                                // shown in 1903 feet (see note above)
  S.beat = S.tAir >= FIRST.t && S.dist >= FIRST.d;

  if (S.alt <= 0 && S.tAir > 1.5) {
    if (S.vs < -5.5) return end("crashed", "It hit the sand too fast. Bring the mouse down slowly.");
    if (Math.abs(S.bank) > deg(14)) return end("crashed", "A wingtip caught the sand. Level the wings before landing.");
    return end("landed");
  }
  if (S.alt < 0) { S.alt = 0; S.vs = Math.max(0, S.vs); }
}
function end(kind, reason = "") { S.phase = kind; S.msg = reason; S.alt = Math.max(0, S.alt); hud(); }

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
  $("#cue").textContent = S.phase === "air" ? (S.beat ? "YOU BEAT 10:35 · KEEP FLYING, OR MOUSE TO THE BOTTOM TO LAND"
    : "MOUSE UP CLIMBS · DOWN DESCENDS · SIDEWAYS WARPS THE WINGS") : S.phase === "run" ? "DOWN THE RAIL…" : "";
}

/* ------------------------------------------------------------------ */
/* loop                                                                 */
/* ------------------------------------------------------------------ */
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

let last = performance.now(), acc = 0, spin = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  acc += dt; while (acc > 1 / 120) { step(1 / 120); acc -= 1 / 120; }

  const gh = groundH(S.x, S.z);
  flyer.position.set(S.x, gh + 0.35 + S.alt + bump, S.z);
  flyer.rotation.set(S.pitch, -S.psi, -S.bank, "YXZ");
  elevator.rotation.x = -S.vs * 0.05;
  warpL.rotation.x = S.bank * 0.25; warpR.rotation.x = -S.bank * 0.25;
  spin += dt * (S.phase === "landed" || S.phase === "crashed" ? 1 : S.phase === "ready" ? 12 : 30);
  for (const p of props) p.rotation.z = spin * p.userData.dir;
  // the wood and wire shiver in the wind, the engine shakes you
  const shake = S.phase === "air" ? 0.012 : S.phase === "run" ? 0.02 : 0.004;
  camera.rotation.set(deg(-5) + shake * wave(clock * 17), shake * wave(clock * 13 + 2), shake * 0.5 * wave(clock * 11 + 5));

  // sand streaming past at the speed of the air
  const arr = dustGeo.attributes.position.array, air = (S.wind * 1.4667 + S.gs * 0.5) * dt;
  for (let i = 0; i < DUST; i++) {
    arr[i * 3 + 2] += air * (0.7 + (i % 5) * 0.1);
    if (arr[i * 3 + 2] > S.z + 15) { arr[i * 3 + 2] = S.z - 110; arr[i * 3] = S.x + (Math.random() - 0.5) * 120; arr[i * 3 + 1] = gh + Math.random() * 30; }
  }
  dustGeo.attributes.position.needsUpdate = true;

  live();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
reset();
window.__fly = { get S() { return S; }, mouse };
requestAnimationFrame(frame);
