// Wright Brothers · site · "IT CAN RISE" toy interface (embedded section)
// The real toy, upright. Click a part on the model, a range control opens next
// to it. Launch to see how high and how long it flies.
// Physics is a simple provisional model, not the brothers' equations.

import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* parameters (ranges)                                                 */
/* ------------------------------------------------------------------ */
const P = {
  pitch:  { part: 1, name: "BLADE ANGLE",  min: 0,   max: 45,  step: 1,    value: 10,  unit: "°" },
  length: { part: 2, name: "BLADE LENGTH", min: 0.5, max: 1.6, step: 0.05, value: 1,   unit: "×" },
  twists: { part: 3, name: "RUBBER TURNS", min: 0,   max: 160, step: 1,    value: 40,  unit: "" },
  size:   { part: 4, name: "TOY SIZE",     min: 0.5, max: 3,   step: 0.05, value: 1,   unit: "×" },
};
const PART_NAMES = { 1: "TOP ROTOR", 2: "BOTTOM ROTOR", 3: "RUBBER BAND", 4: "FRAME" };
const PART_PARAM = { 1: "pitch", 2: "length", 3: "twists", 4: "size" };

/* simple flight model ------------------------------------------------ */
function flight() {
  const th = P.pitch.value, R = P.length.value, N = P.twists.value, s = P.size.value;
  if (N > 130) return { ok: false, h: 0, t: 0, msg: "The rubber snaps. Too many turns." };
  const bite = Math.exp(-(((th - 18) / 11) ** 2));                 // best around 18°
  const power = N / 60;
  const lift = bite * R * R * s * s * power * 1.6;                 // grows with area (size²)
  const weight = s * s * s * (0.7 + 0.3 * R);                      // grows with volume (size³)
  const r = lift / weight;
  const t = N / 35;                                                // seconds of unwinding
  if (N === 0) return { ok: false, h: 0, t: 0, msg: "No turns, no power." };
  if (th < 2) return { ok: false, h: 0, t: +t.toFixed(1), msg: "Flat blades push no air. It spins in place." };
  if (r < 1) return { ok: false, h: 0, t: +t.toFixed(1), msg: s > 1.6 ? "Bigger, but much heavier. It can't lift itself." : "Not enough lift. It hops and falls." };
  const h = Math.min(30, (r - 1) * 3 * Math.min(t, 4));
  return { ok: true, h: +h.toFixed(1), t: +t.toFixed(1), msg: h > 8 ? "It hits the ceiling." : "It lifts off." };
}

/* ------------------------------------------------------------------ */
/* scene                                                               */
/* ------------------------------------------------------------------ */
const host = document.getElementById("view3d");
const lab = document.getElementById("lab");        // tall section; its scroll drives the flight
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0xffffff, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, 1, 1, 800);
camera.position.set(0, 26, 120);
camera.lookAt(0, 4, 0);

scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4cc, 1.6));
const key = new THREE.DirectionalLight(0xffffff, 2.4);
key.position.set(14, 40, 20); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04;
Object.assign(key.shadow.camera, { left: -40, right: 40, top: 60, bottom: -40, near: 1, far: 150 });
scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(-20, 10, -20); scene.add(rim);
const FLOOR = -16;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.ShadowMaterial({ opacity: 0.07 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR; floor.receiveShadow = true; scene.add(floor);

const M = {
  bamboo: new THREE.MeshStandardMaterial({ color: 0xc8a66a, roughness: 0.62 }),
  node:   new THREE.MeshStandardMaterial({ color: 0xa9844a, roughness: 0.7 }),
  cork:   new THREE.MeshStandardMaterial({ color: 0xb98a5e, roughness: 0.95 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x4a3a30, roughness: 0.45 }),
  paper:  new THREE.MeshStandardMaterial({ color: 0xf1ebdd, roughness: 0.92, side: THREE.DoubleSide, emissive: 0x2a2418, emissiveIntensity: 0.06 }),
  wire:   new THREE.MeshStandardMaterial({ color: 0x5a5650, roughness: 0.35, metalness: 0.7 }),
};
const sh = m => { m.castShadow = true; m.receiveShadow = true; return m; };
function rod(a, b, r, mat) {
  const d = new THREE.Vector3().subVectors(b, a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return sh(m);
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ------------------------------------------------------------------ */
/* the toy, upright (same build as the toy page)                       */
/* ------------------------------------------------------------------ */
const toy = new THREE.Group(); scene.add(toy);
const body = new THREE.Group(); toy.add(body);      // scaled by TOY SIZE

const p4 = new THREE.Group();
for (const x of [-0.75, 0.75]) {
  p4.add(rod(V(x, -11, 0), V(x, 11, 0), 0.32, M.bamboo));
  for (const y of [-6, 0, 6]) {
    const n = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.35, 10), M.node));
    n.position.set(x, y, 0); p4.add(n);
  }
}
p4.add(rod(V(-0.9, 11, 0), V(0.9, 11, 0), 0.3, M.bamboo));
const cone = sh(new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.6, 24), M.cork));
cone.rotation.x = Math.PI; cone.position.y = -12.3; p4.add(cone);
const hook = sh(new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.09, 8, 24, Math.PI * 1.5), M.wire));
hook.position.set(0, 12.2, 0); p4.add(hook);
body.add(p4);

const p3 = new THREE.Group(); body.add(p3);
function twistRubber(turns) {
  p3.clear();
  const k = Math.max(2, turns / 4);                   // visual twist density
  for (const ph of [0, Math.PI]) {
    const pts = [];
    for (let i = 0; i <= 240; i++) {
      const t = i / 240, a = t * Math.PI * 2 * k + ph;
      pts.push(V(Math.cos(a) * 0.17, -11 + 22 * t, Math.sin(a) * 0.17));
    }
    p3.add(sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 500, 0.12, 6), M.rubber)));
  }
}

const to3 = (x, y) => V(x, 0, -y);
function blade() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 0.4); s.quadraticCurveTo(6, 1.3, 11.5, -0.2);
  s.quadraticCurveTo(10.6, -1.7, 9.4, -2.3); s.quadraticCurveTo(8.2, -1.6, 7.0, -2.6);
  s.quadraticCurveTo(5.8, -1.8, 4.6, -2.7); s.quadraticCurveTo(3.4, -1.9, 2.2, -2.4);
  s.quadraticCurveTo(1.1, -1.5, 0, -0.9); s.lineTo(0, 0.4);
  const geo = new THREE.ShapeGeometry(s, 24); geo.rotateX(-Math.PI / 2);
  g.add(sh(new THREE.Mesh(geo, M.paper)));
  const spar = new THREE.QuadraticBezierCurve3(to3(0, 0.4), to3(6, 1.3), to3(11.5, -0.2));
  g.add(sh(new THREE.Mesh(new THREE.TubeGeometry(spar, 40, 0.11, 8), M.bamboo)));
  for (const [ax, tx, ty] of [[2.6, 2.2, -2.4], [5.0, 4.6, -2.7], [7.4, 7.0, -2.6], [9.6, 9.4, -2.3]]) {
    const ay = -spar.getPoint(ax / 11.5).z;
    g.add(rod(to3(ax, ay), to3(tx, ty), 0.06, M.bamboo));
  }
  return g;
}
function rotor(dir) {
  const g = new THREE.Group(); g.userData.blades = [];
  for (const turn of [0, Math.PI]) {
    const holder = new THREE.Group(), b = blade();
    b.position.x = 0.6; holder.add(b); holder.rotation.y = turn; g.add(holder);
    g.userData.blades.push(b);
  }
  g.userData.dir = dir;
  g.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.9, 16), M.cork)));
  return g;
}
const p1 = new THREE.Group(), r1 = rotor(1); p1.add(r1); p1.position.y = 12.9; body.add(p1);
const p2 = new THREE.Group(), r2 = rotor(-1); p2.add(r2); p2.position.y = -13.9; body.add(p2);

