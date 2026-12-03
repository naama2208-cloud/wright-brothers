// Wright Brothers · 01 The Toy
// 3D Pénaud helicopter ("the bat"), built after the historical drawing:
// a frame of two bamboo rods, a twisted rubber band inside, a cork cone at the
// bottom, and two rotors of paper stretched over bamboo ribs, turning in
// opposite directions.

import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* parts data                                                          */
/* ------------------------------------------------------------------ */
const PARTS = [
  { id: 1, name: "TOP ROTOR",    principle: "עילוי"  },
  { id: 2, name: "BOTTOM ROTOR", principle: "איזון"  },
  { id: 3, name: "RUBBER BAND",  principle: "אנרגיה" },
  { id: 4, name: "FRAME",        principle: "קלילות" },
];

// how far each part moves out in the exploded view
const OUT = {
  1: new THREE.Vector3(0, 6.5, 0),
  2: new THREE.Vector3(0, -6.5, 0),
  3: new THREE.Vector3(-7, 0, 0),
  4: new THREE.Vector3(0, 0, 0),
};

/* ------------------------------------------------------------------ */
/* scene                                                               */
/* ------------------------------------------------------------------ */
const host = document.getElementById("view3d");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0xffffff, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, 1, 1, 500);
camera.position.set(0, 34, 100);
camera.lookAt(0, -1, 0);

scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4cc, 1.6));
const key = new THREE.DirectionalLight(0xffffff, 2.4);
key.position.set(14, 30, 20);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 100 });
key.shadow.radius = 6;
scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 1.2);
rim.position.set(-20, 10, -20);
scene.add(rim);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.ShadowMaterial({ opacity: 0.07 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -26;
floor.receiveShadow = true;
scene.add(floor);

/* ------------------------------------------------------------------ */
/* materials                                                           */
/* ------------------------------------------------------------------ */
const M = {
  bamboo: new THREE.MeshStandardMaterial({ color: 0xc8a66a, roughness: 0.62, metalness: 0 }),
  node:   new THREE.MeshStandardMaterial({ color: 0xa9844a, roughness: 0.7 }),
  cork:   new THREE.MeshStandardMaterial({ color: 0xb98a5e, roughness: 0.95 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x4a3a30, roughness: 0.45 }),
  paper:  new THREE.MeshStandardMaterial({
            color: 0xf1ebdd, roughness: 0.92, side: THREE.DoubleSide,
            transparent: true, opacity: 0.94, emissive: 0x2a2418, emissiveIntensity: 0.06 }),
  wire:   new THREE.MeshStandardMaterial({ color: 0x5a5650, roughness: 0.35, metalness: 0.7 }),
};

const shadow = m => { m.castShadow = true; m.receiveShadow = true; return m; };

function rod(a, b, r, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 10), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return shadow(m);
}

/* ------------------------------------------------------------------ */
/* parts                                                               */
/* ------------------------------------------------------------------ */
const toy = new THREE.Group();
scene.add(toy);

// ---- 04 frame: two bamboo rods, hook on top, cork cone below ----
const p4 = new THREE.Group();
for (const x of [-0.75, 0.75]) {
  p4.add(rod(new THREE.Vector3(x, -11, 0), new THREE.Vector3(x, 11, 0), 0.32, M.bamboo));
  for (const y of [-6, 0, 6]) {                       // bamboo nodes
    const n = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.35, 10), M.node));
    n.position.set(x, y, 0); p4.add(n);
  }
}
p4.add(rod(new THREE.Vector3(-0.9, 11, 0), new THREE.Vector3(0.9, 11, 0), 0.3, M.bamboo));   // top bar
const cone = shadow(new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.6, 24), M.cork));
cone.rotation.x = Math.PI; cone.position.y = -12.3; p4.add(cone);
const hook = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.09, 8, 24, Math.PI * 1.5), M.wire));
hook.position.set(0, 12.2, 0); p4.add(hook);
p4.add(rod(new THREE.Vector3(0, 11, 0), new THREE.Vector3(0, 11.8, 0), 0.08, M.wire));
toy.add(p4);

