/* SCRUB — the journey pictures, driven by scroll (s = 0…1 through the journey).
   'stills'   : one slot per chapter (src/config.js). Each pushes slowly forward toward its focus, then crossfades into the next
                (through daylight when the chapter has bloomOut). grade 'cool' slides the picture toward slate blue-grey.
                curve > 0 bends the picture into a gentle concave panorama around a straight horizon.
   'sequence' : image-sequence scrubber — frames from a video, preloaded, the nearest loaded frame is drawn.
   Air layer: thin horizontal streaks only (airflow at the wind box, sand on the dunes). No dots.
   WB.makeScrub(photoCanvas, airCanvas, cfg) → { size(W,H), draw(s, speed, mx, my, t, alpha), chapterAt(s), chapters } */
window.WB=window.WB||{};
WB.makeScrub=function(cv,pcv,cfg){
  const J=cfg.journey,ctx=cv.getContext('2d'),pc=pcv.getContext('2d');
  let W=0,H=0,D=1;
  const ease=k=>k*k*(3-2*k),lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  const load=src=>{const im=new Image();im.decoding='async';im.src=src;return im};
  const ok=im=>im&&im.complete&&im.naturalWidth>0;
  const stills=J.stills.map(s=>({...s,img:load(s.src)}));
  const seq=[];
  if(J.mode==='sequence'&&J.sequence.count>0){const S=J.sequence,order=[];
    for(let step=8;step>=1;step>>=1)for(let i=0;i<S.count;i+=step)if(!order.includes(i))order.push(i);
    order.forEach(i=>{seq[i]=load(S.pattern.replace('{i}',String(S.start+i).padStart(S.pad,'0')))})}

  /* draw an image covering the screen, zoomed z toward point c, nudged by the mouse — never past its edges.
     With curve: vertical strips, each magnified a little more toward the sides, around the horizon line (so it stays straight). */
  function cover(im,c,z,mx,my,alpha,curve=0,hz=.5){
    if(!ok(im)||alpha<=0)return false;
    const iw=im.naturalWidth,ih=im.naturalHeight,spare=1.04+curve*1.2,s=Math.max(W/iw,H/ih)*z*spare;
    const vw=W/s,vh=H/s;let x=c[0]*iw-vw/2-mx*vw*.02,y=c[1]*ih-vh/2+my*vh*.02;
    x=cl(x,0,iw-vw);y=cl(y,0,ih-vh);
    ctx.globalAlpha=alpha;
    if(!curve){ctx.drawImage(im,x,y,vw,vh,0,0,W*D,H*D)}
    else{const N=64,hy=cl((hz*ih-y)/vh,0,1);   /* horizon position on screen */
      for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,dx=(u0+u1)/2-.5,m=1+curve*dx*dx*4;   /* edges come closer: concave */
        const sh=vh/m,sy=cl(y+hy*vh-hy*sh,0,ih-sh);
        ctx.drawImage(im,x+u0*vw,sy,vw/N+.5,sh,Math.floor(u0*W*D),0,Math.ceil((u1-u0)*W*D)+1,H*D)}}
    ctx.globalAlpha=1;return true}

  const n=stills.length;
  function stillAt(s){const pos=cl(s,0,.9999)*n,i=Math.floor(pos);return{i,k:pos-i}}
  /* how much of each chapter is on screen right now (used for grading, air and sound) */
  function mixAt(s){const{i,k}=stillAt(s),cf=J.crossfade,w=new Array(n).fill(0);
    if(i<n-1&&k>1-cf){const x=ease((k-(1-cf))/cf);w[i]=1-x;w[i+1]=x}else w[i]=1;return w}
  const chapterAt=s=>{const w=mixAt(s),o={};stills.forEach((st,i)=>o[st.chapter]=(o[st.chapter]||0)+w[i]);return o};

  /* ---------- air streaks ---------- */
  const N=(cfg.particles&&cfg.particles.on)?cfg.particles.count:0;
  const PS=[...Array(N)].map(()=>({x:Math.random(),y:Math.random(),z:.2+Math.random()*.8,ph:Math.random()*6.28}));
  function air(s,speed,t,alpha){
    pc.clearRect(0,0,pcv.width,pcv.height);if(!N||alpha<=0)return;
    const w=mixAt(s);let flow=0,sand=0;stills.forEach((st,i)=>{if(st.air==='airflow')flow+=w[i];if(st.air==='sand')sand+=w[i]});
    const amt=Math.max(flow,sand);if(amt<.01)return;
    const dt=1/60;pc.lineCap='round';
    for(const p of PS){
      p.x+=dt*(lerp(.05,.32,flow)*p.z+.06*sand*p.z+speed*.02);p.y+=dt*Math.sin(t*.7+p.ph)*.004;
      if(p.x>1.08){p.x=-.08;p.y=Math.random();p.z=.2+Math.random()*.8}
      const X=p.x*pcv.width,Y=p.y*pcv.height,len=(lerp(18,60,flow)*p.z+14*sand)*D;
      const g=pc.createLinearGradient(X-len,Y,X,Y);const col=sand>flow?'239,228,207':'214,226,240';
      g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${(alpha*amt*(.08+p.z*.16)).toFixed(3)})`);
      pc.strokeStyle=g;pc.lineWidth=(.5+p.z*.9)*D;pc.beginPath();pc.moveTo(X-len,Y);pc.lineTo(X,Y);pc.stroke()}}

  return{
    chapterAt,chapters:stills.map(s=>s.chapter),
    size(w,h){W=w;H=h;D=Math.min(devicePixelRatio,1.5);[cv,pcv].forEach(c=>{c.width=w*D|0;c.height=h*D|0})},
    draw(s,speed,mx,my,t,alpha){
      ctx.clearRect(0,0,cv.width,cv.height);
      if(alpha>0&&J.mode==='sequence'&&seq.length){
        const m=seq.length,want=Math.round(cl(s,0,1)*(m-1));let im=null;
        for(let d=0;d<m&&!im;d++){if(ok(seq[want-d]))im=seq[want-d];else if(ok(seq[want+d]))im=seq[want+d]}
        cover(im,[.5,.5],1,mx,my,alpha)}
      else if(alpha>0){
        const{i,k}=stillAt(s),cf=J.crossfade,a=stills[i],kk=ease(Math.min(1,k/(1-cf*.5)));
        const drawn=cover(a.img,[lerp(.5,a.focus[0],kk),lerp(.5,a.focus[1],kk)],lerp(a.from,a.to,kk),mx,my,alpha,a.curve||0,a.horizon||.5);
        if(!drawn){ctx.fillStyle='#3e4a5c';ctx.globalAlpha=alpha;ctx.fillRect(0,0,cv.width,cv.height);ctx.globalAlpha=1}   /* slot empty: slate, until a picture is added */
        if(i<n-1&&k>1-cf){const x=(k-(1-cf))/cf,b=stills[i+1];
          cover(b.img,[.5,.5],b.from,mx,my,alpha*ease(x),b.curve||0,b.horizon||.5);
          if(a.bloomOut){ctx.globalAlpha=alpha*Math.sin(Math.PI*x)*.88;ctx.fillStyle='#f4f2ec';ctx.fillRect(0,0,cv.width,cv.height);ctx.globalAlpha=1}}
        /* colour: slide toward slate blue-grey where the chapter is 'cool' */
        const w=mixAt(s);let cool=0;stills.forEach((st,j)=>{if(st.grade==='cool')cool+=w[j]});
        if(cool>.01){ctx.globalCompositeOperation='color';ctx.globalAlpha=alpha*cool*.6;ctx.fillStyle='#5d6c80';ctx.fillRect(0,0,cv.width,cv.height);
          ctx.globalCompositeOperation='multiply';ctx.globalAlpha=alpha*cool*.25;ctx.fillStyle='#8fa0b8';ctx.fillRect(0,0,cv.width,cv.height);
          ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}}
      if(alpha>0){
        const dim=J.dimAtEnd*cl((s-.88)/.12,0,1);if(dim>0){ctx.globalAlpha=alpha*dim;ctx.fillStyle='#0b1022';ctx.fillRect(0,0,cv.width,cv.height);ctx.globalAlpha=1}
        const g=ctx.createRadialGradient(cv.width/2,cv.height/2,cv.height*.35,cv.width/2,cv.height/2,cv.height*.95);
        g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${.38*alpha})`);ctx.fillStyle=g;ctx.fillRect(0,0,cv.width,cv.height)}
      air(s,speed,t,alpha)}};
};
