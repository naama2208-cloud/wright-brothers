/* SOUND — procedural soundscapes with the Web Audio API, crossfaded by scroll.
   air    : the open air of the first screens (soft moving wind)
   room   : a quiet wooden room (low room tone, now and then a faint creak)
   hum    : the wind box (a muffled, steady air hum)
   coast  : the dunes (gusting open wind, no surf)
   Any of them can be replaced by a looping mp3: set its path in src/config.js → audio.
   WB.makeAudio(cfg) → { toggle() → on?, set(weights {air,room,hum,coast}) } — nothing plays until the visitor turns it on. */
window.WB=window.WB||{};
WB.makeAudio=function(cfg){
  const A=cfg.audio||{};let ac=null,master=null,on=false;const bus={};
  function noiseBuffer(type){const len=ac.sampleRate*4,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);let last=0,b0=0,b1=0,b2=0;
    for(let i=0;i<len;i++){const w=Math.random()*2-1;
      if(type==='brown'){last=(last+.02*w)/1.02;d[i]=last*3.5}
      else{b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;d[i]=(b0+b1+b2+w*.1848)*.11}}   /* pink */
    return b}
  function src(buf){const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.start();return s}
  function lfo(freq,amount,target){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=freq;g.gain.value=amount;o.connect(g).connect(target);o.start()}
  function mp3(path,out){const el=new Audio(path);el.loop=true;el.crossOrigin='anonymous';ac.createMediaElementSource(el).connect(out);el.play().catch(()=>{})}

  function build(){
    ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
    const pink=noiseBuffer('pink'),brown=noiseBuffer('brown');
    for(const k of ['air','room','hum','coast']){bus[k]=ac.createGain();bus[k].gain.value=0;bus[k].connect(master)}
    /* wind: noise through two moving bands plus a faint whistle, driven by random gusts (never a regular swell, which reads as sea) */
    const gusts=(params,lo,hi,tmin,tmax)=>{const step=()=>{if(!ac)return;const t=ac.currentTime,d=tmin+Math.random()*(tmax-tmin),v=lo+Math.random()*(hi-lo);
      for(const [p,k,b] of params)p.setTargetAtTime(b+v*k,t,d*.45);setTimeout(step,d*1000)};step()};
    function wind(out,level,bright){
      const b1=ac.createBiquadFilter();b1.type='bandpass';b1.Q.value=.9;b1.frequency.value=380*bright;src(pink).connect(b1);
      const b2=ac.createBiquadFilter();b2.type='bandpass';b2.Q.value=1.6;b2.frequency.value=900*bright;src(pink).connect(b2);
      const wh=ac.createBiquadFilter();wh.type='bandpass';wh.Q.value=18;wh.frequency.value=1100*bright;src(pink).connect(wh);
      const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=140;
      const g1=ac.createGain(),g2=ac.createGain(),gw=ac.createGain();g1.gain.value=.5*level;g2.gain.value=.25*level;gw.gain.value=0;
      b1.connect(g1).connect(hp);b2.connect(g2).connect(hp);wh.connect(gw).connect(hp);hp.connect(out);
      gusts([[g1.gain,.55*level,.15*level],[g2.gain,.4*level,.05*level],[gw.gain,.35*level,0],[b1.frequency,260*bright,300*bright],[b2.frequency,700*bright,650*bright],[wh.frequency,500*bright,950*bright]],0,1,1.2,4.5)}
    if(A.air)mp3(A.air,bus.air);else wind(bus.air,1,1);
    if(A.room)mp3(A.room,bus.room);else{   /* room tone + creaks */
      const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=220;src(brown).connect(f);const g=ac.createGain();g.gain.value=.5;f.connect(g).connect(bus.room);
      const creak=()=>{if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),cg=ac.createGain(),bp=ac.createBiquadFilter();
        o.type='sawtooth';o.frequency.setValueAtTime(70+Math.random()*60,t);o.frequency.linearRampToValueAtTime(50+Math.random()*40,t+.5);
        bp.type='bandpass';bp.frequency.value=600+Math.random()*500;bp.Q.value=8;cg.gain.setValueAtTime(0,t);cg.gain.linearRampToValueAtTime(.025,t+.08);cg.gain.linearRampToValueAtTime(0,t+.55);
        o.connect(bp).connect(cg).connect(bus.room);o.start(t);o.stop(t+.6);setTimeout(creak,4000+Math.random()*7000)};setTimeout(creak,2500)}
    if(A.hum)mp3(A.hum,bus.hum);else{   /* muffled air hum */
      const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=380;src(pink).connect(f);const g=ac.createGain();g.gain.value=.55;f.connect(g).connect(bus.hum);
      const o=ac.createOscillator();o.frequency.value=58;const og=ac.createGain();og.gain.value=.05;o.connect(og).connect(bus.hum);o.start();lfo(.3,.02,og.gain)}
    if(A.coast)mp3(A.coast,bus.coast);else wind(bus.coast,1.1,.85);   /* open dunes: the same wind, a little lower and fuller — no surf */
  }
  return{
    get on(){return on},
    toggle(){if(!ac)build();on=!on;if(ac.state==='suspended')ac.resume();master.gain.setTargetAtTime(on?(A.volume??.7):0,ac.currentTime,.4);return on},
    set(w){if(!ac||!on)return;const t=ac.currentTime;for(const k in bus)bus[k].gain.setTargetAtTime(Math.max(0,Math.min(1,w[k]||0)),t,.35)}};
};
