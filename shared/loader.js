/* LOADER — a bicycle of 1900, drawn in one thin line, turns into the wing: the logo.
   Its wheels turn while the photographs load; as they arrive, each stroke of the bicycle slides into an edge of the wing.
   When everything is in, the wing fills and flies up into the corner, where it stays as the logo.
   Progress comes from THREE.DefaultLoadingManager (the room photographs) and the fonts. */
(function(){
  const NS='http://www.w3.org/2000/svg',el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
  const box=document.createElement('div');box.id='loader';
  const svg=el('svg',{viewBox:'0 0 400 240','aria-hidden':'true'});box.appendChild(svg);
  const cap=document.createElement('div');cap.className='lcap';box.appendChild(cap);
  document.body.prepend(box);document.documentElement.classList.add('loading');

  /* the bicycle: a 1900 safety bicycle */
  const R=[110,160],Fh=[290,160],r=62,BB=[192,166],S=[168,86],H=[262,84],HB=[270,108];
  const circle=(c,a0)=>Array.from({length:49},(_,i)=>{const a=a0+i/48*Math.PI*2;return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r]});
  const strokes=[
    circle(R,-Math.PI*.75),                       /* rear wheel */
    circle(Fh,-Math.PI*.25),                      /* front wheel */
    [R,BB,S],                                     /* chainstay, seat tube */
    [R,S,[150,80],[186,80]],                      /* seat stay, saddle */
    [S,H,HB,BB],                                  /* top tube, down tube */
    [Fh,HB,H,[252,68],[234,72]]];                 /* fork, handlebar */
  /* the wing: the logo (180×34) scaled into the same box */
  const k=1.9,ox=200-90*k,oy=140-17*k,L=(x,y)=>[ox+x*k,oy+y*k];
  const A=L(0,34),B=L(90,0),C=L(180,34),D=L(76,34),E=L(90,21),F=L(104,34);
  const targets=[[A,B],[B,C],[A,D],[D,E],[E,F],[F,C]];
  const N=72;
  function resample(pts){const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
    const out=[];for(let j=0;j<N;j++){let t=j/(N-1)*tot,i=0;while(i<seg.length-1&&t>seg[i]){t-=seg[i];i++}const u=seg[i]?t/seg[i]:0;
      out.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u])}return out}
  const MODE=(/[?&]loader=([ab])/.exec(location.search)||[,'a'])[1];
  const LOOK=(/[?&]bike=(line|solid)/.exec(location.search)||[,'line'])[1];   /* line: an even, icon-like line like the logo's geometry; solid: a heavy black silhouette */
  const SW=LOOK==='solid'?9:2.6;
  const P=(d,o={})=>{const p=el('path',Object.assign({fill:'none',stroke:'currentColor','stroke-width':String(SW),'stroke-linecap':'round','stroke-linejoin':'round',d},o));svg.appendChild(p);return p};
  const D_=pts=>pts.map((q,j)=>(j?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
  const wing=el('path',{d:`M${A}L${B}L${C}ZM${D}L${E}L${F}Z`.replace(/,/g,' '),fill:'currentColor','fill-rule':'evenodd',opacity:'0'});
  function loopResample(pts,n){const c=[...pts,pts[0]];const seg=[];let tot=0;for(let i=1;i<c.length;i++){const d=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);seg.push(d);tot+=d}
    const out=[];for(let j=0;j<n;j++){let t=j/n*tot,i=0;while(i<seg.length-1&&t>seg[i]){t-=seg[i];i++}const u=seg[i]?t/seg[i]:0;out.push([c[i][0]+(c[i+1][0]-c[i][0])*u,c[i][1]+(c[i+1][1]-c[i][1])*u])}return out}
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  let render;   /* render(m, spin): m 0 = bicycle, 1 = wing outline */

  if(MODE==='a'){
    /* A — the frame's triangle stretches flat into the wing; the wheels slow, shrink to their hubs and go */
    const frame=[R,S,H,HB,BB],wingLoop=[A,B,C,F,E,D],NL=160;
    const fl=loopResample(frame,NL),wl=loopResample(wingLoop,NL);
    const loop=P('');
    const wheels=[R,Fh].map(c=>({c,rim:P(''),sp:el('g',{stroke:'currentColor','stroke-width':'.7'})}));wheels.forEach(w=>svg.appendChild(w.sp));
    wheels.forEach(w=>w.lines=Array.from({length:8},()=>{const l=el('line',{});w.sp.appendChild(l);return l}));
    const parts=P(D_([[150,80],[186,80]])+D_([HB,Fh])+D_([H,[252,68],[234,72]]));   /* saddle, fork, handlebar */
    const ring=P('');
    render=(m,spin)=>{const u=ease(cl(m/.95));
      loop.setAttribute('d',D_(fl.map((q,j)=>lerp(q,wl[j],u)))+'Z');if(LOOK==='solid')loop.setAttribute('fill',`rgba(20,20,20,${(.15+.85*u).toFixed(3)})`);
      const wk=cl(1-m/.5);wheels.forEach(w=>{const rr=r*(.35+.65*wk);
        w.rim.setAttribute('d',`M${w.c[0]+rr} ${w.c[1]}A${rr} ${rr} 0 1 1 ${w.c[0]-rr} ${w.c[1]}A${rr} ${rr} 0 1 1 ${w.c[0]+rr} ${w.c[1]}`);w.rim.setAttribute('opacity',wk.toFixed(3));
        w.lines.forEach((l,i)=>{const a=spin+i/8*Math.PI*2;l.setAttribute('x1',w.c[0]);l.setAttribute('y1',w.c[1]);l.setAttribute('x2',w.c[0]+Math.cos(a)*rr);l.setAttribute('y2',w.c[1]+Math.sin(a)*rr)});w.sp.setAttribute('opacity','0')});
      parts.setAttribute('opacity',cl(1-m/.3).toFixed(3));
      ring.setAttribute('d',`M${BB[0]+11} ${BB[1]}A11 11 0 1 1 ${BB[0]-11} ${BB[1]}A11 11 0 1 1 ${BB[0]+11} ${BB[1]}`);if(LOOK==='solid')ring.setAttribute('fill','currentColor');ring.setAttribute('opacity',cl(1-m/.3).toFixed(3))};
    render.fadeLines=f=>[loop].forEach(p=>p.setAttribute('opacity',(1-f).toFixed(3)));
  } else {
    /* B — one line: a pen draws the bicycle without lifting, carries on into the wing, and the bicycle is erased behind it */
    const circ=(c,rr,a0,n=40)=>Array.from({length:n+1},(_,i)=>{const a=a0+i/n*Math.PI*2;return[c[0]+Math.cos(a)*rr,c[1]+Math.sin(a)*rr]});
    const bike=[R,...circ(R,r,0).map(q=>q),R,BB,...circ(BB,11,0,16),BB,S,[150,80],[186,80],S,H,[252,68],[234,72],[252,68],H,HB,Fh,...circ(Fh,r,Math.PI),Fh];
    const wingPath=[C,B,A,D,E,F,C];
    const all=[...bike,...wingPath];let len=0;const acc=[0];for(let i=1;i<all.length;i++){len+=Math.hypot(all[i][0]-all[i-1][0],all[i][1]-all[i-1][1]);acc.push(len)}
    const bikeLen=acc[bike.length-1];
    const line=P(D_(all)),pen=el('circle',{r:'2.6',fill:'currentColor'});svg.appendChild(pen);
    const at=d=>{let i=1;while(i<acc.length-1&&acc[i]<d)i++;const u=(d-acc[i-1])/((acc[i]-acc[i-1])||1);return lerp(all[i-1],all[i],cl(u))};
    render=(m,spin,draw)=>{   /* draw: how much of the bicycle is drawn while loading (0..1); m: the hand-over to the wing */
      const head=bikeLen*draw+(len-bikeLen)*ease(m),tail=bikeLen*ease(m);
      line.setAttribute('stroke-dasharray',`0 ${tail.toFixed(1)} ${Math.max(0,head-tail).toFixed(1)} ${len+10}`);
      const q=at(head);pen.setAttribute('cx',q[0].toFixed(1));pen.setAttribute('cy',q[1].toFixed(1));pen.setAttribute('opacity',m>=1?'0':'1')};
    render.fadeLines=f=>{line.setAttribute('opacity',(1-f).toFixed(3))};
  }
  svg.appendChild(wing);

  /* progress */
  let total=0,done=0,assetsDone=false,fontsDone=false;
  const start=()=>{const M=window.THREE&&THREE.DefaultLoadingManager;if(!M)return setTimeout(start,30);
    M.onStart=(u,l,t)=>{total=t};M.onProgress=(u,l,t)=>{done=l;total=t};M.onLoad=()=>{assetsDone=true}};
  start();(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>fontsDone=true);
  addEventListener('load',()=>setTimeout(()=>{if(!total)assetsDone=true},400));
  setTimeout(()=>{assetsDone=true;fontsDone=true},15000);   /* never hold the door longer than this */

  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const t0=performance.now();let m=0,drawn=0,spin=0,last=t0,phase=0,flyT=0;
  function frame(now){const dt=Math.min(.05,(now-last)/1e3);last=now;const el_=(now-t0)/1e3;
    const loadP=total?done/total:0,ok=assetsDone&&fontsDone;
    drawn+=(Math.min(MODE==='b'?Math.max(loadP,cl(el_/2.2)):1,cl(el_/1.8))-drawn)*(1-Math.exp(-dt*4));   /* B: the bicycle is drawn as things load */
    const ready=ok&&el_>(MODE==='b'?2.4:1.6)&&drawn>.97;
    if(ready&&phase===0){phase=2;finish()}   /* the loader only shows the bicycle; it becomes the wing later, in the scroll (bikewing.js) */
    spin=0;   /* the bicycle stands still */
    render(m,spin,MODE==='b'?drawn:1);
    cap.textContent=ok?'':String(Math.round(loadP*100)).padStart(2,'0');
    if(m>=1&&phase===0){phase=1;flyT=now}
    if(phase===1){const f=cl((now-flyT-280)/420);   /* a beat as a line wing, then it fills */wing.setAttribute('opacity',f.toFixed(3));render.fadeLines(f);if(f>=1){phase=2;fly()}}
    if(phase<2)requestAnimationFrame(frame)}
  requestAnimationFrame(frame);

  /* the wing flies into the corner and becomes the logo */
  function fly(){const logo=document.querySelector('#logo svg');const wb=wing.getBoundingClientRect();
    if(!logo||!wb.width){return finish()}const lb=logo.getBoundingClientRect();
    const s=lb.width/wb.width,dx=lb.left+lb.width/2-(wb.left+wb.width/2),dy=lb.top+lb.height/2-(wb.top+wb.height/2);
    svg.style.transition='transform 1.1s cubic-bezier(.65,0,.2,1)';svg.style.transformOrigin=`${wb.left+wb.width/2-svg.getBoundingClientRect().left}px ${wb.top+wb.height/2-svg.getBoundingClientRect().top}px`;
    requestAnimationFrame(()=>{svg.style.transform=`translate(${dx}px,${dy}px) scale(${s})`});
    box.classList.add('out');setTimeout(finish,1150)}
  function finish(){document.documentElement.classList.remove('loading');box.classList.add('gone');setTimeout(()=>box.remove(),700)}
})();
