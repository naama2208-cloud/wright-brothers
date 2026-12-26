// The glider from the reference films: cream muslin biplane, raking ash struts, king post, wire bracing, oval tail, prone pilot.
// Every part shares one wing-warp deformation in the vertex shader, driven by the pilot's controls.
import * as THREE from '../vendor/three.module.min.js';
import { patch } from './land.js';

const HALF = 4.3, CH = .92, GAP = 1.5;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function geoFrom(P, I, U, extra) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setAttribute('aX', new THREE.Float32BufferAttribute(extra, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
function merge(list) {
  let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const names = Object.keys(list[0].attributes), out = new THREE.BufferGeometry();
  for (const n of names) { const s = list[0].attributes[n].itemSize, a = new Float32Array(nv * s); let o = 0; for (const g of list) { a.set(g.attributes[n].array, o); o += g.attributes[n].array.length; } out.setAttribute(n, new THREE.BufferAttribute(a, s)); }
  const I = new Uint32Array(ni); let o = 0, b = 0; for (const g of list) { const x = g.index.array; for (let i = 0; i < x.length; i++) I[o++] = x[i] + b; b += g.attributes.position.count; } out.setIndex(new THREE.BufferAttribute(I, 1)); return out;
}

// height of a wing surface at x, chord fraction t (0 = leading edge)
const droop = x => -.045 * (x / HALF) ** 2;
const camber = t => .085 * (Math.pow(t, .55) * (1 - t) * 1.9);
function wing(y0) {
  const ribs = 27, per = 8, nx = ribs * per, nz = 22, P = [], I = [], U = [], X = [];
  for (let side = 0; side < 2; side++) {
    const base = P.length / 3;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const u = i / nx, t = Math.pow(j / nz, 1.35); const x = (u * 2 - 1) * HALF, rib = u * ribs;
      const ax = Math.abs(x), tip = Math.max(0, (ax - (HALF - .62)) / .62);
      const f = Math.abs(((rib % 1) + 1) % 1 - .5) * 2; // 1 at rib, 0 between
      const te = CH - .035 * (1 - f * f) * (1 - tip) - .52 * Math.pow(tip, 2.6), le = -CH + .10 * Math.pow(tip, 2.2);
      const z = le + (te - le) * t; const sag = .010 * (1 - f * f) * Math.sin(Math.PI * t);
      const thick = .019 * Math.pow(1 - t, .7) * (t < .02 ? t / .02 : 1) + .0025;
      P.push(x, y0 + droop(x) + camber(t) - (side ? thick : -thick) - sag, z); U.push(x, z); X.push(rib, t);
    }
    const w = nz + 1;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = base + i * w + j, b = a + w; side ? I.push(a, b, a + 1, b, b + 1, a + 1) : I.push(a, a + 1, b, b, a + 1, b + 1); }
  }
  return geoFrom(P, I, U, X);
}
function leaf(cx, cy, cz, outline, vertical) { // flat fabric surface from an outline r(angle)
  const P = [], I = [], U = [], X = [], n = 72, m = 12;
  for (let s = 0; s < 2; s++) {
    const base = P.length / 3;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const a = i / n * 6.28318, [ox, oy] = outline(a), r = j / m, e = (s ? -1 : 1) * .012 * (1 - r * r * .8);
      const p = ox * r, q = oy * r; vertical ? P.push(cx + e, cy + q, cz + p) : P.push(cx + q, cy + e, cz + p); U.push(p, q); X.push(i / n * 10 + .5, .1 + r * .8);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = base + i * (m + 1) + j, b = a + m + 1; (s ^ (vertical ? 1 : 0)) ? I.push(a, b, a + 1, b, b + 1, a + 1) : I.push(a, a + 1, b, b, a + 1, b + 1); }
  }
  return geoFrom(P, I, U, X);
}
function rod(a, b, r, k = 1, seg = 10, taper = 0) { // k flattens it into a streamlined strut
  const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.x) > .9 ? V(0, 0, 1) : V(1, 0, 0); const w = side.clone().sub(d.clone().multiplyScalar(side.dot(d))).normalize(), f = d.clone().cross(w);
  const P = [], I = [], U = [], X = [], n = Math.max(1, Math.round(L / .5)), rnd = Math.random;
  const id = (a.x * 7.1 + a.z * 3.3 + b.x * 5.7 + b.y) % 10;
  for (let i = 0; i <= n; i++) { const t = i / n, R = r * (1 - taper * Math.pow(Math.abs(t * 2 - 1), 3)); for (let j = 0; j <= seg; j++) { const q = j / seg * 6.28318, c = Math.cos(q) * R * k, s = Math.sin(q) * R; P.push(a.x + d.x * L * t + w.x * c + f.x * s, a.y + d.y * L * t + w.y * c + f.y * s, a.z + d.z * L * t + w.z * c + f.z * s); U.push(t * L + id, j / seg); X.push(t, id); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const p = i * (seg + 1) + j, q = p + seg + 1; I.push(p, p + 1, q, q, p + 1, q + 1); }
  for (const e of [0, 1]) { const o = P.length / 3, c = e ? b : a; P.push(c.x, c.y, c.z); U.push(0, 0); X.push(0, id); const s = e * n * (seg + 1); for (let j = 0; j < seg; j++) e ? I.push(o, s + j, s + j + 1) : I.push(o, s + j + 1, s + j); }
  return geoFrom(P, I, U, X);
}
function path(pts, r, k) { const g = []; for (let i = 0; i < pts.length - 1; i++) g.push(rod(pts[i], pts[i + 1], r, k)); return g; }

