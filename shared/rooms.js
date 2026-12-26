/* ROOMS — the Wright Cycle Co., Dayton, as a real 3D space built around two photographs.
   Each photo is projected from the camera that "took" it onto simple geometry (floor, walls, ceiling, the counter),
   so walking forward gives true parallax instead of a stretched picture.
   shop  (assets/journey/shop.jpg)    : the bicycle shop; its back door is a real door that swings open.
   room  (assets/journey/curtain.jpg) : the back workshop; the muslin curtain is real cloth moving in the draft.
   WB.makeRooms(canvas,cfg) → { size(w,h), draw(P,sp,bank,pxs,pys,t) → {bloom,calm} }
   Measurements come from the photos (focal 726px at 1344×756, eye height 1.29 m). */
window.WB=window.WB||{};
WB.makeRooms=function(canvas,cfg){
  const LAUNCHED=/[?&]launch\b/.test(location.search)||Date.now()>=new Date((window.WB_CONFIG&&WB_CONFIG.launch)||'2027-01-25T12:00:00+02:00').getTime();
  const T=THREE,ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
  const R=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor(0x2a2018);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,16/9,.05,60);
  const L=new T.TextureLoader(),tex=src=>{const t=L.load(src);t.anisotropy=R.capabilities.getMaxAnisotropy();t.minFilter=T.LinearMipmapLinearFilter;return t};
  const F=726,W0=1344,H0=756,VFOV=2*Math.atan(H0/2/F)*180/Math.PI;   /* the photos' lens */
  function photoCam(z,cy=H0/2,y=0){const c=new T.PerspectiveCamera(VFOV,W0/H0,.05,60);c.position.set(0,y,z);c.updateMatrixWorld();c.updateProjectionMatrix();
    const m=new T.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);if(cy!==H0/2)m.premultiply(new T.Matrix4().set(1,0,0,0,0,1,0,(H0/2-cy)/(H0/2),0,0,1,0,0,0,0,1));return m}
  const px=(x,D)=>(x-W0/2)/F*D,py=(y,D)=>(H0/2-y)/F*D;   /* photo pixel at depth D → metres */

  /* projective material: every pixel looks itself up in the photo, as seen from where the photo was taken */
  const VS=`uniform mat4 pm;varying vec4 vp;varying vec3 vw;void main(){vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;vp=pm*w;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const FS=`uniform sampler2D map;uniform mat4 pm;uniform float hole,lit,nearZ;uniform vec4 holeR;varying vec4 vp;varying vec3 vw;
    void main(){if(hole>.5&&vw.x>holeR.x&&vw.x<holeR.z&&vw.y<holeR.w)discard;
      vec3 q=vw;if(q.z>nearZ)q.z=nearZ-(q.z-nearZ)*.45;   /* the strip right in front of where the photo was taken is not in it: borrow the boards just beyond */
      vec4 vp=pm*vec4(q,1.);if(vp.w<=0.)discard;vec2 uv=vp.xy/vp.w*.5+.5;uv=clamp(uv,.001,.999);
      gl_FragColor=vec4(texture2D(map,uv).rgb*lit,1.);}`;
  const proj=(map,pm,o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,
    uniforms:{map:{value:map},pm:{value:pm},hole:{value:o.hole?1:0},holeR:{value:o.holeR||new T.Vector4()},lit:{value:1},nearZ:{value:o.nearZ??99}}});
  function quad(mat,pts){   /* a flat face through 4 corners (counter-clockwise) */
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex([0,1,2,0,2,3]);
    const m=new T.Mesh(g,mat);scene.add(m);return m}
  function box(mat,x0,x1,y0,y1,z0,z1){   /* the faces of a room seen from inside: floor, ceiling, walls, back */
    return [quad(mat,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]),quad(mat,[[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]]),
    quad(mat,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]),quad(mat,[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]])]}

  /* ---------- ink on cloth and paper ---------- */
  const fabricT=tex('assets/journey/fabric.jpg');fabricT.wrapS=fabricT.wrapT=T.MirroredRepeatWrapping;
  const GRAIN=(()=>{const g=document.createElement('canvas');g.width=g.height=256;const x=g.getContext('2d'),d=x.createImageData(256,256);
    for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=255;d.data[i+3]=150+Math.random()*105}x.putImageData(d,0,0);return g})();
  const SERIF='"Cormorant Garamond",Georgia,serif',MONO='"IBM Plex Mono","Courier New",monospace',TYPE='"Courier Prime","Courier New",monospace';
  function spaced(x,s,px,cx,y,track,font=MONO,weight=500){x.font=`${weight} ${px}px ${font}`;const cs=[...s.toUpperCase()],w=cs.reduce((a,c)=>a+x.measureText(c).width+track,-track);
    let p=cx-w/2;const al=x.textAlign;x.textAlign='left';for(const c of cs){x.fillText(c,p,y);p+=x.measureText(c).width+track}x.textAlign=al;return w}
  function wrap(x,s,cx,y,maxW,lh){const words=s.split(' ');let line='';for(const w of words){const t=line?line+' '+w:w;if(x.measureText(t).width>maxW&&line){x.fillText(line,cx,y);y+=lh;line=w}else line=t}if(line){x.fillText(line,cx,y);y+=lh}return y}
  function inked(W,H,draw){const c=document.createElement('canvas');c.width=W;c.height=H;const t=new T.CanvasTexture(c);t.anisotropy=R.capabilities.getMaxAnisotropy();
    const redo=()=>{const x=c.getContext('2d');x.clearRect(0,0,W,H);x.fillStyle='#141414';x.textAlign='center';draw(x,W,H);
      x.globalCompositeOperation='destination-in';x.fillStyle=x.createPattern(GRAIN,'repeat');x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';t.needsUpdate=true};
    redo();if(document.fonts)document.fonts.ready.then(redo);t.redo=redo;return t}

  /* ---------- the street: the storefront of 1127 West Third Street ---------- */
  const FZ=.3,ED=7.2,EY=-1.29+1.6,ECY=472,EZ=FZ+ED,frontPM=photoCam(EZ,ECY,EY),frontT=tex('assets/journey/front.jpg');
  const fx=x=>(x-W0/2)/F*ED,fy=y=>EY+(ECY-y)/F*ED;   /* street photo (taken 1.6 m up) pixel → metres on the shop front */
  const FDX0=fx(622),FDX1=fx(720),FDY1=fy(405),G=-1.29;
  const frontWall=proj(frontT,frontPM,{hole:true,holeR:new T.Vector4(FDX0,-9,FDX1,FDY1)});
  const fw0=fx(0)-6,fw1=fx(W0)+6,fwTop=fy(0)+4;
  quad(frontWall,[[fw0,G,FZ],[fw1,G,FZ],[fw1,fwTop,FZ],[fw0,fwTop,FZ]]);
  quad(proj(frontT,frontPM),[[fw0,G,EZ+2],[fw1,G,EZ+2],[fw1,G,FZ],[fw0,G,FZ]]);   /* the sidewalk and street */
  const FW=FDX1-FDX0,FH=FDY1-G,fg=new T.PlaneGeometry(FW,FH,10,20),fuv=fg.attributes.uv,fpp=fg.attributes.position,fpm=frontPM,v4=new T.Vector4();
  for(let i=0;i<fpp.count;i++){v4.set(FDX0+FW/2+fpp.getX(i),G+FH/2+fpp.getY(i),FZ+.01,1).applyMatrix4(fpm);fuv.setXY(i,v4.x/v4.w*.5+.5,v4.y/v4.w*.5+.5)}
  const fHinge=new T.Group();fHinge.position.set(FDX0,G+FH/2,FZ+.01);scene.add(fHinge);
  const fLeaf=new T.Mesh(fg,new T.MeshBasicMaterial({map:frontT,side:T.DoubleSide}));fLeaf.position.x=FW/2;fHinge.add(fLeaf);

  /* ---------- the shop ---------- */
  const SD=5.6,shopPM=photoCam(0),shopT=tex('assets/journey/shop.jpg'),EYE=1.29;
  const sx0=px(352,SD),sx1=px(1000,SD),sy0=-EYE,sy1=py(185,SD);
  const DX0=px(615,SD),DX1=px(728,SD),DY1=py(252,SD);   /* the back door */
  const shopM=proj(shopT,shopPM),shopBoxM=proj(shopT,shopPM,{nearZ:-2.7}),backM=proj(shopT,shopPM,{hole:true,holeR:new T.Vector4(DX0,0,DX1,DY1)});
  box(shopBoxM,sx0,sx1,sy0,sy1,FZ,-SD);
  const back=quad(backM,[[sx0,sy0,-SD],[sx1,sy0,-SD],[sx1,sy1,-SD],[sx0,sy1,-SD]]);
  /* the counter on the right, so it stands up as you pass it (measured from its corners) */
  const cH=-.34,cz0=-1.68,cz1=-3.21,cx0=.72,cx1=1.15;
  quad(shopM,[[cx0,sy0,cz0],[cx0,sy0,cz1],[cx0,cH,cz1],[cx0,cH,cz0]]);
  quad(shopM,[[cx0,sy0,cz0],[cx1,sy0,cz0],[cx1,cH,cz0],[cx0,cH,cz0]]);
  quad(shopM,[[cx0,cH,cz0],[cx0,cH,cz1],[sx1,cH,cz1],[sx1,cH,cz0]]);
  /* the door leaf: the photo baked onto it, hinged on the left, it swings away into the workshop */
  const DW=DX1-DX0,DH=DY1-sy0,dg=new T.PlaneGeometry(DW,DH,12,24),uv=dg.attributes.uv,pp=dg.attributes.position,v=new T.Vector4();
  for(let i=0;i<pp.count;i++){v.set(DX0+DW/2+pp.getX(i),sy0+DH/2+pp.getY(i),-SD+.01,1).applyMatrix4(shopPM);uv.setXY(i,v.x/v.w*.5+.5,v.y/v.w*.5+.5)}
  const hinge=new T.Group();hinge.position.set(DX0,sy0+DH/2,-SD+.01);scene.add(hinge);
  const leaf=new T.Mesh(dg,new T.MeshBasicMaterial({map:shopT,side:T.DoubleSide}));leaf.position.x=DW/2;hinge.add(leaf);

  /* ---------- the workshop behind it ---------- */
  const WC=-5.62,WD=4.0,roomPM=photoCam(WC),roomT=tex('assets/journey/curtain.jpg');
  const wx0=px(222,WD),wx1=px(1122,WD),wy1=py(170,WD),CZ=WC-WD;
  const roomBox=box(proj(roomT,roomPM,{nearZ:WC-2.7}),wx0,wx1,sy0,wy1,-SD,CZ-.6);
  const glow=quad(new T.MeshBasicMaterial({color:0xf3d9a8}),[[wx0,sy0,CZ-.5],[wx1,sy0,CZ-.5],[wx1,wy1,CZ-.5],[wx0,wy1,CZ-.5]]);   /* the light behind the curtain */
  /* launch day: behind the curtain stands the hangar at Kitty Hawk with the glider uncovered, framed to fill the last view */
  let reveal=null;
  if(LAUNCHED){const d=(-7.62)-(CZ-.45),vh=2*d*Math.tan(VFOV*Math.PI/360)*1.02,vw=vh*W0/H0;
    reveal=new T.Mesh(new T.PlaneGeometry(vw,vh),new T.MeshBasicMaterial({map:tex('assets/journey/reveal.jpg')}));reveal.position.set(0,0,CZ-.45);scene.add(reveal);glow.visible=false}
  /* the curtain: real cloth, the photo baked onto it at rest, moving in the draft */
  const CW=wx1-wx0,CH=wy1-sy0,cg=new T.PlaneGeometry(CW,CH,96,56),cp=cg.attributes.position,cu=new T.Float32BufferAttribute(cp.count*2,2);
  for(let i=0;i<cp.count;i++){v.set(cp.getX(i),sy0+CH/2+cp.getY(i),CZ,1).applyMatrix4(roomPM);cu.setXY(i,v.x/v.w*.5+.5,v.y/v.w*.5+.5)}
  cg.setAttribute('puv',cu);
  /* the invitation, screen-printed in brand blue straight onto the curtain: it folds and moves with the cloth, never blurred */
  let RSVPZ;const PC=document.createElement('canvas');PC.width=2048;PC.height=Math.round(2048*CH/CW);const pctx=PC.getContext('2d'),print=new T.CanvasTexture(PC);
  print.anisotropy=R.capabilities.getMaxAnisotropy();
  const grain=(()=>{const g=document.createElement('canvas');g.width=g.height=256;const x=g.getContext('2d'),d=x.createImageData(256,256);
    for(let i=0;i<d.data.length;i+=4){const n=150+Math.random()*105;d.data[i]=d.data[i+1]=d.data[i+2]=255;d.data[i+3]=n}x.putImageData(d,0,0);return g})();
  const LAUNCH=new Date((cfg&&cfg.launch)||(window.WB_CONFIG&&WB_CONFIG.launch)||'2027-01-25T12:00:00+02:00');
  function printIt(){const W=PC.width,H=PC.height,x=pctx,F='"Cormorant Garamond",Georgia,serif',M='"IBM Plex Mono","Courier New",monospace';
    x.clearRect(0,0,W,H);x.fillStyle='#141414';x.textAlign='center';x.textBaseline='alphabetic';
    const who=(document.getElementById('who')||{}).textContent||'You are';
    const sp=(s,px,y,track)=>{x.font=`500 ${px}px ${M}`;const cs=[...s.toUpperCase()],w=cs.reduce((a,c)=>a+x.measureText(c).width+track,-track);let cx=W/2-w/2;x.textAlign='left';for(const c of cs){x.fillText(c,cx,y);cx+=x.measureText(c).width+track}x.textAlign='center';return w};
    sp('Kitty Hawk',26,H*.2,9);sp(who+' invited',26,H*.2+40,9);
    x.font=`italic 300 ${Math.round(H*.105)}px ${F}`;x.fillText('The launch of',W/2,H*.39);x.fillText('the first Flying Machine',W/2,H*.39+H*.115);
    sp('Monday 25.01.2027',26,H*.62,9);
    const s=Math.max(0,(LAUNCH-Date.now())/1e3|0),d=s/86400|0,hh=String(s%86400/3600|0).padStart(2,'0'),mm=String(s%3600/60|0).padStart(2,'0'),se=String(s%60).padStart(2,'0');
    x.font=`italic 300 ${Math.round(H*.045)}px ${F}`;x.fillText(`${d} days · ${hh}:${mm}:${se}`,W/2,H*.69);
    const btn=document.querySelector('#rsvp span'),said=document.getElementById('rsvp')&&document.getElementById('rsvp').classList.contains('done');
    const bw=sp(said?"You're in · see you on the 25th":"I'll be there \u2192",32,H*.8,10);
    if(!said)x.fillRect(W/2-bw/2,H*.8+16,bw,3);   /* underlined: the one thing to touch */
    x.globalCompositeOperation='destination-in';x.fillStyle=x.createPattern(grain,'repeat');x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';   /* ink broken by the weave */
    print.needsUpdate=true}
  RSVPZ={u0:.36,u1:.64,v0:.15,v1:.25};   /* where the answer is printed, in cloth coordinates (v from the bottom) */
  printIt();setInterval(printIt,1000);if(document.fonts)document.fonts.ready.then(printIt);
  const cloth=new T.Mesh(cg,new T.ShaderMaterial({side:T.DoubleSide,extensions:{derivatives:true},
    uniforms:{drop:{value:0},fall:{value:0},fade:{value:1},map:{value:roomT},fab:{value:fabricT},fabK:{value:0},print:{value:print},ink:{value:1},t:{value:0},wind:{value:.3},H:{value:CH}},
    vertexShader:`attribute vec2 puv;uniform float t,wind,H,drop,fall;varying vec2 vUv,vP;varying vec3 vw;
      void main(){vUv=puv;vP=uv;vec3 p=position;float k=1.-(p.y/H+.5);k=k*k;   /* fixed at the top rail, freest at the hem */
        float w=sin(p.x*1.7+t*1.3)*.5+sin(p.x*3.1-t*.9+1.7)*.3+sin(p.x*.8+t*.55)*.6;
        p.z+=(w*.09+.05)*wind*(.25+k)-k*k*wind*.08;p.y+=k*k*wind*.05*(.5+.5*sin(p.x*2.3+t*1.1));
        if(drop>0.){float top=1.-k;   /* the rail lets go: it drops under its own weight, the top edge folding over toward you, air catching the cloth */
          p.z+=fall*(.55*top*top+.18*sin(p.x*2.6+p.y*3.4+t*7.)+.12*sin(p.x*5.3-t*9.));
          float y=p.y-drop*H*1.2,b=-H*.5+.03;
          if(y<b){float e=b-y;y=b+abs(sin(e*7.+p.x*2.3))*.09*min(e,1.)+e*.04;p.z+=e*.7+sin(p.x*3.1+e*5.)*.12;}p.y=y;}
        vec4 wp=modelMatrix*vec4(p,1.);vw=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
    fragmentShader:`uniform sampler2D map,print,fab;uniform float ink,fabK,fade;varying vec2 vUv,vP;varying vec3 vw;
      void main(){vec3 n=normalize(cross(dFdx(vw),dFdy(vw)));float s=mix(.78,1.04,pow(abs(n.z),3.));   /* folds turned from the light go darker */
        vec3 c=texture2D(map,clamp(vUv,.001,.999)).rgb;vec3 f=texture2D(fab,(vP-vec2(.127,.074))/vec2(.746,.852)).rgb;c=mix(c,f,fabK);   /* up close it is the real muslin */
        vec4 p=texture2D(print,vP);
        c=mix(c,p.rgb*(.7+.3*dot(c,vec3(.33))),p.a*.96*ink);   /* the ink sits in the fabric: it takes the cloth's light and shade */
        gl_FragColor=vec4(c*s,fade);}`,transparent:true}));
  cloth.position.set((wx0+wx1)/2,sy0+CH/2,CZ);scene.add(cloth);

  const ray=new T.Raycaster(),mv=new T.Vector2();
  function onCloth(cx,cy){const b=canvas.getBoundingClientRect();mv.set((cx-b.left)/b.width*2-1,-(cy-b.top)/b.height*2+1);ray.setFromCamera(mv,cam);
    const h=ray.intersectObject(cloth)[0];if(!h||!h.uv)return false;const u=h.uv;return u.x>RSVPZ.u0&&u.x<RSVPZ.u1&&u.y>RSVPZ.v0&&u.y<RSVPZ.v1}
  /* ---------- the walk: one continuous camera, no cuts ---------- */
  const PATH=[[0,EZ],[1.2,EZ-.1],[2.4,FZ+1.7],[2.85,FZ+1.55],[3.4,0],[4,-4.6],[4.5,-4.75],[5,-5.75],[5.45,-7.62],[6,-7.62]];   /* holds square on the curtain for the last stretch */   /* street → front door → shop → back door → curtain */   /* ends close enough that the curtain fills the whole screen: only the cloth */   /* [P, z] — holds at the door while it opens */
  function zAt(P){P=Math.max(0,Math.min(6,P));let i=0;while(i<PATH.length-2&&P>PATH[i+1][0])i++;const [a,za]=PATH[i],[b,zb]=PATH[i+1];
    const u=(P-a)/(b-a),e=u*u*(3-2*u);return za+(zb-za)*(.35*u+.65*e)}
  let w=1,h=1,dropT=0,lastT=0;
  return{
    onCloth:(x,y)=>!LAUNCHED&&onCloth(x,y),refresh:printIt,launched:LAUNCHED,
    size(W,H){w=W;h=H;R.setSize(W,H,false);cam.aspect=W/H;
      cam.fov=VFOV*Math.max(1,(16/9)/(W/H))*.98;cam.updateProjectionMatrix()},   /* keep the photos' framing on any screen */
    draw(P,sp,bank,pxs,pys,t){
      const z=zAt(P),inside=ss(4.5,5.1,P);
      const side=-.38*ss(3.5,3.66,P)*(1-ss(3.82,3.97,P));   /* step a little left of the counter as you pass it */
      const still=1-ss(5.45,5.95,P);   /* at the invitation the view holds square on the cloth, no edges showing */
      cam.position.set((side+pxs*.12*(1-inside*.4))*still,pys*.05*still,z);
      cam.rotation.set(pys*.025*still,-pxs*.09*still,0);   /* a little look to the left and right with the mouse */
      const fo=ss(2.35,2.85,P);fHinge.rotation.y=fo*1.6;frontWall.uniforms.hole.value=fo>.002?1:0;fLeaf.visible=P<3.6;
      const open=ss(4.0,4.45,P);hinge.rotation.y=open*1.65;back.material.uniforms.hole.value=open>.002?1:0;leaf.visible=P<5.2;
      cloth.material.uniforms.t.value=t;cloth.material.uniforms.fabK.value=ss(5.35,5.9,P);if(LAUNCHED){   /* once you reach it, the curtain falls on its own, in real time, with gravity: no slow slide under the scroll */
        const dt=window.__fixedDT??Math.min(.05,Math.max(0,t-(lastT||t)));lastT=t;window.__fixedDT=window.__hold?0:window.__fixedDT;dropT=P>5.62?Math.min(1,dropT+dt/1.05):Math.max(0,dropT-dt/.6);
        const dr=dropT*dropT,u=cloth.material.uniforms;u.drop.value=dr;u.fall.value=Math.sin(Math.PI*Math.min(1,dropT*1.15));
        for(const m of roomBox)m.visible=dr<.002;u.fade.value=1-ss(.82,1,dropT)}cloth.material.uniforms.wind.value=.25+ss(4.6,6,P)*.75+sp*.5;
      R.render(scene,cam);return{bloom:0,calm:0,mist:1-ss(1.15,2.05,P),reveal:dropT}}};
};
