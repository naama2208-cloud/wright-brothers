/* The opening (30.12): one field of fine #1414B4 lines — muslin and wind tunnel at once.
   The lines drift like air through a tunnel and fold like cloth in the wind. The quote is not laid over them:
   it is written by them — inside the letters the same lines run heavier, so the words rise out of the cloth.
   WB.makeLines(canvas, wordsSelector) → {draw(t, op)} */
window.WB = window.WB || {};
WB.makeLines = function (c, sel) {
  const BLUE = '#1414B4', x = c.getContext('2d'), thick = document.createElement('canvas'), tx = thick.getContext('2d'), mask = document.createElement('canvas'), mx = mask.getContext('2d');
  let W, H, D, GAP;
  function size() {
    D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    for (const k of [c, thick, mask]) { k.width = W * D; k.height = H * D; }
    GAP = Math.max(3.4, H / 210);
  }
  addEventListener('resize', size); size();
  function dy(px, py, t) {   /* broad folds, with a few sharp ridges */
    const a = Math.sin(px * .0036 + t * .28 + Math.sin(py * .0052 + t * .09) * 2.4), b = Math.sin(py * .0074 + px * .0019 + t * .15);
    return a * 58 + Math.sin(px * .0095 - t * .19 + py * .0027) * 16 + b * 40 * Math.sin(px * .0013 + t * .045) + Math.pow(Math.abs(b), 6) * 30 * Math.sign(b);
  }
  function lines(g, w, t) {
    g.lineWidth = w; g.strokeStyle = BLUE; g.lineJoin = 'round'; g.beginPath();
    for (let y0 = -70; y0 < H + 70; y0 += GAP) for (let px = -10; px <= W + 10; px += 6) { const py = y0 + dy(px, y0, t); px < 0 ? g.moveTo(px, py) : g.lineTo(px, py); }
    g.stroke();
  }
  function words() {   /* the quote's own words, where the page has laid them out */
    mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, mask.width, mask.height); mx.setTransform(D, 0, 0, D, 0, 0);
    const els = document.querySelectorAll(sel); if (!els.length) return false;
    for (const e of els) {
      const r = e.getBoundingClientRect(); if (!r.width) continue; const cs = getComputedStyle(e);
      mx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; mx.textBaseline = 'alphabetic'; mx.fillStyle = '#000';
      mx.globalAlpha = +cs.opacity || 1; const tw = mx.measureText(e.textContent).width || 1, k = r.width / tw;   /* fit each word to the box the page gave it */
      mx.save(); mx.translate(r.left, r.top + r.height * .8); mx.scale(k, 1); mx.fillText(e.textContent, 0, 0); mx.restore();
    }
    mx.globalAlpha = 1; return true;
  }
  return {
    draw(t, op) {
      c.style.opacity = op; if (op <= .002) return;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(D, 0, 0, D, 0, 0); lines(x, GAP * .26, t);
      if (!words()) return;
      tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, thick.width, thick.height);
      tx.setTransform(D, 0, 0, D, 0, 0); lines(tx, GAP * .8, t);
      tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'destination-in'; tx.drawImage(mask, 0, 0);
      x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(thick, 0, 0);
    }
  };
};
