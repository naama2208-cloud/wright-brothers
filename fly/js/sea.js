// Ocean: two tiling wave cascades from a wind spectrum, refracted shallows with caustics, glitter, breakers.
import * as THREE from '../vendor/three.module.min.js';
import { ATMO } from './glsl.js';
import { pass, draw } from './gpu.js';
import { WORLD } from './land.js';

const NW = 44;
function cascade(size, kmin, kmax, wind, rms, seed) {
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const a = [], w = []; let e = 0;
  for (let i = 0; i < NW; i++) {
    const m = kmin * Math.pow(kmax / kmin, (i + R()) / NW); const g = Math.sqrt(-2 * Math.log(1 - R() * .999)) * Math.cos(6.283 * R());
    const th = wind + g * (.30 + .45 * i / NW);
    const kx = Math.round(Math.cos(th) * m), ky = Math.round(Math.sin(th) * m); const kk = Math.hypot(kx, ky) || 1; if (!kx && !ky) { a.push(new THREE.Vector4(1, 0, 0, 0)); w.push(1); continue; }
    const k = kk * 6.2832 / size; const A = Math.pow(k, -1.32) * (.5 + R()); e += A * A / 2;
    a.push(new THREE.Vector4(kx, ky, A, R() * 6.2832)); w.push(Math.sqrt(9.81 * k * Math.tanh(k * 12)));
  }
  const f = rms / Math.sqrt(e); a.forEach(v => v.z *= f); return { a, w };
}