function applyParams() {
  const pitch = THREE.MathUtils.degToRad(P.pitch.value);
  for (const r of [r1, r2]) for (const b of r.userData.blades) {
    b.rotation.x = pitch * r.userData.dir;
    b.scale.set(P.length.value, 1, P.length.value);
  }
  body.scale.setScalar(P.size.value);
  body.position.y = FLOOR + 15.2 * P.size.value;      // rests on the floor
  const s = Math.max(1, P.size.value);                 // keep the whole toy in frame
  camBase.pos.set(0, 8 + 18 * s, 50 + 75 * s);
  camBase.look.set(0, FLOOR + 15 * s + 9, 0);
}
const camBase = { pos: new THREE.Vector3(), look: new THREE.Vector3() };

/* scroll phases inside the section:
   0 .. ZOOM   the toy alone; scrolling zooms in and the interface appears
   ZOOM .. 1   after TRY IT YOURSELF, scrolling flies the toy           */
const ZOOM = 0.22;
const clamp01 = x => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
let lastRaw = 0;
addEventListener("scroll", () => {
  const r = lab.getBoundingClientRect(), span = r.height - innerHeight;
  const raw = span > 0 ? -r.top / span : 0;
  // coming down from above without a test yet: hold at the interface
  if (!launched && lastRaw <= ZOOM + 0.005 && raw > ZOOM + 0.005) {
    scrollTo(0, lab.offsetTop + ZOOM * span);
    $("#pred").classList.add("nudge"); setTimeout(() => $("#pred").classList.remove("nudge"), 600);
    lastRaw = ZOOM; return;
  }
  lastRaw = raw;
}, { passive: true });

/* hotspot anchors */
const parts = { 1: p1, 2: p2, 3: p3, 4: p4 };
const anchors = {};
for (const [id, v] of [[1, [7.5, 0.4, -1.2]], [2, [-7.5, 0.4, 1.2]], [3, [0, 4, 0.3]], [4, [0.9, -5, 0.4]]]) {
  const a = new THREE.Object3D(); a.position.set(...v);
  (id === 3 ? body : parts[id]).add(a); anchors[id] = a;
}

/* ------------------------------------------------------------------ */
/* UI: hotspots on the model, a range control opens next to each       */
/* ------------------------------------------------------------------ */
const $ = s => document.querySelector(s);
const hot = {};
let openId = null;

for (const id of [1, 2, 3, 4]) {
  const param = P[PART_PARAM[id]];
  const el = document.createElement("div");
  el.className = "hs";
  el.innerHTML = `
    <button class="dotbtn"><svg viewBox="0 0 44 44"><circle class="ring" cx="22" cy="22" r="17"/><circle class="dot" cx="22" cy="22" r="5"/></svg></button>
    <div class="card">
      <div class="card-head"><span><i>[0${id}]</i> ${PART_NAMES[id]}</span><span class="v"></span></div>
      <div class="card-name">${param.name}</div>
      <input type="range" min="${param.min}" max="${param.max}" step="${param.step}" value="${param.value}">
      <div class="scale"><span>${param.min}${param.unit}</span><span>${param.max}${param.unit}</span></div>
    </div>`;
  const input = el.querySelector("input");
  const show = () => { el.querySelector(".v").textContent = (+param.value).toString() + param.unit; };
  input.addEventListener("input", () => {
    param.value = +input.value; show();
    if (PART_PARAM[id] === "twists") twistRubber(param.value);
    applyParams(); readout(); landed();
  });
  el.querySelector(".dotbtn").addEventListener("click", e => {
    e.stopPropagation();
    openId = openId === id ? null : id;
    for (const k in hot) hot[k].classList.toggle("open", +k === openId);
  });
  el.addEventListener("pointerdown", e => e.stopPropagation());
  show();
  $("#hots").appendChild(el); hot[id] = el;
}

function readout() {
  const f = flight();
  $("#pred").textContent = f.msg;
}
function landed() {                       // any change means a new test: back to the ground
  launched = null; $("#result").textContent = "";
  lab.classList.remove("launched");
}

