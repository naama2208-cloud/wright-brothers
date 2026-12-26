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
  const from=strokes.map(resample),to=targets.map(resample);
  const paths=from.map(()=>{const p=el('path',{fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-linecap':'round','stroke-linejoin':'round'});svg.appendChild(p);return p});
  const spokes=el('g',{stroke:'currentColor','stroke-width':'.7',opacity:'.55'});svg.appendChild(spokes);
  const sp=[R,Fh].map(c=>Array.from({length:8},()=>{const l=el('line',{});spokes.appendChild(l);return[c,l]})).flat();
  const wing=el('path',{d:`M${A}L${B}L${C}ZM${D}L${E}L${F}Z`.replace(/,/g,' '),fill:'currentColor','fill-rule':'evenodd',opacity:'0'});svg.appendChild(wing);

  /* progress */
  let total=0,done=0,assetsDone=false,fontsDone=false;
  const start=()=>{const M=window.THREE&&THREE.DefaultLoadingManager;if(!M)return setTimeout(start,30);
    M.onStart=(u,l,t)=>{total=t};M.onProgress=(u,l,t)=>{done=l;total=t};M.onLoad=()=>{assetsDone=true}};
  start();(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>fontsDone=true);
  addEventListener('load',()=>setTimeout(()=>{if(!total)assetsDone=true},400));
  setTimeout(()=>{assetsDone=true;fontsDone=true},15000);   /* never hold the door longer than this */

  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const t0=performance.now();let m=0,spin=0,last=t0,phase=0,flyT=0;
  function frame(now){const dt=Math.min(.05,(now-last)/1e3);last=now;const el_=(now-t0)/1e3;
    const loadP=total?done/total:0,ok=assetsDone&&fontsDone;
    const goal=ok?1:Math.min(.82,loadP*.82);   /* the last stretch waits for everything */
    const minT=cl((el_-.5)/2.1);                 /* and takes at least a couple of seconds, so you see it change */
    m+=(Math.min(goal,minT)-m)*(1-Math.exp(-dt*(ok?5.5:3.2)));if(ok&&minT>=1&&m>.985)m=1;
    spin+=dt*(2.4*(1-m));
    from.forEach((f,i)=>{const lag=i*.07,u=ease(cl((m-lag)/(1-.35))),t=to[i];
      let d='';for(let j=0;j<N;j++){const x=f[j][0]+(t[j][0]-f[j][0])*u,y=f[j][1]+(t[j][1]-f[j][1])*u;d+=(j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}paths[i].setAttribute('d',d)});
    sp.forEach(([c,l],i)=>{const a=spin+(i%8)/8*Math.PI*2,rr=r*(1-m*1.4);l.setAttribute('x1',c[0]);l.setAttribute('y1',c[1]);l.setAttribute('x2',c[0]+Math.cos(a)*Math.max(0,rr));l.setAttribute('y2',c[1]+Math.sin(a)*Math.max(0,rr))});
    spokes.setAttribute('opacity',(.55*(1-cl(m*3))).toFixed(3));
    cap.textContent=ok?'':String(Math.round(loadP*100)).padStart(2,'0');
    if(m>=1&&phase===0){phase=1;flyT=now}
    if(phase===1){const f=cl((now-flyT)/450);wing.setAttribute('opacity',f.toFixed(3));paths.forEach(p=>p.setAttribute('opacity',(1-f).toFixed(3)));if(f>=1){phase=2;fly()}}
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
