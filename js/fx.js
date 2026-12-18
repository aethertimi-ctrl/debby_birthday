/* ==========================================================================
   FX — a tiny confetti & sparkle engine on one canvas.
   The animation loop only runs while particles are alive.
   ========================================================================== */
(function () {
  const canvas = document.getElementById("fx");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const COLORS = ["#c8a35f", "#e3c98f", "#f3ebdd", "#6e1f2c", "#c56b5c", "#fff6dc"];
  let particles = [];
  let running = false;
  let dpr = 1, W = 0, H = 0, last = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  function confettiPiece(x, y, angle, speed) {
    return {
      kind: Math.random() < 0.7 ? "paper" : "dot",
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: rand(6, 11), h: rand(10, 16),
      r: rand(2.2, 3.6),
      rot: rand(0, Math.PI * 2), vr: rand(-0.2, 0.2),
      tilt: rand(0, Math.PI * 2), vt: rand(0.05, 0.15),
      color: pick(COLORS),
      life: 0, max: rand(160, 260),
      g: 0.16, drag: 0.985,
    };
  }

  function sparkle(x, y) {
    const a = rand(0, Math.PI * 2), s = rand(0.3, 2.2);
    return {
      kind: "spark", x, y,
      vx: Math.cos(a) * s, vy: Math.sin(a) * s - 0.6,
      size: rand(3, 8), rot: rand(0, Math.PI), vr: rand(-0.05, 0.05),
      color: Math.random() < 0.75 ? "#f4e2b4" : "#fff",
      life: 0, max: rand(70, 140), g: 0.015, drag: 0.98,
    };
  }

  /** Burst of confetti from a point. Coordinates are viewport pixels. */
  function burst({ x = W / 2, y = H / 2, count = 120, spread = Math.PI * 0.9, angle = -Math.PI / 2, power = 14 } = {}) {
    if (reduceMotion.matches) count = Math.round(count * 0.25);
    for (let i = 0; i < count; i++) {
      const a = angle + rand(-spread / 2, spread / 2);
      particles.push(confettiPiece(x, y, a, rand(power * 0.45, power)));
    }
    start();
  }

  /** Two cannons from the lower corners — used for big moments. */
  function celebrate() {
    const n = W < 640 ? 70 : 110;
    burst({ x: -10, y: H * 0.85, angle: -Math.PI / 3.2, spread: 0.7, count: n, power: W < 640 ? 17 : 22 });
    burst({ x: W + 10, y: H * 0.85, angle: -Math.PI + Math.PI / 3.2, spread: 0.7, count: n, power: W < 640 ? 17 : 22 });
  }

  /** Gentle gold glitter shower for `duration` ms. */
  function shower(duration = 3500) {
    if (reduceMotion.matches) return;
    const end = performance.now() + duration;
    (function drip() {
      if (performance.now() > end) return;
      for (let i = 0; i < 3; i++) particles.push(sparkle(rand(0, W), rand(-10, H * 0.5)));
      start();
      setTimeout(drip, 60);
    })();
  }

  /** Small sparkle puff at a point (micro-interactions). */
  function twinkle(x, y, count = 14) {
    if (reduceMotion.matches) return;
    for (let i = 0; i < count; i++) particles.push(sparkle(x, y));
    start();
  }

  function drawStar(p, alpha) {
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(0, 0, s, 0);
    ctx.quadraticCurveTo(0, 0, 0, s);
    ctx.quadraticCurveTo(0, 0, -s, 0);
    ctx.quadraticCurveTo(0, 0, 0, -s);
    ctx.fill();
    ctx.restore();
  }

  function tick(now) {
    const dt = Math.min((now - last) / 16.67, 2.5);
    last = now;
    ctx.clearRect(0, 0, W, H);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      p.vx *= Math.pow(p.drag, dt);
      p.vy = p.vy * Math.pow(p.drag, dt) + p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;

      const fade = 1 - Math.max(0, (p.life - p.max * 0.7) / (p.max * 0.3));
      if (p.life > p.max || p.y > H + 40) { particles.splice(i, 1); continue; }

      if (p.kind === "spark") {
        drawStar(p, fade * (0.6 + 0.4 * Math.sin(p.life * 0.4)));
      } else {
        p.tilt += p.vt * dt;
        p.x += Math.sin(p.tilt) * 0.6 * dt; // flutter
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;
        if (p.kind === "paper") {
          ctx.scale(1, Math.cos(p.tilt)); // flipping paper
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    if (particles.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(tick);
  }

  window.FX = { burst, celebrate, shower, twinkle };
})();