/* ready: unlock scrolling, the flight is driven by scroll ------------- */
let launched = null;                       // flight result, set by READY
$("#launch").addEventListener("click", () => {
  launched = flight();
  openId = null; for (const k in hot) hot[k].classList.remove("open");
  lab.classList.add("launched");
});

/* drag to turn ------------------------------------------------------- */
let rotY = -0.5, drag = null, idle = 0;
host.addEventListener("pointerdown", e => { drag = { x: e.clientX, r: rotY }; host.setPointerCapture(e.pointerId); });
host.addEventListener("pointermove", e => { if (drag) rotY = drag.r + (e.clientX - drag.x) * 0.008; });
host.addEventListener("pointerup", () => { drag = null; idle = 0; });
host.addEventListener("click", () => { openId = null; for (const k in hot) hot[k].classList.remove("open"); });

function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

/* loop ---------------------------------------------------------------- */
const v = new THREE.Vector3();
let spin = 0, last = performance.now();
const UNIT_FT = 2.5;            // scene units per foot for the readout

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!drag && openId === null && !launched) { idle += dt; if (idle > 1.5) rotY += dt * 0.15; }
  toy.rotation.y = rotY;

  const rect = lab.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > innerHeight) { requestAnimationFrame(frame); return; }   // offscreen: skip
  const span = rect.height - innerHeight;
  const raw = span > 0 ? clamp01(-rect.top / span) : 0;
  const z = smooth(0, 1, raw / ZOOM);                            // 0 = toy alone, 1 = interface
  const p = launched ? clamp01((raw - ZOOM) / (1 - ZOOM)) : 0;   // flight progress
  const ui = smooth(0.7, 1, z);

  // zoom: from a wide, quiet view to the working view
  const far = 1 + 0.9 * (1 - z);
  camera.position.copy(camBase.pos).multiplyScalar(far);
  camera.position.y = camBase.pos.y * (1 - 0.35 * (1 - z));
  camera.lookAt(camBase.look.x, camBase.look.y + 6 * (1 - z), camBase.look.z);
  lab.style.setProperty("--ui", ui.toFixed(3));
  lab.style.setProperty("--intro", (1 - smooth(0, 0.6, z)).toFixed(3));
  lab.classList.toggle("ui-off", ui < 0.9);
  if (ui < 0.9 && openId !== null) { openId = null; for (const k in hot) hot[k].classList.remove("open"); }
  if (launched && launched.ok) {
    const k = Math.min(1, p / 0.85);
    toy.position.y = launched.h * UNIT_FT * (1 - Math.pow(1 - k, 2));   // climbs, eases near the top
    toy.rotation.z = 0;
    spin += dt * (p > 0 ? 34 * (1 - k * 0.6) : 0);
  } else if (launched) {
    const k = Math.min(1, p / 0.5);
    toy.position.y = Math.sin(k * Math.PI) * 3;                         // hops, then falls over
    toy.rotation.z = Math.max(0, (p - 0.5) / 0.5) * 1.35;
    spin += dt * (p > 0 && p < 0.5 ? 20 : 0);
  } else { toy.position.y = 0; toy.rotation.z = 0; }
  $("#result").textContent = launched && p > 0.9 ? (launched.ok ? `${launched.h} ft · ${launched.t} s` : "0 ft") : "";
  lab.classList.toggle("flying", p > 0.02);
  $("#hint").style.opacity = launched && p < 0.1 ? 1 : 0;
  r1.rotation.y = spin; r2.rotation.y = -spin;

  renderer.render(scene, camera);

  const w = host.clientWidth, h = host.clientHeight;
  for (const id in anchors) {
    anchors[id].getWorldPosition(v).project(camera);
    hot[id].style.transform = `translate(${(v.x + 1) / 2 * w}px, ${(1 - v.y) / 2 * h}px)`;
    hot[id].style.opacity = p > 0.02 ? 0 : ui;
    hot[id].style.pointerEvents = p > 0.02 || ui < 0.9 ? "none" : "auto";
  }
  requestAnimationFrame(frame);
}

twistRubber(P.twists.value);
applyParams();
readout();
requestAnimationFrame(frame);
