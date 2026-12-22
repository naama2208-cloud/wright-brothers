/* JOURNEY — walking into two photographs (no words).
   The Dayton workshop, then the dunes at Kitty Hawk. Each photo has a hand-drawn depth map: as the camera
   moves in, near things grow faster than far ones and the mouse looks around, so the picture opens up like a room.
   Beats (camera targets) live in BEATS below: c = point looked at (0–1, from top-left), z = zoom, cool = colour cooling.
   WB.makeJourney(canvas) → { size(W,H), draw(s, mx, my, t) }   s = journey position (0 … BEATS.length-1) */
window.WB=window.WB||{};
WB.BEATS=[
  {img:0,c:[.50,.52],z:1.08,cool:0},   /* standing at the entrance of the workshop */
  {img:0,c:[.31,.58],z:1.9,cool:0},   /* the bench: raw wood, wire, plane, vise */
  {img:0,c:[.64,.6],z:1.5,cool:.1},  /* something long under cloth */
  {img:0,c:[.76,.47],z:2.2,cool:.65}, /* the wind box: the light cools */
  {img:0,c:[.46,.36],z:4.2,cool:.3,bloom:1}, /* through the open doors, into the light */
  {img:1,c:[.50,.47],z:1.18,cool:.2},  /* out on the dunes at Kitty Hawk */
  {img:1,c:[.6,.45],z:1.35,cool:.2}   /* the shed; the invitation arrives */
];
WB.makeJourney=function(cv){
  const g=cv.getContext('webgl',{premultipliedAlpha:false});if(!g)return{size(){},draw(){}};
  const vs='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}';
  const fs=`precision highp float;varying vec2 v;
  uniform sampler2D I0,D0,I1,D1;uniform vec2 R,M,C0,C1;uniform float Z0,Z1,X,COOL,BLOOM,T,A,CURVE,DIM;
  vec2 fit(vec2 p){float ar=R.x/R.y,ia=1344./756.;return ar>ia?vec2(p.x,(p.y-.5)*ia/ar+.5):vec2((p.x-.5)*ar/ia+.5,p.y);}
  vec3 shot(sampler2D I,sampler2D D,vec2 c,float z,float curve){
    vec2 s=fit(vec2(v.x,1.-v.y));                                    /* screen → image space, y down */
    if(curve>0.){float dx=s.x-.5;s.x=.5+asin(clamp(dx*1.2,-.99,.99))/1.2;s.y=.5+(s.y-.5)*(1.+dx*dx*.35*curve);} /* the dunes wrap around you */
    vec2 q=c+(s-.5)/z;
    for(int i=0;i<3;i++){float d=texture2D(D,q).r;                   /* 1 near · 0 far */
      float zz=z*(1.+(z-1.)*.22*d);q=c+(s-.5)/zz-M*(.004+d*.022)/z;}
    q=clamp(q,vec2(.002),vec2(.998));
    return texture2D(I,q).rgb;}
  void main(){
    vec3 a=shot(I0,D0,C0,Z0,0.),b=shot(I1,D1,C1,Z1,CURVE),c=mix(a,b,X);
    float l=dot(c,vec3(.299,.587,.114));c=mix(c,mix(vec3(l),vec3(l*.86,l*.95,l*1.12),.8),COOL*.55);   /* cool grading */
    c=mix(c,vec3(.96,.95,.92),BLOOM);                                                                  /* daylight through the doors */
    c*=1.-DIM*.38;                                                                                     /* the dunes darken a little under the invitation */
    c*=1.-.42*pow(length(v-.5)*1.2,2.);
    c+=(fract(sin(dot(v*R+T,vec2(12.9898,78.233)))*43758.5)-.5)*.04;                                 /* grain */
    gl_FragColor=vec4(c,A);}`;
  const sh=(t,src)=>{const o=g.createShader(t);g.shaderSource(o,src);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(o));return o},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,vs));g.attachShader(p,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(p);g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const U={};['I0','D0','I1','D1','R','M','C0','C1','Z0','Z1','X','COOL','BLOOM','T','A','CURVE','DIM'].forEach(k=>U[k]=g.getUniformLocation(p,k));
  let ready=0;
  function tex(src,unit,name){const t=g.createTexture(),im=new Image();im.onload=()=>{g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,t);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(w=>g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE));
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(U[name],unit);ready++};im.src=src}
  tex('assets/journey/workshop.jpg',0,'I0');tex('assets/journey/workshop-depth.png',1,'D0');
  tex('assets/journey/kittyhawk.jpg',2,'I1');tex('assets/journey/kittyhawk-depth.png',3,'D1');
  const B=WB.BEATS,lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k);
  /* where the camera is at journey position s */
  function cam(s){const i=Math.max(0,Math.min(B.length-2,Math.floor(s))),k=ease(Math.max(0,Math.min(1,s-i))),a=B[i],b=B[i+1];
    return{a,b,k,c:[lerp(a.c[0],b.c[0],k),lerp(a.c[1],b.c[1],k)],z:lerp(a.z,b.z,k),cool:lerp(a.cool,b.cool,k)}}
  return{
    size(w,h){const d=Math.min(devicePixelRatio,1.5);cv.width=w*d|0;cv.height=h*d|0;g.viewport(0,0,cv.width,cv.height)},
    draw(s,mx,my,t,alpha){if(ready<4||alpha<=0)return;
      const q=cam(s);
      /* the doors → dunes crossing: the workshop zooms into the light, the dunes arrive out of it */
      const door=B.findIndex(b=>b.bloom),x=Math.max(0,Math.min(1,(s-door)/1));
      const bloom=s<door?Math.max(0,1-Math.abs(s-door)*2.2):Math.max(0,1-x*2.2);
      const wz=s<=door?q.z:B[door].z*(1+x*1.5), wc=s<=door?q.c:B[door].c;
      const kc=s<=door?B[door+1].c:q.c, kz=s<=door?B[door+1].z*1.15:q.z;
      g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.M,mx,my);
      g.uniform2f(U.C0,wc[0],wc[1]);g.uniform1f(U.Z0,wz);g.uniform2f(U.C1,kc[0],kc[1]);g.uniform1f(U.Z1,kz);
      g.uniform1f(U.X,x>0?Math.min(1,x*1.4):0);g.uniform1f(U.COOL,q.cool);g.uniform1f(U.BLOOM,Math.min(.92,bloom));g.uniform1f(U.T,t);g.uniform1f(U.A,alpha);g.uniform1f(U.CURVE,1);g.uniform1f(U.DIM,Math.max(0,Math.min(1,s-(B.length-2))));
      g.drawArrays(g.TRIANGLES,0,3)}};
};
