// Ray-marched stratocumulus, baked once into an HDR panorama, tile by tile so the page never freezes.
import * as THREE from '../vendor/three.module.min.js';
import { NOISE, SKYMAP } from './glsl.js';
import { pass, draw, rt } from './gpu.js';

export const SUN_DIR = new THREE.Vector3(-0.40, 0.36, -0.86).normalize();
export const SUN_COL = new THREE.Color(1.0, 0.86, 0.68).multiplyScalar(4.6);

const FRAG = /* glsl */`
out vec4 o; uniform vec3 uSunDir,uSunCol; uniform int uSteps;
${NOISE}${SKYMAP}
const float R=6371.,B=1.05,T=1.95; // km
float f3(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*n3(p);p=p*2.03+vec3(3.1,7.7,1.3);a*=.5;}return s;}
float dens(vec3 p,int n){float h=(length(p+vec3(0,R,0))-R-B)/(T-B);if(h<0.||h>1.)return 0.;
  float cov=fbm2(p.xz*.17+vec2(4.2,1.7),4);
  float big=fbm2(p.xz*.55+11.,3);
  float c=smoothstep(.27,.66,cov*.72+big*.32);
  float prof=smoothstep(0.,.16,h)*smoothstep(1.,.35+.4*c,h);
  float d=f3(p*vec3(1.9,2.6,1.9)+vec3(0,cov*3.,0),n);
  return max(0.,(c*prof*1.12-(1.-d)*.92+.07))*2.3;}
float hg(float c,float g){float g2=g*g;return (1.-g2)/(12.566*pow(1.+g2-2.*g*c,1.5));}
vec3 base(vec3 d){float y=max(d.y,0.);float mu=max(dot(d,uSunDir),0.);
  vec3 z=vec3(.17,.30,.50),h=vec3(.66,.72,.76);
  vec3 c=mix(h,z,1.-exp(-y*3.2));
  c+=vec3(1.,.82,.60)*(.55*pow(mu,6.)*exp(-y*1.5)+1.4*pow(mu,64.)+4.*pow(mu,900.));
  return c;}
void main(){
  float az=(vUv.x-.5)*6.2831853,y=vUv.y*vUv.y*1.02-.02;y=clamp(y,-.02,1.);
  float c=sqrt(max(1.-y*y,0.));vec3 d=vec3(cos(az)*c,y,sin(az)*c);
  vec3 bg=base(d);float yy=max(d.y,.006);
  float b=R*yy,t0=-b+sqrt(b*b+2.*R*B+B*B),t1=-b+sqrt(b*b+2.*R*T+T*T);
  t1=min(t1,t0+14.);
  int N=uSteps;float dt=(t1-t0)/float(N);float t=t0+dt*h21(ivec2(gl_FragCoord.xy));
  float mu=dot(d,uSunDir),ph=mix(hg(mu,.72),hg(mu,-.15),.35)*1.0+hg(mu,.93)*.12;
  float tr=1.;vec3 L=vec3(0);float dist=0.,wsum=0.;
  vec3 ambTop=vec3(.62,.70,.80),ambBot=vec3(.33,.36,.385);
  for(int i=0;i<N;i++){vec3 p=d*t;float q=dens(p,6);
    if(q>.002){float od=0.,s=.07;vec3 lp=p;for(int j=0;j<5;j++){lp+=uSunDir*s;od+=dens(lp,3)*s;s*=1.7;}
      float h=clamp((p.y-B+dot(p.xz,p.xz)/(2.*R))/(T-B),0.,1.);
      vec3 sun=uSunCol*(exp(-od*9.)*ph*5.2+exp(-od*2.2)*.055+exp(-od*.7)*.018)*(1.-.6*exp(-q*14.));
      vec3 amb=mix(ambBot,ambTop,h)*.62;
      float e=q*9.5,a=1.-exp(-e*dt);L+=tr*a*(sun+amb);wsum+=tr*a;dist+=tr*a*t;tr*=1.-a;if(tr<.01)break;}
    t+=dt;}
  dist=wsum>0.?dist/wsum:t0;
  float hz=1.-exp(-dist*.045);                                     // distance melts clouds into the horizon
  vec3 hcol=base(normalize(vec3(d.x,.03,d.z)))*vec3(.93,.96,.97);
  vec3 col=bg*tr+mix(L,hcol*(1.-tr),hz);
  col=mix(col,hcol,exp(-yy*26.)*.85);
  float disc=smoothstep(.99990,.99996,mu);col+=disc*uSunCol*22.*tr*tr;
  o=vec4(min(col,vec3(300.)),1.);}
`;

export function createSky(renderer, q) {
  const W = q.sky, H = W / 4;
  const target = rt(W, H, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: false, wrapS: THREE.RepeatWrapping });
  const mat = pass(FRAG, { uSunDir: { value: SUN_DIR }, uSunCol: { value: SUN_COL }, uSteps: { value: q.skySteps } });
  const nx = 16, ny = 8; let i = 0;
  // returns progress 0..1
  function bake() {
    if (i >= nx * ny) return 1;
    const x = i % nx, y = (i / nx) | 0;
    target.scissorTest = true; target.scissor.set(x * W / nx, y * H / ny, W / nx, H / ny);
    const ac = renderer.autoClear; renderer.autoClear = false; draw(renderer, mat, target); renderer.autoClear = ac;
    if (++i === nx * ny) {
      target.scissorTest = false; target.texture.generateMipmaps = true;
      const p = renderer.getRenderTarget(); renderer.setRenderTarget(target);           // mipmaps are built when the target is released
      renderer.setRenderTarget(p); const gl = renderer.getContext();
      gl.bindTexture(gl.TEXTURE_2D, renderer.properties.get(target.texture).__webglTexture); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); renderer.resetState();
    }
    return i / (nx * ny);
  }
  return { texture: target.texture, bake };
}

export function skyDome(A, cap = 400) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...A, uCap: { value: cap } },
    vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.);gl_Position=p.xyww;}`,
    fragmentShader: `varying vec3 vD;uniform sampler2D uSky;uniform vec3 uGround;uniform float uCap;
      vec2 skyUV(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,sqrt(clamp((d.y+.02)/1.02,0.,1.)));}
      void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,skyUV(d),0.).rgb;c=mix(uGround,c,smoothstep(-.06,-.01,d.y));gl_FragColor=vec4(min(c,vec3(uCap)),1.);}`
  }));
  m.frustumCulled = false; m.renderOrder = -10; return m;
}
