/* BIKEWING — after the letter, in the fog: a bicycle drawn in one even line. Scrolling, its frame stretches flat into the wing,
   the wing fills black, and then you go in through the wing's notch, which opens to the hangar.
   WB.makeBikeWing() → { set(P) }   P: 1.3 bicycle appears · 1.45–1.95 frame → wing · 1.95–2.15 fills · 2.15–2.9 through the notch */
window.WB=window.WB||{};
WB.makeBikeWing=function(){
  const NS='http://www.w3.org/2000/svg',el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
  const box=document.createElement('div');box.id='bikewing';const svg=el('svg',{viewBox:'0 0 400 240','aria-hidden':'true'});box.appendChild(svg);document.body.appendChild(box);
  const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},cl=x=>Math.min(1,Math.max(0,x));
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,sine=t=>-(Math.cos(Math.PI*t)-1)/2;
  const R=[110,160],Fh=[290,160],r=62,BB=[192,166],S=[168,86],H=[262,84],HB=[270,108];
  const k=1.9,ox=200-90*k,oy=140-17*k,L=(x,y)=>[ox+x*k,oy+y*k];
  const A=L(0,34),B=L(90,0),C=L(180,34),D=L(76,34),E=L(90,21),Fw=L(104,34);
  const NC=[(D[0]+E[0]+Fw[0])/3,(D[1]+E[1]+Fw[1])/3];   /* the notch: the way in */
  function loop(pts,n){const c=[...pts,pts[0]],seg=[];let tot=0;for(let i=1;i<c.length;i++){const d=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);seg.push(d);tot+=d}
    const out=[];for(let j=0;j<n;j++){let t=j/n*tot,i=0;while(i<seg.length-1&&t>seg[i]){t-=seg[i];i++}const u=seg[i]?t/seg[i]:0;out.push([c[i][0]+(c[i+1][0]-c[i][0])*u,c[i][1]+(c[i+1][1]-c[i][1])*u])}return out}
  /* line morphing: every line of the bicycle flows into a line of the wing; each starts from its end nearest its target, all run the same way */
  const N=72;
  function res(pts){const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
    if(!tot)return Array(N).fill(pts[0]);const out=[];for(let j=0;j<N;j++){let t=j/(N-1)*tot,i=0;while(i<seg.length-1&&t>seg[i]){t-=seg[i];i++}const u=seg[i]?t/seg[i]:0;out.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u])}return out}
  const arc=(c,rr,a0)=>Array.from({length:61},(_,i)=>{const a=a0+i/60*Math.PI*2;return[c[0]+Math.cos(a)*rr,c[1]+Math.sin(a)*rr]});
  const pairs=[
    [arc(R,r,Math.PI*.75),[A,B]],            /* rear wheel opens from its lower left, up into the left edge */
    [arc(Fh,r,Math.PI*1.25),[B,C]],          /* front wheel opens from its upper left, down into the right edge */
    [[R,S],[A,B]],                            /* seat stay rides along the left edge */
    [[R,BB],[A,D]],                           /* chain stay → base, left */
    [[BB,S],[D,E]],                           /* seat tube → left side of the notch */
    [[BB,HB],[E,Fw]],                         /* down tube → right side of the notch */
    [[HB,Fh],[Fw,C]],                         /* fork → base, right */
    [[S,H],[B,B]],                            /* top tube, saddle and handlebar fold into the apex */
    [[[150,80],[186,80]],[B,B]],
    [[H,[252,68],[234,72]],[B,B]],
    [arc(BB,11,0),[E,E]]];                    /* the chainring shrinks into the notch's peak */
  const P_=d=>{const p=el('path',{fill:'none',stroke:'currentColor','stroke-width':'2.2','stroke-linecap':'round','stroke-linejoin':'round',d});svg.appendChild(p);return p};
  const D_=pts=>pts.map((q,j)=>(j?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
  const lines=pairs.map(([f,t])=>({f:res(f),t:res(t),p:P_('')}));
  const wing=el('path',{d:`M${A}L${B}L${C}ZM${D}L${E}L${Fw}Z`.replace(/,/g,' '),fill:'currentColor','fill-rule':'evenodd',opacity:'0'});svg.appendChild(wing);
  const circ=(c,rr)=>`M${c[0]+rr} ${c[1]}A${rr} ${rr} 0 1 1 ${c[0]-rr} ${c[1]}A${rr} ${rr} 0 1 1 ${c[0]+rr} ${c[1]}`;
  const air=document.getElementById('air');
  return{set(P){
    const show=ss(1.22,1.4,P),m=Math.min(1,Math.max(0,(P-1.4)/.95)),f=ss(2.3,2.55,P),z=ss(2.55,3.15,P);
    box.style.opacity=(show*(1-ss(3.0,3.15,P))).toFixed(3);box.style.visibility=show>0&&P<3.15?'visible':'hidden';
    lines.forEach((l,i)=>{const st=[0,.08,.2,.26,.32,.38,.44,.5,.55,.55,.6][i]||0,u=sine(Math.min(1,Math.max(0,(m-st)/.4)));   /* one after another, evenly with the scroll: wheels first, the frame, then the small parts */
      l.p.setAttribute('d',D_(l.f.map((q,j)=>[q[0]+(l.t[j][0]-q[0])*u,q[1]+(l.t[j][1]-q[1])*u])));l.p.setAttribute('opacity',(1-f).toFixed(3))});
    wing.setAttribute('opacity',f.toFixed(3));
    /* through the notch: the wing grows around its notch until the notch is the whole screen */
    const s=Math.exp(Math.log(90)*Math.pow(z,2.2));svg.style.transformOrigin=`${NC[0]/400*100}% ${NC[1]/240*100}%`;svg.style.transform=`scale(${s.toFixed(3)})`;
    /* the notch is a window: the fog is cut away inside it, so the hangar shows only through the wing */
    if(air){if(z>0&&P<3.17){const rc=svg.getBoundingClientRect(),q=p=>`${(rc.left+p[0]/400*rc.width).toFixed(1)} ${(rc.top+p[1]/240*rc.height).toFixed(1)}`;
        air.style.clipPath=`path(evenodd,'M-10 -10H${innerWidth+10}V${innerHeight+10}H-10Z M${q(D)} L${q(E)} L${q(Fw)}Z')`}else air.style.clipPath=''}
  }};
};
