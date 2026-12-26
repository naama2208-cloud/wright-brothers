// Wind, canvas and surf, all synthesised.
export function createSound() {
  let c, wind, wf, hiss, hf, surf, sf, flap, ff, master, on = true;
  function start() {
    if (c) { c.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; c = new AC(); c.resume();
    const n = c.sampleRate * 6, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { l = l * .985 + (Math.random() * 2 - 1) * .13; d[i] = l; } for (let i = 0; i < 4000; i++) { const t = i / 4000; d[i] = d[i] * t + d[n - 4000 + i] * (1 - t); } }
    master = c.createGain(); master.gain.value = 0; master.connect(c.destination); master.gain.linearRampToValueAtTime(on ? .9 : 0, c.currentTime + 2);
    const ch = (type, f, q, rate) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = 5.9; s.playbackRate.value = rate; const F = c.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(F).connect(g).connect(master); s.start(0, Math.random() * 4); return [g, F]; };
    [wind, wf] = ch('bandpass', 320, .7, 1); [hiss, hf] = ch('highpass', 1800, .5, 1.7); [surf, sf] = ch('lowpass', 700, .3, .8); [flap, ff] = ch('bandpass', 95, 2.2, .6);
  }
  function update(t, V, alt, shore, hit, ground) {
    if (!c) return; const set = (p, v) => p.setTargetAtTime(v, c.currentTime, .12), v = V / 15, gu = .8 + .25 * Math.sin(t * .7) + .15 * Math.sin(t * 1.9 + 1);
    set(wind.gain, (.25 + .95 * v * v) * gu); set(wf.frequency, 210 + 260 * v * gu); set(hiss.gain, .05 + .22 * v * v + ground * .5); set(hf.frequency, ground > .1 ? 1200 : 2400);
    set(surf.gain, shore * Math.exp(-alt / 45) * (.45 + .4 * Math.pow(.5 + .5 * Math.sin(t * .62), 2))); set(flap.gain, (.25 * v + hit * 3 + ground * 1.2) * (.6 + .5 * Math.sin(t * 23) * Math.sin(t * 7.3)));
  }
  return { start, update, toggle() { on = !on; if (c) master.gain.setTargetAtTime(on ? .9 : 0, c.currentTime, .1); return on; } };
}
