// Interactive grid background: draws a square grid on a fixed canvas and lights up
// cells, edges and corner dots around the cursor, leaving a short fading trail.
export function initGrid(canvas) {
  const ctx = canvas.getContext("2d");
  const CELL = 56;
  const RADIUS = 200;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heat = new Map();
  let w = 0, h = 0, raf = 0, mx = -9999, my = -9999;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function bump() {
    const c0 = Math.floor((mx - RADIUS) / CELL), c1 = Math.floor((mx + RADIUS) / CELL);
    const r0 = Math.floor((my - RADIUS) / CELL), r1 = Math.floor((my + RADIUS) / CELL);
    for (let cx = c0; cx <= c1; cx++) {
      for (let cy = r0; cy <= r1; cy++) {
        const d = Math.hypot((cx + 0.5) * CELL - mx, (cy + 0.5) * CELL - my);
        if (d >= RADIUS) continue;
        const v = Math.pow(1 - d / RADIUS, 1.5);
        const k = cx + "," + cy;
        if (v > (heat.get(k) || 0)) heat.set(k, v);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // soft cell fills
    heat.forEach((v, k) => {
      const [cx, cy] = k.split(",").map(Number);
      ctx.fillStyle = "rgba(108,77,240," + (v * 0.13).toFixed(3) + ")";
      ctx.fillRect(cx * CELL, cy * CELL, CELL, CELL);
    });
    // base grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(34,24,56,0.075)";
    ctx.beginPath();
    for (let x = 0; x <= w + CELL; x += CELL) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
    for (let y = 0; y <= h + CELL; y += CELL) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
    ctx.stroke();
    // glowing edges + corner dots of heated cells
    heat.forEach((v, k) => {
      const [cx, cy] = k.split(",").map(Number);
      const x = cx * CELL, y = cy * CELL;
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = "rgba(108,77,240," + (v * 0.6).toFixed(3) + ")";
      ctx.strokeRect(x + 0.5, y + 0.5, CELL, CELL);
      if (v > 0.25) {
        ctx.fillStyle = "rgba(255,145,114," + Math.min(1, v * 1.1).toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(x + 0.5, y + 0.5, 1 + v * 2.4, 0, 6.283); ctx.fill();
      }
    });
  }

  function tick() {
    raf = 0;
    heat.forEach((v, k) => { const n = v * 0.92; n < 0.012 ? heat.delete(k) : heat.set(k, n); });
    draw();
    if (heat.size) raf = requestAnimationFrame(tick);
  }

  function onMove(e) {
    mx = e.clientX; my = e.clientY;
    bump();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });
  resize();
  return () => {
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    cancelAnimationFrame(raf);
  };
}
