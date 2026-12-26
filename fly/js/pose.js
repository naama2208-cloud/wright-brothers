// Turns a standing person with open arms into two numbers: roll (-1..1) and pitch (-1..1).
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
class OneEuro { constructor(min, beta) { this.min = min; this.beta = beta; this.x = null; this.d = 0; }
  f(x, dt) { if (this.x === null) { this.x = x; return x; } const a = c => 1 / (1 + 1 / (6.283 * c * dt)); const d = (x - this.x) / dt; this.d += (d - this.d) * a(1); const k = a(this.min + this.beta * Math.abs(this.d)); return this.x += (x - this.x) * k; } }
const curve = (x, dead) => { const s = Math.sign(x), a = clamp((Math.abs(x) - dead) / (1 - dead), 0, 1); return s * (a * .65 + a * a * .35); };

// Landmarks: 11/12 shoulders, 13/14 elbows, 15/16 wrists (left/right of the person)
export function measure(p, aspect) {
  if (!p) return null; const P = i => ({ x: p[i][0] * aspect, y: p[i][1], v: p[i][2] });
  const L = P(11), R = P(12); if (L.v < .5 || R.v < .5) return null; const sw = Math.hypot(L.x - R.x, L.y - R.y); if (sw < .04) return null;
  const hand = (w, e) => { const W = P(w), E = P(e); return W.v > .45 ? W : E.v > .5 ? { x: E.x, y: E.y, v: E.v, elbow: true } : null; };
  const l = hand(15, 13), r = hand(16, 14); if (!l || !r) return { visible: false, sw };
  const span = Math.abs(l.x - r.x) / sw, mid = (L.y + R.y) / 2;
  return { visible: true, sw, span, open: span > (l.elbow || r.elbow ? 1.9 : 2.5) && Math.abs(l.y + r.y - 2 * mid) / 2 < sw * 1.1,
    roll: Math.atan2(r.y - l.y, Math.abs(l.x - r.x)), pitch: (mid - (l.y + r.y) / 2) / (span * sw * .5) }; // right arm lower = roll right; arms up = climb
}

export function createBody() {
  const b = { on: false, pts: null, m: null, roll: 0, pitch: 0, seen: 0, openFor: 0, hold: 0, zero: null, error: null, ready: false };
  let run = 0, video, stream, worker, busy = false, last = 0, fR, fP, acc = [], timer;
  function handle(pts, t) {
    const dt = clamp((t - last) / 1000 || .033, .008, .2); last = t; b.pts = pts; const m = b.m = measure(pts, (video?.videoWidth || 4) / (video?.videoHeight || 3));
    if (!m || !m.visible) { b.openFor = 0; return; }
    b.seen = t; b.openFor = m.open ? b.openFor + dt : 0;
    if (!b.zero) { if (m.open) { acc.push(m); b.hold += dt; if (b.hold > 1.6 && acc.length > 6) { const s = acc.slice(-20), av = k => s.reduce((a, x) => a + x[k], 0) / s.length; b.zero = { roll: clamp(av('roll'), -.2, .2), pitch: clamp(av('pitch'), -.35, .35) }; } } else { acc = []; b.hold = Math.max(0, b.hold - dt * 2); } return; }
    b.roll = curve(clamp(fR.f(m.roll - b.zero.roll, dt) / .50, -1, 1), .07); b.pitch = curve(clamp(fP.f(m.pitch - b.zero.pitch, dt) / .55, -1, 1), .10);
  }
  b.recalibrate = () => { b.zero = null; b.hold = 0; acc = []; b.roll = b.pitch = 0; fR = new OneEuro(1.6, 1.4); fP = new OneEuro(1.3, 1.1); };
  b.feed = handle; b.recalibrate();
  const off = () => { const e = new Error('camera off'); e.name = 'CameraOff'; return e; };
  b.start = async () => {
    const me = ++run; const got = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 }, facingMode: 'user' }, audio: false });
    if (me !== run) { got.getTracks().forEach(t => t.stop()); throw off(); }
    stream = got; video = document.createElement('video'); video.muted = true; video.playsInline = true; video.srcObject = stream; await video.play(); if (me !== run) throw off(); b.video = video;
    const base = new URL('../vendor/', import.meta.url).href;
    await new Promise((ok, no) => {
      b.cancel = () => no(off()); worker = new Worker(new URL('./pose-worker.js', import.meta.url)); worker.onerror = e => no(new Error(e.message || 'worker'));
      worker.onmessage = e => { const m = e.data; if (m.type === 'ready') { b.ready = true; ok(); } else if (m.type === 'error') no(new Error(m.message)); else if (m.type === 'pose') { busy = false; handle(m.pts, m.t); } }; worker.postMessage({ type: 'init', base });
    });
    b.on = true; let lt = -1;
    const tick = async () => { if (!b.on) return; if (!busy && video.currentTime !== lt && video.readyState >= 2) { lt = video.currentTime; busy = true; try { const h = 288, w = Math.round(h * video.videoWidth / video.videoHeight); const bitmap = await createImageBitmap(video, { resizeWidth: w, resizeHeight: h }); worker.postMessage({ type: 'frame', bitmap, t: performance.now() }, [bitmap]); } catch { busy = false; } } };
    timer = setInterval(tick, 16);
  };
  b.stop = () => { run++; b.on = false; clearInterval(timer); stream?.getTracks().forEach(t => t.stop()); stream = null; if (video) video.srcObject = null; b.cancel?.(); b.cancel = null; worker?.terminate(); worker = null; busy = false; b.pts = null; b.ready = false; };
  return b;
}
