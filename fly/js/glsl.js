// Shared GLSL: noise, sky lookup, aerial haze, cloud shadows.
export const NOISE = /* glsl */`
uvec3 pcg3(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
float h31(ivec3 p){return float(pcg3(uvec3(p+ivec3(100000))).x)*(1./4294967295.);}
vec2 h22(ivec2 p){uvec3 r=pcg3(uvec3(uvec2(p+ivec2(100000)),77u));return vec2(r.xy)*(1./4294967295.);}
float h21(ivec2 p){return h22(p).x;}
float n2(vec2 p){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h21(i),h21(i+ivec2(1,0)),f.x),mix(h21(i+ivec2(0,1)),h21(i+ivec2(1,1)),f.x),f.y);}
float n3(vec3 p){ivec3 i=ivec3(floor(p));vec3 f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+ivec3(1,0,0)),f.x),mix(h31(i+ivec3(0,1,0)),h31(i+ivec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+ivec3(0,0,1)),h31(i+ivec3(1,0,1)),f.x),mix(h31(i+ivec3(0,1,1)),h31(i+ivec3(1,1,1)),f.x),f.y),f.z);}
float fbm2(vec2 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+17.3;a*=.5;}return s;}
`;

// dir <-> panorama. v is square-rooted so the horizon gets most of the texels.
export const SKYMAP = /* glsl */`
vec2 skyUV(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5, sqrt(clamp((d.y+.02)/1.02,0.,1.)));}
`;

export const ATMO = /* glsl */`
uniform sampler2D uSky; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uHaze; uniform float uTime; uniform vec3 uEye;
${SKYMAP}
vec3 skyLod(vec3 d,float l){return textureLod(uSky,skyUV(normalize(d)),l).rgb;}
vec3 hazeCol(vec3 rd){vec3 d=normalize(vec3(rd.x,.035+max(rd.y,0.)*.6,rd.z));return mix(skyLod(d,4.5),skyLod(d,6.),.5);}
vec3 haze(vec3 c,vec3 wp){vec3 v=wp-uEye;float L=length(v);vec3 rd=v/max(L,1e-3);
  float hm=max((uEye.y+wp.y)*.5,0.);
  float od=L*uHaze*mix(.55,1.35,exp(-hm*.035));
  od+=.10*(1.-exp(-L*.004))*exp(-max(wp.y,0.)*.25);            // low mist hugging the ground
  vec3 T=exp(-od*vec3(.90,1.,1.10));
  float g=pow(max(dot(rd,uSunDir),0.),10.);
  return c*T+(hazeCol(rd)+uSunCol*g*.035)*(1.-T);}
float cloudShade(vec2 p){float n=textureLod(uNoise,p*.00033+uTime*.0011*vec2(.8,.5),0.).r*.65+textureLod(uNoise,p*.0009+uTime*.002*vec2(.8,.5),0.).g*.35;return mix(.30,1.,smoothstep(.40,.60,n));}
`;

export const FSQ_VERT = `out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
