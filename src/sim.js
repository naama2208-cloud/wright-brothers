// Wright Brothers · 04 FLY · Kitty Hawk, December 17, 1903
// Fly the 1903 Flyer from behind. Arrow keys: ↑↓ front elevator, ←→ wing warping.
// SPACE releases the Flyer on its 60-ft launching rail.
//
// Numbers (verified): wingspan 40 ft 4 in, wing area 510 sq ft, chord 6 ft 6 in,
// camber 1:20, ~750 lb with pilot, 12 hp, elevator 48 sq ft, rudder 20 sq ft,
// skids, no wheels. Lift uses the brothers' equation L = k · V² · A · cl with
// k = 0.0033 (their corrected Smeaton coefficient), V in mph, A in sq ft.
// The lift/drag curves and the handling are a simple model, tuned so a calm
// pilot can match the first flight; the Flyer is unstable in pitch, as it was.

import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* constants                                                            */
/* ------------------------------------------------------------------ */
const G = 32.2, WEIGHT = 750, MASS = WEIGHT / G;
const K = 0.0033, AREA = 510;
const INC = THREE.MathUtils.degToRad(3.4);       // angle of incidence (3°25')
const A_TRIM = THREE.MathUtils.degToRad(5.3);    // where it flies level near 30 mph
const MPH = 1.4667;                              // ft/s per mph
const RAIL = 60;                                 // launching rail, ft
const FIRST = { t: 12, d: 120 };                 // Orville, 10:35

function cl(aDeg) {                              // lift coefficient (1900s convention)
  if (aDeg <= 16) return Math.max(-0.5, 0.1 + 0.075 * aDeg);
  return Math.max(0.3, 1.3 - 0.08 * (aDeg - 16));   // stall
}
const cd = (c, aDeg) => 0.035 + 0.11 * c * c + (aDeg > 16 ? 0.15 : 0);

/* ------------------------------------------------------------------ */
/* scene                                                                */
/* ------------------------------------------------------------------ */
const host = document.getElementById("view3d");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const SKY = 0xc4c9cb;
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 250, 1500);
const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 4000);

scene.add(new THREE.HemisphereLight(0xe8ecee, 0xb9ab92, 1.6));
const sun = new THREE.DirectionalLight(0xffffff, 1.1);
sun.position.set(-120, 260, 140); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 10, far: 600 });
sun.shadow.bias = -0.0005;
scene.add(sun); scene.add(sun.target);

/* sky dome: soft grey gradient, brighter near the horizon */
{
  const c = document.createElement("canvas"); c.width = 4; c.height = 256;
  const g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#9aa3a8"); gr.addColorStop(0.55, "#c4c9cb"); gr.addColorStop(1, "#d6d8d6");
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false }));
  scene.add(dome);
}

/* dunes: flat strip where they flew, soft dunes around */
function groundH(x, z) {
  const flat = Math.exp(-((x / 160) ** 2));                 // the strip along z
  const dunes = 7 * Math.sin(x * 0.012 + 1.3) * Math.sin(z * 0.009) +
                4 * Math.sin(x * 0.031 + z * 0.017) + 2.5 * Math.sin(z * 0.043 + 2.1);
  return dunes * (1 - flat) + 0.6 * Math.sin(z * 0.05) * flat;
}
{
  const geo = new THREE.PlaneGeometry(3000, 3000, 240, 240);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position, col = [];
  const a = new THREE.Color(0xd9d2c2), b = new THREE.Color(0xc9bfa9);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = groundH(x, z);
    p.setY(i, y);
    const t = THREE.MathUtils.clamp(0.5 + y * 0.05 + (Math.sin(x * 0.7) * Math.sin(z * 0.9)) * 0.08, 0, 1);
    const c = a.clone().lerp(b, t); col.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const sand = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  sand.receiveShadow = true; scene.add(sand);

  // dune grass tufts
  const blade = new THREE.ConeGeometry(0.08, 2.2, 3); blade.translate(0, 1.1, 0);
  const grass = new THREE.InstancedMesh(blade, new THREE.MeshStandardMaterial({ color: 0x7d7d5a, roughness: 1 }), 4000);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), e = new THREE.Euler();
  let n = 0, seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  while (n < 4000) {
    const cx = (rnd() - 0.5) * 1400, cz = (rnd() - 0.5) * 1800 - 300;
    if (Math.abs(cx) < 40) continue;                         // keep the strip clear
    for (let k = 0; k < 12 && n < 4000; k++, n++) {
      const x = cx + (rnd() - 0.5) * 4, z = cz + (rnd() - 0.5) * 4;
      e.set((rnd() - 0.5) * 0.7, rnd() * 6, (rnd() - 0.5) * 0.7); q.setFromEuler(e);
      s.setScalar(0.6 + rnd() * 0.9);
      m.compose(new THREE.Vector3(x, groundH(x, z) - 0.1, z), q, s); grass.setMatrixAt(n, m);
    }
  }
  scene.add(grass);
}

