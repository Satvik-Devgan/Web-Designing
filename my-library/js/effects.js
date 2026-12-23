/* =========================================================
   My Library : canvas effects
   1. Stardust title (hero)
   2. Sparkle cursor trail
   3. Portal weather (a different atmosphere for every world)
   ========================================================= */

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);

function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(r.width * dpr));
  canvas.height = Math.max(1, Math.floor(r.height * dpr));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: r.width, h: r.height };
}

/* ---------------------------------------------------------
   1. STARDUST TITLE
   Thousands of particles fly in and arrange themselves into
   the title. The mouse pushes them away like wind.
   --------------------------------------------------------- */
function StardustHero(canvas) {
  let ctx, W, H, particles = [], stars = [], mouse = { x: -9999, y: -9999 }, running = true;

  function buildText() {
    const off = document.createElement("canvas");
    off.width = W; off.height = H;
    const o = off.getContext("2d");
    const small = W < 700;
    const lines = ["My Library"];
    let size = small ? W / 6.4 : Math.min(W / 7.2, 170);
    o.fillStyle = "#fff";
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.font = `700 ${size}px "Cinzel Decorative", "Cormorant Garamond", serif`;
    // shrink the title until it fits inside the screen with a small margin
    const widest = Math.max(...lines.map(l => o.measureText(l).width));
    if (widest > W * 0.88) {
      size *= (W * 0.88) / widest;
      o.font = `700 ${size}px "Cinzel Decorative", "Cormorant Garamond", serif`;
    }
    // centre the title in the empty space reserved for it in the hero
    const spacer = document.querySelector(".hero-spacer");
    const cr = canvas.getBoundingClientRect(), sr = spacer.getBoundingClientRect();
    const cy = sr.height ? sr.top - cr.top + sr.height / 2 : H * 0.47;
    lines.forEach((l, i) => o.fillText(l, W / 2, cy + (i - (lines.length - 1) / 2) * size * 1.05));
    const data = o.getImageData(0, 0, W, H).data;
    const gap = 3;
    const targets = [];
    for (let y = 0; y < H; y += gap)
      for (let x = 0; x < W; x += gap)
        if (data[(y * W + x) * 4 + 3] > 128) targets.push({ x, y });
    return targets;
  }

  function init() {
    ({ ctx, w: W, h: H } = fitCanvas(canvas));
    const small = W < 700;
    const targets = buildText();
    const palette = ["#ffe9b0", "#e8c372", "#ffffff", "#ffd27f", "#f7c6ff", "#bfe3ff"];
    particles = targets.map(t => ({
      x: rand(0, W), y: rand(-H * 0.2, H * 1.2),
      tx: t.x, ty: t.y, vx: 0, vy: 0,
      r: rand(0.9, small ? 1.6 : 2.1), c: palette[(Math.random() * palette.length) | 0],
      tw: rand(0, Math.PI * 2), ease: rand(0.025, 0.06)
    }));
    stars = Array.from({ length: Math.floor((W * H) / 5500) }, () => ({
      x: rand(0, W), y: rand(0, H), r: rand(0.3, 1.4), tw: rand(0, 6.28), sp: rand(0.005, 0.03)
    }));
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    // background stars
    for (const s of stars) {
      s.tw += s.sp;
      ctx.globalAlpha = 0.35 + Math.sin(s.tw) * 0.35;
      ctx.fillStyle = "#cfd8ff";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
    // title particles
    ctx.globalCompositeOperation = "lighter";
    for (const p of particles) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 12000) {
        const f = (12000 - d2) / 12000;
        p.vx += (dx / Math.sqrt(d2 + 1)) * f * 6;
        p.vy += (dy / Math.sqrt(d2 + 1)) * f * 6;
      }
      p.vx += (p.tx - p.x) * p.ease;
      p.vy += (p.ty - p.y) * p.ease;
      p.vx *= 0.82; p.vy *= 0.82;
      p.x += p.vx; p.y += p.vy;
      p.tw += 0.05;
      ctx.globalAlpha = 0.65 + Math.sin(p.tw) * 0.35;
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  canvas.parentElement.addEventListener("mousemove", e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
  canvas.parentElement.addEventListener("touchmove", e => {
    const r = canvas.getBoundingClientRect(), t = e.touches[0];
    mouse.x = t.clientX - r.left; mouse.y = t.clientY - r.top;
  }, { passive: true });
  canvas.parentElement.addEventListener("touchend", () => { mouse.x = mouse.y = -9999; });

  // burst: click scatters the dust, which then reforms
  canvas.parentElement.addEventListener("click", e => {
    const r = canvas.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    for (const p of particles) {
      const a = Math.atan2(p.y - cy, p.x - cx);
      const f = rand(10, 40);
      p.vx += Math.cos(a) * f; p.vy += Math.sin(a) * f;
    }
  });

  let resizeT;
  window.addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(init, 200); });

  // pause when hero is off-screen
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting;
    if (running && !was) requestAnimationFrame(frame);
  }).observe(canvas);

  // wait for the display font so the text shape is right
  const fontReady = document.fonts
    ? Promise.race([document.fonts.load('700 100px "Cinzel Decorative"'), new Promise(r => setTimeout(r, 2500))])
    : Promise.resolve();
  fontReady.then(() => { init(); requestAnimationFrame(frame); });
  // if the font arrives late, rebuild the title in the right shape
  if (document.fonts) document.fonts.addEventListener("loadingdone", () => init());
}

