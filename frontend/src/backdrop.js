/**
 * Decorative background: dots drifting slowly, joined by lines when they come close, so the page sits on a
 * faint, ever-moving network. Drawn on one fixed canvas under all content; it takes no input and holds no data.
 * Two depths (far: small and faint, near: larger and slightly faster) give the layer some depth.
 */
import { reducedMotion } from "./format.js";

const LINK = 150;          // px: dots closer than this are joined
const COLOR = "14, 84, 156";

export function installBackdrop() {
  const canvas = document.createElement("canvas");
  canvas.className = "backdrop";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, dots = [], frame = 0, last = 0;

  function seed() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.max(36, Math.min(110, Math.round((width * height) / 15000)));
    const keep = dots.filter((d) => d.x < width && d.y < height).slice(0, count);
    while (keep.length < count) {
      const near = Math.random() < 0.4;
      const speed = (near ? 0.22 : 0.12) * (0.5 + Math.random());
      const angle = Math.random() * Math.PI * 2;
      keep.push({ x: Math.random() * width, y: Math.random() * height, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        r: near ? 2 + Math.random() * 1.2 : 1.1 + Math.random() * 0.7, a: near ? 0.42 : 0.26, phase: Math.random() * 6.3 });
    }
    dots = keep;
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < dots.length; i++) {
      const p = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const q = dots[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue;
        const d = Math.hypot(dx, dy);
        if (d >= LINK) continue;
        ctx.strokeStyle = `rgba(${COLOR}, ${(1 - d / LINK) * 0.16 * Math.min(p.a, q.a) / 0.26})`;
        ctx.lineWidth = p.r > 1.9 && q.r > 1.9 ? 1 : 0.7;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }
    for (const p of dots) {
      const glow = 0.8 + 0.2 * Math.sin(time / 1400 + p.phase);   // a slow breathing, not a blink
      ctx.fillStyle = `rgba(${COLOR}, ${p.a * glow})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function step(time) {
    frame = requestAnimationFrame(step);
    const dt = Math.min(48, time - (last || time)); last = time;
    if (dt < 1) return;
    for (const p of dots) {
      p.x += p.vx * dt / 16; p.y += p.vy * dt / 16;
      // wrap around a margin so dots enter and leave the screen instead of bouncing
      if (p.x < -LINK / 2) p.x = width + LINK / 2; else if (p.x > width + LINK / 2) p.x = -LINK / 2;
      if (p.y < -LINK / 2) p.y = height + LINK / 2; else if (p.y > height + LINK / 2) p.y = -LINK / 2;
    }
    draw(time);
  }

  function start() { if (!frame && !reducedMotion()) { last = 0; frame = requestAnimationFrame(step); } }
  function stop() { cancelAnimationFrame(frame); frame = 0; }

  let resizeTimer = 0;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { seed(); draw(performance.now()); }, 120); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  seed();
  draw(0);
  start();
}
