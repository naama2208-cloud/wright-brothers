/* WORLD — one continuous 3D place that scrolling flies through.
   The air (the quote, the declaration) → a wooden door standing in the air → it swings open as you come close →
   you pass through into the Dayton workshop (the photo as a deep relief: bench and cloth stand out, the far wall sinks back) →
   you keep walking down the room to its open back door → daylight → out onto the dunes at Kitty Hawk, where the invitation waits.
   The camera follows PATH (scroll position P → place in the world); everything sits at fixed places along it.
   WB.makeWorld(canvas, journeyCfg) → { size(W,H), draw(P, speed, bank, mx, my, t) → {bloom} }   (three.js r128) */
window.WB=window.WB||{};
WB.makeWorld=function(canvas,J){
  const none={size(){},draw(){return{bloom:0}}};if(!window.THREE)return none;
  const T=THREE;let R;try{R=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){return none}
  R.setClearColor(0x000000,0);
  const BLUE=0x1a1aa8,MISTC=new T.Color(0xdcdde0),scene=new T.Scene();scene.fog=new T.Fog(BLUE,80,560);
  const cam=new T.PerspectiveCamera(58,1,.5,1200),L=new T.TextureLoader();
  const ss=(a,b,x)=>{const k=Math.min(1,Math.max(0,(x-a)/(b-a)));return k*k*(3-2*k)};
  const find=c=>J.stills.find(s=>s.chapter===c);

  /* ---------- where things are (z goes forward into the screen as negative) ---------- */
  const Z={door:-610,shop:-740,dunes:-870};
  /* scroll → camera: [P, z, x, y]. Stops: 0 line · 1 declaration · 2 the door · 3 deep in the workshop · 4 the dunes + invitation */
  /* at the door the camera holds still while the doors swing open (2 → 2.35), then walks in through them and on down the room */
  const PATH=[[0,0,0,0],[1,-260,0,0],[2,-520,0,-4],[2.35,-523,0,-5],[2.75,-606,0,-10],[3,-648,-5,9],[3.3,-718,-13,24],[3.45,-738,-13,24],[3.6,-752,-13,24],[4,-790,-13,24]];
  /* smooth through all the points (monotone cubic): the camera never slows to a stop between them, and never overshoots */
  const TANG=[1,2,3].map(c=>{const n=PATH.length,d=[],m=[];
    for(let i=0;i<n-1;i++)d.push((PATH[i+1][c]-PATH[i][c])/(PATH[i+1][0]-PATH[i][0]));
    m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
    for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],h=a*a+b*b;if(h>9){const t=3/Math.sqrt(h);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
    return m});
  function at(P){P=Math.min(PATH[PATH.length-1][0],Math.max(0,P));let i=0;while(i<PATH.length-2&&P>PATH[i+1][0])i++;
    const a=PATH[i],b=PATH[i+1],h=b[0]-a[0],t=(P-a[0])/h,t2=t*t,t3=t2*t;
    return[1,2,3].map(c=>(2*t3-3*t2+1)*a[c]+(t3-2*t2+t)*h*TANG[c-1][i]+(-2*t3+3*t2)*b[c]+(t3-t2)*h*TANG[c-1][i+1])}

  /* ---------- clouds: only in the open air before the door ---------- */
  const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d'),im=g.createImageData(256,256);
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const puffs=[...Array(46)].map(()=>({x:128+(rnd()-.5)*110,y:128+(rnd()-.5)*50,r:22+rnd()*44}));   /* every puff stays inside the texture: no hard cut edges */
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){let a=0;for(const p of puffs){const d=Math.hypot(x-p.x,y-p.y)/p.r;if(d<1){const k=1-d;a+=.22*k*k*(3-2*k)}}
    const o=(y*256+x)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=Math.min(255,a*255)}
  g.putImageData(im,0,0);const ctex=new T.CanvasTexture(cv);ctex.minFilter=T.LinearMipmapLinearFilter;
  const tints=[0x9cc0f4,0x7aa6ee,0x4f86e6,0xe9dcc6,0xbcd0ee],clouds=[];
  function cloud(x,y,z,s,o){const m=new T.SpriteMaterial({map:ctex,color:tints[(Math.abs(x*7+z)|0)%tints.length],transparent:true,depthWrite:false,opacity:o,fog:true});
    const sp=new T.Sprite(m);sp.position.set(x,y,z);sp.scale.set(s*1.7,s,1);sp.userData={o,ph:rnd()*6.28,base:m.color.clone()};scene.add(sp);clouds.push(sp)}
  for(let z=60;z>Z.door+70;z-=16){const side=rnd()<.5?-1:1;cloud(side*(48+rnd()*150),-40+rnd()*90,z,40+rnd()*80,.18+rnd()*.2)}
  for(let z=Z.door-10;z>Z.door-400;z-=22){const side=rnd()<.5?-1:1;cloud(side*(60+rnd()*160),-30+rnd()*80,z,60+rnd()*90,.2)}   /* the air around the door, seen past its edges */
  for(let i=0;i<2;i++)for(let k=0;k<3;k++)cloud((rnd()-.5)*70,(rnd()-.5)*30,-(i+.5)*260+(k-1)*14,70+rnd()*50,.32);   /* banks between the line, the declaration and the door */

  /* ---------- the workshop seen from outside, standing in the air; its real doors open ---------- */
  const FW=170,FH=FW*756/1344,DOOR={u0:490/1344,u1:860/1344,v0:286/756,v1:656/756};   /* the doors' place in the facade photo */
  const DW=(DOOR.u1-DOOR.u0)*FW,DH=(DOOR.v1-DOOR.v0)*FH,DX=((DOOR.u0+DOOR.u1)/2-.5)*FW,DY=(.5-(DOOR.v0+DOOR.v1)/2)*FH;
  const doorGroup=new T.Group();doorGroup.position.set(DX,DY,Z.door+.6);scene.add(doorGroup);
  function leaf(src,side){const p=new T.Group();p.position.x=side*DW/2;doorGroup.add(p);
    const tex=L.load(src);tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=R.capabilities.getMaxAnisotropy();
    const m=new T.Mesh(new T.PlaneGeometry(DW/2,DH),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false}));m.position.x=-side*DW/4;p.add(m);leaves.push(m);return p}
  const leaves=[];const leftLeaf=leaf('assets/journey/door-left.jpg',-1),rightLeaf=leaf('assets/journey/door-right.jpg',1);

  /* ---------- the photographs as deep reliefs ---------- */
  const VS=`uniform sampler2D dep;uniform float relief;varying vec2 vUv;varying float vFog;
    void main(){vUv=uv;vec3 p=position;p.z+=texture2D(dep,uv).r*relief;vec4 mv=modelViewMatrix*vec4(p,1.);vFog=smoothstep(140.,560.,-mv.z);gl_Position=projectionMatrix*mv;}`;
  const FS=`uniform sampler2D map;uniform vec3 fogC;uniform float alpha,feather,dim,aMask,hole;uniform vec4 aRect,cut;varying vec2 vUv;varying float vFog;
    void main(){if(hole>.5&&vUv.x>cut.x&&vUv.x<cut.z&&1.-vUv.y>cut.y&&1.-vUv.y<cut.w)discard;   /* the doorway: the real doors are drawn there instead */
      vec3 c=texture2D(map,vUv).rgb;float fw=.08*max(1.,feather),e=mix(1.,smoothstep(0.,fw,vUv.x)*smoothstep(1.,1.-fw,vUv.x)*smoothstep(0.,fw*1.3,vUv.y)*smoothstep(1.,1.-fw*1.3,vUv.y),min(1.,feather));
      if(feather>1.){vec2 q=vUv*vec2(6.,4.);vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5),c2=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5),d=fract(sin(dot(i+vec2(1,1),vec2(127.1,311.7)))*43758.5);float n=mix(mix(a,b,f.x),mix(c2,d,f.x),f.y);e=smoothstep(.05,1.,e*1.3-(n-.35)*.9*(1.-e));}   /* mist eats the edges unevenly: no straight sides */
      c*=1.-dim*(.55-.25*vUv.y);   /* under the invitation the scene darkens a little (more at the top, where the words are) */
      vec2 f=gl_FragCoord.xy;float hole=step(aRect.x,f.x)*step(f.x,aRect.z)*step(aRect.y,f.y)*step(f.y,aRect.w);   /* until you step through, the room is seen only inside the doorway */
      gl_FragColor=vec4(mix(c,fogC,vFog*.9),e*alpha*mix(1.,hole,aMask));}`;
  function sheet(st,w,relief,zBase,feather){const mat=new T.ShaderMaterial({uniforms:{map:{value:(t=>{t.anisotropy=R.capabilities.getMaxAnisotropy();t.minFilter=T.LinearMipmapLinearFilter;return t})(L.load(st.src))},dep:{value:L.load(st.depth||st.src.replace('.jpg','-depth.png'))},
      relief:{value:relief},fogC:{value:new T.Color(BLUE)},alpha:{value:0},feather:{value:feather},dim:{value:0},aMask:{value:0},aRect:{value:new T.Vector4(0,0,0,0)},hole:{value:0},cut:{value:new T.Vector4(0,0,0,0)}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:true});
    const m=new T.Mesh(new T.PlaneGeometry(w,w*756/1344,160,90),mat);m.position.set(0,0,zBase);m.renderOrder=-1;scene.add(m);return m}
  const facade=sheet({src:'assets/journey/facade.jpg'},FW,6,Z.door,2.6);facade.material.uniforms.hole.value=1;facade.material.uniforms.cut.value.set(DOOR.u0,DOOR.v0,DOOR.u1,DOOR.v1);
  const shop=sheet(find('workshop'),330,58,Z.shop,.6),dunes=sheet(find('dunes'),400,30,Z.dunes,.12);   /* big and close: it fills the view from the moment you step out */

  const size=(w,h)=>{R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  function draw(P,speed,bank,mx,my,t){
    const [z,x0,y0]=at(P),out=P>3.4,x=out?0:x0,y=out?2:y0,calm=1-ss(1.7,1.95,P)*(1-ss(3.5,3.75,P));   /* from the door to the dunes: a steady camera, no sway, no tilt */
    const look=.35+.65*calm;
    cam.position.set(x+mx*10*look+Math.sin(t*.4)*1.2*calm,y+my*6*look+Math.sin(t*.53)*calm,z);
    cam.rotation.set((my*.03+speed*.04)*calm,-mx*.05*look,bank*.06*calm);
    const fov=58+speed*12*calm;if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}
    /* the facade: hold still while its doors swing open inward, then walk through */
    const open=ss(2.02,2.35,P);leftLeaf.rotation.y=open*1.55;rightLeaf.rotation.y=-open*1.55;
    const fa=ss(1.55,1.98,P)*(1-ss(2.62,2.72,P));facade.material.uniforms.alpha.value=fa;for(const l of leaves)l.material.opacity=ss(1.55,1.98,P);   /* the house only comes out of the mist once the letter has gone */doorGroup.visible=P<2.72;
    /* the doorway's rectangle on screen (device pixels), so the room shows only through it until you pass */
    const buf=R.getDrawingBufferSize(new T.Vector2()),pts=[[-DW/2,-DH/2],[DW/2,DH/2]].map(([dx,dy])=>{const v=new T.Vector3(DX+dx,DY+dy,Z.door).project(cam);return[(v.x*.5+.5)*buf.x,(v.y*.5+.5)*buf.y]});
    shop.material.uniforms.aRect.value.set(Math.min(pts[0][0],pts[1][0]),Math.min(pts[0][1],pts[1][1]),Math.max(pts[0][0],pts[1][0]),Math.max(pts[0][1],pts[1][1]));
    shop.material.uniforms.aMask.value=cam.position.z>Z.door+1?1:0;
    /* the workshop appears through the opening door, and lets go into daylight at its back door */
    shop.material.uniforms.alpha.value=ss(1.9,2.1,P)*(1-ss(3.32,3.46,P));   /* already there behind the doors before they open */
    dunes.material.uniforms.alpha.value=ss(3.38,3.6,P);dunes.material.uniforms.dim.value=ss(3.7,4,P)*.6;
    for(const c of clouds){const dz=c.position.z-cam.position.z,near=Math.min(1,Math.abs(dz)/40);c.material.opacity=c.userData.o*(.35+.65*near)*(dz>8?0:1)*(1-ss(2.2,2.5,P))}
    /* mist: the world around the workshop turns from blue air to pale morning fog, so the building stands in its own weather */
    const mist=ss(1.35,1.95,P);scene.fog.color.setHex(BLUE).lerp(MISTC,mist);facade.material.uniforms.fogC.value.copy(scene.fog.color);
    for(const c of clouds)c.material.color.copy(c.userData.base).lerp(MISTC,mist*.85);
    R.render(scene,cam);
    return{bloom:ss(3.14,3.36,P)*(1-ss(3.4,3.66,P)),calm,mist:ss(1.35,1.95,P)}}   /* the light of the open back door */
  return{size,draw};
};
