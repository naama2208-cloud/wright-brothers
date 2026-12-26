/* The air: sky meets sand, as a computed fluid — shared by the site and /fly.
   WB.makeAir(canvas) → {size(W,H), draw(T,K,wing,mouse)}; wing = {x,y,rx,ry} in CSS px, mouse = {x,y,on}. */
window.WB=window.WB||{};
WB.makeAir=function(canvas,AS=.5){
const FS=`precision highp float;
uniform vec2 R,PX;uniform float T,K,Z,MIST;uniform vec4 Wg;uniform vec3 M;
float h(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}   /* sin-free hash: stays clean on Mac GPUs (the old one broke into speckles) */
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.45;}return s/.85;}
float th(float v){float e=exp(2.*clamp(v,-9.,9.));return (e-1.)/(e+1.);}
float defl(vec2 p,vec2 o,float w,float a){return a*R.y*th((p.y-o.y)/(R.y*.1))*exp(-pow((p.x-o.x)/w,2.));}
vec3 C(float r,float g,float b){return vec3(r,g,b)/255.;}
vec3 pal(float v){
 vec3 c=mix(C(10.,10.,110.),C(20.,20.,180.),smoothstep(0.,.3,v));   /* the blue: #1414B4 */
 c=mix(c,C(62.,112.,232.),smoothstep(.3,.52,v));   /* lighter blue, not violet */c=mix(c,C(170.,196.,236.),smoothstep(.52,.72,v));c=mix(c,C(206.,204.,196.),smoothstep(.66,.8,v));
 c=mix(c,C(222.,208.,186.),smoothstep(.72,.88,v));return mix(c,C(240.,230.,214.),smoothstep(.88,1.,v));}
vec3 field(vec2 p,float y,vec2 g0){
 /* the air as a computed fluid: noise warped by noise warped by noise, drifting left→right */
 vec2 q=vec2(p.x/R.y*.62,y/R.y*.62); /* no sideways wind: the air only comes toward you */
 vec2 a=vec2(fbm(q+vec2(0.,T*.03)),fbm(q+vec2(5.2,1.3)+vec2(T*.02,-T*.02)));
 vec2 b=vec2(fbm(q+3.5*a+vec2(1.7,9.2)+T*.05),fbm(q+3.5*a+vec2(8.3,2.8)-T*.04));
 vec2 qb=q+3.*b;float f=fbm(qb);
 /* light it like a sculpted surface: the folds catch the light */
 float e=.012;vec3 nn=normalize(vec3(-(fbm(qb+vec2(e,0.))-f)/e*.2,-(fbm(qb+vec2(0.,e))-f)/e*.2,1.)); /* smooth normals from the field itself */
 vec3 L=normalize(vec3(-.4,.6,.7));float dif=max(dot(nn,L),0.);float spec=pow(max(dot(reflect(-L,nn),vec3(0,0,1)),0.),14.);
 float g=pow(clamp((g0.x-.15)/.85,0.,1.),1.05);
 float v=clamp(f*.9+.8*g-.42+.12*(b.x-.5),0.,1.);
 vec3 c=pal(v)*(.7+.46*dif)+spec*.3*vec3(1.,.97,.92);
 /* fine flow lines inside the fluid, like data */
 float rid=1.-abs(2.*fract(f*5.+b.y*1.5)-1.);c+=smoothstep(.96,1.,rid)*.08*vec3(.65,.8,1.);
 /* AIR TEXTURE: filaments combed along the flow, finer streamlines, and a smoky grain — so the air is felt, not just seen */
 float fil=fbm(qb*vec2(7.,1.6)+b*5.+vec2(0.,T*.04));                        /* long fibres, stretched by the same warp */
 float lum=dot(c,vec3(.3,.59,.11));
 c*=.88+.26*fil;c+=smoothstep(.5,.88,fil)*mix(.11,.05,lum)*vec3(.45,.68,1.);   /* fibres show in the deep blue too */
 float rid2=1.-abs(2.*fract(f*13.+b.x*3.+fil*.8)-1.);c+=smoothstep(.97,1.,rid2)*mix(.09,.05,lum)*vec3(.6,.78,1.);  /* thin streamlines */
 return c;}
/* FLIGHT: the camera flies forward into the air (Z). Two copies of the field, one twice the size of the other,
   endlessly zoom toward you and cross-fade: an infinite flight through the same air. Near layers follow the mouse more. */
void main(){vec2 p=gl_FragCoord.xy,ctr=R*.5;
 float dm=M.z*defl(p,M.xy,R.y*.15,.03);vec2 g0=p/R;
 vec3 acc=vec3(0.);float ws=0.;
 for(int k=0;k<2;k++){float t=fract(Z+.5*float(k)),sc=exp2(t);float id=floor(Z+.5*float(k))+float(k)*7.;
  vec2 pc=(p-ctr-PX*R.y*.06*t)/sc+ctr+vec2(sin(id*1.7),cos(id*2.3))*R.y*.9;
  float w=sin(3.14159*t);acc+=field(pc,pc.y-dm,g0)*w;ws+=w;}
 vec3 c=acc/max(ws,1e-3);
 float lm=dot(c,vec3(.3,.59,.11)),mm=smoothstep(.05,.42,lm);c=mix(c,mix(vec3(.62,.645,.68),vec3(.955,.96,.965),mm),MIST);   /* mist: the same currents, drawn as grey banks of fog you can see moving */   /* the blue air turns into the morning mist around the workshop */
 c=mix(C(10.,10.,110.),c,K);
 gl_FragColor=vec4(c,1.);}`;   /* no grain: no dots */
const ga=canvas.getContext('webgl');let W=0,H=0;const U={};
if(ga){const sh=(t,src)=>{const s=ga.createShader(t);ga.shaderSource(s,src);ga.compileShader(s);return s},pr=ga.createProgram();
 ga.attachShader(pr,sh(ga.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));ga.attachShader(pr,sh(ga.FRAGMENT_SHADER,FS));ga.linkProgram(pr);ga.useProgram(pr);
 ga.bindBuffer(ga.ARRAY_BUFFER,ga.createBuffer());ga.bufferData(ga.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),ga.STATIC_DRAW);ga.enableVertexAttribArray(0);ga.vertexAttribPointer(0,2,ga.FLOAT,false,0,0);
 ['R','T','K','Wg','M','Z','PX','MIST'].forEach(k=>U[k]=ga.getUniformLocation(pr,k))}
return {gl:ga,AS,
 size(w,h){W=w;H=h;canvas.width=W*AS|0;canvas.height=H*AS|0;if(ga)ga.viewport(0,0,canvas.width,canvas.height)},
 draw(T,K,wing,m,z=0,px=0,py=0,mist=0){if(!ga)return;ga.uniform1f(U.Z,z);ga.uniform1f(U.MIST,mist);ga.uniform2f(U.PX,px,py);ga.uniform2f(U.R,canvas.width,canvas.height);ga.uniform1f(U.T,T);ga.uniform1f(U.K,K);
  ga.uniform4f(U.Wg,wing.x*AS,(H-wing.y)*AS,wing.rx*AS,wing.ry*AS);ga.uniform3f(U.M,m.x*AS,(H-m.y)*AS,m.on?1:0);ga.drawArrays(ga.TRIANGLES,0,3)}};
};
