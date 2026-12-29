/* Kitty Hawk (29.12): the end of the scroll. Out of the blue you come down to the dunes (the photo, in relief),
   the invitation sits over them, and the 1902 glider rests on the near dune. Hold to launch it: it leaps off the dune,
   glides on the wind and lands — and that flight, its seconds and feet, is printed on your boarding pass.
   WB.makeDunes(canvas) → {size, draw(P,…), hold(down), onLand(fn), launched, state} */
window.WB = window.WB || {};
WB.makeDunes = function (canvas, cfg = {}) {
  const LAST = 3, LAUNCH = Date.parse(cfg.launch || '2027-01-25T12:00:00+02:00');
  const launched = /[?&]launch\b/.test(location.search) || Date.now() >= LAUNCH;
  const R = new THREE.WebGLRenderer({ canvas, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, 16 / 9, .1, 200);
  const ss = t => t * t * (3 - 2 * t), cl = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---- the dunes: the photo on a relief made from its depth map ---- */
  const ZP = 30, TAN = Math.tan(23 * Math.PI / 180), PH = 2 * ZP * TAN * 1.22, PW = PH * 16 / 9;
  const pg = new THREE.PlaneGeometry(PW, PH, 192, 108);
  const ld = new THREE.TextureLoader(), photo = ld.load('assets/journey/dunes.jpg'); photo.anisotropy = 8;
  const dimg = new Image(); dimg.src = 'assets/journey/dunes-depth.png';
  dimg.onload = () => {   /* near sand comes toward you; the sky stays far */
    const c = document.createElement('canvas'); c.width = dimg.width; c.height = dimg.height; const g = c.getContext('2d'); g.drawImage(dimg, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, p = pg.attributes.position, uv = pg.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const u = uv.getX(i), v = uv.getY(i), x = Math.min(c.width - 1, u * c.width | 0), y = Math.min(c.height - 1, (1 - v) * c.height | 0);
      const k = d[(y * c.width + x) * 4] / 255, sky = ss(cl((v - .55) / .08, 0, 1));
      p.setZ(i, k * 11 * (1 - sky));
    }
    p.needsUpdate = true; pg.computeVertexNormals();
  };
  const photoM = new THREE.ShaderMaterial({
    uniforms: { map: { value: photo }, uDim: { value: 0 } },
    vertexShader: `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D map;uniform float uDim;varying vec2 vU;void main(){vec3 c=texture2D(map,vU).rgb;
      c=mix(c,c*vec3(.93,.95,1.),.35);                                  /* a cooler, quieter grade under the ink */
      c*=1.-uDim*.10*smoothstep(.35,.75,vU.y);gl_FragColor=vec4(c,1.);}`
  });
  const dunes = new THREE.Mesh(pg, photoM); dunes.position.set(0, PH * .06, -ZP); scene.add(dunes);

  /* ---- the 1902 glider: two cambered wings with a droop, struts, the elevator in front, the rudder behind ---- */
  const cloth = new THREE.MeshLambertMaterial({ color: 0xf2ead8, side: THREE.DoubleSide }), wood = new THREE.MeshLambertMaterial({ color: 0x6b5a45 });
  const G = new THREE.Group(), body = new THREE.Group(); body.scale.setScalar(1.25); G.add(body); scene.add(G);
  function wing(span, chord, y) {
    const g = new THREE.PlaneGeometry(span, chord, 24, 4); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, -Math.pow(x / (span / 2), 2) * .07 + (1 - Math.pow(z / (chord / 2), 2)) * .03); }   /* droop + camber */
    g.computeVertexNormals(); const m = new THREE.Mesh(g, cloth); m.position.y = y; body.add(m);
    for (let k = -8; k <= 8; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.012, .012, chord), wood); r.position.set(k * span / 17, y - Math.pow(k / 8.5, 2) * .07 + .02, 0); body.add(r); }   /* ribs */
  }
  wing(3.2, .5, .5); wing(3.2, .5, 0);
  for (let k = -3; k <= 3; k++) for (const z of [-.2, .2]) { const s = new THREE.Mesh(new THREE.BoxGeometry(.014, .5, .014), wood); s.position.set(k * .5, .25 - Math.pow(k / 3.4, 2) * .07, z); body.add(s); }
  const elev = new THREE.Mesh(new THREE.PlaneGeometry(.9, .26).rotateX(-Math.PI / 2), cloth); elev.position.set(0, .25, -.95); body.add(elev);
  for (const x of [-.2, .2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.012, .012, .75), wood); b.position.set(x, .25, -.6); body.add(b); }
  const rud = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32).rotateY(Math.PI / 2), cloth); rud.position.set(0, .25, 1.05); body.add(rud);
  for (const y of [.12, .38]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.012, .012, .8), wood); b.position.set(0, y, .68); body.add(b); }
  /* its shadow on the sand */
  const sh = document.createElement('canvas'); sh.width = sh.height = 128; { const g = sh.getContext('2d'), r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(60,50,40,.45)'); r.addColorStop(1, 'rgba(60,50,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  scene.add(shadow);
  scene.add(new THREE.HemisphereLight(0xeef2f6, 0xb8a888, .85)); const sun = new THREE.DirectionalLight(0xffffff, .55); sun.position.set(-3, 6, 4); scene.add(sun);

  /* ---- the flight ---- */
  const GY = -3.2, START = new THREE.Vector3(-3.6, GY + .02, -10.5), DIR = new THREE.Vector3(.6, 0, -.8).normalize();
  const F = { state: 'rest', t: 0, charge: 0, p: START.clone(), v: 0, vy: 0, dist: 0, roll: 0, pitch: 0, land: null };
  let noise = 0;
  function gust(t) { return Math.sin(t * 1.7 + noise) * .5 + Math.sin(t * 3.1 + noise * 2) * .3 + Math.sin(t * .6) * .4; }
  function step(dt, T) {
    if (F.state === 'charge') F.charge = Math.min(1, F.charge + dt / 1.6);
    if (F.state === 'fly') {
      F.t += dt; const g = gust(F.t);
      F.v *= Math.exp(-dt / 14);
      F.vy += ((F.v - 4.2) * .22 - .45 + g * .35 - F.vy) * dt * 1.6;   /* lift from speed, a steady sink, the gusts */
      F.p.addScaledVector(DIR, F.v * dt); F.p.y += F.vy * dt; F.dist += F.v * dt;
      F.p.x += g * .12 * dt;
      F.roll += (g * .22 - F.roll) * dt * 2; F.pitch += (cl(F.vy * .18, -.25, .3) - F.pitch) * dt * 3;
      if (F.p.y <= GY + .02 && F.t > .4) { F.p.y = GY + .02; F.state = 'landed'; F.t2 = 0; const rec = { seconds: F.t, feet: F.dist * 3 * 3.281 }; F.land && F.land(rec); }
    }
    if (F.state === 'landed') { F.t2 += dt; F.roll *= Math.exp(-dt * 4); F.pitch += (-.04 - F.pitch) * dt * 4; }
    if (F.state === 'rest' || F.state === 'charge') { F.roll = Math.sin(T * 1.3) * .015; F.pitch = -.04 + F.charge * .12; F.p.copy(START); F.p.y += Math.sin(T * 2.1) * .004 * (1 + F.charge * 6); }
    G.position.copy(F.p); G.rotation.set(0, 0, 0); G.lookAt(F.p.x + DIR.x, F.p.y, F.p.z + DIR.z); G.rotateY(Math.PI); G.rotateX(F.pitch); G.rotateZ(F.roll);
    shadow.position.set(F.p.x + .3, GY + .005, F.p.z + .2); const h = F.p.y - GY; shadow.material.opacity = cl(1 - h / 3, .15, 1); shadow.scale.setScalar(1 + h * .25);
  }

  let Wd = 16, Ht = 9;
  function size(w, h) { Wd = w; Ht = h; R.setSize(w, h, false); cam.aspect = w / h; const a = Math.max(1, (16 / 9) / cam.aspect); cam.fov = 2 * Math.atan(Math.tan(23 * Math.PI / 180) * a) * 180 / Math.PI; cam.updateProjectionMatrix(); }
  let last = 0; const look = new THREE.Vector3();
  function draw(P, sp, bank, px, py, T) {
    const dt = Math.min(.05, T - (last || T)); last = T;
    const a = ss(cl((P - 2) / 1, 0, 1));   /* come down to the dunes from P 2 to 3 */
    cam.position.set(px * .5, (1 - a) * 9 + py * .25, (1 - a) * 6);
    step(dt, T);
    look.set(px * .8, (1 - a) * 3 - .6, -20);
    if (F.state === 'fly' || F.state === 'landed') look.lerp(new THREE.Vector3(F.p.x * .4, F.p.y * .3, F.p.z), .25);   /* the eye follows the glider a little */
    cam.lookAt(look);
    photoM.uniforms.uDim.value = a;
    G.visible = shadow.visible = a > .6;
    R.render(scene, cam);
    return { bloom: 0, calm: 1, mist: 0, reveal: 0 };
  }
  return {
    size, draw, launched, onCloth: () => false, refresh() { },
    get state() { return F.state },
    get charge() { return F.charge },
    hold(down) {
      if (down && (F.state === 'rest' || F.state === 'landed')) { F.state = 'charge'; F.charge = 0; F.p.copy(START); F.dist = 0; }
      else if (!down && F.state === 'charge') { const c = Math.max(.15, F.charge); F.state = 'fly'; F.t = 0; F.v = 3.4 + c * 4.6; F.vy = 1 + c * 1.8; noise = Math.random() * 10; }
    },
    onLand(fn) { F.land = fn }
  };
};
