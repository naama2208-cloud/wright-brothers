// Wright Brothers · 02 Build
// The toy becomes a flying machine. Five categories, a few fixed options each,
// only what existed up to 1903. Every option changes the same four numbers:
// lift, thrust, weight, control (+ frame strength). Values are provisional.

import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* options + fixed values (provisional, for the game logic)            */
/* ------------------------------------------------------------------ */
const PILOT = 30;

const CATS = [
  { key: "engine", name: "PROPULSION", options: [
    { id: "rubber",   label: "Twisted rubber",  note: "The toy, 1878",          T: 20, W: 1 },
    { id: "steam",    label: "Steam engine",    note: "As in Langley's models", T: 55, W: 45 },
    { id: "gasoline", label: "Gasoline engine", note: "12 hp, 1903",            T: 60, W: 20 },
    { id: "none",     label: "No engine",       note: "Gliding, 1900–1902",     T: 0,  W: 0 },
  ]},
  { key: "prop", name: "PROPELLER", options: [
    { id: "rotor", label: "Paper rotor",          note: "The toy",                   eff: 0.35, W: 1 },
    { id: "flat",  label: "Flat paddle",          note: "Like a ship's screw",       eff: 0.55, W: 3 },
    { id: "wing",  label: "Wing-shaped",          note: "A rotating wing",           eff: 0.80, W: 4 },
    { id: "twin",  label: "Twin, counter-turning",note: "1903",                      eff: 0.85, W: 6, C: 10 },
  ]},
  { key: "wings", name: "WINGS", options: [
    { id: "none",  label: "None",                  note: "The toy",                   L: 0,  W: 0 },
    { id: "mono",  label: "Single wing",           note: "",                          L: 50, W: 6 },
    { id: "bihigh",label: "Biplane, high camber",  note: "Older lift tables",         L: 65, W: 10 },
    { id: "bilow", label: "Biplane, low camber",   note: "From their wind tunnel",    L: 85, W: 10 },
    { id: "tri",   label: "Triplane",              note: "More wing, more drag",      L: 88, W: 16, drag: 0.85 },
  ]},
  { key: "frame", name: "FRAME", options: [
    { id: "bamboo", label: "Bamboo and cork", note: "The toy",            W: 4,  S: 45 },
    { id: "spruce", label: "Spruce and ash",  note: "1903",               W: 10, S: 90 },
    { id: "steel",  label: "Steel tubes",     note: "Strong, heavy",      W: 28, S: 150 },
  ]},
  { key: "control", name: "CONTROL", options: [
    { id: "none",     label: "None",                     note: "The toy",            C: 0 },
    { id: "tail",     label: "Fixed rear tail",          note: "",                   C: 25 },
    { id: "elevator", label: "Front elevator",           note: "",                   C: 40 },
    { id: "warp",     label: "Wing warping",             note: "Wilbur's idea, 1899",C: 45 },
    { id: "full",     label: "Elevator, warping, rudder",note: "1903",               C: 85 },
  ]},
];

const pick = { engine: "rubber", prop: "rotor", wings: "none", frame: "bamboo", control: "none" };
const opt = key => CATS.find(c => c.key === key).options.find(o => o.id === pick[key]);

function evaluate() {
  const e = opt("engine"), p = opt("prop"), w = opt("wings"), f = opt("frame"), c = opt("control");
  const W = PILOT + e.W + p.W + w.W + f.W;
  const T = e.T * p.eff * (w.drag || 1);
  const L = w.L;
  let C = c.C + (p.C || 0);
  if (w.id === "none" && (c.id === "warp" || c.id === "full")) C -= 45;   // nothing to warp
  const S = f.S;
  const needT = 0.45 * W;

  let ok = false, msg;
  if (S < W)               msg = "The frame breaks under the weight.";
  else if (L < W)          msg = "Too heavy for the wings to lift.";
  else if (e.id === "none") msg = C >= 60 ? "It glides on the wind, but it can't fly on its own power." : "It slides off the dune and crashes. No way to steer.";
  else if (T < needT)      msg = "Not enough thrust to reach flying speed.";
  else if (C < 60)         msg = "It lifts off, but you can't steer it.";
  else { ok = true; msg = "Ready for Kitty Hawk."; }

  return { W, T, L, C, S, needT, ok, msg };
}

/* ------------------------------------------------------------------ */
/* scene                                                               */
/* ------------------------------------------------------------------ */
const host = document.getElementById("view3d");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0xffffff, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 1, 500);
camera.position.set(26, 19, 38);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4cc, 1.6));
const key = new THREE.DirectionalLight(0xffffff, 2.4);
key.position.set(14, 30, 20); key.castShadow = true;
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 100 });
scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(-20, 10, -20); scene.add(rim);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.07 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -7; floor.receiveShadow = true; scene.add(floor);

