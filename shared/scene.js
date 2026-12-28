/* SCENE — the whole site is one 3D world, one camera, one renderer.
   In front: a wall of moving fog. On it, a bicycle drawn in one line; its lines flow into the wing, the wing fills black.
   The wing's notch is a real opening in the fog wall: the camera flies through it into the hangar at Kitty Hawk,
   up to the muslin curtain with the invitation screen-printed on it. On launch day the curtain falls on the glider.
   The hangar photo (assets/journey/hangar.jpg) is projected from where it was taken onto floor, walls and ceiling; the curtain is real cloth.
   WB.makeScene(canvas,cfg) → { size(w,h), draw(P,sp,bank,pxs,pys,t) → {reveal}, onCloth, refresh, launched } */
window.WB=window.WB||{};
WB.makeScene=function(canvas,cfg){
  const LAUNCHED=/[?&]launch\b/.test(location.search)||Date.now()>=new Date((window.WB_CONFIG&&WB_CONFIG.launch)||'2027-01-25T12:00:00+02:00').getTime();
  const T=THREE,ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
  const R=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor(0x2a2018);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,16/9,.05,60);
  const L=new T.TextureLoader(),tex=src=>{const t=L.load(src);t.anisotropy=R.capabilities.getMaxAnisotropy();t.minFilter=T.LinearMipmapLinearFilter;return t};
  const F=726,W0=1344,H0=756,VFOV=2*Math.atan(H0/2/F)*180/Math.PI;
  const pc=new T.PerspectiveCamera(VFOV,W0/H0,.05,60);pc.position.set(0,0,0);pc.updateMatrixWorld();pc.updateProjectionMatrix();
  const PM=new T.Matrix4().multiplyMatrices(pc.projectionMatrix,pc.matrixWorldInverse);

  /* measured from the photo: curtain 250–1095 px wide, 148–598 px tall; eye 1.6 m above the floor */
  const EYE=1.6,CD=EYE*F/(598-H0/2),px=x=>(x-W0/2)/F*CD,py=y=>(H0/2-y)/F*CD;
  const X0=px(250),X1=px(1095),Y0=-EYE,Y1=py(148),CZ=-CD,TOP=py(95);
  const photo=tex('assets/journey/hangar.jpg');
  const VS=`uniform mat4 pm;varying vec3 vw;void main(){vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const FS=`uniform sampler2D map;uniform mat4 pm;varying vec3 vw;void main(){vec3 q=vw;if(q.z>-2.2)q.z=-2.2-(q.z+2.2)*.45;   /* right in front of the lens is not in the photo: borrow what lies just beyond */
    vec4 v=pm*vec4(q,1.);if(v.w<=0.)discard;vec2 uv=clamp(v.xy/v.w*.5+.5,.001,.999);gl_FragColor=vec4(texture2D(map,uv).rgb,1.);}`;
  const projM=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,uniforms:{map:{value:photo},pm:{value:PM}}});
  const quad=(pts,mat=projM)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex([0,1,2,0,2,3]);const m=new T.Mesh(g,mat);scene.add(m);return m};
  const WX=4.6,Z1=.15;   /* the hangar is wider than the curtain: its side walls stand out at ±4.6 m */
  const room=[quad([[-WX,Y0,Z1],[WX,Y0,Z1],[WX,Y0,CZ-1],[-WX,Y0,CZ-1]]),quad([[-WX,TOP,Z1],[-WX,TOP,CZ-1],[WX,TOP,CZ-1],[WX,TOP,Z1]]),
    quad([[-WX,Y0,Z1],[-WX,Y0,CZ-1],[-WX,TOP,CZ-1],[-WX,TOP,Z1]]),quad([[WX,Y0,Z1],[WX,TOP,Z1],[WX,TOP,CZ-1],[WX,Y0,CZ-1]]),
    quad([[-WX,Y0,CZ-.02],[X0,Y0,CZ-.02],[X0,TOP,CZ-.02],[-WX,TOP,CZ-.02]]),quad([[X1,Y0,CZ-.02],[WX,Y0,CZ-.02],[WX,TOP,CZ-.02],[X1,TOP,CZ-.02]]),
    quad([[X0,Y1,CZ-.02],[X1,Y1,CZ-.02],[X1,TOP,CZ-.02],[X0,TOP,CZ-.02]])];   /* floor, ceiling, walls, and the back wall around the curtain */
  const glow=quad([[X0,Y0,CZ-.5],[X1,Y0,CZ-.5],[X1,Y1,CZ-.5],[X0,Y1,CZ-.5]],new T.MeshBasicMaterial({color:0xf6dfae}));

  /* the invitation, screen-printed in black on the muslin */
  const CW=X1-X0,CH=Y1-Y0,FIN=-2.62;   /* FIN: where the walk ends, square on the cloth, which then fills the screen */
  const fabricT=tex('assets/journey/fabric.jpg');fabricT.wrapS=fabricT.wrapT=T.MirroredRepeatWrapping;
  const PC=document.createElement('canvas');PC.width=2048;PC.height=Math.round(2048*CH/CW);const pctx=PC.getContext('2d'),print=new T.CanvasTexture(PC);print.anisotropy=R.capabilities.getMaxAnisotropy();
  const grain=(()=>{const g=document.createElement('canvas');g.width=g.height=256;const x=g.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=255;d.data[i+3]=150+Math.random()*105}x.putImageData(d,0,0);return g})();
  const LAUNCH=new Date((window.WB_CONFIG&&WB_CONFIG.launch)||'2027-01-25T12:00:00+02:00');
  const vd=FIN-CZ,vh=2*vd*Math.tan(VFOV*Math.PI/360),vw=vh*16/9;   /* the part of the cloth that fills the last view */
  const vu0=.5-vw/CW/2,vu1=.5+vw/CW/2,vv0=.5-vh/CH/2,vv1=.5+vh/CH/2;
  let RSVPZ;
  function printIt(){const W=PC.width,H=PC.height,x=pctx,Fn='"IM Fell English",Georgia,serif',M='"IM Fell English SC",Georgia,serif';   /* letterpress of the period */
    const X=u=>W*(vu0+u*(vu1-vu0)),Y=v=>H*(1-vv1+v*(vv1-vv0));   /* lay out inside the visible part */
    x.clearRect(0,0,W,H);x.fillStyle='#141414';x.textAlign='center';x.textBaseline='alphabetic';const cx=X(.5),u=(vu1-vu0)*W,hh=(vv1-vv0)*H;
    const who=(document.getElementById('who')||{}).textContent||'You are';
    const sp=(s,pxs,y,track)=>{x.font=`400 ${pxs*1.25}px ${M}`;const cs=[...s.toUpperCase()],w=cs.reduce((a,c)=>a+x.measureText(c).width+track,-track);let p=cx-w/2;x.textAlign='left';for(const c of cs){x.fillText(c,p,y);p+=x.measureText(c).width+track}x.textAlign='center';return w};
    const k=u/1600;
    sp('Kitty Hawk',26*k,Y(.2),9*k);sp(who+' invited',26*k,Y(.2)+40*k,9*k);
    x.font=`italic 400 ${Math.round(hh*.1)}px ${Fn}`;x.fillText('The launch of',cx,Y(.39));x.fillText('the first Flying Machine',cx,Y(.39)+hh*.115);
    sp('Monday 25.01.2027',26*k,Y(.62),9*k);
    const s=Math.max(0,(LAUNCH-Date.now())/1e3|0),d=s/86400|0,h2=String(s%86400/3600|0).padStart(2,'0'),mm=String(s%3600/60|0).padStart(2,'0'),se=String(s%60).padStart(2,'0');
    x.font=`italic 400 ${Math.round(hh*.04)}px ${Fn}`;x.fillText(`${d} days · ${h2}:${mm}:${se}`,cx,Y(.69));
    const said=document.getElementById('rsvp')&&document.getElementById('rsvp').classList.contains('done');
    let bw;const sig=window.WB_SIGN;
    if(said&&sig&&sig.complete&&sig.naturalWidth){const h=hh*.13,w=h*sig.naturalWidth/sig.naturalHeight;x.drawImage(sig,cx-w/2,Y(.8)-h*.78,w,h);bw=w;   /* the guest's own signature, printed on the cloth */
      sp('Signed · see you on the 25th',20*k,Y(.8)+28*k,8*k)}
    else{bw=sp(said?"You're in · see you on the 25th":"I shall be there",32*k,Y(.8),10*k);if(!said)x.fillRect(cx-bw/2,Y(.8)+16*k,bw,3*k)}
    RSVPZ={u0:(cx-bw/2)/W,u1:(cx+bw/2)/W,v0:1-(Y(.8)+20*k)/H,v1:1-(Y(.8)-34*k)/H};
    x.globalCompositeOperation='destination-in';x.fillStyle=x.createPattern(grain,'repeat');x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
    print.needsUpdate=true}
  printIt();setInterval(printIt,1000);if(document.fonts)document.fonts.ready.then(printIt);

  /* the curtain: real cloth with the photo baked onto it at rest */
  const cg=new T.PlaneGeometry(CW,CH,110,64),cp=cg.attributes.position,cu=new T.Float32BufferAttribute(cp.count*2,2),v=new T.Vector4();
  for(let i=0;i<cp.count;i++){v.set((X0+X1)/2+cp.getX(i),Y0+CH/2+cp.getY(i),CZ,1).applyMatrix4(PM);cu.setXY(i,v.x/v.w*.5+.5,v.y/v.w*.5+.5)}cg.setAttribute('puv',cu);
  const cloth=new T.Mesh(cg,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,extensions:{derivatives:true},
    uniforms:{map:{value:photo},fab:{value:fabricT},fabK:{value:0},print:{value:print},t:{value:0},wind:{value:.3},H:{value:CH},drop:{value:0},fall:{value:0},fade:{value:1},fr:{value:new T.Vector4(vu0,vv0,vu1,vv1)}},
    vertexShader:`attribute vec2 puv;uniform float t,wind,H,drop,fall;varying vec2 vUv,vP;varying vec3 vw;
      void main(){vUv=puv;vP=uv;vec3 p=position;float k=1.-(p.y/H+.5);k=k*k;
        float w=sin(p.x*1.4+t*1.3)*.5+sin(p.x*2.7-t*.9+1.7)*.3+sin(p.x*.7+t*.55)*.6;
        p.z+=(w*.1+.05)*wind*(.25+k)-k*k*wind*.08;p.y+=k*k*wind*.05*(.5+.5*sin(p.x*2.3+t*1.1));
        if(drop>0.){float top=1.-k;p.z+=fall*(.7*top*top+.22*sin(p.x*2.2+p.y*3.+t*7.)+.14*sin(p.x*4.6-t*9.));
          float y=p.y-drop*H*1.2,b=-H*.5+.03;if(y<b){float e=b-y;y=b+abs(sin(e*6.+p.x*2.))*.11*min(e,1.)+e*.04;p.z+=e*.75+sin(p.x*2.7+e*5.)*.14;}p.y=y;}
        vec4 wp=modelMatrix*vec4(p,1.);vw=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
    fragmentShader:`uniform sampler2D map,print,fab;uniform float fabK,fade;uniform vec4 fr;varying vec2 vUv,vP;varying vec3 vw;
      void main(){vec3 n=normalize(cross(dFdx(vw),dFdy(vw)));float s=mix(.78,1.04,pow(abs(n.z),3.));
        vec3 c=texture2D(map,clamp(vUv,.001,.999)).rgb,f=texture2D(fab,(vP-fr.xy)/(fr.zw-fr.xy)).rgb;c=mix(c,f,fabK);   /* up close it is the real muslin */
        vec4 p=texture2D(print,vP);c=mix(c,p.rgb*(.7+.3*dot(c,vec3(.33))),p.a*.96);gl_FragColor=vec4(c*s,fade);}`}));
  cloth.position.set((X0+X1)/2,Y0+CH/2,CZ);scene.add(cloth);

  /* launch day: behind the curtain, the glider uncovered */
  if(LAUNCHED){const d=FIN-(CZ-.45),h=2*d*Math.tan(VFOV*Math.PI/360)*1.02;
    const rv=new T.Mesh(new T.PlaneGeometry(h*W0/H0,h),new T.MeshBasicMaterial({map:tex('assets/journey/reveal.jpg')}));rv.position.set(0,0,CZ-.45);scene.add(rv);glow.visible=false}

  /* ---------- the fog, the bicycle and the wing, standing in front of the hangar ---------- */
  const WZ=.3,K=.0133,NC=[200,164.7],sv=(x,y)=>[(x-NC[0])*K,-(y-NC[1])*K];   /* drawing units (the 400×240 sketch) → metres on the fog wall; the notch is centred on the eye line */
  const LW=[0,34],L_=(x,y)=>sv(200-90*1.9+x*1.9,140-17*1.9+y*1.9);
  const A=L_(0,34),B=L_(90,0),C=L_(180,34),D=L_(76,34),E=L_(90,21),Fw=L_(104,34);
  const NOISE=`float h(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.45;}return s/.85;}
    vec4 fog(vec2 p,float T){vec2 q=p*.16;vec2 a=vec2(fbm(q+vec2(0.,T*.03)),fbm(q+vec2(5.2,1.3)+vec2(T*.02,-T*.02)));
      vec2 b=vec2(fbm(q+3.5*a+vec2(1.7,9.2)+T*.05),fbm(q+3.5*a+vec2(8.3,2.8)-T*.04));float f=fbm(q+3.*b),fil=fbm((q+3.*b)*vec2(7.,1.6)+b*5.+vec2(0.,T*.04));
      float m=smoothstep(.22,.88,f*.95+.14*(b.x-.5)+.08);vec3 c=mix(vec3(.74,.755,.775),vec3(.97,.972,.976),m)*(.96+.08*fil);return vec4(c,f);}`;
  const fogVS=`varying vec3 vw;void main(){vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  /* the wall of fog, with the notch cut through it */
  const wallShape=new T.Shape();wallShape.moveTo(-40,-24);wallShape.lineTo(40,-24);wallShape.lineTo(40,24);wallShape.lineTo(-40,24);wallShape.lineTo(-40,-24);
  
  const fogU={T:{value:0}};
  const wallOp={value:1};const wall=new T.Mesh(new T.ShapeGeometry(wallShape),new T.ShaderMaterial({uniforms:{T:fogU.T,op:wallOp},vertexShader:fogVS,side:T.DoubleSide,transparent:true,depthWrite:false,
    fragmentShader:NOISE+`uniform float T,op;varying vec3 vw;void main(){vec4 f=fog(vw.xy,T);gl_FragColor=vec4(f.rgb,op*mix(1.,smoothstep(.2,.75,f.a),1.-op));}`}));wall.renderOrder=1;
  wall.position.z=WZ;scene.add(wall);
  /* two thin veils of the same fog drifting in front, which you pass through on the way in */
  const veils=[WZ+1.6,WZ+3.4,WZ+5.1].map((z,i)=>{const m=new T.Mesh(new T.PlaneGeometry(60,34),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
      uniforms:{T:fogU.T,op:{value:.5},sh:{value:i*13.7}},vertexShader:fogVS,
      fragmentShader:NOISE+`uniform float T,op,sh;varying vec3 vw;void main(){vec4 f=fog(vw.xy*1.3+sh,T*1.25+sh);vec2 d=vec2(T*(.06+.05*sh/13.7),0.);vec4 g=fog(vw.xy*1.3+sh+d,T*1.25+sh);gl_FragColor=vec4(g.rgb*1.02,op*smoothstep(.3,.8,g.a));}`}));
    m.position.z=z;m.renderOrder=2;scene.add(m);return m});
  /* the wing: filled black, with the same notch */
  const ws=new T.Shape();ws.moveTo(...A);ws.lineTo(...B);ws.lineTo(...C);ws.lineTo(...Fw);ws.lineTo(...E);ws.lineTo(...D);ws.lineTo(...A);
  const wingM=new T.MeshBasicMaterial({color:0x141414,transparent:true,opacity:0,depthWrite:false});
  const wingMesh=new T.Mesh(new T.ShapeGeometry(ws),wingM);wingMesh.position.z=WZ+.004;wingMesh.renderOrder=3;scene.add(wingMesh);
  /* the bicycle: every line flows into a line of the wing (line morphing) */
  const Rr=[110,160],Fh=[290,160],r=62,BB=[192,166],S=[168,86],H=[262,84],HB=[270,108];
  const NP=72,res=pts=>{const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
    if(!tot)return Array(NP).fill(pts[0]);const out=[];for(let j=0;j<NP;j++){let t=j/(NP-1)*tot,i=0;while(i<seg.length-1&&t>seg[i]){t-=seg[i];i++}const u=seg[i]?t/seg[i]:0;out.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u])}return out};
  const arc=(c,rr,a0)=>Array.from({length:61},(_,i)=>{const a=a0+i/60*Math.PI*2;return[c[0]+Math.cos(a)*rr,c[1]+Math.sin(a)*rr]});
  const SV=p=>sv(p[0],p[1]),Lw=(x,y)=>[200-90*1.9+x*1.9,140-17*1.9+y*1.9],a_=Lw(0,34),b_=Lw(90,0),c_=Lw(180,34),d_=Lw(76,34),e_=Lw(90,21),f_=Lw(104,34);
  const pairs=[[arc(Rr,r,Math.PI*.75),[a_,b_]],[arc(Fh,r,Math.PI*1.25),[b_,c_]],[[Rr,S],[a_,b_]],[[Rr,BB],[a_,d_]],[[BB,S],[d_,e_]],[[BB,HB],[e_,f_]],[[HB,Fh],[f_,c_]],
    [[S,H],[b_,b_]],[[[150,80],[186,80]],[b_,b_]],[[H,[252,68],[234,72]],[b_,b_]],[arc(BB,11,0),[e_,e_]]];
  const lineM=new T.MeshBasicMaterial({color:0x141414,transparent:true,opacity:0,depthWrite:false});
  const strokes=pairs.map(([f,t])=>{const g=new T.BufferGeometry(),pos=new Float32Array(NP*2*3),idx=[];
    for(let j=0;j<NP-1;j++){const a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(idx);
    const m=new T.Mesh(g,lineM);m.position.z=WZ+.008;m.renderOrder=4;m.frustumCulled=false;scene.add(m);return{f:res(f).map(SV),t:res(t).map(SV),g,pos}});
  const LWID=.028,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function drawBike(m){const u=ease(m);for(const s of strokes){const q=s.f.map((p,j)=>[p[0]+(s.t[j][0]-p[0])*u,p[1]+(s.t[j][1]-p[1])*u]);
    for(let j=0;j<NP;j++){const a=q[Math.max(0,j-1)],b=q[Math.min(NP-1,j+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
      const nx=-dy*LWID/2,ny=dx*LWID/2;s.pos.set([q[j][0]+nx,q[j][1]+ny,0,q[j][0]-nx,q[j][1]-ny,0],j*6)}s.g.attributes.position.needsUpdate=true}}

  const ray=new T.Raycaster(),mv=new T.Vector2();
  function onCloth(cx,cy){if(!RSVPZ)return false;const b=canvas.getBoundingClientRect();mv.set((cx-b.left)/b.width*2-1,-(cy-b.top)/b.height*2+1);ray.setFromCamera(mv,cam);
    const h=ray.intersectObject(cloth)[0];if(!h||!h.uv)return false;const u=h.uv;return u.x>RSVPZ.u0&&u.x<RSVPZ.u1&&u.y>RSVPZ.v0&&u.y<RSVPZ.v1}

  /* the walk: from where the photo was taken to square on the curtain */
  /* one continuous walk: hold before the fog wall (line, letter, bicycle, wing) → through the notch → on to the curtain */
  const Z0=WZ+6,ZIN=-.15,zAt=P=>{if(P<2.15)return Z0;if(P<2.95){const u=ss(2.15,2.95,P);return Z0-(Z0-ZIN)*(u*u*(1.4-.4*u))}return ZIN-(ZIN-FIN)*ss(2.95,3.95,P)};
  let dropT=0,lastT=0;
  return{
    onCloth:(x,y)=>!LAUNCHED&&onCloth(x,y),refresh:printIt,launched:LAUNCHED,
    size(W,H){R.setSize(W,H,false);cam.aspect=W/H;cam.fov=VFOV*Math.max(1,(16/9)/(W/H))*.98;cam.updateProjectionMatrix()},
    draw(P,sp,bank,pxs,pys,t){
      const still=(1-ss(3.6,3.95,P))*(1-ss(2.05,2.3,P)*(1-ss(2.95,3.15,P)));   /* steady through the notch */
      cam.position.set(pxs*.14*still,pys*.06*still,zAt(P));cam.rotation.set(pys*.025*still,-pxs*.08*still,0);
      const u=cloth.material.uniforms;u.t.value=t;u.wind.value=.3+ss(3,4,P)*.7+sp*.5;u.fabK.value=ss(3.55,3.92,P);
      if(LAUNCHED){const dt=window.__fixedDT??Math.min(.05,Math.max(0,t-(lastT||t)));lastT=t;window.__fixedDT=window.__hold?0:window.__fixedDT;
        dropT=P>3.68?Math.min(1,dropT+dt/1.05):Math.max(0,dropT-dt/.6);const dr=dropT*dropT;u.drop.value=dr;u.fall.value=Math.sin(Math.PI*Math.min(1,dropT*1.15));
        for(const m of room)m.visible=dr<.002;u.fade.value=1-ss(.82,1,dropT)}
      fogU.T.value=t*1.5;const show=ss(1.22,1.4,P),m=ss(1.45,1.95,P),f=ss(1.95,2.15,P);
      lineM.opacity=0;wingM.opacity=0;   /* the bicycle and the wing are gone (28.12) */
      const z=cam.position.z;veils.forEach((v,i)=>{v.material.uniforms.op.value=[.6,.55,.4][i]*ss(.1,1.4,z-v.position.z)});   /* banks of fog drifting across, nearer ones faster */
      wallOp.value=ss(.02,.9,z-WZ);wall.visible=z>WZ-.05;wingMesh.visible=false;for(const st of strokes)st.visible=false;   /* the fog thins as you fly into it */
      R.render(scene,cam);return{bloom:0,calm:0,mist:0,reveal:dropT}}};
};
