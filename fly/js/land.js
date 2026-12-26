// Barrier island, foredunes, Kill Devil Hill, sandbars. One height map feeds the picture and the physics.
import * as THREE from '../vendor/three.module.min.js';
import { NOISE, ATMO } from './glsl.js';
import { pass, draw, rt } from './gpu.js';

export const WORLD = 8192, HALF = WORLD / 2, RES = 2048;

const HEIGHT = /* glsl */`
float isl(vec2 p,vec2 c,float r,vec2 st){vec2 q=(p-c)*st;float a=fbm2(p*.0042+c*.01,4)-.47;return r*(1.+1.5*a)-length(q);}
vec3 land(vec2 p){ // height, distance inland, hill mask
  float w=(fbm2(vec2(p.x*.0021,3.7),4)-.47)*150.+(n2(p*.013)-.5)*14.;
  float a=p.y+235.+w;
  float d=min(a,1500.-p.y-(fbm2(p*.0016+9.,4)-.5)*700.);
  d=min(d,(3650.-abs(p.x))*.8);
  float L=-1e4;
  L=max(L,isl(p,vec2(-560.,-1010.),215.,vec2(.62,1.25)));
  L=max(L,isl(p,vec2(640.,-900.),260.,vec2(.70,1.15)));
  L=max(L,isl(p,vec2(95.,-1560.),150.,vec2(.75,1.3)));
  L=max(L,isl(p,vec2(-1700.,-1750.),380.,vec2(.6,1.3)));
  L=max(L,isl(p,vec2(1850.,-2050.),420.,vec2(.5,1.4)));
  float hi=smoothstep(-60.,60.,L-d)*step(d,L);
  d=max(d,L);
  float h;
  if(d<0.) h=max(d*.034,-14.)+.35*sin(clamp(d,-90.,0.)*.105)*smoothstep(-90.,-30.,d)*smoothstep(0.,-20.,d);
  else h=2.1*(1.-exp(-d*.022));
  float in1=smoothstep(38.,85.,d);
  float fore=exp(-pow((d-105.)/38.,2.))*(2.2+6.5*smoothstep(.30,.68,fbm2(p*vec2(.013,.013)+21.,3)));
  vec2 q=p+vec2(18.,11.)*fbm2(p*.02,3);
  float r=1.-abs(fbm2(q*vec2(.0105,.0135)+3.1,4)*2.-1.);
  float roll=pow(clamp(r,0.,1.),2.4)*8.5+fbm2(p*.028,4)*2.6;
  float back=mix(1.,.45,smoothstep(400.,900.,d));
  h+=in1*(fore+roll*smoothstep(60.,190.,d)*back);
  h+=hi*smoothstep(25.,150.,d)*(4.+13.*fbm2(p*.011+5.,4));
  // Kill Devil Hill: long windward ramp, steeper lee
  vec2 k=p-vec2(0.,14.);k+=(vec2(fbm2(p*.012,3),fbm2(p*.012+7.,3))-.45)*34.;
  float e=length(k*vec2(.78,k.y<0.?.80:1.22));float hill=exp(-pow(e/88.,2.1));
  h=mix(h,h*.35,hill)+hill*25.;
  return vec3(h,d,hill);}
`;

export const VEG = /* glsl */`
float vegFine(vec2 p,float v){return smoothstep(.46,.62,v+(texture(uNoise,p*.031).g-.5)*.75+(texture(uNoise,p*.11).r-.5)*.35);}
`;