const M = {
  bamboo: new THREE.MeshStandardMaterial({ color: 0xc8a66a, roughness: 0.62 }),
  spruce: new THREE.MeshStandardMaterial({ color: 0xdcc39a, roughness: 0.7 }),
  steel:  new THREE.MeshStandardMaterial({ color: 0x8c9095, roughness: 0.35, metalness: 0.8 }),
  cork:   new THREE.MeshStandardMaterial({ color: 0xb98a5e, roughness: 0.95 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x4a3a30, roughness: 0.45 }),
  paper:  new THREE.MeshStandardMaterial({ color: 0xf1ebdd, roughness: 0.92, side: THREE.DoubleSide }),
  muslin: new THREE.MeshStandardMaterial({ color: 0xefe7d6, roughness: 0.95, side: THREE.DoubleSide }),
  iron:   new THREE.MeshStandardMaterial({ color: 0x3a3836, roughness: 0.5, metalness: 0.6 }),
  brass:  new THREE.MeshStandardMaterial({ color: 0xa8874a, roughness: 0.35, metalness: 0.8 }),
  wire:   new THREE.MeshStandardMaterial({ color: 0x55524d, roughness: 0.4, metalness: 0.7 }),
  wood:   new THREE.MeshStandardMaterial({ color: 0xd2b68a, roughness: 0.7 }),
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
/* part builders (forward = +X, span = Z)                              */
/* ------------------------------------------------------------------ */
function frameMesh(id) {
  const g = new THREE.Group();
  const mat = { bamboo: M.bamboo, spruce: M.spruce, steel: M.steel }[id];
  const r = id === "steel" ? 0.28 : 0.22;
  for (const z of [-1.4, 1.4]) {
    g.add(rod(V(-7, -3.5, z), V(7.5, -3.5, z), r, mat));        // skids
    g.add(rod(V(7.5, -3.5, z), V(8.6, -2.6, z), r, mat));       // skid tips
  }
  for (const x of [-4, 0, 4]) g.add(rod(V(x, -3.5, -1.4), V(x, -3.5, 1.4), r * 0.8, mat));
  return g;
}

function wingSurface(y, camber) {
  const geo = new THREE.PlaneGeometry(4, 24, 16, 1);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    pos.setY(i, Math.sin(((x + 2) / 4) * Math.PI) * camber);
  }
  geo.computeVertexNormals();
  const m = sh(new THREE.Mesh(geo, M.muslin));
  m.position.y = y;
  return m;
}
function wingsMesh(id, frameMat) {
  const g = new THREE.Group();
  if (id === "none") return g;
  const ys = { mono: [0], bihigh: [-1.6, 1.6], bilow: [-1.6, 1.6], tri: [-2.6, 0, 2.6] }[id];
  const camber = id === "bihigh" ? 0.55 : 0.22;
  ys.forEach(y => g.add(wingSurface(y, camber)));
  // spars along leading and trailing edges
  ys.forEach(y => { for (const x of [2, -2]) g.add(rod(V(x, y + 0.02, -12), V(x, y + 0.02, 12), 0.08, frameMat)); });
  // struts between wings
  if (ys.length > 1) {
    for (const z of [-11, -7.5, -4, 4, 7.5, 11]) for (const x of [1.7, -1.7])
      g.add(rod(V(x, ys[0], z), V(x, ys[ys.length - 1], z), 0.07, frameMat));
  } else {
    for (const z of [-3, 3]) g.add(rod(V(0, -3.5, z * 0.45), V(0, 0, z), 0.08, frameMat));
  }
  // posts down to the skids
  for (const x of [1.5, -1.5]) for (const z of [-1.4, 1.4]) g.add(rod(V(x, -3.5, z), V(x, ys[0], z), 0.08, frameMat));
  return g;
}