/* launching rail: 60 ft of wood, pointing into the wind */
{
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, RAIL),
    new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.8 }));
  rail.position.set(0, groundH(0, -RAIL / 2) + 0.2, -RAIL / 2); rail.castShadow = rail.receiveShadow = true;
  scene.add(rail);
}

/* blowing sand */
const DUST = 1400;
const dustGeo = new THREE.BufferGeometry();
const dustPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) { dustPos[i * 3] = (Math.random() - 0.5) * 220; dustPos[i * 3 + 1] = Math.random() * 6; dustPos[i * 3 + 2] = (Math.random() - 0.5) * 220; }
dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xe3dccb, size: 0.25, transparent: true, opacity: 0.55 }));
scene.add(dust);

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

/* ------------------------------------------------------------------ */
/* flight state                                                         */
/* ------------------------------------------------------------------ */
let S;
function reset() {
  S = {
    phase: "ready",            // ready → rail → air → landed | crashed
    x: 0, z: 0, h: groundH(0, 0) + 0.6, psi: 0,
    V: 0, gamma: 0, theta: 0, q: 0, bank: 0, p: 0,
    elev: 0, warp: 0, t: 0, tAir: 0, airX: 0, airZ: 0, dist: 0,
    wind: 24, gustRoll: 0, msg: "", crashReason: "",
  };
  S.V = S.wind * MPH;
  flyer.rotation.set(0, 0, 0);
  hud("ready");
}

/* ------------------------------------------------------------------ */
/* input                                                                */
/* ------------------------------------------------------------------ */
const keys = {};
addEventListener("keydown", e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  keys[e.key] = true;
  if (e.key === " " && S.phase === "ready") { S.phase = "rail"; hud("rail"); }
  if ((e.key === " " || e.key === "Enter") && (S.phase === "landed" || S.phase === "crashed")) reset();
});
addEventListener("keyup", e => { keys[e.key] = false; });
document.getElementById("again").addEventListener("click", () => reset());

/* ------------------------------------------------------------------ */
/* physics, fixed step                                                  */
/* ------------------------------------------------------------------ */
let noiseT = 0;
const smoothNoise = t => Math.sin(t * 1.7) * 0.5 + Math.sin(t * 2.9 + 1.3) * 0.3 + Math.sin(t * 5.3 + 0.4) * 0.2;