export function createLandMaps(renderer) {
  const o = 'out vec4 o;' + NOISE + HEIGHT + `vec2 P(){return (vUv-.5)*${WORLD}.;}`;
  const H = rt(RES, RES), N = rt(RES, RES, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4 });
  draw(renderer, pass(o + `void main(){vec3 l=land(P());o=vec4(l.x,l.y,l.z,1.);}`, {}), H);
  draw(renderer, pass(o + `uniform sampler2D uH;float g(vec2 d){return textureLod(uH,vUv+d/${RES}.,0.).x;}
    void main(){vec2 p=P();float c=g(vec2(0));float sx=(g(vec2(1,0))-g(vec2(-1,0)))/8.,sz=(g(vec2(0,1))-g(vec2(0,-1)))/8.;
    float lap=0.;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a));lap+=(g(d*2.5)-c)*.6+(g(d*7.)-c)*.35;}
    float ao=clamp(1.-lap*.045,.35,1.12);
    vec3 l=textureLod(uH,vUv,0.).xyz;float sl=length(vec2(sx,sz));
    float v=smoothstep(48.,95.,l.y)*(.30+.78*smoothstep(.34,.62,fbm2(p*.0125+31.,4))+.16*smoothstep(260.,700.,l.y));
    v+=.30*exp(-pow((l.y-112.)/34.,2.));
    v*=1.-.75*smoothstep(.25,.85,l.z);v*=1.-smoothstep(.42,.75,sl);v*=smoothstep(1.3,2.4,l.x);
    o=vec4(-sx,-sz,ao,clamp(v,0.,1.));}`, { uH: { value: H.texture } }), N);

  const buf = new Uint16Array(RES * RES * 4); renderer.readRenderTargetPixels(H, 0, 0, RES, RES, buf);
  const h = new Float32Array(RES * RES), veg = null; const dec = THREE.DataUtils.fromHalfFloat;
  for (let i = 0; i < h.length; i++) h[i] = dec(buf[i * 4]);
  function heightAt(x, z) {
    let u = (x / WORLD + .5) * RES - .5, v = (z / WORLD + .5) * RES - .5;
    u = Math.min(Math.max(u, 0), RES - 1.001); v = Math.min(Math.max(v, 0), RES - 1.001);
    const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * RES + i;
    return (h[k] * (1 - f) + h[k + 1] * f) * (1 - g) + (h[k + RES] * (1 - f) + h[k + RES + 1] * f) * g;
  }
  function normalAt(x, z, out) { const e = 3; return out.set(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)).normalize(); }
  return { H: H.texture, N: N.texture, heightAt, normalAt, h };
}

// Tileable detail: r,g clouds of noise · b wind ripples height · a grain
export function createNoise(renderer) {
  const S = 1024, t = rt(S, S, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 8 });
  draw(renderer, pass(`out vec4 o;${NOISE}
    float pn(vec2 p,int per,int s){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
      #define H(a,b) h21(ivec2((i.x+a)%per+s,(i.y+b)%per+s*3))
      return mix(mix(H(0,0),H(1,0),f.x),mix(H(0,1),H(1,1),f.x),f.y);}
    float pf(vec2 u,int b,int o,int s){float a=.5,r=0.;int p=b;for(int i=0;i<o;i++){r+=a*pn(u*float(p),p,s+i*31);p*=2;a*=.5;}return r/(1.-pow(.5,float(o)));}
    void main(){vec2 u=vUv;float a=pf(u,5,7,3),b=pf(u,7,7,211);
      float w1=pf(u,3,4,57),w2=pf(u,9,3,91);
      float ph=(u.y*26.+(w1-.5)*3.6+(w2-.5)*1.5);float s=fract(ph);
      float rp=s<.68?smoothstep(0.,.68,s):1.-smoothstep(.68,1.,s);           // asymmetric wind ripple
      rp*=.55+.9*smoothstep(.3,.65,pf(u,4,4,133));
      o=vec4(a,b,rp,h21(ivec2(gl_FragCoord.xy)));}`, {}), t);
  return t.texture;
}

const FOGPATCH = '#include <tonemapping_fragment>\ngl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);';
// Adds world position + haze to a standard three material, and lets callers replace chunks.
export function patch(mat, A, { vdecl = '', v = {}, fdecl = '', f = {}, u = {} } = {}) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, A, u);
    let vs = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + vdecl)
      .replace('#include <project_vertex>', `#include <project_vertex>
        {vec4 q=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;
        #endif
        vWP=(modelMatrix*q).xyz;}`);
    let fs = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + ATMO + fdecl).replace('#include <tonemapping_fragment>', FOGPATCH);
    for (const k in v) vs = vs.replace(`#include <${k}>`, v[k]);
    for (const k in f) fs = fs.replace(`#include <${k}>`, f[k]);
    s.vertexShader = vs; s.fragmentShader = fs;
  };
  mat.customProgramCacheKey = () => vdecl + fdecl + Object.values(v).join('') + Object.values(f).join('');
  return mat;
}

function tileGeo(n) { // unit tile with a skirt
  const pos = [], idx = [], m = n + 3;
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const sk = i === 0 || j === 0 || i === m - 1 || j === m - 1;
    pos.push(Math.min(Math.max(i - 1, 0), n) / n, sk ? -1 : 0, Math.min(Math.max(j - 1, 0), n) / n);
  }
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) { const a = j * m + i; idx.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx); return g;
}

