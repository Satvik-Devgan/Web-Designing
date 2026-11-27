/* =========================================================
   The Wonder Library : main application
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- favourites (saved in this browser) ---------- */
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("wl-favs") || "[]"); } catch { return []; } },
    set(v) { try { localStorage.setItem("wl-favs", JSON.stringify(v)); } catch {} }
  };
  let favs = new Set(store.get());
  const toggleFav = id => {
    favs.has(id) ? favs.delete(id) : favs.add(id);
    store.set([...favs]);
    toast(favs.has(id) ? "Added to your favourites ♥" : "Removed from favourites");
    $$(`.heart[data-id="${id}"]`).forEach(h => h.classList.toggle("on", favs.has(id)));
    if (activeCat === "fav") applyFilter();
  };

  /* ---------- cover image with graceful fallback ---------- */
  function coverEl(id, w, size = "L", alt = "") {
    const img = new Image();
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = alt || `${w.title} cover`;
    img.src = COVER(id, size);
    img.onerror = () => img.replaceWith(fallback(w, alt));
    img.onload = () => { if (img.naturalWidth < 10) img.replaceWith(fallback(w, alt)); };
    return img;
  }
  function fallback(w, title) {
    const d = document.createElement("div");
    d.className = "fallback-cover";
    d.style.setProperty("--c1", w.colors[0]);
    d.style.setProperty("--c2", w.colors[1]);
    d.innerHTML = `<b>${title || w.title}</b><i>${w.author}</i>`;
    return d;
  }

  /* ---------- sound (Web Audio, no files needed) ---------- */
  let soundOn = false, actx;
  function chime(base = 523) {
    if (!soundOn) return;
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = [1, 1.25, 1.5, 2, 2.5];
    notes.forEach((m, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine"; o.frequency.value = base * m;
      const t = actx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      o.connect(g).connect(actx.destination);
      o.start(t); o.stop(t + 1.5);
    });
  }
  $("#btnSound").addEventListener("click", e => {
    soundOn = !soundOn;
    e.currentTarget.textContent = soundOn ? "🔊" : "🔇";
    e.currentTarget.setAttribute("aria-pressed", soundOn);
    if (soundOn) chime(659);
    toast(soundOn ? "Sound on. Listen closely." : "Silence falls.");
  });

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2400);
  }

  /* ---------- stats ---------- */
  const totals = {
    worlds: WORLDS.length,
    books: WORLDS.reduce((s, w) => s + w.volumes.length, 0),
    authors: new Set(WORLDS.map(w => w.author)).size,
    years: new Date().getFullYear() - Math.min(...WORLDS.flatMap(w => w.volumes.map(v => v.y)))
  };
  function countUp(el) {
    const end = totals[el.dataset.count], dur = 1800, t0 = performance.now();
    const step = now => {
      const k = Math.max(0, Math.min((now - t0) / dur, 1)), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(end * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      const n = en.target.querySelector("[data-count]");
      if (n && !n.dataset.done) { n.dataset.done = 1; countUp(n); }
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- nav + progress ---------- */
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    $("#nav").classList.toggle("scrolled", h.scrollTop > 40);
  }, { passive: true });

  /* ---------- lantern mode ---------- */
  const lantern = $("#lantern");
  window.addEventListener("mousemove", e => {
    lantern.style.setProperty("--lx", e.clientX + "px");
    lantern.style.setProperty("--ly", e.clientY + "px");
  });
  function setLantern(on) {
    document.body.classList.toggle("lantern", on);
    $("#btnLantern").setAttribute("aria-pressed", on);
    toast(on ? "Nox. Only your lantern remains." : "Lumos! The lights return.");
  }
  $("#btnLantern").addEventListener("click", () => setLantern(!document.body.classList.contains("lantern")));

  /* =========================================================
     SHELF
     ========================================================= */
  let activeCat = "all", query = "";
  const chips = $("#chips");
  CATEGORIES.forEach(c => {
    const b = document.createElement("button");
    b.className = "chip" + (c.id === "all" ? " active" : "");
    b.textContent = c.label;
    b.dataset.cat = c.id;
    b.addEventListener("click", () => {
      activeCat = c.id;
      $$(".chip").forEach(x => x.classList.toggle("active", x === b));
      applyFilter();
    });
    chips.appendChild(b);
  });

  const grid = $("#shelfGrid");
  WORLDS.forEach((w, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.dataset.id = w.id;
    card.style.animationDelay = (i % 8) * 60 + "ms";
    card.style.setProperty("--c1", w.colors[0]);
    card.style.setProperty("--c2", w.colors[1]);
    card.setAttribute("aria-label", `${w.title} by ${w.author}`);
    card.innerHTML = `
      <button class="heart ${favs.has(w.id) ? "on" : ""}" data-id="${w.id}" aria-label="Favourite">♥</button>
      <div class="book-3d">
        <div class="book-back"></div>
        <div class="book-spine"></div>
        <div class="book-pages"></div>
        <div class="book-front"></div>
      </div>
      <div class="book-glow"></div>
      <h3 class="card-title">${w.title}</h3>
      <div class="card-author">${w.author}</div>
      <div class="card-count">${w.volumes.length > 1 ? w.volumes.length + " books" : w.year}</div>`;
    $(".book-front", card).appendChild(coverEl(w.cover, w, "L"));

    const book = $(".book-3d", card);
    card.addEventListener("mousemove", e => {
      const r = book.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      book.style.setProperty("--ry", px * 30 + "deg");
      book.style.setProperty("--rx", -py * 20 + "deg");
    });
    card.addEventListener("mouseleave", () => { book.style.removeProperty("--ry"); book.style.removeProperty("--rx"); });
    card.addEventListener("click", e => {
      if (e.target.closest(".heart")) return;
      openPortal(w.id, e.clientX, e.clientY);
    });
    card.addEventListener("keydown", e => { if (e.key === "Enter") { const r = card.getBoundingClientRect(); openPortal(w.id, r.left + r.width / 2, r.top + r.height / 2); } });
    $(".heart", card).addEventListener("click", e => { e.stopPropagation(); toggleFav(w.id); });
    grid.appendChild(card);
  });

  $("#search").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); applyFilter(); });

  function applyFilter() {
    let shown = 0;
    $$(".card", grid).forEach(card => {
      const w = WORLDS.find(x => x.id === card.dataset.id);
      const hay = [w.title, w.author, ...w.tags, ...w.volumes.map(v => v.t)].join(" ").toLowerCase();
      const catOk = activeCat === "all" || (activeCat === "fav" ? favs.has(w.id) : w.cats.includes(activeCat));
      const ok = catOk && (!query || hay.includes(query));
      card.classList.toggle("hide", !ok);
      if (ok) { shown++; card.style.animation = "none"; card.offsetHeight; card.style.animation = ""; }
    });
    $("#empty").hidden = shown > 0;
    if (activeCat === "fav" && shown === 0) $("#empty").textContent = "No favourites yet. Tap the ♥ on any book.";
    else $("#empty").textContent = "No world matches that spell. Try another.";
  }

  /* =========================================================
     PORTAL
     ========================================================= */
  const portal = $("#portal");
  const weather = PortalWeather($("#portalCanvas"));
  let current = -1, lastFocus = null;

  function fillPortal(w) {
    portal.style.setProperty("--pc1", w.colors[0]);
    portal.style.setProperty("--pc2", w.colors[1]);
    const years = w.volumes.map(v => v.y);
    const span = Math.min(...years) === Math.max(...years) ? Math.min(...years) : `${Math.min(...years)} to ${Math.max(...years)}`;
    $("#pMeta").textContent = `${span} · ${w.volumes.length} ${w.volumes.length > 1 ? "books" : "book"}`;
    $("#pTitle").textContent = w.title;
    $("#pAuthor").textContent = "by " + w.author;
    $("#pTagline").textContent = w.tagline;
    $("#pAbout").textContent = w.about;
    $("#pFeel").textContent = w.feel;
    const q = $("#pQuote");
    if (w.quote) { q.hidden = false; q.innerHTML = `“${w.quote.text}”<cite>${w.quote.by}</cite>`; } else q.hidden = true;

    const front = $(".big-front", portal);
    front.innerHTML = "";
    front.appendChild(coverEl(w.cover, w, "L"));

    $("#pMoods").innerHTML = Object.entries(w.moods).map(([k, v]) =>
      `<div class="mood"><span>${k}<b>${v}</b></span><div class="bar"><i style="--v:${v}%"></i></div></div>`).join("");
    requestAnimationFrame(() => setTimeout(() => $$(".mood .bar i", portal).forEach(i => (i.style.width = i.style.getPropertyValue("--v"))), 30));

    $("#pTags").innerHTML = w.tags.map(t => `<span>#${t.replace(/ /g, "")}</span>`).join("");

    $("#pVolTitle").textContent = w.volumes.length > 1 ? `The ${w.volumes.length} books · click one to hold it` : "The book";
    const vols = $("#pVolumes");
    vols.innerHTML = "";
    w.volumes.forEach((v, i) => {
      const d = document.createElement("div");
      d.className = "vol" + (v.c === w.cover ? " active" : "");
      d.appendChild(coverEl(v.c, w, "M", v.t));
      d.insertAdjacentHTML("beforeend", `<small>${v.t}</small><em>${v.y}</em>`);
      d.addEventListener("click", () => {
        $$(".vol", vols).forEach(x => x.classList.toggle("active", x === d));
        front.innerHTML = "";
        front.appendChild(coverEl(v.c, w, "L", v.t));
        const bb = $("#bigBook");
        bb.style.animation = "none"; bb.offsetHeight; bb.style.animation = "";
        chime(440 + i * 40);
      });
      vols.appendChild(d);
    });

    const fb = $("#pFav");
    const syncFav = () => {
      fb.classList.toggle("on", favs.has(w.id));
      fb.textContent = favs.has(w.id) ? "♥ One of my favourites" : "♡ Add to favourites";
    };
    syncFav();
    fb.onclick = () => { toggleFav(w.id); syncFav(); };

    weather.start(w.effect);
    $(".portal-inner", portal).scrollTop = 0;
  }

  function openPortal(id, x = innerWidth / 2, y = innerHeight / 2) {
    current = WORLDS.findIndex(w => w.id === id);
    lastFocus = document.activeElement;
    portal.style.setProperty("--ox", x + "px");
    portal.style.setProperty("--oy", y + "px");
    portal.classList.remove("open");
    fillPortal(WORLDS[current]);
    portal.offsetHeight;
    portal.classList.add("open");
    portal.setAttribute("aria-hidden", "false");
    document.body.classList.add("portal-open");
    chime(523);
    setTimeout(() => $("#portalClose").focus({ preventScroll: true }), 300);
  }
  function closePortal() {
    portal.classList.remove("open");
    portal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("portal-open");
    setTimeout(() => weather.stop(), 900);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  function step(dir) {
    current = (current + dir + WORLDS.length) % WORLDS.length;
    portal.classList.remove("open");
    portal.style.transition = "none";
    portal.offsetHeight;
    portal.style.setProperty("--ox", (dir > 0 ? innerWidth - 40 : 40) + "px");
    portal.style.setProperty("--oy", innerHeight / 2 + "px");
    fillPortal(WORLDS[current]);
    portal.style.transition = "";
    portal.classList.add("open");
    chime(523 + dir * 60);
  }
  $("#portalClose").addEventListener("click", closePortal);
  $("#portalPrev").addEventListener("click", () => step(-1));
  $("#portalNext").addEventListener("click", () => step(1));
  document.addEventListener("keydown", e => {
    if (!portal.classList.contains("open")) return;
    if (e.key === "Escape") closePortal();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  // swipe on touch screens
  let sx = null;
  portal.addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
  portal.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 70) step(dx < 0 ? 1 : -1);
    sx = null;
  });

  const randomWorld = () => {
    const w = WORLDS[(Math.random() * WORLDS.length) | 0];
    toast(`Accio... ${w.title}!`);
    openPortal(w.id);
  };
  $("#btnRandom").addEventListener("click", randomWorld);

  /* ---------- secret spells ---------- */
  let typed = "";
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea") || e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-12);
    if (typed.endsWith("lumos")) { setLantern(false); typed = ""; }
    else if (typed.endsWith("nox")) { setLantern(true); typed = ""; }
    else if (typed.endsWith("accio")) { randomWorld(); typed = ""; }
    else if (typed.endsWith("alohomora")) { document.querySelector("#quiz").scrollIntoView(); toast("Alohomora! A door unlocks."); typed = ""; }
  });

  /* =========================================================
     CONSTELLATION
     ========================================================= */
  (function constellation() {
    const canvas = $("#skyCanvas"), tip = $("#skyTip");
    let ctx, W, H, nodes = [], links = [], bg = [], hover = null, mouse = { x: -1, y: -1 }, t = 0, running = false;

    const shared = (a, b) => a.tags.filter(x => b.tags.includes(x)).length;
    function layout() {
      ({ ctx, w: W, h: H } = fitCanvas(canvas));
      // place worlds on a gentle spiral, then relax with a tiny force simulation
      nodes = WORLDS.map((w, i) => {
        const a = i * 2.4, r = 40 + i * (Math.min(W, H) / 46);
        return { w, x: W / 2 + Math.cos(a) * r * 1.5, y: H / 2 + Math.sin(a) * r, vx: 0, vy: 0, r: 3 + w.volumes.length * 0.9, ph: Math.random() * 6 };
      });
      links = [];
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const s = shared(nodes[i].w, nodes[j].w);
          if (s >= 2) links.push({ a: nodes[i], b: nodes[j], s });
        }
      for (let k = 0; k < 300; k++) {
        for (const a of nodes) for (const b of nodes) {
          if (a === b) continue;
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) + 0.1;
          const f = (W * H) / 70 / (d * d);
          a.vx += (dx / d) * f; a.vy += (dy / d) * f;
        }
        for (const l of links) {
          const dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.hypot(dx, dy);
          const f = (d - Math.min(W, H) * 0.32) * 0.0015 * l.s;
          l.a.vx += (dx / d) * f; l.a.vy += (dy / d) * f;
          l.b.vx -= (dx / d) * f; l.b.vy -= (dy / d) * f;
        }
        for (const n of nodes) {
          n.vx += (W / 2 - n.x) * 0.0015; n.vy += (H / 2 - n.y) * 0.003;
          n.x += n.vx; n.y += n.vy; n.vx *= 0.6; n.vy *= 0.6;
          n.x = Math.max(80, Math.min(W - 80, n.x)); n.y = Math.max(40, Math.min(H - 55, n.y));
        }
      }
      nodes.forEach(n => { n.bx = n.x; n.by = n.y; });
      bg = Array.from({ length: Math.floor(W * H / 2600) }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(0.2, 1.1), p: rand(0, 6) }));
    }

    function frame() {
      if (!running) return;
      t += 0.01;
      ctx.clearRect(0, 0, W, H);
      const mx = (mouse.x / W - 0.5) || 0, my = (mouse.y / H - 0.5) || 0;
      for (const s of bg) {
        ctx.globalAlpha = 0.3 + Math.sin(t * 3 + s.p) * 0.3;
        ctx.fillStyle = "#dfe6ff";
        ctx.beginPath(); ctx.arc(s.x - mx * 8, s.y - my * 8, s.r, 0, 6.283); ctx.fill();
      }
      for (const n of nodes) {
        n.x = n.bx + Math.sin(t + n.ph) * 4 - mx * 18;
        n.y = n.by + Math.cos(t * 0.8 + n.ph) * 4 - my * 18;
      }
      for (const l of links) {
        const lit = hover && (l.a === hover || l.b === hover);
        ctx.globalAlpha = lit ? 0.9 : 0.12 + l.s * 0.04;
        ctx.strokeStyle = lit ? hover.w.colors[1] : "#e8c372";
        ctx.lineWidth = lit ? 1.6 : 0.7;
        ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); ctx.stroke();
      }
      for (const n of nodes) {
        const isH = n === hover;
        const near = hover && links.some(l => (l.a === hover && l.b === n) || (l.b === hover && l.a === n));
        const R = n.r * (isH ? 2 : 1) + Math.sin(t * 4 + n.ph) * 0.6;
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, R * 6);
        g.addColorStop(0, n.w.colors[1]); g.addColorStop(1, "transparent");
        ctx.globalAlpha = isH ? 1 : hover && !near ? 0.35 : 0.85;
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, R * 6, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#fff"; star(ctx, n.x, n.y, R * 0.6, 4);
        if (isH || near || W > 900) {
          ctx.globalAlpha = isH ? 1 : near ? 0.9 : 0.45;
          ctx.fillStyle = "#f3e6c8";
          ctx.font = `${isH ? 600 : 400} ${isH ? 15 : 12}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(n.w.title.length > 26 ? n.w.title.slice(0, 24) + "…" : n.w.title, n.x, n.y + R * 6 + 12);
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }

    canvas.addEventListener("mousemove", e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      hover = nodes.find(n => Math.hypot(n.x - mouse.x, n.y - mouse.y) < Math.max(18, n.r * 4)) || null;
      canvas.style.cursor = hover ? "pointer" : "crosshair";
      if (hover) {
        const friends = links.filter(l => l.a === hover || l.b === hover).length;
        tip.innerHTML = `<b>${hover.w.title}</b>${hover.w.author}<br><span style="color:${hover.w.colors[1]}">${friends} connected worlds · click to enter</span>`;
        tip.style.left = Math.min(mouse.x + 18, W - 270) + "px";
        tip.style.top = Math.min(mouse.y + 18, H - 90) + "px";
        tip.classList.add("on");
      } else tip.classList.remove("on");
    });
    canvas.addEventListener("mouseleave", () => { hover = null; tip.classList.remove("on"); });
    canvas.addEventListener("click", e => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const n = nodes.find(n => Math.hypot(n.x - x, n.y - y) < Math.max(22, n.r * 4));
      if (n) openPortal(n.w.id, e.clientX, e.clientY);
    });

    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(layout, 250); });
    layout();
    new IntersectionObserver(([en]) => {
      const was = running; running = en.isIntersecting;
      if (running && !was) requestAnimationFrame(frame);
    }).observe(canvas);
  })();

  /* =========================================================
     TIMELINE
     ========================================================= */
  (function timeline() {
    const items = WORLDS.flatMap(w => [{ w, v: w.volumes.reduce((a, b) => (a.y <= b.y ? a : b)) }])
      .sort((a, b) => a.v.y - b.v.y);
    const wrap = $("#tlItems");
    items.forEach(({ w, v }) => {
      const el = document.createElement("div");
      el.className = "tl-item";
      el.style.setProperty("--c2", w.colors[1]);
      el.style.setProperty("--c1", w.colors[0]);
      const cap = document.createElement("div");
      cap.className = "tl-cap";
      cap.appendChild(coverEl(w.cover, w, "M"));
      cap.insertAdjacentHTML("beforeend", `<div class="tl-name" style="margin-top:.6rem">${w.title}</div>`);
      el.appendChild(cap);
      el.insertAdjacentHTML("beforeend", `<div class="tl-dot"></div><div class="tl-year">${v.y}</div>`);
      el.addEventListener("click", e => { if (!dragged) openPortal(w.id, e.clientX, e.clientY); });
      wrap.appendChild(el);
    });
    const track = $("#timelineTrack");
    const sizeLine = () => track.querySelector(".tl-line").style.setProperty("--tlw", wrap.scrollWidth + "px");
    sizeLine(); window.addEventListener("resize", sizeLine);

    // drag to scroll + wheel to scroll sideways
    let down = false, startX = 0, startS = 0, dragged = false;
    track.addEventListener("pointerdown", e => { down = true; dragged = false; startX = e.clientX; startS = track.scrollLeft; track.classList.add("dragging"); });
    window.addEventListener("pointerup", () => { down = false; track.classList.remove("dragging"); setTimeout(() => (dragged = false), 0); });
    window.addEventListener("pointermove", e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      track.scrollLeft = startS - dx;
    });
    track.addEventListener("wheel", e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const max = track.scrollWidth - track.clientWidth;
        if ((e.deltaY > 0 && track.scrollLeft < max - 1) || (e.deltaY < 0 && track.scrollLeft > 0)) {
          e.preventDefault(); track.scrollLeft += e.deltaY;
        }
      }
    }, { passive: false });
  })();

  /* =========================================================
     QUIZ
     ========================================================= */
  (function quiz() {
    const card = $("#quizCard");
    let step = 0, score = {};
    function render() {
      if (step === 0 && !card.dataset.started) {
        card.innerHTML = `<div class="quiz-step">
          <p class="quiz-q">Somewhere in this library, one world has been waiting for you.</p>
          <p style="font-family:var(--serif);font-size:1.15rem;color:var(--muted)">Answer honestly. The books always know.</p>
          <button class="btn solid" id="qStart">Begin</button></div>`;
        $("#qStart").onclick = () => { card.dataset.started = 1; render(); };
        return;
      }
      if (step >= QUIZ.length) return result();
      const q = QUIZ[step];
      card.innerHTML = `<div class="quiz-step">
        <div class="quiz-progress">${QUIZ.map((_, i) => `<i class="${i < step ? "done" : ""}"></i>`).join("")}</div>
        <p class="quiz-q">${q.q}</p>
        <div class="quiz-answers">${q.a.map((a, i) => `<button data-i="${i}">${a.t}</button>`).join("")}</div></div>`;
      $$(".quiz-answers button", card).forEach(b => b.onclick = () => {
        q.a[b.dataset.i].w.forEach(id => (score[id] = (score[id] || 0) + 1));
        step++; chime(392 + step * 50); render();
      });
    }
    function result() {
      const best = Math.max(...Object.values(score));
      const tops = Object.keys(score).filter(k => score[k] === best);
      const w = WORLDS.find(x => x.id === tops[(Math.random() * tops.length) | 0]);
      card.innerHTML = `<div class="quiz-step quiz-result" style="--c2:${w.colors[1]}">
        <p class="p-meta" style="color:${w.colors[1]}">The door that opened for you</p>
        <div id="qCover"></div>
        <h3>${w.title}</h3>
        <p>${w.tagline}</p>
        <button class="btn solid" id="qEnter">Step inside</button>
        <button class="btn" id="qAgain">Try again</button></div>`;
      $("#qCover").appendChild(coverEl(w.cover, w, "L"));
      $("#qEnter").onclick = e => openPortal(w.id, e.clientX, e.clientY);
      $("#qAgain").onclick = () => { step = 0; score = {}; render(); };
      chime(587);
    }
    render();
  })();

  /* ---------- effects ---------- */
  StardustHero($("#heroCanvas"));
  SparkleTrail($("#trail"));
})();