function step(dt) {
  S.t += dt; noiseT += dt;
  // wind: 24 mph mean, gusting (the record says ~27 mph that morning)
  const prevWind = S.wind;
  S.wind = 24 + 3.2 * Math.sin(S.t * 0.6) + 1.6 * smoothNoise(S.t * 0.8);
  S.gustRoll = 1.25 * smoothNoise(S.t * 0.9 + 7);
  S.gustPitch = 0.35 * smoothNoise(S.t * 1.3 + 3);

  // controls, eased like hands and hips on wood and wire
  const eIn = (keys.ArrowUp ? -1 : 0) + (keys.ArrowDown ? 1 : 0);   // ↓ pulls nose up, ↑ pushes it down
  const wIn = (keys.ArrowRight ? 1 : 0) + (keys.ArrowLeft ? -1 : 0);
  S.elev += (eIn - S.elev) * Math.min(1, dt * 5);
  S.warp += (wIn - S.warp) * Math.min(1, dt * 5);

  if (S.phase === "ready") { S.V = S.wind * MPH; return; }

  const Vm = S.V / MPH;
  const thrust = Math.min(132, 4300 / Math.max(S.V, 20));

  if (S.phase === "rail") {
    S.gamma = 0; S.theta = 0; S.q = 0; S.bank = 0;
    const a = INC, aDeg = THREE.MathUtils.radToDeg(a);
    const c = cl(aDeg), D = K * Vm * Vm * AREA * cd(c, aDeg);
    S.V += ((thrust - D - 0.01 * WEIGHT) / MASS) * dt + (S.wind - prevWind) * MPH;
    S.z -= Math.max(0, S.V - S.wind * MPH) * dt;
    S.h = groundH(0, S.z) + 0.6;
    // the pilot lifts the nose ~2° once the run is long enough (they ran about 40 ft)
    const lRot = K * Vm * Vm * AREA * cl(aDeg + 2);
    if ((lRot >= WEIGHT && -S.z >= 35) || -S.z >= RAIL - 1) {
      S.phase = "air"; S.airX = S.x; S.airZ = S.z; S.tAir = 0; hud("air");
      S.theta = THREE.MathUtils.degToRad(3); S.maxAlt = 0;
    }
    return;
  }
  if (S.phase !== "air") return;

  S.tAir += dt;
  // pitch: elevator authority, damping, and the canard's instability
  const a = S.theta - S.gamma + INC, aDeg = THREE.MathUtils.radToDeg(a);
  S.q += (S.elev * 2.2 - 1.9 * S.q + 4.2 * (a - A_TRIM) + S.gustPitch) * dt;   // >0 term: unstable, like the canard Flyer
  S.theta += S.q * dt;
  // roll: wing warping against gusts
  S.p += (S.warp * 1.6 - 1.8 * S.p + S.gustRoll * Math.min(1, S.tAir / 2.5)) * dt;   // gusts build up after liftoff
  S.bank += S.p * dt;

  const c = cl(aDeg);
  const L = K * Vm * Vm * AREA * c, D = K * Vm * Vm * AREA * cd(c, aDeg);
  S.V += ((thrust - D) / MASS - G * Math.sin(S.gamma)) * dt + (S.wind - prevWind) * MPH;
  S.V = Math.max(S.V, 8);
  S.gamma += ((L * Math.cos(S.bank) - WEIGHT * Math.cos(S.gamma)) / (MASS * S.V)) * dt;
  S.psi += (G * Math.tan(S.bank) / S.V) * dt;

  const fwd = S.V * Math.cos(S.gamma);
  S.x += Math.sin(S.psi) * fwd * dt;
  S.z += -Math.cos(S.psi) * fwd * dt + S.wind * MPH * dt;       // the headwind pushes it back
  S.h += S.V * Math.sin(S.gamma) * dt;
  S.dist = Math.hypot(S.x - S.airX, S.z - S.airZ);

  const gh = groundH(S.x, S.z), alt = S.h - gh - 0.6;
  const tip = Math.abs(Math.sin(S.bank)) * HALF - 2.2;
  S.maxAlt = Math.max(S.maxAlt || 0, alt);
  if (S.maxAlt < 1.5 && alt < 0) {                 // still on the skids: it slides until it lifts
    S.h = gh + 0.6; S.gamma = Math.max(S.gamma, 0);
    if (S.tAir > 4) end("crashed", "It never left the sand. Lift the nose a little with ↓.");
  }
  else if (S.maxAlt >= 1.5 && alt <= Math.max(0, tip)) {
    const sink = -S.V * Math.sin(S.gamma);
    if (tip > 0.3) end("crashed", "A wingtip hit the sand. Level the wings with ← →.");
    else if (sink > 9) end("crashed", aDeg > 16 ? "Nose too high: the wings stalled and it dropped." : "It dove into the sand. Ease the elevator.");
    else end("landed");
  }
  if (S.tAir > 90) end("landed");
}

function end(kind, reason = "") {
  S.phase = kind; S.crashReason = reason;
  S.h = Math.max(S.h, groundH(S.x, S.z) + 0.6);
  hud(kind);
}

