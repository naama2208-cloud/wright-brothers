// Flight model. Glider units are metres and seconds; -z is out to sea.
import * as THREE from '../vendor/three.module.min.js';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const START = { x: 0, z: 22 }; const REST = .43;

export function createFlight(maps) {
  const s = { state: 'ready', t: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), V: 0, th: 0, thv: 0, ph: 0, phv: 0, psi: 0, alt: 0, airTime: 0, best: 0, warp: 0, flex: 0, shake: 0, hit: 0, event: null, q: new THREE.Quaternion(), up: new THREE.Vector3(0, 1, 0) };
  const n = new THREE.Vector3(), e = new THREE.Euler(0, 0, 0, 'YXZ'), h = maps.heightAt;
  function reset() {
    Object.assign(s, { state: 'ready', t: 0, V: 0, th: 0, thv: 0, ph: 0, phv: 0, psi: 0, airTime: 0, warp: 0, flex: 0, shake: 0, hit: 0, event: null });
    s.p.set(START.x, h(START.x, START.z) + REST, START.z); s.v.set(0, 0, 0); pose(1);
  }
  function ground(k) { // sit on the slope
    maps.normalAt(s.p.x, s.p.z, n); const c = Math.cos(s.psi), sn = Math.sin(s.psi);
    const f = -(n.x * -sn + n.z * -c) / n.y, r = -(n.x * c + n.z * -sn) / n.y; // slope ahead and to the right
    s.th = mix(s.th, Math.atan(f), k); s.ph = mix(s.ph, -Math.atan(r), k);
  }
  function pose() { if (s.state === 'ready') ground(1); s.q.setFromEuler(e.set(s.th, s.psi, -s.ph)); }
  function launch() { if (s.state !== 'ready') return; s.state = 'run'; s.t = 0; s.V = 2; }
  // Wind rising over the dunes and off the warm shallows keeps an engineless glider up.
  function lift(x, z, alt) {
    maps.normalAt(x, z - 14, n); const face = clamp(-n.z * 2.6, -.35, 1) * Math.exp(-alt / 32);
    const wander = Math.sin(x * .011 + s.t * .05) * Math.cos(z * .013 - s.t * .04);
    return face * 1.5 + wander * .28 + mix(.92, -.55, clamp((alt - 26) / 60, 0, 1)) * (h(x, z) > .15 ? mix(.12, 1, clamp((alt - 1.5) / 7, 0, 1)) : 1);
  }
  function step(dt, ix, iy) {
    s.t += dt; s.event = null; const g = h(s.p.x, s.p.z);
    s.warp += (ix - s.warp) * (1 - Math.exp(-dt * 9)); s.hit *= Math.exp(-dt * 3);
    if (s.state === 'ready') { s.p.y = g + REST; pose(); return s; }
    if (s.state === 'run') {
      s.V += (3.8 + s.t * 1.1) * dt; s.psi -= ix * .10 * dt; ground(1 - Math.exp(-dt * 5));
      s.p.x -= Math.sin(s.psi) * s.V * dt; s.p.z -= Math.cos(s.psi) * s.V * dt;
      const ng = h(s.p.x, s.p.z) + REST, vy = (ng - s.p.y) / dt; s.p.y = ng; s.shake = .5 * s.V / 10; s.flex = s.V / 14;
      if (s.V > 10.5) { s.state = 'fly'; s.vy = vy * .4; s.airTime = 0; s.event = 'takeoff'; }
      s.v.set(-Math.sin(s.psi) * s.V, vy, -Math.cos(s.psi) * s.V); pose(); return s;
    }
    if (s.state === 'fly') {
      s.airTime += dt; const alt = s.p.y - Math.max(g, 0); s.alt = alt;
      const R2 = Math.hypot(s.p.x, s.p.z + 700), away = clamp((R2 - 2300) / 700, 0, 1); let bias = 0;
      if (away > 0) { const want = Math.atan2(s.p.x, s.p.z + 700); let d = want - s.psi; d = Math.atan2(Math.sin(d), Math.cos(d)); bias = -clamp(d, -1, 1) * away; } // the wind brings you home
      const gx = .035 * Math.sin(s.t * 1.7) + .03 * Math.sin(s.t * 2.9 + 1), gy = .012 * Math.sin(s.t * 1.3 + 2) + .010 * Math.sin(s.t * 3.7);
      const early = clamp(s.airTime / 2.2, 0, 1);
      const tph = clamp(ix + bias, -1, 1) * .74 * mix(.35, 1, early) + gx;
      s.phv += ((tph - s.ph) * 7.5 - s.phv * 4.6) * dt; s.ph += s.phv * dt;
      const stall = clamp((10.2 - s.V) * .16, 0, .5), high = clamp((s.p.y - 95) / 40, 0, .5);
      let tth = (iy > 0 ? iy * .30 : iy * .36) * mix(.4, 1, early) + mix(.05, 0, early) - stall - high + gy;
      s.thv += ((tth - s.th) * 9 - s.thv * 5.2) * dt; s.th += s.thv * dt;
      const Vt = 14.5; s.V += (-9.81 * Math.sin(s.th) * .62 - (s.V - Vt) * .22) * dt; s.V = clamp(s.V, 7, 25);
      const q = s.V / Vt, ge = 1 - .45 * Math.exp(-alt / 3.2);
      const sink = (.38 * q * q * q + .42 / Math.max(q, .4)) * ge / Math.pow(Math.max(Math.cos(s.ph), .5), 1.6) + stall * 5;
      const tvy = s.V * Math.sin(s.th) - sink + lift(s.p.x, s.p.z, alt) * (iy < -.15 ? clamp(1 + iy * 1.6, 0, 1) : 1);
      s.vy += (tvy - s.vy) * (1 - Math.exp(-dt * 3.2));
      s.psi -= 9.81 * Math.tan(s.ph) / Math.max(s.V, 9) * .92 * dt;
      const gs = s.V * 1.22; s.v.set(-Math.sin(s.psi) * gs, s.vy, -Math.cos(s.psi) * gs); s.p.addScaledVector(s.v, dt);
      s.flex += ((.9 + Math.abs(s.ph) * .8) - s.flex) * dt * 3; s.shake = .10 + .10 * clamp((s.V - 15) / 8, 0, 1);
      const G = h(s.p.x, s.p.z);
      const tip = 4.15, cx = Math.cos(s.psi) * tip, cz = -Math.sin(s.psi) * tip, dy = Math.sin(s.ph) * tip;
      const scrape = Math.max(h(s.p.x + cx, s.p.z + cz) - (s.p.y - dy), h(s.p.x - cx, s.p.z - cz) - (s.p.y + dy));
      const hitG = s.p.y - REST <= G, sea = G < .12 && s.p.y - .30 <= .1;
      if (sea) { s.state = 'water'; s.t = 0; s.event = 'splash'; s.hit = 1; }
      else if (hitG || scrape > .15) {
        maps.normalAt(s.p.x, s.p.z, n); const vn = -(s.v.dot(n)); const ok = hitG && vn < 3.6 && Math.abs(s.ph) < .36 && s.airTime > 1;
        if (hitG) s.p.y = G + REST; s.state = ok ? 'slide' : 'crash'; s.t = 0; s.event = ok ? 'touch' : 'crash'; s.hit = ok ? clamp(vn / 4, .15, .8) : 1.2; s.gs = gs * (ok ? 1 : .75); s.side = Math.sign(s.ph) || 1;
      }
      pose(); return s;
    }
    if (s.state === 'slide' || s.state === 'crash') {
      const ok = s.state === 'slide'; s.gs = Math.max(0, s.gs - (ok ? 5.2 + s.t * .6 : 11) * dt); s.V = s.gs;
      s.psi -= (ok ? ix * .25 : s.side * 1.1) * dt * clamp(s.gs / 10, 0, 1);
      s.p.x -= Math.sin(s.psi) * s.gs * dt; s.p.z -= Math.cos(s.psi) * s.gs * dt;
      const G = h(s.p.x, s.p.z) + REST; s.p.y = Math.max(G, s.p.y - 5 * dt); if (s.p.y < G + .02) s.p.y = G; ground(1 - Math.exp(-dt * 6));
      if (!ok) { s.ph = mix(s.ph, s.side * .17, .5); s.th -= 1.1 * dt; s.p.y -= .02; }
      s.shake = s.gs / 14 * (ok ? .6 : 1.4); s.flex *= Math.exp(-dt * 2); s.v.set(-Math.sin(s.psi) * s.gs, 0, -Math.cos(s.psi) * s.gs);
      if (s.gs < .05 && s.t > .4 && !s.done) { s.done = true; s.event = ok ? 'landed' : 'crashed'; } pose(); return s;
    }
    if (s.state === 'water') {
      s.V *= Math.exp(-dt * 1.7); s.p.x -= Math.sin(s.psi) * s.V * dt; s.p.z -= Math.cos(s.psi) * s.V * dt;
      const k = 1 - Math.exp(-dt * 2.6); s.p.y += (.10 + .13 * Math.sin(s.t * 1.1) - s.p.y) * k; s.th += (-.05 + .03 * Math.sin(s.t * .9) - s.th) * k; s.ph += (.05 * Math.sin(s.t * .8 + 1) - s.ph) * k; s.shake = .5 * Math.exp(-s.t * 3); s.flex *= Math.exp(-dt * 2);
      s.v.set(-Math.sin(s.psi) * s.V, 0, -Math.cos(s.psi) * s.V); if (s.t > 2 && !s.done) { s.done = true; s.event = 'ditched'; } pose(); return s;
    }
  }
  const r0 = reset; function fullReset() { s.done = false; r0(); }
  fullReset(); return { s, step, launch, reset: fullReset };
}