// ---- pilot: signed distance body -> surface nets
const L3 = Math.hypot;
function cap(p, a, b, ra, rb) { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2]; const h = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))); return L3(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h); }
function ell(p, c, r) { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2]; const k = L3(x, y, z), m = Math.min(...r); return (k - 1) * m * (k > 1 ? 1 : 1); }
const sm = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const JK = [.026, .027, .031], TR = [.047, .048, .052], SH = [.012, .010, .009], SK = [.50, .31, .225], CP = [.018, .019, .022], SHIRT = [.55, .53, .48], HR = [.05, .032, .02];
function body(p) {
  const q = [Math.abs(p[0]), p[1], p[2]], wr = .0035 * Math.sin(p[2] * 58 + Math.sin(p[0] * 31) * 2.2) * Math.sin(p[0] * 23 + p[1] * 37);
  let j = cap(q, [.075, .235, -.52], [.055, .185, -.02], .125, .118); j = sm(j, ell(p, [0, .25, -.50], [.225, .125, .15]), .08);
  j = sm(j, ell(p, [0, .285, -.28], [.17, .10, .26]), .1);
  j = sm(j, cap(q, [.20, .25, -.56], [.315, .105, -.70], .068, .054), .06); j = Math.min(sm(j, cap(q, [.315, .105, -.70], [.165, .085, -.93], .054, .041), .03), j) + wr; // sleeves
  j = sm(j, cap(p, [0, .30, -.60], [0, .33, -.68], .075, .068), .03);                       // collar
  let t = ell(p, [0, .185, .10], [.18, .115, .19]); t = sm(t, cap(q, [.085, .165, .14], [.105, .125, .56], .082, .062), .06); t = sm(t, cap(q, [.105, .125, .56], [.115, .12, .97], .060, .056), .03) + wr * .8;
  let s = cap(q, [.115, .115, .99], [.12, .17, 1.10], .047, .042); s = sm(s, ell(q, [.122, .085, 1.115], [.042, .115, .038]), .03);
  let k = ell(p, [0, .42, -.80], [.077, .108, .098]); k = sm(k, cap(p, [0, .33, -.68], [0, .385, -.77], .055, .056), .02); k = sm(k, ell(p, [0, .385, -.885], [.045, .055, .035]), .04); k = sm(k, ell(p, [0, .41, -.908], [.011, .02, .018]), .012); k = Math.min(k, ell(q, [.080, .415, -.79], [.012, .032, .021]));
  k = Math.min(k, ell(q, [.150, .082, -.975], [.040, .036, .062]));                                // hands
  let sh = cap(p, [0, .335, -.70], [0, .325, -.68], .066, .074); sh = Math.min(sh, cap(q, [.178, .086, -.915], [.166, .084, -.94], .038, .036));
  const hr = ell(p, [0, .438, -.768], [.082, .100, .096]);
  let c = ell(p, [0, .505, -.79], [.108, .050, .122]); c = sm(c, ell(p, [0, .488, -.895], [.080, .012, .075]), .015);
  const all = [[j, JK], [t, TR], [s, SH], [k, SK], [sh, SHIRT], [hr, HR], [c, CP]]; let m = all[0]; for (const a of all) if (a[0] < m[0]) m = a; return m;
}
function pilot() {
  const lo = [-.42, .0, -1.08], hi = [.42, .60, 1.22], h = .0135, n = lo.map((l, i) => Math.ceil((hi[i] - l) / h) + 1); const [X, Y, Z] = n;
  const f = new Float32Array(X * Y * Z), at = (i, j, k) => (k * Y + j) * X + i;
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) f[at(i, j, k)] = body([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h])[0];
  const P = [], C = [], N = [], I = [], id = new Int32Array(X * Y * Z).fill(-1);
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let s = 0, x = 0, y = 0, z = 0; const c = []; for (let e = 0; e < 8; e++) c.push(f[at(i + (e & 1), j + (e >> 1 & 1), k + (e >> 2))]);
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) { const u = c[a], v = c[a | b]; if ((u < 0) !== (v < 0)) { const t = u / (u - v); x += (a & 1) + (b === 1 ? t : 0); y += (a >> 1 & 1) + (b === 2 ? t : 0); z += (a >> 2) + (b === 4 ? t : 0); s++; } }
    if (!s) continue; id[at(i, j, k)] = P.length / 3; const p = [lo[0] + (i + x / s) * h, lo[1] + (j + y / s) * h, lo[2] + (k + z / s) * h]; P.push(...p); C.push(...body(p)[1]);
    const e = .006, g = [0, 1, 2].map(a => { const u = [...p], v = [...p]; u[a] += e; v[a] -= e; return body(u)[0] - body(v)[0]; }), l = L3(...g) || 1; N.push(g[0] / l, g[1] / l, g[2] / l);
  }
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const a = f[at(i, j, k)] < 0; const q = (b, o) => { if (a === b) return; const [A, B, Cc, D] = o.map(v => id[at(...v)]); a ? I.push(A, B, Cc, A, Cc, D) : I.push(A, Cc, B, A, D, Cc); };
    q(f[at(i + 1, j, k)] < 0, [[i, j - 1, k - 1], [i, j, k - 1], [i, j, k], [i, j - 1, k]]);
    q(f[at(i, j + 1, k)] < 0, [[i - 1, j, k - 1], [i - 1, j, k], [i, j, k], [i, j, k - 1]]);
    q(f[at(i, j, k + 1)] < 0, [[i - 1, j - 1, k], [i, j - 1, k], [i, j, k], [i - 1, j, k]]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}