/* ------------------------------------------------------------------ */
/* HUD                                                                  */
/* ------------------------------------------------------------------ */
const $ = s => document.querySelector(s);
function hud(state) {
  document.body.dataset.state = state;
  if (state === "landed" || state === "crashed") {
    const t = S.tAir.toFixed(1), d = Math.round(S.dist);
    $("#res-num").textContent = `${t} S · ${d} FT`;
    const beat = S.tAir >= FIRST.t && S.dist >= FIRST.d;
    if (state === "crashed") $("#res-line").textContent = S.crashReason;
    else $("#res-line").textContent = beat
      ? "Longer than Orville at 10:35. The rumor holds."
      : "Down safely. Orville managed 12 seconds and 120 feet. Try again.";
    $("#status").textContent = state === "landed" && beat ? "CONFIRMED" : "UNCONFIRMED";
    $("#signal").classList.toggle("on", state === "landed" && beat);
  }
}
function liveHud() {
  const alt = Math.max(0, S.h - groundH(S.x, S.z) - 0.6);
  $("#d-air").textContent = (S.V / MPH).toFixed(0);
  $("#d-gnd").textContent = Math.max(0, (S.V - S.wind * MPH) / MPH).toFixed(1);
  $("#d-alt").textContent = alt.toFixed(1);
  $("#d-time").textContent = S.tAir.toFixed(1);
  $("#d-dist").textContent = Math.round(S.dist);
  $("#wind").textContent = S.wind.toFixed(0) + " MPH";
  $("#bank").style.transform = `rotate(${THREE.MathUtils.radToDeg(-S.bank).toFixed(1)}deg)`;
  $("#pitch").style.transform = `translateY(${(THREE.MathUtils.radToDeg(S.theta) * 3).toFixed(1)}px)`;
}

/* ------------------------------------------------------------------ */
/* loop                                                                 */
/* ------------------------------------------------------------------ */
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

const camPos = new THREE.Vector3(0, 14, 48), camLook = new THREE.Vector3();
let last = performance.now(), acc = 0, propSpin = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  acc += dt;
  while (acc > 1 / 120) { step(1 / 120); acc -= 1 / 120; }

  // place the Flyer
  flyer.position.set(S.x, S.h, S.z);
  flyer.rotation.order = "YXZ";
  flyer.rotation.y = -S.psi;
  flyer.rotation.x = S.theta;
  flyer.rotation.z = -S.bank;
  warpL.rotation.x = S.warp * 0.06; warpR.rotation.x = -S.warp * 0.06;
  elevator.rotation.x = -S.elev * 0.25;
  rudder.rotation.y = S.warp * 0.2;
  const running = S.phase === "rail" || S.phase === "air" || S.phase === "ready";
  propSpin += dt * (running ? (S.phase === "ready" ? 14 : 36) : 0);
  for (const p of props) p.rotation.z = propSpin * p.userData.dir;

  // chase camera, behind and a little above, with a touch of wind shake
  const back = new THREE.Vector3(Math.sin(S.psi), 0, -Math.cos(S.psi));
  const shake = S.phase === "air" ? 0.12 * smoothNoise(noiseT * 6) : 0;
  const want = new THREE.Vector3(S.x, S.h, S.z).addScaledVector(back, -48).add(new THREE.Vector3(0, 16 + shake, 0));
  camPos.lerp(want, Math.min(1, dt * 2.5));
  camLook.lerp(new THREE.Vector3(S.x, S.h + 4, S.z).addScaledVector(back, 25), Math.min(1, dt * 4));
  camera.position.copy(camPos); camera.lookAt(camLook);
  sun.position.set(S.x - 120, 260, S.z + 140); sun.target.position.set(S.x, 0, S.z);

  // sand drifting downwind around the camera
  const arr = dustGeo.attributes.position.array, w = S.wind * MPH * dt;
  for (let i = 0; i < DUST; i++) {
    arr[i * 3 + 2] += w * (0.8 + (i % 7) * 0.05);
    arr[i * 3 + 1] += Math.sin(noiseT * 3 + i) * 0.02;
    if (arr[i * 3 + 2] > S.z + 110) { arr[i * 3 + 2] = S.z - 110; arr[i * 3] = S.x + (Math.random() - 0.5) * 220; }
  }
  dustGeo.attributes.position.needsUpdate = true;

  liveHud();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
reset();
window.__sim = { get S() { return S; }, keys };   // for testing
requestAnimationFrame(frame);
