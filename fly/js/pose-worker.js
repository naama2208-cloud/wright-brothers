// Body tracking off the main thread, so the picture never stutters. Video never leaves this computer.
self.exports = {}; self.module = { exports: self.exports };
let lm = null;
onmessage = async e => {
  const m = e.data;
  if (m.type === 'init') {
    try {
      importScripts(m.base + 'vision_bundle.js'); const X = self.module.exports.PoseLandmarker ? self.module.exports : self.exports;
      let res = await fetch(m.base + 'pose_landmarker_lite.task').catch(() => null);   // a local copy if it was placed next to the engine,
      if (!res || !res.ok) res = await fetch('https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task');   // otherwise Google's own copy
      const model = new Uint8Array(await res.arrayBuffer());
      lm = await X.PoseLandmarker.createFromOptions({ wasmLoaderPath: m.base + 'vision_wasm_internal.js', wasmBinaryPath: m.base + 'vision_wasm_internal.wasm' },
        { baseOptions: { modelAssetBuffer: model, delegate: 'CPU' }, runningMode: 'VIDEO', numPoses: 1, minPoseDetectionConfidence: .55, minTrackingConfidence: .5 });
      postMessage({ type: 'ready' });
    } catch (err) { postMessage({ type: 'error', message: String(err && err.message || err) }); }
  } else if (m.type === 'frame') {
    let pts = null; try { const r = lm.detectForVideo(m.bitmap, m.t); if (r.landmarks[0]) pts = r.landmarks[0].map(p => [p.x, p.y, p.visibility]); } catch (err) { postMessage({ type: 'warn', message: String(err) }); }
    m.bitmap.close(); postMessage({ type: 'pose', pts, t: m.t });
  }
};