// ---- 03 rubber band: two strands twisted into a helix ----
const p3 = new THREE.Group();
for (const phase of [0, Math.PI]) {
  const pts = [];
  for (let i = 0; i <= 240; i++) {
    const t = i / 240, a = t * Math.PI * 2 * 16 + phase;
    pts.push(new THREE.Vector3(Math.cos(a) * 0.17, -11 + 22 * t, Math.sin(a) * 0.17));
  }
  p3.add(shadow(new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 600, 0.12, 8), M.rubber)));
}
toy.add(p3);

// ---- rotors: two bat-wing blades of paper on bamboo ribs ----
// shape coords: x = along the blade, y = across (chord). Mapped to 3D as (x, 0, -y).
const to3 = (x, y) => new THREE.Vector3(x, 0, -y);
function blade() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 0.4);
  s.quadraticCurveTo(6, 1.3, 11.5, -0.2);           // leading edge
  s.quadraticCurveTo(10.6, -1.7, 9.4, -2.3);        // scallops along the trailing edge
  s.quadraticCurveTo(8.2, -1.6, 7.0, -2.6);
  s.quadraticCurveTo(5.8, -1.8, 4.6, -2.7);
  s.quadraticCurveTo(3.4, -1.9, 2.2, -2.4);
  s.quadraticCurveTo(1.1, -1.5, 0, -0.9);
  s.lineTo(0, 0.4);
  const geo = new THREE.ShapeGeometry(s, 24);
  geo.rotateX(-Math.PI / 2);
  // a little camber so the paper reads as stretched, not flat
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, Math.sin(Math.min(1, (z + 2.7) / 3.4) * Math.PI) * 0.25 * (x / 11.5));
  }
  geo.computeVertexNormals();
  g.add(shadow(new THREE.Mesh(geo, M.paper)));

  // leading-edge spar + ribs, bamboo
  const spar = new THREE.QuadraticBezierCurve3(to3(0, 0.4), to3(6, 1.3), to3(11.5, -0.2));
  g.add(shadow(new THREE.Mesh(new THREE.TubeGeometry(spar, 40, 0.11, 8), M.bamboo)));
  for (const [ax, tx, ty] of [[2.6, 2.2, -2.4], [5.0, 4.6, -2.7], [7.4, 7.0, -2.6], [9.6, 9.4, -2.3]]) {
    const ay = spar.getPoint(ax / 11.5).z * -1;
    g.add(rod(to3(ax, ay), to3(tx, ty).add(new THREE.Vector3(0, 0.15, 0)), 0.06, M.bamboo));
  }
  return g;
}
function rotor(pitch) {
  const g = new THREE.Group();
  for (const turn of [0, Math.PI]) {
    const holder = new THREE.Group();
    const b = blade();
    b.position.x = 0.6;
    b.rotation.x = pitch;                             // blade pitch
    holder.add(b);
    holder.rotation.y = turn;
    g.add(holder);
  }
  const hub = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.9, 16), M.cork));
  g.add(hub);
  return g;
}

const p1 = new THREE.Group(), r1 = rotor(0.32);
p1.add(r1); p1.position.y = 12.9; toy.add(p1);
const p2 = new THREE.Group(), r2 = rotor(-0.32);
p2.add(r2); p2.position.y = -13.9; toy.add(p2);

const parts = { 1: p1, 2: p2, 3: p3, 4: p4 };
const base = {};
for (const id in parts) base[id] = parts[id].position.clone();

// hotspot anchors, attached to parts (not to the spinning rotors)
const anchors = {};
for (const [id, v] of [[1, [7.5, 0.4, -1.2]], [2, [-7.5, 0.4, 1.2]], [3, [0.3, 3, 0.3]], [4, [0.9, -5, 0.4]]]) {
  const a = new THREE.Object3D(); a.position.set(...v); parts[id].add(a); anchors[id] = a;
}

