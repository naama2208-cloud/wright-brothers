/* HANGAR — Kitty Hawk. After the letter, the bicycle in the fog becomes the wing (shared/bikewing.js); through the wing's notch you arrive
   inside the hangar, facing the muslin curtain. The invitation is screen-printed on the curtain. On launch day it falls on the glider.
   The photo (assets/journey/hangar.jpg) is projected from where it was taken onto the floor, walls and ceiling; the curtain is real cloth.
   WB.makeHangar(canvas,cfg) → { size(w,h), draw(P,sp,bank,pxs,pys,t) → {bloom,calm,mist,reveal}, onCloth, refresh, launched } */
window.WB=window.WB||{};
WB.makeHangar=function(canvas,cfg){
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
  const WX=4.6,Z1=1.5;   /* the hangar is wider than the curtain: its side walls stand out at ±4.6 m */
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
  function printIt(){const W=PC.width,H=PC.height,x=pctx,Fn='"Cormorant Garamond",Georgia,serif',M='"IBM Plex Mono","Courier New",monospace';
    const X=u=>W*(vu0+u*(vu1-vu0)),Y=v=>H*(1-vv1+v*(vv1-vv0));   /* lay out inside the visible part */
    x.clearRect(0,0,W,H);x.fillStyle='#141414';x.textAlign='center';x.textBaseline='alphabetic';const cx=X(.5),u=(vu1-vu0)*W,hh=(vv1-vv0)*H;
    const who=(document.getElementById('who')||{}).textContent||'You are';
    const sp=(s,pxs,y,track)=>{x.font=`500 ${pxs}px ${M}`;const cs=[...s.toUpperCase()],w=cs.reduce((a,c)=>a+x.measureText(c).width+track,-track);let p=cx-w/2;x.textAlign='left';for(const c of cs){x.fillText(c,p,y);p+=x.measureText(c).width+track}x.textAlign='center';return w};
    const k=u/1600;
    sp('Kitty Hawk',26*k,Y(.2),9*k);sp(who+' invited',26*k,Y(.2)+40*k,9*k);
    x.font=`italic 300 ${Math.round(hh*.105)}px ${Fn}`;x.fillText('The launch of',cx,Y(.39));x.fillText('the first Flying Machine',cx,Y(.39)+hh*.115);
    sp('Monday 25.01.2027',26*k,Y(.62),9*k);
    const s=Math.max(0,(LAUNCH-Date.now())/1e3|0),d=s/86400|0,h2=String(s%86400/3600|0).padStart(2,'0'),mm=String(s%3600/60|0).padStart(2,'0'),se=String(s%60).padStart(2,'0');
    x.font=`italic 300 ${Math.round(hh*.045)}px ${Fn}`;x.fillText(`${d} days · ${h2}:${mm}:${se}`,cx,Y(.69));
    const said=document.getElementById('rsvp')&&document.getElementById('rsvp').classList.contains('done');
    const bw=sp(said?"You're in · see you on the 25th":"I'll be there \u2192",32*k,Y(.8),10*k);if(!said)x.fillRect(cx-bw/2,Y(.8)+16*k,bw,3*k);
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

  const ray=new T.Raycaster(),mv=new T.Vector2();
  function onCloth(cx,cy){if(!RSVPZ)return false;const b=canvas.getBoundingClientRect();mv.set((cx-b.left)/b.width*2-1,-(cy-b.top)/b.height*2+1);ray.setFromCamera(mv,cam);
    const h=ray.intersectObject(cloth)[0];if(!h||!h.uv)return false;const u=h.uv;return u.x>RSVPZ.u0&&u.x<RSVPZ.u1&&u.y>RSVPZ.v0&&u.y<RSVPZ.v1}

  /* the walk: from where the photo was taken to square on the curtain */
  const zAt=P=>{const u=ss(2.55,3.95,P);return .6-(.6-FIN)*u};
  let dropT=0,lastT=0;
  return{
    onCloth:(x,y)=>!LAUNCHED&&onCloth(x,y),refresh:printIt,launched:LAUNCHED,
    size(W,H){R.setSize(W,H,false);cam.aspect=W/H;cam.fov=VFOV*Math.max(1,(16/9)/(W/H))*.98;cam.updateProjectionMatrix()},
    draw(P,sp,bank,pxs,pys,t){
      const still=1-ss(3.6,3.95,P);
      cam.position.set(pxs*.14*still,pys*.06*still,zAt(P));cam.rotation.set(pys*.025*still,-pxs*.08*still,0);
      const u=cloth.material.uniforms;u.t.value=t;u.wind.value=.3+ss(3,4,P)*.7+sp*.5;u.fabK.value=ss(3.55,3.92,P);
      if(LAUNCHED){const dt=window.__fixedDT??Math.min(.05,Math.max(0,t-(lastT||t)));lastT=t;window.__fixedDT=window.__hold?0:window.__fixedDT;
        dropT=P>3.68?Math.min(1,dropT+dt/1.05):Math.max(0,dropT-dt/.6);const dr=dropT*dropT;u.drop.value=dr;u.fall.value=Math.sin(Math.PI*Math.min(1,dropT*1.15));
        for(const m of room)m.visible=dr<.002;u.fade.value=1-ss(.82,1,dropT)}
      R.render(scene,cam);return{bloom:0,calm:0,mist:1-ss(2.8,2.92,P),reveal:dropT}}};
};