export function createTerrain(maps, A) {
  const T = 128, tiles = [];
  for (let z = -HALF; z < HALF; z += T) for (let x = -HALF; x < HALF; x += T) {
    let mx = -99, mn = 99;
    for (let j = 0; j <= 8; j++) for (let i = 0; i <= 8; i++) { const h = maps.heightAt(x + i * T / 8, z + j * T / 8); mx = Math.max(mx, h); mn = Math.min(mn, h); }
    if (mx > -6) tiles.push({ x, z, box: new THREE.Box3(new THREE.Vector3(x, mn - 2, z), new THREE.Vector3(x + T, mx + 2, z + T)) });
  }
  const mat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 }), A, {
    u: { uH: { value: maps.H }, uN: { value: maps.N } },
    vdecl: 'uniform sampler2D uH;',
    v: { begin_vertex: `vec3 transformed=position;{vec4 w=instanceMatrix*vec4(position.x,0.,position.z,1.);float h=textureLod(uH,w.xz/${WORLD}.+.5,0.).x;h=h<0.?h*2.2-.05:h;transformed.y=h+(position.y<0.?-5.:0.);}` },
    fdecl: `uniform sampler2D uH,uN;${VEG}
      float rip(vec2 p){return texture(uNoise,p/3.4).b;} vec4 gN;vec3 gW;float gAO,gR,gWet,gVeg;`,
    f: {
      color_fragment: `{
        vec2 p=vWP.xz;vec2 muv=p/${WORLD}.+.5;gN=texture(uN,muv);vec2 hd=texture(uH,muv).xy;float D=length(vWP-uEye);
        vec2 q=mat2(.82,.57,-.57,.82)*p;                                    // wind comes in off the water
        float veg=vegFine(p,gN.a);gVeg=veg;
        float wetLine=1.05+.25*sin(p.x*.05)+.5*(texture(uNoise,p*.006).r-.5);
        float wet=(1.-smoothstep(.05,wetLine,vWP.y))*smoothstep(46.,30.,hd.y);gWet=wet;
        float nearF=1.-smoothstep(25.,120.,D);
        float e=.03;float r0=rip(q),rx=rip(q+vec2(e,0)),rz=rip(q+vec2(0,e));
        vec2 rg=vec2(rx-r0,rz-r0)/e*.0072*(.35+.9*smoothstep(.35,.65,texture(uNoise,p*.013).g))*(1.-wet)*(1.-veg*.8);
        vec4 m1=texture(uNoise,p*.047),m2=texture(uNoise,p*.0083),m3=texture(uNoise,p*.6);
        vec2 e2=vec2(1./1024.,0.);
        vec2 lump=vec2(texture(uNoise,p*.09+e2.xy*3.).r-texture(uNoise,p*.09).r,texture(uNoise,p*.09+e2.yx*3.).r-texture(uNoise,p*.09).r)*5.5*(1.-wet*.9);
        vec2 grain=vec2(m3.a-.5,texture(uNoise,p*.6+.37).a-.5)*.22*(1.-smoothstep(4.,26.,D));
        vec2 s=gN.xy-mat2(.82,-.57,.57,.82)*rg-lump*.6+grain;
        gW=normalize(vec3(s.x,1.,s.y));
        vec3 sand=mix(vec3(.50,.435,.335),vec3(.64,.575,.465),smoothstep(.3,.7,m2.r*.6+m1.g*.4));
        sand*=.90+.20*m3.r;sand*=.93+.10*r0;
        sand=mix(sand,sand*vec3(.80,.77,.75),smoothstep(.55,.72,m1.r)*.5);    // darker heavy-mineral streaks
        float shell=smoothstep(.986,.995,texture(uNoise,p*.23).a)*smoothstep(2.6,1.2,vWP.y)*(1.-smoothstep(10.,40.,D));
        sand=mix(sand,vec3(.72,.68,.6),shell*.6);
        vec3 wetC=sand*vec3(.36,.345,.335);
        vec3 col=mix(sand,wetC,smoothstep(0.,.75,wet));
        vec3 gA=mix(vec3(.072,.086,.036),vec3(.165,.168,.084),smoothstep(.35,.65,m1.r));
        gA=mix(gA,vec3(.09,.10,.055),smoothstep(.55,.75,texture(uNoise,p*.0021).g));
        float far=smoothstep(60.,260.,D);
        col=mix(col,mix(sand*.42,gA,mix(.62,.92,far)),veg*mix(.72,.90,far));
        // wind-driven sand skimming the surface
        vec2 wd=vec2(.57,.82);vec2 sp=vec2(dot(p,vec2(-wd.y,wd.x))*.10,dot(p,wd)*.018-uTime*.16);
        float sm=smoothstep(.52,.80,texture(uNoise,sp).r*.6+texture(uNoise,sp*2.7+uTime*.02).g*.4)*(1.-wet)*(1.-veg);
        col=mix(col,vec3(.70,.64,.54),sm*.5);
        gAO=gN.b*mix(1.,.62,veg*(1.-far))*(.93+.07*r0);
        gR=mix(mix(.96,.88,sm),.16+.35*(1.-smoothstep(.35,1.,wet)),smoothstep(.15,.8,wet));
        diffuseColor.rgb=col;}`,
      roughnessmap_fragment: 'float roughnessFactor=gR;',
      normal_fragment_maps: 'normal=normalize((viewMatrix*vec4(mix(gW,normalize(vec3(gN.x,1.,gN.y)+vec3(0,2.5,0)),smoothstep(.55,1.,gWet)*.8),0.)).xyz);',
      aomap_fragment: `reflectedLight.indirectDiffuse*=gAO*gAO;reflectedLight.indirectSpecular*=mix(.35,1.,gWet)*gAO;
        {float cs=cloudShade(vWP.xz)*mix(.6,1.,gAO);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;}`,
    }
  });
  const lods = [64, 24, 6].map(n => { const m = new THREE.InstancedMesh(tileGeo(n), mat, tiles.length); m.frustumCulled = false; m.receiveShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; });
  const group = new THREE.Group(); group.add(...lods);
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), mt = new THREE.Matrix4();
  function update(cam) {
    pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pm);
    const n = [0, 0, 0];
    for (const t of tiles) {
      if (!fr.intersectsBox(t.box)) continue;
      const d = t.box.distanceToPoint(cam.position), k = d < 110 ? 0 : d < 620 ? 1 : 2;
      mt.makeScale(T, 1, T).setPosition(t.x, 0, t.z); lods[k].setMatrixAt(n[k]++, mt);
    }
    lods.forEach((l, k) => { l.count = n[k]; l.visible = n[k] > 0; l.instanceMatrix.needsUpdate = true; });
  }
  return { group, update };
}

