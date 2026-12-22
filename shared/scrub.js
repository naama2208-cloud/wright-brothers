/* SCRUB — the journey pictures, driven by scroll (s = 0…1 through the journey).
   'stills'   : each photo pushes slowly forward toward its focus point, then crossfades (through daylight) into the next.
   'sequence' : image-sequence scrubber — frames from a video, preloaded, the nearest loaded frame is drawn.
   Plus a particle layer: dust in the workshop, sand blown sideways on the dunes; it streams outward as you move forward.
   WB.makeScrub(photoCanvas, particleCanvas, cfg) → { size(W,H), draw(s, speed, mx, my, t, alpha), env(s) } */
window.WB=window.WB||{};
WB.makeScrub=function(cv,pcv,cfg){
  const J=cfg.journey,ctx=cv.getContext('2d'),pc=pcv.getContext('2d');
  let W=0,H=0,DPR=1;
  const ease=k=>k*k*(3-2*k),lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.min(b,Math.max(a,v));

  /* ---------- loading ---------- */
  const load=src=>{const im=new Image();im.decoding='async';im.src=src;return im};
  const stills=J.stills.map(s=>({...s,img:load(s.src)}));
  const seq=[];
  if(J.mode==='sequence'&&J.sequence.count>0){
    const S=J.sequence;
    /* load in a spread order (every 8th first) so scrubbing works before everything has arrived */
    const order=[];for(let step=8;step>=1;step=step>>1)for(let i=0;i<S.count;i+=step)if(!order.includes(i))order.push(i);
    order.forEach(i=>{seq[i]=load(S.pattern.replace('{i}',String(S.start+i).padStart(S.pad,'0')))})}
  const ok=im=>im&&im.complete&&im.naturalWidth>0;

  /* draw an image covering the screen, zoomed z around point c (0–1), nudged by the mouse — never past its edges */
  function cover(im,c,z,mx,my,alpha){
    if(!ok(im)||alpha<=0)return;
    const iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(W/iw,H/ih)*z*1.04;   /* 4% spare for the mouse */
    const vw=W/s,vh=H/s;
    let x=c[0]*iw-vw/2-mx*vw*.02,y=c[1]*ih-vh/2+my*vh*.02;
    x=cl(x,0,iw-vw);y=cl(y,0,ih-vh);
    ctx.globalAlpha=alpha;ctx.drawImage(im,x,y,vw,vh,0,0,W*DPR,H*DPR);ctx.globalAlpha=1}

  /* where we are among the stills */
  function stillAt(s){const n=stills.length,pos=cl(s,0,.9999)*n,i=Math.floor(pos);return{i,k:pos-i,n}}
  function env(s){   /* 0 = workshop air, 1 = dunes */
    if(J.mode==='sequence')return s>.62?1:0;
    const{i,k,n}=stillAt(s);return i>=1||(i===n-1)?1:(k>1-J.crossfade?(k-(1-J.crossfade))/J.crossfade:0)}

  /* ---------- particles ---------- */
  const N=(cfg.particles&&cfg.particles.on)?cfg.particles.count:0;
  const P=[...Array(N)].map(()=>({x:Math.random(),y:Math.random(),z:.2+Math.random()*.8,ph:Math.random()*6.28}));
  function particles(s,speed,t,alpha){
    pc.clearRect(0,0,pcv.width,pcv.height);if(!N||alpha<=0)return;
    const e=env(s),dt=1/60;
    for(const p of P){
      /* forward motion: everything streams out from the centre while you scroll */
      const dx=p.x-.5,dy=p.y-.5;p.x+=dx*speed*.05*p.z;p.y+=dy*speed*.05*p.z;
      /* workshop: dust floats; dunes: sand is blown to the right */
      p.x+=dt*(lerp(.004,.12,e)*p.z+Math.sin(t*.3+p.ph)*.002);
      p.y+=dt*(lerp(-.003,.004,e)+Math.cos(t*.4+p.ph)*.002);
      if(p.x>1.05||p.x<-.05||p.y>1.05||p.y<-.05){p.x=e>.5?-.04:.5+(Math.random()-.5)*.6;p.y=Math.random();p.z=.2+Math.random()*.8}
      const X=p.x*pcv.width,Y=p.y*pcv.height,r=(.6+p.z*1.6)*DPR,len=lerp(0,10+p.z*18,e)*DPR;
      pc.globalAlpha=alpha*(.16+p.z*.22)*(.7+.3*Math.sin(t+p.ph));
      if(len>1){pc.strokeStyle=e>.5?'#efe4cf':'#fff4e0';pc.lineWidth=r*.7;pc.beginPath();pc.moveTo(X-len,Y);pc.lineTo(X,Y);pc.stroke()}
      else{pc.fillStyle='#fff4e0';pc.beginPath();pc.arc(X,Y,r,0,6.283);pc.fill()}}
    pc.globalAlpha=1}

  return{
    env,
    size(w,h){W=w;H=h;DPR=Math.min(devicePixelRatio,1.5);[cv,pcv].forEach(c=>{c.width=w*DPR|0;c.height=h*DPR|0})},
    draw(s,speed,mx,my,t,alpha){
      ctx.clearRect(0,0,cv.width,cv.height);
      if(alpha>0&&J.mode==='sequence'&&seq.length){
        const n=seq.length,want=Math.round(cl(s,0,1)*(n-1));let im=null;
        for(let d=0;d<n&&!im;d++){if(ok(seq[want-d]))im=seq[want-d];else if(ok(seq[want+d]))im=seq[want+d]}
        cover(im,[.5,.5],1,mx,my,alpha)}
      else if(alpha>0&&J.mode==='stills'){
        const{i,k,n}=stillAt(s),a=stills[i],cf=J.crossfade,kk=ease(k);
        cover(a.img,[lerp(.5,a.focus[0],kk),lerp(.5,a.focus[1],kk)],lerp(a.from,a.to,kk),mx,my,alpha);
        if(i<n-1&&k>1-cf){const x=(k-(1-cf))/cf,b=stills[i+1];
          cover(b.img,[.5,.5],b.from,mx,my,alpha*ease(x));
          if(J.bloom){ctx.globalAlpha=alpha*Math.sin(Math.PI*x)*.85;ctx.fillStyle='#f4f2ec';ctx.fillRect(0,0,cv.width,cv.height);ctx.globalAlpha=1}}}
      if(alpha>0){
        const dim=J.dimAtEnd*cl((s-.88)/.12,0,1);if(dim>0){ctx.globalAlpha=alpha*dim;ctx.fillStyle='#0b1022';ctx.fillRect(0,0,cv.width,cv.height);ctx.globalAlpha=1}
        const g=ctx.createRadialGradient(cv.width/2,cv.height/2,cv.height*.35,cv.width/2,cv.height/2,cv.height*.95);   /* vignette */
        g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${.38*alpha})`);ctx.fillStyle=g;ctx.fillRect(0,0,cv.width,cv.height)}
      particles(s,speed,t,alpha)}};
};
