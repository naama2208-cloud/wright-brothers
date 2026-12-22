/* SKY — the flight between the moments.
   A real 3D sky in front of the air: soft clouds spread along the path. The camera flies forward
   from moment to moment (P), banks into the turn and passes clouds close by — sometimes straight through one.
   WB.makeSky(canvas, STOPS) → { size(W,H), draw(P, speed, bank, mx, my, t) }   (needs three.js r128) */
window.WB=window.WB||{};
WB.makeSky=function(canvas,STOPS){
  if(!window.THREE)return{size(){},draw(){}};
  const T=THREE,D=260;   /* distance between two moments */
  let R;try{R=new T.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'high-performance'})}catch(e){return{size(){},draw(){}}}
  R.setClearColor(0x000000,0);
  const scene=new T.Scene();scene.fog=new T.Fog(0x1a1aa8,80,560);
  const cam=new T.PerspectiveCamera(58,1,1,900);

  /* one soft cloud, painted once: many overlapping blurred puffs */
  /* computed pixel by pixel (canvas gradients are dithered by the browser, and that dither turned into coloured specks when a cloud was enlarged) */
  const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d'),im=g.createImageData(256,256);
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const puffs=[...Array(46)].map(()=>({x:128+(rnd()-.5)*150,y:128+(rnd()-.5)*70,r:26+rnd()*58}));
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){let a=0;
    for(const p of puffs){const d=Math.hypot(x-p.x,y-p.y)/p.r;if(d<1){const k=1-d;a+=.22*k*k*(3-2*k)}}
    const o=(y*256+x)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=Math.min(255,a*255)}
  g.putImageData(im,0,0);
  const tex=new T.CanvasTexture(cv);tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
  const tints=[0x9cc0f4,0x7aa6ee,0x4f86e6,0xe9dcc6,0xbcd0ee];   /* taken from the air itself, not white clouds */

  /* clouds along the path: most at the sides (they rush past), a few in the corridor between moments (you fly through) */
  const clouds=[],end=-(STOPS-1)*D-260;
  function add(x,y,z,s,o){const m=new T.SpriteMaterial({map:tex,color:tints[(Math.abs(x*7+z)|0)%tints.length],transparent:true,depthWrite:false,opacity:o,fog:true});
    const sp=new T.Sprite(m);sp.position.set(x,y,z);sp.scale.set(s*1.7,s,1);sp.userData={o,ph:Math.random()*6.28};scene.add(sp);clouds.push(sp)}
  for(let z=60;z>end;z-=16){
    const side=Math.random()<.5?-1:1;
    add(side*(48+Math.random()*150),-40+Math.random()*90,z+(Math.random()-.5)*8,40+Math.random()*80,.18+Math.random()*.2);
  }
  for(let i=0;i<STOPS-1;i++)for(let k=0;k<3;k++){   /* the cloud bank you pass through between two moments */
    add((Math.random()-.5)*70,(Math.random()-.5)*30,-(i+.5)*D+(k-1)*14,70+Math.random()*50,.32)}

  const size=(w,h)=>{R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  function draw(P,speed,bank,mx,my,t){
    cam.position.set(mx*10+Math.sin(t*.4)*1.5,my*6+Math.sin(t*.53)*1.2-Math.sin(Math.PI*(P%1))*6,-P*D);   /* dips a little in the middle of each flight */
    cam.rotation.set(my*.03+speed*.05,-mx*.05,bank*.06);
    cam.fov=58+speed*14;cam.updateProjectionMatrix();
    for(const c of clouds){const dz=c.position.z-cam.position.z;   /* clouds near the moments thin out so the words stay clear */
      const near=Math.min(1,Math.abs(dz)/40);c.material.opacity=c.userData.o*(.35+.65*near)*(dz>8?0:1);
      c.position.x+=Math.sin(t*.2+c.userData.ph)*.01}
    R.render(scene,cam)}
  return{size,draw};
};