// Beach grass. Tufts are drawn once into an alpha-masked atlas (marram blades, a few sea oats) and planted as leaning cards;
// real blades are mixed in near the camera. Placement follows the same vegetation map as the ground colour.
function grassAtlas(renderer) {
  const S = 512, n = 4, mk = () => { const c = document.createElement('canvas'); c.width = S * n; c.height = S; return c.getContext('2d', { willReadFrequently: true }); };
  const col = mk(), msk = mk(); let s = 11; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  col.fillStyle = 'rgb(110,110,60)'; col.fillRect(0, 0, S * n, S); msk.fillStyle = '#000'; msk.fillRect(0, 0, S * n, S);
  // r = brightness, g = how dry, b = height along the blade
  for (let v = 0; v < n; v++) {
    const X = v * S, blades = 92 + v * 14, clip = c => { c.save(); c.beginPath(); c.rect(X + 5, 0, S - 10, S); c.clip(); }; clip(col); clip(msk);
    for (let i = 0; i < blades; i++) {
      const o = i / blades, bx = S * (.5 + (R() + R() + R() - 1.5) * .26), spread = (bx / S - .5) * 1.5 + (R() - .5) * .62, h = S * (.40 + .54 * Math.pow(R(), .8)) * (1 - Math.abs(spread) * .32), droop = Math.pow(R(), 2.2) * .5;
      const tx = bx + spread * S * .52, ty = S - h * (1 - droop * .45), cx = bx + spread * S * .13, cy = S - h * 1.02, w = 2.2 + R() * 2.4, light = 70 + 130 * o * (.55 + .45 * R()), dry = Math.pow(R(), .95) * 255, N = 16;
      let px = bx, py = S + 2;
      for (let k = 1; k <= N; k++) {
        const t = k / N, x = (1 - t) * (1 - t) * bx + 2 * t * (1 - t) * cx + t * t * tx, y = (1 - t) * (1 - t) * (S + 2) + 2 * t * (1 - t) * cy + t * t * ty, ww = w * (1 - Math.pow(t, 2.4) * .86);
        for (const c of [col, msk]) { c.strokeStyle = c === msk ? '#fff' : `rgb(${light * (.55 + .6 * t) | 0},${dry * (.55 + .45 * t) | 0},${t * 255 | 0})`; c.lineWidth = c === msk ? ww : ww + 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(X + px, py); c.lineTo(X + x, y); c.stroke(); } px = x; py = y;
      }
      if (v % 2 && i > blades - 4) for (let k = 0; k < 10; k++) { const q = k / 10, x = X + tx + (R() - .5) * 13 * (1 - q * .5) + spread * 14 * q, y = Math.max(12, ty + 6 - q * 44 + 20), L = 5 + R() * 6; for (const c of [col, msk]) { c.fillStyle = c === msk ? '#fff' : `rgb(${115 + R() * 45 | 0},235,240)`; c.beginPath(); c.ellipse(x, y, 2.1, L, (R() - .5) * 1.1, 0, 7); c.fill(); } }
    }
    col.restore(); msk.restore();
  }
  const a = col.getImageData(0, 0, S * n, S).data, m = msk.getImageData(0, 0, S * n, S).data, d = new Uint8Array(a.length);
  for (let y = 0; y < S; y++) for (let x = 0; x < S * n; x++) { const i = (y * S * n + x) * 4, j = ((S - 1 - y) * S * n + x) * 4; d[j] = a[i]; d[j + 1] = a[i + 1]; d[j + 2] = a[i + 2]; d[j + 3] = m[i]; }
  const t = new THREE.DataTexture(d, S * n, S); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t;
}

