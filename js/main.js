/* ==========================================================================
   MAIN — content binding, the story sequence, and every interaction.
   ========================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => motionQuery.matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced() ? 0 : ms));

  /* ------------------------------------------------------------------
     1. Content — config.js + optional ?name= & ?from= URL overrides
     ------------------------------------------------------------------ */
  const config = Object.assign({}, window.BIRTHDAY_CONFIG || {});
  const params = new URLSearchParams(location.search);
  ["name", "from"].forEach((k) => {
    const v = params.get(k);
    if (v && v.trim()) config[k] = v.trim().slice(0, 40);
  });
  if (!config.dateLabel) {
    config.dateLabel = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  $$("[data-bind]").forEach((el) => {
    const value = config[el.dataset.bind];
    if (typeof value === "string") el.textContent = value;
  });
  document.title = `Happy Birthday, ${config.name}`;

  // Scale the name to its length so short and long names both sit beautifully
  const nameLen = Math.max(5, Math.min((config.name || "").length, 22));
  $$(".fit-name").forEach((el) => el.style.setProperty("--len", nameLen));

  /* ------------------------------------------------------------------
     2. Split text into characters / words (screen readers get full text)
     ------------------------------------------------------------------ */
  function split(el) {
    const mode = el.dataset.split;
    const text = el.textContent.trim();
    el.textContent = "";
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    const vis = document.createElement("span");
    vis.setAttribute("aria-hidden", "true");
    let i = 0;
    text.split(/\s+/).forEach((word, wi, arr) => {
      if (mode === "words") {
        const w = document.createElement("span");
        w.className = "word-s";
        w.style.setProperty("--i", i++);
        w.textContent = word;
        vis.appendChild(w);
      } else {
        const w = document.createElement("span");
        w.style.whiteSpace = "nowrap";
        w.style.display = "inline-block";
        for (const ch of word) {
          const c = document.createElement("span");
          c.className = "char";
          c.style.setProperty("--i", i++);
          c.textContent = ch;
          w.appendChild(c);
        }
        vis.appendChild(w);
      }
      if (wi < arr.length - 1) vis.appendChild(document.createTextNode(" "));
    });
    el.append(sr, vis);
  }
  $$("[data-split]").forEach(split);

  /* ------------------------------------------------------------------
     3. Letter — paragraphs with word-by-word reading reveal
     ------------------------------------------------------------------ */
  const letterBody = $("#letter-body");
  (config.letter || []).forEach((para) => {
    const p = document.createElement("p");
    para.split(/\s+/).forEach((word, i, arr) => {
      const s = document.createElement("span");
      s.className = "word";
      s.style.setProperty("--i", i);
      s.textContent = word;
      p.appendChild(s);
      if (i < arr.length - 1) p.appendChild(document.createTextNode(" "));
    });
    letterBody.appendChild(p);
  });

  /* ------------------------------------------------------------------
     4. Decorative motes & ribbon
     ------------------------------------------------------------------ */
  $$("[data-motes]").forEach((wrap) => {
    const n = +wrap.dataset.motes || 12;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const m = document.createElement("span");
      m.className = "mote";
      const r = (a, b) => (a + Math.random() * (b - a)).toFixed(2);
      m.style.cssText = `--x:${r(2, 98)}%;--y:${r(30, 100)}%;--s:${r(2, 4.5)}px;--d:${r(9, 17)}s;--delay:${r(-16, 0)}s;--dx:${r(-40, 40)}px;--o:${r(0.35, 0.9)}`;
      frag.appendChild(m);
    }
    wrap.appendChild(frag);
  });

  const track = $("#ribbon-track");
  const ribbonItem = () => {
    const d = document.createElement("div");
    d.className = "ribbon__item";
    d.innerHTML = Array(3).fill(0).map(() => `<span></span><i>✦</i><span>Happy Birthday</span><i>✦</i>`).join("");
    d.querySelectorAll("span:nth-of-type(odd)").forEach((s) => (s.textContent = config.name));
    return d;
  };
  track.append(ribbonItem(), ribbonItem());

  /* ------------------------------------------------------------------
     5. Dynamic photo gallery — renders one frame per photo in config.js
     ------------------------------------------------------------------ */
  const galleryWall = $("#gallery-wall");
  const photoList = Array.isArray(config.photos)
    ? config.photos
    : Object.values(config.photos || {});

  if (galleryWall && photoList.length) {
    const frag = document.createDocumentFragment();
    photoList.forEach((item, idx) => {
      const style = item.style || (idx % 2 === 0 ? "gilded" : "float");
      const fig = document.createElement("figure");
      fig.className = `plate plate--${style}`;
      fig.dataset.frame = `photo-${idx + 1}`;
      const parallax = idx % 2 === 0 ? "0.04" : "-0.04";

      if (style === "gilded") {
        fig.innerHTML = `
          <div class="plate__float" data-parallax="${parallax}">
            <div class="frame frame--gilded reveal-frame" data-tilt>
              <div class="frame__mat">
                <div class="frame__window">
                  <img class="frame__img" alt="" decoding="async" loading="lazy" />
                  <div class="frame__empty">
                    <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 52 24 32l10 12 8-9 14 17z"/><circle cx="44" cy="18" r="6"/></svg>
                    <span>Photo ${idx + 1}</span>
                  </div>
                  <span class="frame__sheen" aria-hidden="true"></span>
                </div>
              </div>
            </div>
          </div>`;
      } else {
        fig.innerHTML = `
          <div class="plate__float" data-parallax="${parallax}">
            <div class="frame frame--float reveal-wipe">
              <div class="frame__window">
                <img class="frame__img frame__img--drift" alt="" decoding="async" loading="lazy" />
                <div class="frame__empty">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 52 24 32l10 12 8-9 14 17z"/><circle cx="44" cy="18" r="6"/></svg>
                  <span>Photo ${idx + 1}</span>
                </div>
              </div>
            </div>
            <span class="frame__shadow-line" aria-hidden="true"></span>
          </div>`;
      }
      frag.appendChild(fig);
    });
    galleryWall.appendChild(frag);
  }

  $$("[data-frame]").forEach((el, idx) => {
    const item = photoList[idx] || {};
    new window.PhotoFrame(el, item, { allowUpload: config.allowPhotoUpload !== false });
  });

  /* ------------------------------------------------------------------
     5b. Background music (in-DOM <audio> for reliable mobile playback)
     ------------------------------------------------------------------ */
  const musicCfg = config.music || {};
  const bgAudio = $("#bg-music");
  const musicBtn = $("#music-toggle");
  const musicLabel = $("#music-label");
  let musicFading = null;
  let wantMusic = false;

  const setMusicUI = (playing) => {
    if (!musicBtn) return;
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    if (musicLabel) musicLabel.textContent = playing ? "Playing" : "Paused";
  };

  const playMusic = () => {
    if (!bgAudio || !musicCfg.src) return;
    wantMusic = true;
    const targetVol = typeof musicCfg.volume === "number" ? Math.max(0, Math.min(1, musicCfg.volume)) : 0.45;
    try { bgAudio.volume = targetVol; } catch (e) {}
    const p = bgAudio.play();
    if (p && p.then) {
      p.then(() => {
        setMusicUI(true);
      }).catch(() => {
        setMusicUI(false);
        // If mobile browser blocked autoplay on first tap, retry on next user touch
        const retry = () => {
          if (wantMusic && bgAudio.paused) playMusic();
        };
        window.addEventListener("pointerdown", retry, { once: true, passive: true });
      });
    } else {
      setMusicUI(true);
    }
  };

  const pauseMusic = () => {
    wantMusic = false;
    if (!bgAudio) return;
    clearInterval(musicFading);
    bgAudio.pause();
    setMusicUI(false);
  };

  if (bgAudio && musicBtn) {
    if (!musicCfg.src) {
      musicBtn.hidden = true;
    } else {
      bgAudio.loop = musicCfg.loop !== false;
      const sourceEl = bgAudio.querySelector("source");
      if (sourceEl && sourceEl.getAttribute("src") !== musicCfg.src) {
        sourceEl.setAttribute("src", musicCfg.src);
        bgAudio.load();
      }
      bgAudio.addEventListener("playing", () => setMusicUI(true));
      bgAudio.addEventListener("pause", () => setMusicUI(false));
      musicBtn.addEventListener("click", () => {
        if (bgAudio.paused) playMusic();
        else pauseMusic();
      });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) pauseMusic();
      });
      window.addEventListener("pagehide", pauseMusic);
      window.addEventListener("beforeunload", pauseMusic);
    }
  }

  /* ------------------------------------------------------------------
     6. Intro → open sequence
     ------------------------------------------------------------------ */
  const html = document.documentElement;
  const intro = $("#intro");
  const main = $("#main");
  const hero = $("#hero");
  const openBtn = $("#open-surprise");
  $(".invite", intro).classList.add("is-in");
  openBtn.focus({ preventScroll: true });

  let opened = false;
  openBtn.addEventListener("click", async () => {
    if (opened) return;
    opened = true;
    if (bgAudio && musicCfg.src && bgAudio.paused) playMusic();
    const r = openBtn.getBoundingClientRect();
    FX.twinkle(r.left + r.width / 2, r.top + r.height / 2, 22);
    intro.classList.add("is-opening");

    await wait(900);
    FX.shower(1800);
    html.classList.remove("is-locked");
    main.inert = false;
    document.body.classList.add("is-open");
    await wait(400);
    hero.classList.add("is-in");
    await wait(1300);
    intro.classList.add("is-gone");
    hero.focus({ preventScroll: true });
  });

  // Keep keyboard focus inside the invitation while it's open
  intro.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); openBtn.focus(); }
  });

  /* ------------------------------------------------------------------
     7. Scroll-triggered reveals
     ------------------------------------------------------------------ */
  const revealTargets = $$(".reveal, .reveal-frame, .reveal-wipe, .letter__body p, main [data-split]")
    .filter((el) => !el.closest(".hero"));

  if (reduced() || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -2% 0px" });
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------
     8. Wayfinder — which room are we in?
     ------------------------------------------------------------------ */
  const roomNum = $("#room-num");
  const roomName = $("#room-name");
  const roomIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const { room, roomName: name } = e.target.dataset;
      if (roomNum.textContent === room) return;
      roomNum.textContent = room;
      roomName.textContent = name;
      roomName.classList.remove("is-swapping");
      void roomName.offsetWidth;
      roomName.classList.add("is-swapping");
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  $$("[data-room]").forEach((s) => roomIO.observe(s));

  /* ------------------------------------------------------------------
     9. Parallax (scroll + pointer), tilt, magnetic buttons
     ------------------------------------------------------------------ */
  const parallaxEls = $$("[data-parallax]");
  let ticking = false;
  function updateParallax() {
    ticking = false;
    if (reduced()) return;
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); }
  }, { passive: true });
  updateParallax();

  if (finePointer) {
    const mouseEls = $$("[data-parallax-mouse]");
    let mx = 0, my = 0, rafM = 0;
    hero.addEventListener("pointermove", (e) => {
      if (reduced()) return;
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      if (!rafM) rafM = requestAnimationFrame(() => {
        rafM = 0;
        mouseEls.forEach((el) => {
          const k = parseFloat(el.dataset.parallaxMouse);
          el.style.transform = `translate3d(${(mx * k).toFixed(1)}px, ${(my * k).toFixed(1)}px, 0)`;
        });
      });
    });

    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        if (reduced() || !el.classList.contains("is-in")) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });

    $$(".btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        if (reduced()) return;
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
        btn.style.setProperty("--my", `${((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
  }

  /* ------------------------------------------------------------------
     10. Make a wish — candles, wish, blow, surprise
     ------------------------------------------------------------------ */
  const cake = $("#cake");
  const candlesWrap = $("#candles");
  const steps = $$(".wish__step");
  const wishForm = $("#wish-form");
  const wishInput = $("#wish-input");
  const wishSent = $("#wish-sent");
  const blowBtn = $("#blow-btn");
  const micBtn = $("#mic-btn");
  const micStatus = $("#mic-status");
  const candleCount = Math.max(1, Math.min(parseInt(config.candles, 10) || 5, 12));
  let candles = [];
  let celebrated = false;

  function buildCandles() {
    candlesWrap.innerHTML = "";
    candles = [];
    for (let i = 0; i < candleCount; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "candle";
      b.style.setProperty("--i", i);
      b.setAttribute("aria-label", `Blow out candle ${i + 1}`);
      b.innerHTML = `<span class="candle__stick"></span><span class="candle__flame"></span><span class="candle__smoke"></span>`;
      b.addEventListener("click", () => blowOut(b));
      candlesWrap.appendChild(b);
      candles.push(b);
    }
    candlesWrap.style.setProperty("--n", candleCount);
    cake.classList.add("is-lit");
    celebrated = false;
  }

  function showStep(name) {
    steps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === name));
  }

  function blowOut(c) {
    if (c.classList.contains("is-out")) return;
    c.classList.add("is-out");
    c.disabled = true;
    c.setAttribute("aria-label", `Candle ${c.style.getPropertyValue("--i") * 1 + 1} is out`);
    if (candles.every((x) => x.classList.contains("is-out"))) finishWish();
  }

  async function finishWish() {
    if (celebrated) return;
    celebrated = true;
    stopMic();
    cake.classList.remove("is-lit");
    await wait(450);
    FX.celebrate();
    showStep("done");
  }

  function sendWish(text) {
    if (text && !reduced()) {
      const from = wishInput.getBoundingClientRect();
      const to = cake.getBoundingClientRect();
      const fly = document.createElement("span");
      fly.className = "wish-flyer";
      fly.textContent = `“${text}”`;
      const sx = from.left + from.width / 2, sy = from.top + from.height / 2;
      fly.style.left = `${sx}px`;
      fly.style.top = `${sy}px`;
      fly.style.setProperty("--tx", `${to.left + to.width / 2 - sx}px`);
      fly.style.setProperty("--ty", `${to.top + to.height * 0.15 - sy}px`);
      document.body.appendChild(fly);
      fly.addEventListener("animationend", () => {
        fly.remove();
        FX.twinkle(to.left + to.width / 2, to.top + to.height * 0.15, 18);
      });
    }
    wishSent.textContent = text
      ? "Your wish is on its way. Now — a deep breath."
      : "Your secret is safe. Now — a deep breath.";
    showStep("blow");
    blowBtn.focus({ preventScroll: true });
  }

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendWish(wishInput.value.trim());
  });
  $("#wish-skip").addEventListener("click", () => sendWish(""));

  blowBtn.addEventListener("click", async () => {
    const lit = candles.filter((c) => !c.classList.contains("is-out"));
    for (const c of lit) { blowOut(c); await wait(110); }
  });

  $("#relight-btn").addEventListener("click", () => {
    buildCandles();
    wishInput.value = "";
    micStatus.textContent = "";
    showStep("wish");
    wishInput.focus({ preventScroll: true });
  });

  /* Optional: blow into the microphone */
  let micStream = null, micCtx = null, micRaf = 0, micTimeout = 0;
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.isSecureContext) micBtn.hidden = false;

  function stopMic() {
    cancelAnimationFrame(micRaf);
    clearTimeout(micTimeout);
    if (micStream) micStream.getTracks().forEach((t) => t.stop());
    if (micCtx) micCtx.close().catch(() => {});
    micStream = micCtx = null;
    micBtn.textContent = "Use my microphone";
  }

  micBtn.addEventListener("click", async () => {
    if (micStream) { stopMic(); micStatus.textContent = ""; return; }
    pauseMusic();
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      micStatus.textContent = "No microphone available — the button works just as well.";
      return;
    }
    micCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (micCtx.state === "suspended") await micCtx.resume();
    const analyser = micCtx.createAnalyser();
    analyser.fftSize = 512;
    micCtx.createMediaStreamSource(micStream).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    micStatus.textContent = "Listening… blow gently toward your screen.";
    micBtn.textContent = "Stop listening";
    let loud = 0;
    const listen = () => {
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; }
      const rms = Math.sqrt(sum / data.length);
      loud = rms > 0.12 ? loud + 1 : Math.max(0, loud - 1);
      if (loud > 6) {
        loud = 0;
        const next = candles.find((c) => !c.classList.contains("is-out"));
        if (next) blowOut(next);
      }
      if (micStream) micRaf = requestAnimationFrame(listen);
    };
    listen();
    micTimeout = setTimeout(() => { stopMic(); micStatus.textContent = "Stopped listening — tap a flame or use the button."; }, 25000);
  });

  buildCandles();

  /* ------------------------------------------------------------------
     11. Finale — envelope, encore, replay
     ------------------------------------------------------------------ */
  const envelope = $("#envelope");
  const finaleReveal = $("#finale-reveal");

  envelope.addEventListener("click", async () => {
    if (envelope.classList.contains("is-open")) return;
    envelope.classList.add("is-open");
    envelope.setAttribute("aria-expanded", "true");
    envelope.querySelector(".sr-only").textContent = "Envelope opened";
    await wait(1100);
    const r = envelope.getBoundingClientRect();
    FX.burst({ x: r.left + r.width / 2, y: r.top, count: 90, power: 12 });
    FX.shower(3800);
    finaleReveal.hidden = false;
    await wait(600);
    finaleReveal.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
  });

  $("#encore-btn").addEventListener("click", () => {
    FX.celebrate();
    FX.shower(2500);
  });

  $("#replay-btn").addEventListener("click", async () => {
    // Reset the gift so it can be unwrapped again
    stopMic();
    micStatus.textContent = "";
    pauseMusic();
    if (bgAudio) { try { bgAudio.currentTime = 0; } catch (e) {} }
    envelope.classList.remove("is-open");
    envelope.setAttribute("aria-expanded", "false");
    envelope.querySelector(".sr-only").textContent = "Open the envelope";
    finaleReveal.hidden = true;
    buildCandles();
    wishInput.value = "";
    showStep("wish");

    hero.classList.remove("is-in");
    window.scrollTo({ top: 0, behavior: "auto" });
    html.classList.add("is-locked");
    main.inert = true;
    document.body.classList.remove("is-open");
    intro.classList.remove("is-gone");
    void intro.offsetWidth;            // let the curtains draw closed
    requestAnimationFrame(() => intro.classList.remove("is-opening"));
    opened = false;
    await wait(1900);
    openBtn.focus({ preventScroll: true });
  });
})();