// propeller blades
function bladeShape(kind) {
  const s = new THREE.Shape();
  if (kind === "flat") {
    s.moveTo(0, -0.35); s.lineTo(2.4, -0.45); s.lineTo(2.4, 0.45); s.lineTo(0, 0.35); s.lineTo(0, -0.35);
  } else {  // wing-shaped: wider, rounded tip
    s.moveTo(0, -0.2); s.quadraticCurveTo(1.4, -0.75, 2.6, -0.35); s.quadraticCurveTo(2.9, 0, 2.6, 0.3);
    s.quadraticCurveTo(1.4, 0.55, 0, 0.2); s.lineTo(0, -0.2);
  }
  return s;
}
function pusher(kind, pitch) {            // spins about X
  const g = new THREE.Group();
  for (const a of [0, Math.PI]) {
    const holder = new THREE.Group();
    const geo = new THREE.ShapeGeometry(bladeShape(kind), 12);
    geo.scale(1.5, 1.5, 1);
    geo.rotateZ(Math.PI / 2);             // length along +Y
    geo.rotateY(Math.PI / 2);             // blade faces along X (the spin axis)
    const b = sh(new THREE.Mesh(geo, M.wood));
    b.rotation.y = pitch;                 // blade pitch about its own length
    holder.add(b); holder.rotation.x = a; g.add(holder);
  }
  g.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.5, 12).rotateZ(Math.PI / 2), M.wood)));
  return g;
}
function toyRotor() {                     // the paper rotor from the toy, spins about Y
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 0.25); s.quadraticCurveTo(4, 0.8, 7, -0.1);
  s.quadraticCurveTo(6.2, -1.1, 5.4, -1.4); s.quadraticCurveTo(4.6, -0.9, 3.8, -1.6);
  s.quadraticCurveTo(3, -1.1, 2.2, -1.6); s.quadraticCurveTo(1.1, -1, 0, -0.6); s.lineTo(0, 0.25);
  for (const a of [0, Math.PI]) {
    const geo = new THREE.ShapeGeometry(s, 16); geo.rotateX(-Math.PI / 2);
    const b = sh(new THREE.Mesh(geo, M.paper)); b.rotation.x = 0.3;
    const h = new THREE.Group(); h.add(b); h.rotation.y = a; g.add(h);
  }
  g.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.6, 12), M.cork)));
  return g;
}
const spinners = [];   // {obj, axis, dir}
function propMesh(id, wingsId) {
  const g = new THREE.Group();
  if (id === "rotor") {
    const r = toyRotor(); r.position.set(0, wingsId === "none" ? 1 : 4.5, 0);
    g.add(r); g.add(rod(V(0, -3.5, 0), V(0, r.position.y, 0), 0.1, M.bamboo));
    spinners.push({ obj: r, axis: "y", dir: 1 });
  } else if (id === "twin") {
    for (const [z, dir] of [[-3.6, 1], [3.6, -1]]) {
      const p = pusher("wing", 0.35 * dir); p.position.set(-3.8, 0, z); g.add(p);
      spinners.push({ obj: p, axis: "x", dir });
    }
  } else {
    const p = pusher(id === "flat" ? "flat" : "wing", id === "flat" ? 0.15 : 0.35);
    p.position.set(-3.8, 0, 0); g.add(p); spinners.push({ obj: p, axis: "x", dir: 1 });
  }
  return g;
}

function engineMesh(id) {
  const g = new THREE.Group();
  if (id === "rubber") {
    for (const ph of [0, Math.PI]) {
      const pts = [];
      for (let i = 0; i <= 160; i++) { const t = i / 160, a = t * Math.PI * 2 * 12 + ph;
        pts.push(V(-6 + 12 * t, -2.6 + Math.cos(a) * 0.15, Math.sin(a) * 0.15)); }
      g.add(sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.1, 6), M.rubber)));
    }
  } else if (id === "steam") {
    const boiler = sh(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 4, 24).rotateZ(Math.PI / 2), M.brass));
    boiler.position.set(0.5, -2, 0); g.add(boiler);
    const stack = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 2.4, 12), M.iron));
    stack.position.set(1.8, -0.2, 0); g.add(stack);
  } else if (id === "gasoline") {
    const block = sh(new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 1.3), M.iron));
    block.position.set(0, -2.6, 1.2); g.add(block);
    for (const x of [-0.6, -0.2, 0.2, 0.6]) {
      const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.7, 10), M.iron));
      c.position.set(x, -1.75, 1.2); g.add(c);
    }
  }
  return g;
}

