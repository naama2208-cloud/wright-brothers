// Lens and film: motion blur, bloom, sun shafts, ACES, grain, vignette.
import * as THREE from '../vendor/three.module.min.js';
import { pass, draw, rt } from './gpu.js';
export function createPost(r, q) {
  let scene, down = [], up = []; const U = { t: { value: null }, d: { value: null }, b: { value: null }, uInv: { value: new THREE.Matrix4() }, uPrev: { value: new THREE.Matrix4() }, uSun: { value: new THREE.Vector4() }, uT: { value: 0 }, uPx: { value: new THREE.Vector2() }, uBlur: { value: 1 }, uFade: { value: 0 }, uBlue: { value: 0 } };
  const pd = pass(`out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0);float w=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec3 c=min(textureLod(t,vUv+vec2(i,j)*px,0.).rgb,vec3(40.));float a=(i==0?2.:1.)*(j==0?2.:1.);if(k>0.)a/=1.+max(c.r,max(c.g,c.b));s+=c*a;w+=a;}o=vec4(s/w,1.);}`, { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 0 } });
  const pu = pass(`out vec4 o;uniform sampler2D t,h;uniform vec2 px;void main(){vec3 s=vec3(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=textureLod(t,vUv+vec2(i,j)*px,0.).rgb*(i==0?2.:1.)*(j==0?2.:1.)/16.;o=vec4(mix(textureLod(h,vUv,0.).rgb,s,.62),1.);}`, { t: { value: null }, h: { value: null }, px: { value: new THREE.Vector2() } });
  const pf = pass(`out vec4 o;uniform sampler2D t,d,b;uniform mat4 uInv,uPrev;uniform vec4 uSun;uniform float uT,uBlur,uFade,uBlue;uniform vec2 uPx;
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,g=c*(.983729*c+.4329510)+.238081;c=a/g;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
    void main(){vec4 c0=texture(t,vUv);vec3 c=c0.rgb;
      if(c0.a>.5&&uBlur>0.){float z=textureLod(d,vUv,0.).r;vec4 w=uInv*vec4(vUv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 p=uPrev*w;vec2 v=(vUv-(p.xy/p.w*.5+.5))*uBlur;float l=length(v*vec2(1.6,1.));v*=min(1.,.022/max(l,1e-5));
        if(l>.0007){float n=1.;float j=h(gl_FragCoord.xy+fract(uT)*61.)-.5;for(int i=0;i<9;i++){vec2 u=vUv+v*((float(i)+j+.5)/9.-.5);vec4 s=texture(t,u);if(s.a>.5){c+=min(s.rgb,vec3(30.));n+=1.;}}c/=n;}}
      vec3 bl=texture(b,vUv).rgb;c=mix(c,bl,.055)+max(bl-1.6,0.)*.05;
      if(uSun.z>0.){vec2 dv=(uSun.xy-vUv)/20.;vec2 u=vUv;vec3 s=vec3(0);float j=h(gl_FragCoord.xy+uT);u+=dv*j;for(int i=0;i<20;i++){s+=max(textureLod(b,clamp(u,.002,.998),0.).rgb-1.15,0.)*(1.-float(i)/20.);u+=dv;}c+=s/20.*.16*uSun.z*vec3(1.,.9,.76);}
      c*=.80;vec2 q=vUv-.5;c*=1.-dot(q*vec2(1.,.85),q)*.95;
      c=aces(c*1.5);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,.93);c=mix(c,c*vec3(.955,1.,1.02),1.-y);c=mix(c,c*vec3(1.025,1.,.965),y);
      c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
      float g=h(gl_FragCoord.xy+floor(uT*24.)*7.7)+h(gl_FragCoord.xy*1.3+floor(uT*24.)*3.1)-1.;c+=g*.022*(1.-.5*y);
      if(uBlue>0.){float L=dot(c,vec3(.2126,.7152,.0722));vec3 bl2=mix(vec3(.08,.22,.72),vec3(.86,.92,.97),smoothstep(.08,.9,L));bl2=mix(bl2,vec3(.97,.985,1.),smoothstep(.85,1.,L));   /* one blue, from deep to milky (Naama's sky) */
        float gg=h(gl_FragCoord.xy*.73+floor(uT*18.)*5.3)+h(gl_FragCoord.xy*1.7+floor(uT*18.)*2.1)-1.;c=mix(c,bl2+gg*.06,uBlue);}   /* and a fine analogue grain */
      o=vec4(mix(c,vec3(.86,.88,.885),uFade),1.);}`, U);
  function size(w, h) {
    [scene, ...down, ...up].forEach(t => t?.dispose()); scene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: q.msaa, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) }); down = []; up = [];
    let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); down.push(rt(a, b)); up.push(rt(a, b)); } U.uPx.value.set(1 / w, 1 / h);
  }
  function finish() {
    let s = scene; down.forEach((d, i) => { pd.uniforms.t.value = s.texture; pd.uniforms.px.value.set(1 / s.width, 1 / s.height); pd.uniforms.k.value = i ? 0 : 1; draw(r, pd, d); s = d; });
    for (let i = 4; i >= 0; i--) { pu.uniforms.t.value = s.texture; pu.uniforms.h.value = down[i].texture; pu.uniforms.px.value.set(1 / s.width, 1 / s.height); draw(r, pu, up[i]); s = up[i]; }
    U.t.value = scene.texture; U.d.value = scene.depthTexture; U.b.value = s.texture; draw(r, pf, null);
  }
  return { size, finish, U, get target() { return scene; } };
}