export function createSea(renderer, maps, A, q) {
  const S = q.waves; const LA = 127, LB = 21.3;
  const mk = () => { const t = new THREE.WebGLRenderTarget(S, S, { count: 2, type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 8 }); return t; };
  const tA = mk(), tB = mk(); const wind = Math.atan2(.82, .57);
  const cA = cascade(LA, 1.6, 17, wind, .34, 4242), cB = cascade(LB, 3, 34, wind + .15, .060, 991);
  const sim = pass(`layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec4 uW[${NW}];uniform float uO[${NW}];uniform float uTime,uL,uChop;
    void main(){vec3 D=vec3(0);vec2 s=vec2(0);float jx=0.,jz=0.,jm=0.;float q=6.2831853/uL;
    for(int i=0;i<${NW};i++){vec4 w=uW[i];float p=6.2831853*dot(w.xy,vUv)+w.w-uO[i]*uTime;float c=cos(p),n=sin(p);vec2 k=w.xy*q;float K=length(k);vec2 u=k/max(K,1e-4);
      D.y+=w.z*c;D.xz-=u*w.z*n*uChop;s-=k*w.z*n;float a=w.z*c*uChop;jx-=u.x*k.x*a;jz-=u.y*k.y*a;jm-=u.x*k.y*a;}
    float J=(1.+jx)*(1.+jz)-jm*jm;o0=vec4(D,J);o1=vec4(s,dot(s,s),smoothstep(.50,.05,J));}`, { uW: { value: null }, uO: { value: null }, uTime: A.uTime, uL: { value: 1 }, uChop: { value: 1.15 } });

  // Rings around the camera, dense near, reaching the horizon
  const rings = q.rings, seg = q.segs, pos = [], idx = [];
  pos.push(0, 0, 0);
  for (let i = 0; i < rings; i++) { const r = .35 * Math.pow(11500 / .35, Math.pow(i / (rings - 1), .82)); for (let j = 0; j < seg; j++) { const a = (j + (i & 1) * .5) / seg * 6.2831853; pos.push(Math.cos(a) * r, r * 6.28 / seg, Math.sin(a) * r); } }
  for (let j = 0; j < seg; j++) idx.push(0, 1 + (j + 1) % seg, 1 + j);
  for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) { const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg, c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);

  const U = { ...A, uH: { value: maps.H }, a0: { value: tA.textures[0] }, a1: { value: tA.textures[1] }, b0: { value: tB.textures[0] }, b1: { value: tB.textures[1] } };
  const COMMON = `
    const float LA=${LA.toFixed(1)},LB=${LB.toFixed(1)};
    vec2 rotB(vec2 p){return mat2(.8,.6,-.6,.8)*p;} vec2 irotB(vec2 p){return mat2(.8,-.6,.6,.8)*p;}
    // breaker trains rolling to the beach: x crest, y phase
    vec2 surf(vec2 p,float d){float n=textureLod(uNoise,p*.0045,0.).r*9.+textureLod(uNoise,p*.017,0.).g*2.2;float ph=d*.155-uTime*.62+n;float f=fract(ph/6.2831853);
      float env=smoothstep(-62.,-30.,d)*smoothstep(3.,-9.,d);float c=exp(-pow((f-.5)*7.,2.));return vec2(c*env,f);}
    float swash(vec2 p){return .10*sin(uTime*.62+textureLod(uNoise,p*.0045,0.).r*9.+1.2)+.02;}`;
  const mat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: `precision highp sampler2D;uniform sampler2D a0,b0,uH,uNoise;uniform vec3 uEye;uniform float uTime;varying vec3 vWP;varying vec2 vP;varying float vHt;${COMMON}
      void main(){vec2 p=position.xz+uEye.xz;float sp=position.y;vec2 hd=textureLod(uH,p/${WORLD}.+.5,0.).xy;
        float dep=max(-hd.x,0.),at=1.-exp(-dep*.55);
        vec3 D=textureLod(a0,p/LA,log2(max(sp*${S}./LA*1.5,1.))).xyz*at;D+=textureLod(b0,rotB(p)/LB,log2(max(sp*${S}./LB*1.5,1.))).xyz*at;
        vec2 sf=surf(p,hd.y);vP=p;vHt=D.y;vec3 w=vec3(p.x+D.x,D.y+sf.x*.75*exp(-sp*.1)+swash(p)*(1.-at),p.y+D.z);vWP=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: `${ATMO}uniform sampler2D a1,b1,uH;uniform vec3 uAmb;uniform vec4 uPlane;varying vec3 vWP;varying vec2 vP;varying float vHt;${COMMON}
      float caus(vec2 p){vec2 a=(texture(uNoise,p*.021+uTime*.004).rg-.5)*1.3;float r=1e3;
        for(int i=0;i<2;i++){float n=texture(uNoise,p*(.060+.035*float(i))+a*.12+vec2(uTime*.008,-uTime*.006)*(i==0?1.:-1.3)).r;r=min(r,abs(n-.5));}return pow(1.-clamp(r*7.,0.,1.),5.);}
      void main(){vec2 p=vP;vec3 V=uEye-vWP;float L=length(V);V/=L;
        vec2 hd=texture(uH,p/${WORLD}.+.5).xy;float dep=max(vWP.y-hd.x,0.);float at=1.-exp(-max(-hd.x,0.)*.55);
        float gust=.55+.9*smoothstep(.3,.7,textureLod(uNoise,p*.0011+uTime*.0016,0.).r);
        vec4 A1=texture(a1,p/LA),B1=texture(b1,rotB(p)/LB),C1=texture(b1,rotB(p.yx)/(LB*.247)+uTime*.012),A2=texture(a1,irotB(p)/(LA*2.7)+.3);
        float far=smoothstep(250.,1400.,L);
        vec2 s=(A1.xy*mix(1.,.6,far)+A2.xy*.8*far)*mix(.25,1.,at)+irotB(B1.xy)*gust+C1.xy*.85*gust;
        float var=max(A1.z-dot(A1.xy,A1.xy),0.)+gust*gust*(max(B1.z-dot(B1.xy,B1.xy),0.)+.72*max(C1.z-dot(C1.xy,C1.xy),0.))+.0011;
        vec2 sf=surf(p,hd.y);
        vec3 N=normalize(vec3(-s.x,1.,-s.y));if(dot(N,V)<.02)N=normalize(N+V*(.03-dot(N,V)));
        float nv=max(dot(N,V),.02);float sg=sqrt(var);
        float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
        vec3 R=reflect(-V,N);R.y=abs(R.y)+sg*.35;R=normalize(R);
        vec3 refl=skyLod(R,clamp(2.6+sg*15.,0.,6.5));
        float cs=cloudShade(vWP.xz);
        // glider shadow
        vec2 gd=vWP.xz+uSunDir.xz/uSunDir.y*(-vWP.y)-uPlane.xy;gd=mat2(cos(uPlane.z),-sin(uPlane.z),sin(uPlane.z),cos(uPlane.z))*gd;
        float soft=1.+uPlane.w*.05;float sh=1.-.65*smoothstep(4.6*soft,3.6,abs(gd.x))*smoothstep(1.5*soft,.4,abs(gd.y))/soft;cs*=sh;
        vec3 H=normalize(V+uSunDir);float nh=dot(N,H);float a2=clamp(var*2.,.0012,.2);float t2=(1.-nh*nh)/(nh*nh);
        float Dg=exp(-t2/a2)/(3.1416*a2*nh*nh*nh*nh);vec3 spec=uSunCol*cs*Dg*(.02+.98*pow(1.-max(dot(V,H),0.),5.))/(4.*max(nv,.12));spec=min(spec,vec3(60.));
        vec3 E=uAmb*1.05+uSunCol*cs*uSunDir.y*.3183;
        // body of water
        vec3 deep=vec3(.010,.047,.056);
        float back=pow(max(dot(-V,normalize(uSunDir+N*.45)),0.),3.);
        vec3 sss=vec3(.030,.150,.125)*(.35*smoothstep(-.2,.9,vHt)+back*max(vHt+.35,0.)*.9);
        vec3 body=(deep+sss*.55)*E;
        float path=dep*(1.+.6/max(V.y,.25));vec3 T=exp(-path*vec3(.62,.20,.19));
        vec2 rp=p-V.xz/max(V.y,.3)*min(dep,2.5)*.6+s*dep*.5;
        vec3 sand=vec3(.38,.33,.25)*(.82+.36*texture(uNoise,rp*.05).r);
        float ca=caus(rp)*exp(-dep*.35)*smoothstep(.05,.5,dep);
        vec3 bot=sand*(E*.75+uSunCol*cs*ca*.30);
        vec3 milk=vec3(.16,.205,.175)*E*smoothstep(-75.,-5.,hd.y)*.55;                 // stirred-up sand in the surf zone
        body=mix(body+milk*(1.-T),bot,T);
        vec3 c=mix(body,refl,F)+spec;
        // foam
        float fn=texture(uNoise,p*.075+s*.02+uTime*.004).r*.55+texture(uNoise,p*.29-uTime*.006).g*.45;
        float lace=1.-smoothstep(.0,.055,abs(texture(uNoise,p*.05+vec2(uTime*.003,0.)).g-.5));lace=max(lace,1.-smoothstep(.0,.06,abs(texture(uNoise,p*.11).r-.5)))*smoothstep(.35,.6,texture(uNoise,p*.37).r);
        float front=smoothstep(.35,.52,sf.y)*smoothstep(.98,.52,sf.y);
        float env=smoothstep(-58.,-34.,hd.y)*smoothstep(5.,0.,hd.y);
        float broken=smoothstep(.28,.62,textureLod(uNoise,p*vec2(.006,.006)+uTime*.002,0.).g+env*.12);
        float fm=env*broken*(smoothstep(.62,.95,sf.x+fn*.62)*1.0+front*.42*smoothstep(.40,.62,fn)+.55*lace*smoothstep(-34.,-4.,hd.y)*smoothstep(.35,.6,fn));
        fm+=smoothstep(.16,.02,dep)*smoothstep(.36,.60,fn)*.75;
        float wc=(A1.w*.9+.35*B1.w*A1.w)*at*gust;fm+=.55*smoothstep(.42,.66,texture(uNoise,p*.23+s*.06).g)*smoothstep(.45,.95,wc*smoothstep(.38,.72,fn)*1.5)*(1.-.75*far)*smoothstep(.45,.62,textureLod(uNoise,p*.004-uTime*.003,0.).g);
        {float fine=texture(uNoise,p*.31+s*.05).r*.6+texture(uNoise,p*.9-uTime*.01).g*.4;fm*=mix(1.,smoothstep(.30,.62,fine+fm*.22),.75);}fm=clamp(fm,0.,1.);
        vec3 foam=vec3(.80,.82,.81)*(uAmb*.95+uSunCol*cs*.3183*(.35+.65*max(dot(N,uSunDir),0.)))*(.72+.4*fn);
        c=mix(c,foam,fm*.92);
        float edge=smoothstep(.0,.05,dep);c=mix(sand*vec3(.40,.385,.37)*E+refl*.10,c,edge);
        if(hd.x>.9)discard;
        gl_FragColor=vec4(haze(c,vWP),1.);}`
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false;
  function update() {
    for (const [t, c, L] of [[tA, cA, LA], [tB, cB, LB]]) { sim.uniforms.uW.value = c.a; sim.uniforms.uO.value = c.w; sim.uniforms.uL.value = L; draw(renderer, sim, t); }
  }
  return { mesh, update, plane: U.uPlane.value };
}