function controlMesh(id, wingsId, frameMat) {
  const g = new THREE.Group();
  const elevator = () => {
    for (const y of [-1.4, -0.6]) {
      const e = sh(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 6).rotateX(-Math.PI / 2), M.muslin));
      e.position.set(7.2, y, 0); g.add(e);
    }
    g.add(rod(V(2, -1, 0), V(7.2, -1, 0), 0.06, frameMat));
  };
  const rudder = () => {
    for (const z of [-0.5, 0.5]) {
      const r = sh(new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3), M.muslin));
      r.position.set(-7.2, -0.4, z); g.add(r);
    }
    g.add(rod(V(-2, -0.4, 0), V(-6.5, -0.4, 0), 0.06, frameMat));
  };
  const warpWires = () => {
    if (wingsId === "none") return;
    for (const z of [-11, -7.5, 7.5, 11]) g.add(rod(V(1.7, -1.6, z), V(-1.7, 1.6, z * 0.97), 0.025, M.wire));
  };
  if (id === "tail") {
    const h = sh(new THREE.Mesh(new THREE.PlaneGeometry(2, 5).rotateX(-Math.PI / 2), M.muslin)); h.position.set(-7.5, -0.4, 0); g.add(h);
    const v = sh(new THREE.Mesh(new THREE.PlaneGeometry(2, 2.2), M.muslin)); v.position.set(-7.5, 0.7, 0); g.add(v);
    g.add(rod(V(-2, -0.4, 0), V(-6.5, -0.4, 0), 0.06, frameMat));
  }
  if (id === "elevator") elevator();
  if (id === "warp") warpWires();
  if (id === "full") { elevator(); rudder(); warpWires(); }
  return g;
}

/* ------------------------------------------------------------------ */
/* rebuild the machine whenever a choice changes                       */
/* ------------------------------------------------------------------ */
const machine = new THREE.Group(); scene.add(machine);
function rebuild() {
  machine.clear(); spinners.length = 0;
  const fm = { bamboo: M.bamboo, spruce: M.spruce, steel: M.steel }[pick.frame];
  machine.add(frameMesh(pick.frame));
  machine.add(wingsMesh(pick.wings, fm));
  machine.add(engineMesh(pick.engine));
  if (pick.engine !== "none") machine.add(propMesh(pick.prop, pick.wings));
  machine.add(controlMesh(pick.control, pick.wings, fm));
}

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */
const $ = s => document.querySelector(s);
CATS.forEach((cat, i) => {
  const row = document.createElement("div");
  row.className = "row" + (i === 0 ? " open" : ""); row.dataset.key = cat.key;
  row.innerHTML = `
    <button class="head"><span>0${i + 1}</span><span>${cat.name}</span><span class="val"></span><span class="sign"></span></button>
    <div class="body">${cat.options.map(o =>
      `<button class="opt" data-id="${o.id}"><span>${o.label}</span><small>${o.note}</small></button>`).join("")}</div>`;
  row.querySelector(".head").addEventListener("click", () => {
    const was = row.classList.contains("open");
    document.querySelectorAll(".row").forEach(r => r.classList.remove("open"));
    if (!was) row.classList.add("open");
  });
  row.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => { pick[cat.key] = b.dataset.id; update(); }));
  $("#rows").appendChild(row);
});

function meter(id, value, need, max, label, fmt) {
  const el = $(id);
  el.querySelector(".fill").style.width = Math.min(100, value / max * 100) + "%";
  el.querySelector(".need").style.left = Math.min(100, need / max * 100) + "%";
  el.querySelector(".num").textContent = fmt;
  el.classList.toggle("bad", value < need);
}

function update() {
  document.querySelectorAll(".row").forEach(r => {
    const cat = CATS.find(c => c.key === r.dataset.key);
    r.querySelectorAll(".opt").forEach(b => b.classList.toggle("on", b.dataset.id === pick[cat.key]));
    r.querySelector(".val").textContent = opt(cat.key).label;
  });
  const ev = evaluate();
  meter("#m-lift",    ev.L, ev.W,     120, "LIFT",    `${ev.L} / ${ev.W}`);
  meter("#m-thrust",  ev.T, ev.needT, 70,  "THRUST",  `${ev.T.toFixed(0)} / ${ev.needT.toFixed(0)}`);
  meter("#m-control", ev.C, 60,       100, "CONTROL", `${ev.C} / 60`);
  meter("#m-frame",   ev.S, ev.W,     160, "FRAME",   `${ev.S} / ${ev.W}`);
  $("#verdict").textContent = ev.msg;
  $("#verdict").classList.toggle("ok", ev.ok);
  rebuild();
}

/* drag to turn */
let rotY = 0.3, drag = null, idle = 0;
host.addEventListener("pointerdown", e => { drag = { x: e.clientX, r: rotY }; host.setPointerCapture(e.pointerId); });
host.addEventListener("pointermove", e => { if (drag) rotY = drag.r + (e.clientX - drag.x) * 0.008; });
host.addEventListener("pointerup", () => { drag = null; idle = 0; });

function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!drag) { idle += dt; if (idle > 1.5) rotY += dt * 0.12; }
  machine.rotation.y = rotY;
  for (const s of spinners) s.obj.rotation[s.axis] += dt * 3 * s.dir;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
update();
requestAnimationFrame(frame);