/* ------------------------------------------------------------------ */
/* UI: hotspots + parts list                                           */
/* ------------------------------------------------------------------ */
const $ = s => document.querySelector(s);
const seen = new Set();
const hotEls = {};

PARTS.forEach(p => {
  const h = document.createElement("button");
  h.className = "hs"; h.dataset.id = p.id;
  h.innerHTML = `<svg viewBox="0 0 44 44"><circle class="ring" cx="22" cy="22" r="17"/><circle class="dot" cx="22" cy="22" r="5"/></svg><span class="tag">${p.name}</span>`;
  h.addEventListener("click", e => { e.stopPropagation(); open(p.id); });
  $("#hots").appendChild(h); hotEls[p.id] = h;

  const row = document.createElement("div");
  row.className = "row"; row.dataset.id = p.id;
  row.innerHTML = `
    <button><span>0${p.id}</span><span>${p.name}</span><span class="sign"></span></button>
    <div class="body">
      <div class="principle">${p.principle}</div>
      <div class="todo" dir="rtl">[המשפט שלך: מה החלק מלמד על טיסה]</div>
    </div>`;
  row.querySelector("button").addEventListener("click", () => open(p.id));
  $("#rows").appendChild(row);
});

function open(id) {
  document.querySelectorAll(".row").forEach(r =>
    r.classList.toggle("open", +r.dataset.id === id && !r.classList.contains("open")));
  for (const k in hotEls) hotEls[k].classList.toggle("active", +k === id);
  seen.add(id);
  document.querySelector(`.row[data-id="${id}"]`).classList.add("seen");
  hotEls[id].classList.add("seen");
  $("#count").textContent = seen.size;
  if (seen.size === 4) {
    $("#hint").classList.add("on");
    document.body.classList.remove("locked");
  }
}

/* ------------------------------------------------------------------ */
/* drag to turn the toy                                                */
/* ------------------------------------------------------------------ */
let rotY = -0.5, drag = null, idle = 0;
host.addEventListener("pointerdown", e => { drag = { x: e.clientX, r: rotY }; host.setPointerCapture(e.pointerId); });
host.addEventListener("pointermove", e => { if (drag) rotY = drag.r + (e.clientX - drag.x) * 0.008; });
host.addEventListener("pointerup", () => { drag = null; idle = 0; });

/* ------------------------------------------------------------------ */
/* loop                                                                */
/* ------------------------------------------------------------------ */
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

const v = new THREE.Vector3();
let spin = 0, last = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, scrollY / max) : 0;
  const explode = 1 - Math.min(1, p / 0.4);
  const fly = Math.max(0, (p - 0.4) / 0.6);

  // slow turntable when nobody is dragging
  if (!drag) { idle += dt; if (idle > 1.5) rotY += dt * 0.18; }
  toy.rotation.y = rotY;

  for (const id in parts) parts[id].position.copy(base[id]).addScaledVector(OUT[id], explode);

  // rotors: opposite directions, faster as it climbs
  spin += dt * (fly > 0 ? 4 + fly * 26 : 0);
  r1.rotation.y = spin;
  r2.rotation.y = -spin;

  toy.position.y = fly * fly * 70;

  renderer.render(scene, camera);

  // project hotspots
  const w = host.clientWidth, h = host.clientHeight;
  for (const id in anchors) {
    anchors[id].getWorldPosition(v).project(camera);
    const el = hotEls[id];
    el.style.transform = `translate(${(v.x + 1) / 2 * w}px, ${(1 - v.y) / 2 * h}px) translate(-50%, -50%)`;
    el.style.opacity = explode;
    el.style.pointerEvents = explode > 0.5 ? "auto" : "none";
  }

  $("#panel").style.opacity = p > 0.02 ? Math.max(0.15, 1 - p * 3) : 1;
  $("#end").classList.toggle("on", p > 0.92);

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