/* ---------------------------------------------------------
   2. SPARKLE TRAIL
   --------------------------------------------------------- */
function SparkleTrail(canvas) {
  if (REDUCED || matchMedia("(hover: none)").matches) return;
  let ctx, W, H, sparks = [], active = false;
  function resize() { ({ ctx, w: W, h: H } = fitCanvas(canvas)); }
  resize(); window.addEventListener("resize", resize);
  window.addEventListener("mousemove", e => {
    for (let i = 0; i < 2; i++)
      sparks.push({
        x: e.clientX, y: e.clientY, vx: rand(-0.8, 0.8), vy: rand(-0.5, 1.2),
        life: 1, r: rand(1, 2.6), hue: rand(35, 55)
      });
    if (!active) { active = true; requestAnimationFrame(frame); }
  });
  function frame() {
    ctx.clearRect(0, 0, W, H);
    sparks = sparks.filter(s => s.life > 0);
    for (const s of sparks) {
      s.x += s.vx; s.y += s.vy; s.vy += 0.03; s.life -= 0.022;
      ctx.globalAlpha = Math.max(s.life, 0);
      ctx.fillStyle = `hsl(${s.hue} 100% 75%)`;
      star(ctx, s.x, s.y, s.r * (1 + s.life), 4);
    }
    ctx.globalAlpha = 1;
    if (sparks.length) requestAnimationFrame(frame); else { active = false; ctx.clearRect(0, 0, W, H); }
  }
}

function star(ctx, x, y, r, points = 4) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = (i * Math.PI) / points;
    const rr = i % 2 === 0 ? r * 2.2 : r * 0.5;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill();
}

/* ---------------------------------------------------------
   3. PORTAL WEATHER
   Each world gets its own atmosphere.
   --------------------------------------------------------- */
const WEATHER = {
  sparkles: { n: 110, colors: ["#ffd76a", "#fff3c4", "#ffb84d"], size: [1, 2.6], vy: [-0.6, -0.1], vx: [-0.3, 0.3], shape: "star", twinkle: true },
  bubbles:  { n: 70, colors: ["#9fe8ff", "#d6f7ff", "#5ec2c9"], size: [2, 9], vy: [-1.4, -0.4], vx: [-0.2, 0.2], shape: "bubble", wobble: 1.2 },
  coins:    { n: 90, colors: ["#ffd86b", "#e0b84f", "#fff1b8"], size: [1, 2.4], vy: [0.2, 0.9], vx: [-0.2, 0.2], shape: "star", twinkle: true },
  snow:     { n: 160, colors: ["#ffffff", "#e6f0ff", "#cfe0ff"], size: [1, 3.4], vy: [0.4, 1.4], vx: [-0.4, 0.4], shape: "dot", wobble: 0.8 },
  stars:    { n: 150, colors: ["#ffffff", "#ffe9c4", "#e7c27d"], size: [0.5, 2], vy: [-0.05, 0.05], vx: [-0.05, 0.05], shape: "star", twinkle: true, shooting: true },
  fireflies:{ n: 60, colors: ["#7dffb0", "#c6ff8a", "#43e08a"], size: [1.5, 3.2], vy: [-0.4, 0.4], vx: [-0.4, 0.4], shape: "glow", wander: true, twinkle: true },
  waves:    { n: 90, colors: ["#a8dcff", "#4fb3ff", "#e8f6ff"], size: [1.5, 6], vy: [-1.1, -0.3], vx: [-0.3, 0.3], shape: "bubble", wobble: 1.5, flash: 0.002 },
  storm:    { n: 220, colors: ["#bcd1ff", "#ffffff"], size: [8, 18], vy: [9, 14], vx: [-2.5, -1.5], shape: "line", flash: 0.006 },
  embers:   { n: 120, colors: ["#ff6a1a", "#ffb347", "#ff3b0f", "#ffd27a"], size: [1, 3], vy: [-2, -0.5], vx: [-0.6, 0.6], shape: "glow", wobble: 1.4, twinkle: true },
  leaves:   { n: 45, colors: ["#d9b44a", "#a8c256", "#e07b39", "#c8a27a"], size: [4, 8], vy: [0.5, 1.4], vx: [-0.8, 0.4], shape: "leaf", spin: true, wobble: 1.6 },
  dust:     { n: 120, colors: ["#c9a227", "#8a7a55", "#fff2c0"], size: [0.6, 1.8], vy: [-0.15, 0.15], vx: [-0.15, 0.15], shape: "dot", wander: true, twinkle: true },
  rain:     { n: 200, colors: ["#8fa3b8", "#c9d6e3"], size: [10, 22], vy: [11, 16], vx: [-1, -0.5], shape: "line", flash: 0.0025 },
  petals:   { n: 55, colors: ["#ffd6e0", "#ffb3c7", "#fff0f4", "#f4c8a8"], size: [3, 6], vy: [0.4, 1.2], vx: [-0.2, 0.9], shape: "petal", spin: true, wobble: 1.4 },
  sand:     { n: 140, colors: ["#f6b44c", "#e0913a", "#ffd38a"], size: [0.6, 2], vy: [-0.2, 0.3], vx: [1.2, 3], shape: "dot" },
  ash:      { n: 110, colors: ["#b9c3cf", "#8a929c", "#e1e6ec"], size: [0.8, 2.6], vy: [0.2, 0.8], vx: [-0.3, 0.3], shape: "dot", wobble: 0.9 },
  motes:    { n: 100, colors: ["#e8d9b5", "#c7b08a", "#ffffff"], size: [0.6, 2], vy: [-0.25, 0.1], vx: [-0.2, 0.2], shape: "glow", wander: true, twinkle: true }
};

