/* everything the tracker needs is handed over in memory: a page opened from a file may not load scripts by address */
let mem = {}; const net = self.fetch.bind(self); self.importScripts = (...a) => a.forEach(u => (0, eval)(mem[u])); self.fetch = (u, o) => String(u) === 'mem:wasm' ? Promise.resolve(new Response(mem['mem:wasm'], { headers: { 'Content-Type': 'application/wasm' } })) : net(u, o);
// Body tracking off the main thread, so the picture never stutters. Video never leaves this computer.
self.exports = {}; self.module = { exports: self.exports };
let lm = null;
onmessage = async e => {
  const m = e.data;
  if (m.type === 'init') {
    try {
      mem = m.files; importScripts('mem:bundle'); const X = self.module.exports.PoseLandmarker ? self.module.exports : self.exports;
      const model = mem['mem:model'];
      lm = await X.PoseLandmarker.createFromOptions({ wasmLoaderPath: 'mem:loader', wasmBinaryPath: 'mem:wasm' },
        { baseOptions: { modelAssetBuffer: model, delegate: 'CPU' }, runningMode: 'VIDEO', numPoses: 1, minPoseDetectionConfidence: .55, minTrackingConfidence: .5 });
      postMessage({ type: 'ready' });
    } catch (err) { postMessage({ type: 'error', message: String(err && err.message || err) }); }
  } else if (m.type === 'frame') {
    let pts = null; try { const r = lm.detectForVideo(m.bitmap, m.t); if (r.landmarks[0]) pts = r.landmarks[0].map(p => [p.x, p.y, p.visibility]); } catch (err) { postMessage({ type: 'warn', message: String(err) }); }
    m.bitmap.close(); postMessage({ type: 'pose', pts, t: m.t });
  }
};