export function createGrass(maps, A, q, renderer) {
  const group = new THREE.Group(), atlas = grassAtlas(renderer);
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  function blades(n, cell, segs, wid, hgt) {
    const P = [], B = [], U = [], I = [];
    for (let b = 0; b < n; b++) {
      const a = R() * 6.283, r = Math.sqrt(R()) * cell * .5, ox = Math.cos(a) * r, oz = Math.sin(a) * r, f = R() * 6.283, h = hgt * (.45 + .75 * R()), lean = .15 + .55 * R(), st = P.length / 3, c = R();
      for (let i = 0; i <= segs; i++) { const t = i / segs, w = wid * (1 - t * t); for (const e of (i === segs ? [0] : [-1, 1])) { P.push(ox, t, oz); B.push(f, e * w, h, lean); U.push(-1, c); } }
      for (let i = 0; i < segs; i++) { const k = st + i * 2; I.push(k, k + 1, k + 2); if (i < segs - 1) I.push(k + 1, k + 3, k + 2); }
    }
    return [P, B, U, I];
  }
  function cards(n, cell, segs, wid, hgt) {
    const P = [], B = [], U = [], I = [];
    for (let b = 0; b < n; b++) {
      const f = b / n * 6.283 + (R() - .5) * .5, r = cell * (.10 + .16 * R()), st = P.length / 3, h = hgt * (.85 + .3 * R()), v = b % 4, fl = R() < .5;
      for (let i = 0; i <= segs; i++) for (const e of [-1, 1]) { P.push(Math.cos(f) * r, i / segs, Math.sin(f) * r); B.push(f, e * wid * .5, h, .22 + .16 * (b % 3)); U.push((v + (fl ? .5 - e * .485 : .5 + e * .485)) / 4, b / n); }
      for (let i = 0; i < segs; i++) { const k = st + i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    return [P, B, U, I];
  }
  function layer(cell, count, parts, r0, r1) {
    const P = [], B = [], U = [], I = []; for (const [p, b, u, i] of parts) { const o = P.length / 3; P.push(...p); B.push(...b); U.push(...u); I.push(...i.map(x => x + o)); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 4)); g.setAttribute('aU', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
    const id = new Float32Array(count * count * 2); for (let i = 0; i < count * count; i++) { id[i * 2] = i % count; id[i * 2 + 1] = (i / count) | 0; }
    for (let i = count * count - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; for (const o of [0, 1]) { const t = id[i * 2 + o]; id[i * 2 + o] = id[j * 2 + o]; id[j * 2 + o] = t; } } // shuffled, so drawing fewer thins the grass evenly
    g.setAttribute('aI', new THREE.InstancedBufferAttribute(id, 2)); g.instanceCount = count * count;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, alphaToCoverage: q.msaa > 0, defines: q.msaa > 0 ? { A2C: 1 } : {},
      // the alpha that reaches the picture stays 1 (it marks "motion-blurred"); the cards' own alpha only drives MSAA coverage
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      uniforms: { ...A, uH: { value: maps.H }, uN: { value: maps.N }, uAt: { value: atlas }, uC: { value: new THREE.Vector4(cell, count, r0, r1) } },
      vertexShader: `precision highp sampler2D;attribute vec4 aB;attribute vec2 aI,aU;uniform sampler2D uH,uN,uNoise;uniform vec4 uC;uniform vec3 uEye;uniform float uTime;
        varying vec3 vWP,vNo;varying vec4 vK;varying vec2 vT;
        float vegF(vec2 p,float v){return smoothstep(.46,.62,v+(textureLod(uNoise,p*.031,0.).g-.5)*.75+(textureLod(uNoise,p*.11,0.).r-.5)*.35);}
        void main(){float cell=uC.x,n=uC.y;vec2 c=floor(uEye.xz/cell);vec2 g=mod(aI-c,n)+c-floor(n*.5);
          vec4 rn=textureLod(uNoise,(g*vec2(7.13,3.71)+.5)/1024.,0.),rn2=textureLod(uNoise,(g*vec2(3.17,9.31)+31.5)/1024.,0.);
          vec2 b=(g+vec2(rn.a,rn2.a))*cell;gl_Position=vec4(2.,2.,2.,1.);
          vec4 fc=projectionMatrix*viewMatrix*vec4(b.x,textureLod(uH,b/${WORLD}.+.5,0.).x,b.y,1.);if(fc.w<-2.||abs(fc.x)>fc.w*1.1+3.)return;
          float D=distance(b,uEye.xz);vec4 N=textureLod(uN,b/${WORLD}.+.5,0.);float v=vegF(b,N.a);
          float k=step(rn2.a*.75+.12,v)*(1.-smoothstep(uC.w*.8,uC.w,D+rn.a*uC.w*.12))*smoothstep(uC.z-6.,uC.z+2.,D+rn.a*4.);if(k<.05)return;
          bool card=aU.x>=0.;float t=position.y,clump=smoothstep(.35,.65,textureLod(uNoise,b*.043,0.).r);
          float h=aB.z*mix(.50,1.30,clump*.65+.35*rn.a)*mix(.6,1.,v)*k,tone=card?fract(aU.y+rn.a*3.7):aU.y;
          float an=aB.x+rn.a*6.283,ca=cos(an),sa=sin(an),cr=cos(rn.a*6.283),sr=sin(rn.a*6.283);vec2 dir=vec2(ca,sa),side=vec2(-sa,ca);
          vec2 p=b+mat2(cr,sr,-sr,cr)*position.xz*mix(.7,1.15,rn2.a);vec2 gp=card?p+side*aB.y*mix(.8,1.2,rn.r):p;float gy=mix(textureLod(uH,p/${WORLD}.+.5,0.).x,textureLod(uH,gp/${WORLD}.+.5,0.).x,1.-t*.6);
          vec2 wd=vec2(.57,.82);float gu=textureLod(uNoise,p*.012-wd*uTime*.10,0.).r;float fl=sin(uTime*(4.6+tone*2.5)+p.x*1.7+p.y*2.3+tone*20.);
          vec2 bend=dir*aB.w*(card?1.:.9)+wd*(.12+(card?.75:1.10)*smoothstep(.35,.7,gu))+wd*fl*(card?.045:.09);
          vec2 off=bend*mix(t,t*t,.6)*h*.62;float y=t*h*(1.-.20*dot(bend,bend)*t);
          float w=aB.y*(card?mix(.8,1.2,rn.r)*k:1.);if(!card)w=sign(aB.y)*max(abs(aB.y),D*.00055*(1.-t));
          vec3 W=vec3(p.x+off.x+side.x*w,gy+y-(card?.11:.03),p.y+off.y+side.y*w);
          vNo=normalize(vec3(dir.x*.5,.9,dir.y*.5)+vec3(side.x,0.,side.y)*sign(aB.y)*(card?.35:.5));
          vWP=W;vK=vec4(t,tone,rn.g,card?1.:0.);vT=vec2(aU.x,t);gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,
      fragmentShader: `${ATMO}varying vec3 vWP,vNo;varying vec4 vK;varying vec2 vT;uniform vec3 uAmb;uniform sampler2D uAt;uniform vec4 uPlane;
        void main(){float t=vK.x,al=1.,br=1.,dry=vK.y;
          if(vK.w>.5){vec4 m=texture2D(uAt,vT);vec2 px=vT*vec2(2048.,512.);float lod=max(0.,.5*log2(max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px)))+1e-6));
            al=m.a*(1.+lod*.13);
            #ifdef A2C
            al=mix(clamp((al-.42)/max(fwidth(al),.08)+.5,0.,1.),clamp(al*1.15,0.,1.),smoothstep(1.2,3.,lod));if(al<.03)discard;
            #else
            if(al<.42)discard;al=1.;
            #endif
            br=mix(.45+1.25*m.r,1.02,smoothstep(1.5,4.,lod)*.6);dry=clamp(m.g*.85+vK.y*.34-.02,0.,1.);t=m.b;}
          vec3 a=mix(vec3(.105,.108,.056),vec3(.262,.250,.140),t*.8+.2*vK.y);
          a=mix(a,vec3(.44,.372,.235),smoothstep(.36,.95,dry+.25*(vK.z-.5)+.12*t));a*=(.75+.5*vK.z)*br;
          vec3 V=normalize(uEye-vWP),N=normalize(vNo);if(dot(N,V)<0.)N.xz=-N.xz;
          float cs=cloudShade(vWP.xz);
          {vec2 g=vWP.xz-uSunDir.xz/uSunDir.y*vWP.y-uPlane.xy;g=mat2(cos(uPlane.z),-sin(uPlane.z),sin(uPlane.z),cos(uPlane.z))*g;float so=clamp(uPlane.w*.022,.05,3.);cs*=1.-.8*smoothstep(4.3+so,4.3-so,abs(g.x))*smoothstep(1.7+so,1.7-so,abs(g.y))/(1.+so*.8);}
          float d=max(dot(N,uSunDir),0.)*.6+.12,tr=pow(max(dot(-V,uSunDir),0.),3.)*.9*t,ao=mix(.34,1.,smoothstep(0.,.55,t));
          vec3 c=a*(uAmb*(.75+.35*N.y)*ao+uSunCol*cs*.3183*(d+tr*vec3(1.1,1.,.5))*ao);
          c+=uSunCol*cs*.014*pow(max(dot(N,normalize(V+uSunDir)),0.),24.)*t;
          gl_FragColor=vec4(haze(c,vWP),al);}`
    }));
    m.frustumCulled = false; group.add(m);
  }
  const k = q.grass;
  layer(.92, Math.round(84 * k), [cards(4, .92, 3, 1.05, .98), blades(13, .92, 4, .0085, .95)], -20, 37 * k);
  layer(1.7, Math.round(196 * k), [cards(5, 1.7, 2, 1.45, 1.0)], 32 * k, 162 * k);
  return group;
}

// Shadow edges widen with the distance between the glider and the sand (PCSS): crisp at touchdown, soft from the air.
{
  const k = 'shadowmap_pars_fragment', c = THREE.ShaderChunk[k], hook = '#if defined( SHADOWMAP_TYPE_PCF )'; if (!c.includes(hook)) console.warn('soft shadows unavailable');
  THREE.ShaderChunk[k] = c.replace('float getShadow(', `
    vec2 vogel(int i,int n,float a){float r=sqrt((float(i)+.5)/float(n)),t=float(i)*2.39996+a;return vec2(cos(t),sin(t))*r;}
    float pcss(sampler2D m,vec3 q){
      const float SIZE=16.,RANGE=279.,SUN=.021;                       // metres across, metres deep, half-width of a hazy sun
      float a=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      float s=0.,n=0.,far=1.4/SIZE;
      for(int i=0;i<14;i++){vec2 o=vogel(i,14,a);float d=unpackRGBAToDepth(texture2D(m,q.xy+o*far));if(d<q.z){s+=d;n+=1.;}}
      if(n<.5)return 1.;
      float w=clamp((q.z-s/n)*RANGE*SUN,.012,1.9)/SIZE,l=0.;
      for(int i=0;i<22;i++)l+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vogel(i,22,a)*w)));
      return l/22.;}
    float getShadow(`).replace(hook, '#if 1\n shadow=pcss(shadowMap,shadowCoord.xyz);\n' + hook.replace('#if', '#elif'));
}

// Things built by people
export function createProps(maps, A) {
  const g = new THREE.Group();
  const lib = c => patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, vertexColors: true }), A, c);
  const col = (geo, r, gg, b) => { const n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([r, gg, b], i * 3); geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo; };
  // Lighthouse
  const lx = 95, lz = -1560, ly = maps.heightAt(lx, lz);
  const tower = new THREE.Group(); tower.position.set(lx, ly - 1, lz);
  const brick = lib({ vdecl: 'varying float vY;', v: { uv_vertex: '#include <uv_vertex>\nvY=position.y;' }, fdecl: 'varying float vY;', f: { color_fragment: `{float b=step(.5,fract(vY/15.));vec3 c=mix(vec3(.035,.035,.038),vec3(.62,.61,.57),b);vec2 p=vec2(atan(vWP.x-95.,vWP.z+1560.)*3.,vWP.y);c*=.78+.34*texture(uNoise,p*vec2(.12,.02)).r+.12*texture(uNoise,p*.21).g;diffuseColor.rgb=c;}` } });
  const pr = [[0, 0], [5.2, 0], [5.1, 1.5], [4.6, 2], [2.75, 40], [3.5, 41.2], [3.9, 41.6], [3.9, 42], [0, 42]].map(p => new THREE.Vector2(...p));
  const t1 = new THREE.Mesh(col(new THREE.LatheGeometry(pr, 40), 1, 1, 1), brick); tower.add(t1);
  const dark = patch(new THREE.MeshStandardMaterial({ color: 0x141517, roughness: .5, metalness: .4 }), A);
  tower.add(new THREE.Mesh(new THREE.LatheGeometry([[1.5, 42], [1.6, 42.2], [1.6, 42.8], [0, 42.8]].map(p => new THREE.Vector2(...p)), 24), dark));
  tower.add(new THREE.Mesh(new THREE.LatheGeometry([[1.9, 46], [1.7, 46.4], [.3, 48], [.1, 49.6], [0, 49.6]].map(p => new THREE.Vector2(...p)), 24), dark));
  const glass = patch(new THREE.MeshStandardMaterial({ color: 0xfff0cc, roughness: .15, emissive: 0xffd9a0, emissiveIntensity: 1.6 }), A); const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 3.3, 16), glass); lamp.position.y = 44.4; tower.add(lamp);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, b = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.2, 5), dark); b.position.set(Math.cos(a) * 3.7, 42.6, Math.sin(a) * 3.7); tower.add(b); }
  const rail = new THREE.Mesh(new THREE.TorusGeometry(3.7, .06, 6, 32), dark); rail.rotation.x = Math.PI / 2; rail.position.y = 43.1; tower.add(rail);
  g.add(tower);
  // Weathered pine camp buildings
  const plank = lib({ vdecl: 'varying vec3 vL;varying vec3 vNL;', v: { uv_vertex: '#include <uv_vertex>\nvL=position;vNL=normal;' }, fdecl: 'varying vec3 vL;varying vec3 vNL;', f: { color_fragment: `{float u=abs(vNL.x)>.5?vL.z:vL.x;float roof=step(.3,vNL.y);float w=mix(.22,.28,roof);float k=fract((roof>.5?vL.z:u)/w);float id=floor((roof>.5?vL.z:u)/w);
      vec2 p=vec2(u*1.3,vL.y*.12+id*.37);vec3 c=mix(vec3(.17,.155,.135),vec3(.36,.335,.295),texture(uNoise,p*vec2(1.,.6)).r);c*=.75+.5*fract(sin(id*91.7)*437.);c*=mix(.3,1.,smoothstep(0.,.07,k)*smoothstep(1.,.93,k));
      c=mix(c,vec3(.02),vColor.r<.5?1.:0.);diffuseColor.rgb=c*mix(1.,.72,roof);}` } });
  function shed(x, z, w, l, h, r, rot) {
    const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(0, h + r); s.lineTo(-w / 2, h); s.closePath();
    const b = new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }); b.translate(0, 0, -l / 2);
    const m = new THREE.Mesh(col(b, 1, 1, 1), plank); m.position.set(x, maps.heightAt(x, z) - .5, z); m.rotation.y = rot;
    for (const e of [-1, 1]) { const a = Math.atan2(r, w / 2), L = Math.hypot(r, w / 2) + .5; const rf = new THREE.Mesh(col(new THREE.BoxGeometry(L, .07, l + .7), 1, 1, 1), plank); rf.position.set(e * (w / 4 + .1), h + r / 2 + .02, 0); rf.rotation.z = -e * a; m.add(rf); }
    const d = new THREE.Mesh(col(new THREE.BoxGeometry(w * .5, h * .82, .08), 0, 0, 0), plank); d.position.set(0, h * .41 + .1, -l / 2 - .02); m.add(d); g.add(m);
  }
  shed(-118, -66, 6.5, 13, 2.6, 1.5, .5); shed(-134, -52, 5, 8.5, 2.4, 1.3, .62);
  shed(120, -1540, 9, 13, 4.5, 3, 1.1);
  return g;
}