function PortalWeather(canvas) {
  let ctx, W, H, parts = [], cfg = null, running = false, flash = 0, shooting = [];

  function make(c, fresh) {
    return {
      x: rand(0, W), y: fresh ? rand(0, H) : (c.vy[1] < 0 ? H + 20 : -20),
      r: rand(...c.size), vx: rand(...c.vx), vy: rand(...c.vy),
      c: c.colors[(Math.random() * c.colors.length) | 0],
      t: rand(0, 6.28), rot: rand(0, 6.28), vr: rand(-0.04, 0.04)
    };
  }

  function start(type) {
    ({ ctx, w: W, h: H } = fitCanvas(canvas));
    cfg = WEATHER[type] || WEATHER.sparkles;
    const n = REDUCED ? Math.floor(cfg.n / 4) : (W < 700 ? Math.floor(cfg.n * 0.55) : cfg.n);
    parts = Array.from({ length: n }, () => make(cfg, true));
    shooting = [];
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  function stop() { running = false; }

  function draw(p) {
    ctx.fillStyle = p.c; ctx.strokeStyle = p.c;
    switch (cfg.shape) {
      case "star": star(ctx, p.x, p.y, p.r, 4); break;
      case "dot": ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); break;
      case "glow": {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, p.c); g.addColorStop(1, "transparent");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill(); break;
      }
      case "bubble":
        ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.stroke();
        ctx.globalAlpha *= 0.6; ctx.beginPath(); ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.25, 0, 6.283); ctx.fill(); break;
      case "line":
        ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * (p.r / p.vy), p.y + p.r); ctx.stroke(); break;
      case "leaf": case "petal":
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * (cfg.shape === "leaf" ? 0.45 : 0.6), 0, 0, 6.283); ctx.fill();
        ctx.restore(); break;
    }
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    if (cfg.flash && Math.random() < cfg.flash) flash = 1;
    if (flash > 0) {
      ctx.fillStyle = `rgba(220,230,255,${flash * 0.35})`;
      ctx.fillRect(0, 0, W, H); flash -= 0.06;
    }
    if (cfg.shooting && Math.random() < 0.012)
      shooting.push({ x: rand(0, W), y: rand(0, H * 0.4), l: 1 });
    for (const s of shooting) {
      s.x += 9; s.y += 4; s.l -= 0.02;
      const g = ctx.createLinearGradient(s.x - 90, s.y - 40, s.x, s.y);
      g.addColorStop(0, "transparent"); g.addColorStop(1, `rgba(255,240,200,${s.l})`);
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x - 90, s.y - 40); ctx.lineTo(s.x, s.y); ctx.stroke();
    }
    shooting = shooting.filter(s => s.l > 0);

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.t += 0.03;
      if (cfg.wander) { p.vx += rand(-0.05, 0.05); p.vy += rand(-0.05, 0.05); p.vx *= 0.98; p.vy *= 0.98; }
      p.x += p.vx + (cfg.wobble ? Math.sin(p.t) * 0.3 * cfg.wobble : 0);
      p.y += p.vy;
      if (cfg.spin) p.rot += p.vr;
      ctx.globalAlpha = cfg.twinkle ? 0.45 + Math.sin(p.t * 2) * 0.45 : 0.85;
      draw(p);
      if (p.y < -30 || p.y > H + 30 || p.x < -40 || p.x > W + 40) {
        if (cfg.wander) { p.x = rand(0, W); p.y = rand(0, H); }
        else { parts[i] = make(cfg, false); if (cfg.vx[0] > 0.8) { parts[i].x = -10; parts[i].y = rand(0, H); } }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  window.addEventListener("resize", () => { if (running) ({ ctx, w: W, h: H } = fitCanvas(canvas)); });
  return { start, stop };
}
