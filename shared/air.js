/* The air: sky meets sand, as a computed fluid — shared by the site and /fly.
   WB.makeAir(canvas) → {size(W,H), draw(T,K,wing,mouse)}; wing = {x,y,rx,ry} in CSS px, mouse = {x,y,on}. */
window.WB=window.WB||{};
WB.makeAir=function(canvas,AS=.5){
const FS=`precision highp float;
uniform vec2 R;uniform float T,K;uniform vec4 Wg;uniform vec3 M;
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
 float y=p.y-step(2.,Wg.z)*defl(p,Wg.xy,R.x*.22,.06)-M.z*defl(p,M.xy,R.y*.15,.03);
 /* the air as a computed fluid: noise warped by noise warped by noise, drifting left→right */
 vec2 q=vec2((p.x-T*R.y*.16)/R.y*.42,y/R.y*1.15); /* stretched along the wind */
 vec2 a=vec2(fbm(q+vec2(T*.09,0.)),fbm(q+vec2(5.2,1.3)+vec2(T*.06,-T*.02)));
 vec2 b=vec2(fbm(q+3.5*a+vec2(1.7,9.2)+T*.05),fbm(q+3.5*a+vec2(8.3,2.8)-T*.04));
 vec2 qb=q+3.*b;float f=fbm(qb);
 /* light it like a sculpted surface: the folds catch the light */
 float e=.012;vec3 nn=normalize(vec3(-(fbm(qb+vec2(e,0.))-f)/e*.15,-(fbm(qb+vec2(0.,e))-f)/e*.15,1.)); /* smooth normals from the field itself */
 vec3 L=normalize(vec3(-.4,.6,.7));float dif=max(dot(nn,L),0.);float spec=pow(max(dot(reflect(-L,nn),vec3(0,0,1)),0.),14.);
 float g=pow(clamp((p.x/R.x-.15)/.85,0.,1.),1.05);
 float v=clamp(f*.9+.8*g-.42+.12*(b.x-.5),0.,1.);
 vec3 c=pal(v)*(.7+.46*dif)+spec*.3*vec3(1.,.97,.92);
 /* fine flow lines inside the fluid, like data */
 float rid=1.-abs(2.*fract(f*5.+b.y*1.5)-1.);c+=smoothstep(.965,1.,rid)*.045*vec3(.85,.9,1.);
 c=mix(C(14.,30.,80.),c,K);
 c+=(h(p+fract(T))-.5)*.02;gl_FragColor=vec4(c,1.);}`;
const ga=canvas.getContext('webgl');let W=0,H=0;const U={};
if(ga){const sh=(t,src)=>{const s=ga.createShader(t);ga.shaderSource(s,src);ga.compileShader(s);return s},pr=ga.createProgram();
 ga.attachShader(pr,sh(ga.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));ga.attachShader(pr,sh(ga.FRAGMENT_SHADER,FS));ga.linkProgram(pr);ga.useProgram(pr);
 ga.bindBuffer(ga.ARRAY_BUFFER,ga.createBuffer());ga.bufferData(ga.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),ga.STATIC_DRAW);ga.enableVertexAttribArray(0);ga.vertexAttribPointer(0,2,ga.FLOAT,false,0,0);
 ['R','T','K','Wg','M'].forEach(k=>U[k]=ga.getUniformLocation(pr,k))}
return {gl:ga,AS,
 size(w,h){W=w;H=h;canvas.width=W*AS|0;canvas.height=H*AS|0;if(ga)ga.viewport(0,0,canvas.width,canvas.height)},
 draw(T,K,wing,m){if(!ga)return;ga.uniform2f(U.R,canvas.width,canvas.height);ga.uniform1f(U.T,T);ga.uniform1f(U.K,K);
  ga.uniform4f(U.Wg,wing.x*AS,(H-wing.y)*AS,wing.rx*AS,wing.ry*AS);ga.uniform3f(U.M,m.x*AS,(H-m.y)*AS,m.on?1:0);ga.drawArrays(ga.TRIANGLES,0,3)}};
};
