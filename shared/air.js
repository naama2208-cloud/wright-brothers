/* The air: sky meets sand, as a computed fluid — shared by the site and /fly.
   WB.makeAir(canvas) → {size(W,H), draw(T,K,wing,mouse)}; wing = {x,y,rx,ry} in CSS px, mouse = {x,y,on}. */
window.WB=window.WB||{};
WB.makeAir=function(canvas,AS=.5){
const FS=`precision highp float;
uniform vec2 R;uniform float T,K;uniform vec4 Wg;uniform vec3 M;uniform vec2 PX;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.45;}return s/.85;}
float th(float v){float e=exp(2.*clamp(v,-9.,9.));return (e-1.)/(e+1.);}
float defl(vec2 p,vec2 o,float w,float a){return a*R.y*th((p.y-o.y)/(R.y*.1))*exp(-pow((p.x-o.x)/w,2.));}
vec3 C(float r,float g,float b){return vec3(r,g,b)/255.;}
vec3 pal(float v){
 vec3 c=mix(C(14.,30.,80.),C(40.,78.,140.),smoothstep(0.,.3,v));
 c=mix(c,C(110.,140.,175.),smoothstep(.3,.52,v));c=mix(c,C(196.,192.,184.),smoothstep(.52,.72,v));
 c=mix(c,C(222.,208.,186.),smoothstep(.72,.88,v));return mix(c,C(240.,230.,214.),smoothstep(.88,1.,v));}
void main(){vec2 p=gl_FragCoord.xy;
 float y=p.y-step(2.,Wg.z)*defl(p,Wg.xy,R.x*.22,.06)-M.z*defl(p,M.xy,R.y*.24,.075);
 /* air with depth: a clear sky-to-sand gradient, then veils of mist from far to near.
    far = small, slow, soft, faint, sunk into the haze · near = large, fast, sharper, brighter (parallax) */
 float g=pow(clamp((p.x/R.x-.12)/.88,0.,1.),1.1);
 vec2 q0=vec2(p.x/R.y,p.y/R.y);
 vec3 c=pal(clamp(g*.92+.05+(fbm(q0*.8+vec2(-T*.01,T*.005))-.5)*.14,0.,1.));
 vec3 haze=mix(vec3(.72,.8,.92),vec3(.95,.91,.85),g);   /* the colour of distance: cool over the sky, dusty over the sand */
 vec3 mist=mix(vec3(.9,.93,.98),vec3(.99,.96,.91),g);
 for(int i=0;i<4;i++){float z=float(i)/3.;             /* 0 far … 1 near */
  vec2 o=PX*R.y*mix(.012,.09,z);                         /* parallax: near layers follow the mouse more than far ones */
  float yy=mix(p.y,y,z)+o.y;                          /* only the near air bends around the wing and the cursor */
  vec2 q=vec2((p.x+o.x-T*R.y*mix(.012,.15,z))/R.y*mix(1.5,.32,z),yy/R.y*mix(4.5,1.6,z))+vec2(z*11.,z*7.);
  vec2 w=vec2(fbm(q+vec2(T*mix(.005,.03,z),0.)),fbm(q+vec2(5.2,1.3)));
  float f=fbm(q+2.2*w);
  float soft=mix(.26,.06,z);
  float a=smoothstep(.56-soft,.56+soft,f)*mix(.14,.4,z);
  c=mix(c,haze,mix(.06,.015,z));                         /* each step closer pushes what is behind it further away */
  c=mix(c,mix(haze,mist,z),a);}
 c=mix(C(14.,30.,80.),c,K);
 c+=(h(p+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
const ga=canvas.getContext('webgl');let W=0,H=0,px=0,py=0;const U={};
if(ga){const sh=(t,src)=>{const s=ga.createShader(t);ga.shaderSource(s,src);ga.compileShader(s);return s},pr=ga.createProgram();
 ga.attachShader(pr,sh(ga.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));ga.attachShader(pr,sh(ga.FRAGMENT_SHADER,FS));ga.linkProgram(pr);ga.useProgram(pr);
 ga.bindBuffer(ga.ARRAY_BUFFER,ga.createBuffer());ga.bufferData(ga.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),ga.STATIC_DRAW);ga.enableVertexAttribArray(0);ga.vertexAttribPointer(0,2,ga.FLOAT,false,0,0);
 ['R','T','K','Wg','M','PX'].forEach(k=>U[k]=ga.getUniformLocation(pr,k))}
return {gl:ga,AS,
 size(w,h){W=w;H=h;canvas.width=W*AS|0;canvas.height=H*AS|0;if(ga)ga.viewport(0,0,canvas.width,canvas.height)},
 draw(T,K,wing,m){if(!ga)return;ga.uniform2f(U.R,canvas.width,canvas.height);ga.uniform1f(U.T,T);ga.uniform1f(U.K,K);
  ga.uniform4f(U.Wg,wing.x*AS,(H-wing.y)*AS,wing.rx*AS,wing.ry*AS);ga.uniform3f(U.M,m.x*AS,(H-m.y)*AS,m.on?1:0);
  const tx=m.on?(m.x/W-.5):0,ty=m.on?(.5-m.y/H):0;px+=(tx-px)*.04;py+=(ty-py)*.04; /* eased, so the depth glides */
  ga.uniform2f(U.PX,px,py);ga.drawArrays(ga.TRIANGLES,0,3)}};
};
