/* The letter arrives as a paper plane (29.12).
   A sheet of Wright Cycle Co. stationery, folded into a dart by real folds (each fold is a rotation of part of the
   sheet about its crease). It glides in over the blue sky and hovers; click it and it turns to you and unfolds,
   fold by fold, into the flat letter — which then hands over to the HTML letter on the same spot, where the ink writes.
   WB.makePlane(canvas) → {arrive(), leave(), open(rectFn, done), hit(x,y), state} */
window.WB = window.WB || {};
WB.makePlane = function (canvas) {
  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const scene = new THREE.Scene(), FOV = 35, CZ = 5;
  const cam = new THREE.PerspectiveCamera(FOV, 1, .1, 50); cam.position.set(0, 0, CZ);
  const VH = 2 * CZ * Math.tan(FOV / 2 * Math.PI / 180);   /* visible height at z=0 */

  /* ---- the sheet ---- */
  const W = 1, H = 1.294, NX = 110, NY = 142, n = (NX + 1) * (NY + 1);
  const geo = new THREE.PlaneGeometry(W, H, NX, NY), pos = geo.attributes.position, P0 = Float32Array.from(pos.array);
  const ss = t => t * t * (3 - 2 * t), cl = (v, a, b) => Math.max(a, Math.min(b, v));

  /* the folds of a dart, in four stages; each fold's crease and flap are found on the sheet as it lies after the stages before */
  const nose = [0, H / 2], t22 = Math.tan(Math.PI / 8);
  const ST = [
    [{ a: nose, d: [-1, -1], ref: [-.49, .64] }, { a: nose, d: [1, -1], ref: [.49, .64] }],                          /* corners to the centre */
    [{ a: nose, d: [-t22, -1], ref: [-.49, -.3] }, { a: nose, d: [t22, -1], ref: [.49, -.3] }],                       /* edges to the centre */
    [{ a: nose, d: [0, -1], ref: [.3, 0], half: 1 }],                                                                  /* in half */
    [{ a: [-.012, .6], d: [-.11, -1.25], ref: [-.4, -.4], side: -1, wing: 1 }, { a: [-.012, .6], d: [-.11, -1.25], ref: [-.4, -.4], side: 1, wing: 1 }]   /* the wings */
  ];
  const ANG = [Math.PI, Math.PI, Math.PI, Math.PI / 2 - .14];
  const folds = [];   /* {stage, ax, ay, az, dx, dy, sgn, idx:Int32Array} */
  {
    /* q: the sheet as it lies after the stages before; M: each point's accumulated reflection (flat → folded), so a point
       nudged onto a crease in folded space can be nudged in the flat sheet too — the creases then run along mesh edges, not across them */
    const q = new Float32Array(n * 3), M = new Float32Array(n * 4), cell = W / NX;
    for (let i = 0; i < n; i++) { q[i * 3] = P0[i * 3]; q[i * 3 + 1] = P0[i * 3 + 1]; M.set([1, 0, 0, 1], i * 4); }
    const orig = i => P0[i * 3];
    ST.forEach((stage, s) => {
      const az = (s + 1) * .0025;
      const made = stage.map(f => {
        const L = Math.hypot(f.d[0], f.d[1]), dx = f.d[0] / L, dy = f.d[1] / L;
        const cr = (x, y) => dx * (y - f.a[1]) - dy * (x - f.a[0]), sr = Math.sign(cr(f.ref[0], f.ref[1]));
        for (let i = 0; i < n; i++) {   /* snap the points next to the crease onto it */
          if (f.side && Math.sign(orig(i) || 1e-9) !== f.side) continue;
          const dd = cr(q[i * 3], q[i * 3 + 1]); if (Math.abs(dd) > cell * .55 || Math.abs(dd) < 1e-7) continue;
          const vx = dd * dy, vy = -dd * dx, m = i * 4;          /* move by -dd along the normal (-dy, dx) */
          q[i * 3] += vx; q[i * 3 + 1] += vy;
          P0[i * 3] += M[m] * vx + M[m + 1] * vy; P0[i * 3 + 1] += M[m + 2] * vx + M[m + 3] * vy;   /* Mᵀ·v (M is orthogonal) */
        }
        const idx = [];
        for (let i = 0; i < n; i++) { if (f.side && Math.sign(orig(i) || 1e-9) !== f.side) continue; if (cr(q[i * 3], q[i * 3 + 1]) * sr > 1e-6) idx.push(i); }
        let sgn = 1;
        if (f.wing) sgn = f.side; else { const k = idx[idx.length >> 1] ?? 0, t = rot(q[k * 3], q[k * 3 + 1], q[k * 3 + 2], f.a[0], f.a[1], az, dx, dy, Math.PI / 2); sgn = t[2] > az ? 1 : -1; }
        return { stage: s, ax: f.a[0], ay: f.a[1], az, dx, dy, sgn, idx: Int32Array.from(idx) };
      });
      made.forEach(f => {
        const rx = 2 * f.dx * f.dx - 1, rxy = 2 * f.dx * f.dy, ry = 2 * f.dy * f.dy - 1;   /* the 2D reflection across the crease */
        for (const i of f.idx) {
          const t = rot(q[i * 3], q[i * 3 + 1], q[i * 3 + 2], f.ax, f.ay, f.az, f.dx, f.dy, f.sgn * ANG[s]); q[i * 3] = t[0]; q[i * 3 + 1] = t[1]; q[i * 3 + 2] = t[2];
          if (s < 3) { const m = i * 4, a = M[m], b = M[m + 1], c = M[m + 2], d = M[m + 3]; M[m] = rx * a + rxy * b; M[m + 1] = rxy * a + ry * b; M[m + 2] = rx * c + rxy * d; M[m + 3] = rxy * c + ry * d; }
        }
        folds.push(f);
      });
    });
    pos.array.set(P0);   /* the uv stays where it was printed; only the geometry is nudged */
  }
  function rot(x, y, z, ax, ay, az, dx, dy, a) {   /* rotate (x,y,z) about the line through (ax,ay,az) along (dx,dy,0) */
    const px = x - ax, py = y - ay, pz = z - az, c = Math.cos(a), s = Math.sin(a), k = (px * dx + py * dy) * (1 - c);
    return [ax + px * c + (dy * pz) * s + dx * k, ay + py * c + (-dx * pz) * s + dy * k, az + pz * c + (dx * py - dy * px) * s];
  }
  let lastU = -1;
  function shape(u) {   /* u = 4: the dart; u = 0: the flat sheet */
    if (Math.abs(u - lastU) < 1e-5) return; lastU = u;
    const a = pos.array; a.set(P0);
    for (const f of folds) {
      const k = ss(cl(u - f.stage, 0, 1)); if (k <= 0) continue; const ang = f.sgn * ANG[f.stage] * k;
      for (const i of f.idx) { const t = rot(a[i * 3], a[i * 3 + 1], a[i * 3 + 2], f.ax, f.ay, f.az, f.dx, f.dy, ang); a[i * 3] = t[0]; a[i * 3 + 1] = t[1]; a[i * 3 + 2] = t[2]; }
    }
    pos.needsUpdate = true; geo.computeBoundingSphere();
  }

  /* ---- the paper: the same stationery as the HTML letter, printed on the front; the back shows the print faintly through ---- */
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * H / W);
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = R.capabilities.getMaxAnisotropy();
  const img = new Image(); img.src = 'assets/sheet.webp';
  function paint() {
    const g = cv.getContext('2d'), w = cv.width, h = cv.height;
    g.fillStyle = '#f1e8d6'; g.fillRect(0, 0, w, h);
    if (img.complete && img.naturalWidth) { const s = Math.max(w / img.naturalWidth, h / img.naturalHeight); g.drawImage(img, (w - img.naturalWidth * s) / 2, (h - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s); }
    g.fillStyle = 'rgba(255,253,248,.55)'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1f1a14'; g.textAlign = 'center';
    g.font = `${w * .028}px "IM Fell English SC", serif`; g.letterSpacing = `${w * .006}px`; g.fillText('The Wright Cycle Company', w / 2, h * .1);
    g.letterSpacing = '0px'; g.globalAlpha = .6; g.font = `italic ${w * .016}px "IM Fell English", serif`; g.fillText('Manufacturers of Bicycles  ·  1127 West Third Street  ·  Dayton, Ohio', w / 2, h * .125);
    g.globalAlpha = .35; g.fillRect(w * .12, h * .142, w * .76, 1.2);
    g.globalAlpha = .75; g.textAlign = 'right'; g.font = `italic ${w * .028}px "Cormorant Garamond", serif`; g.fillText('Dayton, Ohio, Dec. 1902', w * .88, h * .19);
    g.globalAlpha = 1; tex.needsUpdate = true;
  }
  img.onload = paint; paint();
  if (document.fonts) Promise.all(['IM Fell English SC', 'IM Fell English', 'Cormorant Garamond'].map(f => document.fonts.load(`20px "${f}"`))).then(paint, paint);

  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, extensions: { derivatives: true },
    uniforms: { map: { value: tex }, op: { value: 1 }, L: { value: new THREE.Vector3(-.35, .8, .55).normalize() } },
    vertexShader: `varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform sampler2D map;uniform float op;uniform vec3 L;varying vec2 vU;varying vec3 vW;
      void main(){vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;   /* crisp facets: every fold catches its own light */
        vec4 t=texture2D(map,vU);vec3 paper=vec3(.955,.93,.885);
        vec3 c=gl_FrontFacing?t.rgb:mix(paper,t.rgb,.22);                                   /* the back: the ink shows faintly through */
        float d=max(dot(N,L),0.);c*=.72+.34*d+.06*pow(max(dot(reflect(-L,N),V),0.),8.);
        c=mix(c,c*vec3(.86,.9,1.05),.25*(1.-d));                                            /* the shadow side takes the blue of the sky */
        gl_FragColor=vec4(c,op);}`
  });
  const mesh = new THREE.Mesh(geo, mat), grp = new THREE.Group(); grp.add(mesh); scene.add(grp);
  mesh.frustumCulled = false;

  /* in flight the dart's keel hangs down (-x is up) and the nose (+y) leads */
  const qFly = new THREE.Quaternion(), m4 = new THREE.Matrix4(), vF = new THREE.Vector3(), vU = new THREE.Vector3(), vS = new THREE.Vector3();
  function flyQuat(fwd, bank, out) {
    vF.copy(fwd).normalize(); vU.set(0, 1, 0).applyAxisAngle(vF, bank); vS.crossVectors(vF, vU).normalize(); vU.crossVectors(vS, vF);
    m4.makeBasis(vU.clone().negate(), vF, vS); return out.setFromRotationMatrix(m4);   /* local x → -up, y → forward, z → side */
  }

  /* ---- motion ---- */
  const S = { state: 'hidden', t: 0, k: 0, from: null, rect: null, done: null, op: 0 };
  const HOV = new THREE.Vector3(.1, -.05, .4), p = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), fwd = new THREE.Vector3();
  const startQ = new THREE.Quaternion(), startP = new THREE.Vector3(); let startS = .55;
  function size() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();

  function frame(now) {
    requestAnimationFrame(frame);
    if (S.state === 'hidden') return;
    const dt = Math.min(.05, (now - (S.last || now)) / 1000); S.last = now; S.t += dt; const T = now / 1000;
    if (S.state === 'arrive' || S.state === 'idle' || S.state === 'leave') {
      shape(4);
      if (S.state === 'arrive') { S.k = Math.min(1, S.k + dt / 2.6); if (S.k >= 1) S.state = 'idle'; }
      if (S.state === 'leave') { S.k = Math.max(0, S.k - dt / 1.2); if (S.k <= 0) { S.state = 'hidden'; canvas.style.opacity = 0; return; } }
      const e = ss(S.k), lag = 1 - e;
      /* glide in along a long curve from the far right, then hover and breathe in the wind */
      p.set(HOV.x + lag * 3.2 + Math.sin(T * .7) * .05, HOV.y + lag * 1.1 + Math.sin(T * 1.1) * .045, HOV.z - lag * 6);
      fwd.set(-1 - lag * .3 + Math.cos(T * .7) * .04, -.12 - lag * .2 + Math.cos(T * 1.1) * .05, .28 + lag * .5);
      flyQuat(fwd, -.45 + Math.sin(T * .9) * .07 + lag * .25, qFly);
      grp.position.copy(p); grp.quaternion.copy(qFly); const sc = .95 * (S.hover ? 1.05 : 1); grp.scale.setScalar(grp.scale.x + (sc - grp.scale.x) * Math.min(1, dt * 8));
      S.op += ((S.state === 'leave' ? e : 1) - S.op) * Math.min(1, dt * 6);
    } else if (S.state === 'open') {
      S.k = Math.min(1, S.k + dt / 2.8); const k = S.k;
      /* turn to you while the wings open, then the half, then the edges, then the corners */
      const u = 4 * (1 - ss(cl((k - .12) / .82, 0, 1)));
      shape(u);
      const r = S.rect(), tS = r.h / innerHeight * VH / H;
      const tx = (r.x + r.w / 2) / innerWidth - .5, ty = .5 - (r.y + r.h / 2) / innerHeight, aspect = innerWidth / innerHeight;
      const m = ss(cl(k / .9, 0, 1));
      grp.position.set(startP.x + (tx * VH * aspect - startP.x) * m, startP.y + (ty * VH - startP.y) * m, startP.z * (1 - m) + Math.sin(m * Math.PI) * .6);
      qa.copy(startQ); qb.identity(); grp.quaternion.copy(qa).slerp(qb, ss(cl(k / .55, 0, 1)));
      grp.scale.setScalar(startS + (tS - startS) * m);
      S.op = 1;
      if (k >= 1) { S.state = 'hand'; S.k = 0; S.done && S.done(); }
    } else if (S.state === 'hand') {   /* the HTML letter has taken its place: fade away under it */
      S.k = Math.min(1, S.k + dt / .5); S.op = 1 - S.k; if (S.k >= 1) { S.state = 'hidden'; canvas.style.opacity = 0; return; }
    }
    mat.uniforms.op.value = S.op; canvas.style.opacity = 1;
    R.render(scene, cam);
  }
  requestAnimationFrame(frame);

  const proj = new THREE.Vector3();
  return {
    get state() { return S.state },
    arrive() { if (S.state === 'hidden' || S.state === 'leave') { S.state = 'arrive'; if (S.k <= 0) S.k = 0; S.op = 1; } },
    leave() { if (S.state === 'arrive' || S.state === 'idle') { S.state = 'leave'; } },
    hit(x, y) {   /* the dart on screen: near its centre */
      if (S.state !== 'idle' && S.state !== 'arrive') return false;
      proj.copy(grp.position).project(cam); const sx = (proj.x * .5 + .5) * innerWidth, sy = (.5 - proj.y * .5) * innerHeight;
      const rpx = .55 * grp.scale.x / VH * innerHeight; return Math.hypot(x - sx, y - sy) < rpx;
    },
    hover(on) { S.hover = on },
    open(rectFn, done) { if (S.state !== 'idle' && S.state !== 'arrive') return false; S.state = 'open'; S.k = 0; S.rect = rectFn; S.done = done; startQ.copy(grp.quaternion); startP.copy(grp.position); startS = grp.scale.x; return true; },
    snap() { S.state = 'hidden'; canvas.style.opacity = 0 }
  };
};