const WARP = `uniform float uWarp,uFlex,uTime2;
vec3 warp(vec3 p){float s=p.x/${HALF.toFixed(1)};float k=smoothstep(2.4,1.2,p.z);float a=uWarp*s*abs(s)*.0+uWarp*s*smoothstep(.12,1.,abs(s))*.20*k;
  float tz=clamp(p.z+.45,-.4,1.3);p.y+=a*tz;p.y+=uFlex*s*s*.10*k;return p;}`;

export function createGlider(A) {
  const root = new THREE.Group(), U = { uWarp: { value: 0 }, uFlex: { value: 0 }, uTime2: A.uTime, uCut: { value: 0 } };
  const mark = '#include <tonemapping_fragment>\ngl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);gl_FragColor.a=0.;'; // alpha 0 = excluded from motion blur
  const own = (mat, o) => { const m = patch(mat, A, { ...o, u: { ...U, ...(o.u || {}) }, vdecl: WARP + (o.vdecl || ''), v: { begin_vertex: 'vec3 transformed=warp(position);' + (o.vs || '') } }); const f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.fragmentShader = s.fragmentShader.replace(/#include <tonemapping_fragment>\s*gl_FragColor\.rgb=haze\(gl_FragColor\.rgb,vWP\);/, mark); }; const k = m.customProgramCacheKey; m.customProgramCacheKey = () => 'g' + k(); return m; };
  const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  depthMat.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + WARP).replace('#include <begin_vertex>', 'vec3 transformed=warp(position);'); };

  // muslin
  const cloth = own(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .92, metalness: 0 }), {
    vdecl: 'attribute vec2 aX;varying vec2 vX;varying vec2 vC;varying vec3 vOP;', vs: 'vX=aX;vC=uv;vOP=position;',
    fdecl: 'varying vec2 vX,vC;varying vec3 vOP;float gRib;',
    f: {
      color_fragment: `{float r=abs(fract(vX.x+.5)-.5);float w=fwidth(vX.x);gRib=1.-smoothstep(.035,.06+w,r);
        float st=1.-smoothstep(.0,.012+w,abs(r-.075));
        float spar=max(1.-smoothstep(.02,.035,abs(vX.y-.045)),1.-smoothstep(.018,.03,abs(vX.y-.68)));
        vec3 c=mix(vec3(.60,.49,.32),vec3(.73,.625,.445),texture(uNoise,vC*.21+vOP.y*.3).r*1.4-.2);
        c*=.86+.22*texture(uNoise,vC*vec2(.5,1.6)+.3).g;
        c=mix(c,c*vec3(.70,.60,.46),smoothstep(.58,.80,texture(uNoise,vC*.11+.7).g)*.55);          // tea-coloured stains
        c*=1.-.16*st*(1.-smoothstep(.02,.06,w));c*=1.-.10*gRib;c*=1.-.12*max(spar-gRib,0.);
        c*=1.-.35*smoothstep(.965,1.,vX.y);
        vec2 wv=vC*820.;float wf=1.-smoothstep(.2,1.2,fwidth(wv.x));c*=1.+wf*.10*(sin(wv.x)*sin(wv.y));diffuseColor.rgb=c;}`,
      normal_fragment_maps: `{float e=1.5/1024.;vec2 q=vC*vec2(.55,.16);float a=texture(uNoise,q).r;vec2 g=vec2(texture(uNoise,q+vec2(e,0)).r-a,texture(uNoise,q+vec2(0,e)).r-a);
        float rs=(fract(vX.x+.5)-.5);float bump=-sign(rs)*smoothstep(.10,.05,abs(rs))*smoothstep(.0,.03,abs(rs))*.30;
        vec3 gx=dFdx(vOP),gy=dFdy(vOP);vec3 n=normal;n+=(viewMatrix*vec4(0.,0.,0.,0.)).xyz;
        vec3 vx=normalize(dFdx(-vViewPosition)*dFdy(vC.y)-dFdy(-vViewPosition)*dFdx(vC.y)+1e-7);if(dot(vx,vx)>.5){float sg=sign(dFdx(vC.x)*dFdy(vC.y)-dFdy(vC.x)*dFdx(vC.y));vx*=sg;vec3 vz=cross(vx,normal);normal=normalize(normal+vx*(bump-g.x*5.)+vz*g.y*3.);}}`,
      aomap_fragment: `{float cs=cloudShade(vWP.xz);vec3 Nw=inverseTransformDirection(normal,viewMatrix);
        // light coming through the cloth, ribs and spars stay dark
        float thru=max(dot(-Nw,uSunDir),0.);float lit=1.;
        #if NUM_DIR_LIGHT_SHADOWS>0
        lit=1.;
        #endif
        float spar=max(1.-smoothstep(.03,.05,abs(vX.y-.045)),1.-smoothstep(.025,.04,abs(vX.y-.68)));
        reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;
        float gap=vOP.z<2.?smoothstep(0.,1.4,abs(vOP.y-(Nw.y>0.?1.5:0.)))*.0+1.:1.;
        float inner=(vOP.z<2.5)?((vOP.y<.6)==(Nw.y>0.)?.62:1.):1.;reflectedLight.indirectDiffuse*=inner;
        reflectedLight.directDiffuse+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.25,1.08,.82)*uSunCol*cs*thru*.30*(1.-.72*max(gRib,spar))*(vOP.y<.6&&vOP.z<2.5?.45:1.);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*diffuseColor.rgb*uAmb*.34*(1.-.6*max(gRib,spar))*max(-Nw.y,0.);}`,
    }
  });
  cloth.side = THREE.DoubleSide;
  const wood = own(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .5, metalness: 0 }), {
    vdecl: 'attribute vec2 aX;varying vec2 vX;varying vec2 vC;', vs: 'vX=aX;vC=uv;', fdecl: 'varying vec2 vX,vC;float gG;',
    f: { color_fragment: `{float s=texture(uNoise,vec2(vC.x*.10+vX.y*.13,vC.y*.9+vX.y*.31)).r,f=texture(uNoise,vec2(vC.x*.35,vC.y*5.+vX.y)).g;gG=f;
        vec3 c=mix(vec3(.150,.066,.022),vec3(.400,.205,.078),clamp(s*1.5-.25,0.,1.));c*=.72+.55*f;c=mix(c,c*.45,smoothstep(.06,0.,min(vX.x,1.-vX.x))*.6);diffuseColor.rgb=c;}`,
      roughnessmap_fragment: 'float roughnessFactor=mix(.36,.62,gG);',
      aomap_fragment: '{float cs=cloudShade(vWP.xz);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;}' }
  });
  const metal = own(new THREE.MeshStandardMaterial({ color: 0x1b1a19, roughness: .42, metalness: .75 }), { vdecl: 'attribute vec2 aX;' });
  const cloak = own(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95, vertexColors: true }), {
    vdecl: 'varying vec3 vOP;', vs: 'vOP=position;', fdecl: 'varying vec3 vOP;uniform float uCut;',
    f: {
      normal_fragment_maps: `{float sk=step(.2,vColor.r);vec3 q=vOP;float e=.004;
        #define FL(a) (texture(uNoise,(a).xz*.75+(a).y*.4).r+.5*texture(uNoise,(a).zy*1.9).g)
        float b=FL(q);vec3 g=vec3(FL(q+vec3(e,0,0))-b,FL(q+vec3(0,e,0))-b,FL(q+vec3(0,0,e))-b)/e*.032*(1.-sk);
        normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz);}`,
      color_fragment: `if(uCut>.5&&vOP.y>.20)discard;diffuseColor.rgb*=vColor;{float n=texture(uNoise,vOP.xz*2.3+vOP.y).r;diffuseColor.rgb*=.75+.5*n;}`,
      aomap_fragment: `{float cs=cloudShade(vWP.xz);vec3 Nw=inverseTransformDirection(normal,viewMatrix);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;
        float ao=mix(.35,1.,smoothstep(.02,.30,vOP.y))*(.6+.4*max(Nw.y,0.));reflectedLight.indirectDiffuse*=ao;
        float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),4.);reflectedLight.indirectDiffuse+=uAmb*rim*.045*ao;}`
    }
  });
  for (const m of [cloth, cloak]) { const f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.uniforms.uAmb = A.uAmb; s.fragmentShader = s.fragmentShader.replace('varying vec3 vWP;', 'varying vec3 vWP;uniform vec3 uAmb;'); }; }

  // --- fabric
  const fin = a => { const s = Math.sin(a), c = Math.cos(a); return [c * .43 * (1 - .20 * s) + .02, s * .90 * (s > 0 ? 1.05 : .92)]; };
  const stab = a => { const s = Math.sin(a), c = Math.cos(a); return [c * .30, s * .98]; };
  const TZ = 4.15, TY = .62;
  const fabric = merge([wing(0), wing(GAP), leaf(0, TY, TZ, fin, true), leaf(0, TY + .02, TZ + .05, stab, false)]);
  // --- wood
  const lo = (x, z) => V(x, droop(x) + camber((z + CH) / (2 * CH)), z), up = (x, z) => V(x, GAP + droop(x) + camber((z + CH) / (2 * CH)), z);
  const F = -.78, B = .50, W = [], S = (a, b, r = .024, k = .55) => W.push(rod(a, b, r, k, 12, .25));
  const FX = [.72, 2.25, 3.92];
  for (const s of [-1, 1]) { for (const x of FX) { S(lo(s * x, F), up(s * (x + (x > 3 ? .12 : 0)), F - .10)); S(lo(s * x, B), up(s * (x + (x > 3 ? .12 : 0)), B + .05)); }
    S(lo(s * .34, F + .02), up(s * .98, B - .15), .026); S(V(s * .16, .05, -1.02), up(s * .30, F + .05), .027); }
  const K = V(0, 2.62, -.34); S(up(0, F + .12), K, .032, .8);
  W.push(...path([V(0, -.05, -1.62), V(0, -.045, 1), V(0, -.02, TZ + .42)], .043, .8));              // boom
  S(V(0, -.02, TZ + .02), V(0, TY + .93, TZ - .02), .024); S(V(0, TY + .03, TZ + .05), V(.96, TY + .03, TZ + .06), .014); S(V(0, TY + .03, TZ + .05), V(-.96, TY + .03, TZ + .06), .014);
  for (const s of [-1, 1]) { // landing skids
    W.push(...path([V(s * .42, -.12, -1.72), V(s * .43, -.30, -1.56), V(s * .43, -.385, -1.30), V(s * .43, -.40, -.8), V(s * .43, -.40, .75), V(s * .43, -.37, 1.05)], .022, 1));
    S(V(s * .43, -.39, -.95), lo(s * .43, F), .017); S(V(s * .43, -.39, .35), lo(s * .43, B), .017); S(V(s * .43, -.39, -.95), V(s * .10, -.04, -1.25), .015);
  }
  W.push(rod(V(-.43, -.385, -1.2), V(.43, -.385, -1.2), .016), rod(V(-.43, -.385, .4), V(.43, -.385, .4), .016));
  for (const z of [F, B]) for (const y of [0, GAP]) { const f = y ? up : lo; for (let i = -9; i < 9; i++) { const a = f(i / 9 * 4.1, z), b = f((i + 1) / 9 * 4.1, z); a.y -= .022; b.y -= .022; W.push(rod(a, b, .017, 1, 6)); } }
  W.push(rod(V(-.24, .075, -1.0), V(.24, .075, -1.0), .018));                                        // hand bar
  // --- wire & fittings
  const M = [], w = (a, b, r = .0032) => M.push(rod(a, b, r, 1, 4));
  const xs = [-3.92, -2.25, -.72, .72, 2.25, 3.92];
  for (const z of [F, B]) for (let i = 0; i < 5; i++) { if (i === 2 && z === F) continue; w(lo(xs[i], z), up(xs[i + 1], z)); w(up(xs[i], z), lo(xs[i + 1], z)); }
  for (const x of xs) { w(lo(x, F), up(x, B)); w(up(x, F), lo(x, B)); }
  for (const s of [-1, 1]) { for (const x of [2.25, 3.92]) { w(K, up(s * x, F)); w(K, up(s * x, B)); } w(K, up(s * .9, B)); w(up(s * .72, B), V(s * .03, TY + .1, TZ - .3)); w(lo(s * .72, B), V(s * .03, TY, TZ - .3)); w(lo(s * 2.25, B), V(s * .9, TY + .03, TZ + .05)); w(V(s * .9, TY + .03, TZ + .05), V(0, TY + .85, TZ)); w(V(s * .9, TY + .03, TZ + .05), V(0, -.02, TZ + .1)); }
  w(K, V(0, TY + .1, TZ - .35)); for (const s of [-1, 1]) w(K, V(s * .43, -.29, -1.56));
  for (const x of xs) for (const z of [F, B]) for (const f of [lo, up]) { const p = f(x, z), d = f === lo ? 1 : -1; M.push(rod(V(p.x, p.y + d * .02, p.z), V(p.x, p.y + d * .075, p.z), .031, .7, 8)); }
  M.push(rod(V(0, 2.55, -.345), V(0, 2.65, -.34), .04, 1, 10));
  // warping gear by the pilot's hands
  M.push(rod(V(-.13, .02, -1.10), V(.13, .02, -1.10), .05, 1, 14), rod(V(-.16, .02, -1.10), V(-.13, .02, -1.10), .075, 1, 18), rod(V(.13, .02, -1.10), V(.16, .02, -1.10), .075, 1, 18), rod(V(-.2, .1, -1.12), V(.2, .1, -1.12), .012, 1, 8), rod(V(.2, .02, -1.02), V(.2, .15, -1.13), .014, 1, 8), rod(V(-.2, .02, -1.02), V(-.2, .15, -1.13), .014, 1, 8));

  const mk = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; x.customDepthMaterial = depthMat; x.frustumCulled = false; return x; };
  const wood_ = mk(merge(W), wood), fab = mk(fabric, cloth), met = mk(merge(M), metal), man = mk(pilot(), cloak);
  const rider = new THREE.Group(); rider.add(man); man.position.y = .055; man.customDepthMaterial = undefined;
  root.add(fab, wood_, met, rider);
  return { root, rider, man, cut: U.uCut, set(warp, flex, shift) { U.uWarp.value = warp; U.uFlex.value = flex; rider.position.x = shift * .10; rider.rotation.y = -shift * .07; } };
}
