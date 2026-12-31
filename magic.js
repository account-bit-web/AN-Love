/* Magic layer: heart lanterns, fireflies that follow her finger, tap bursts, shooting stars */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas"), x = cv.getContext("2d");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:-1";
  const top = cv.cloneNode(), tx = top.getContext("2d");
  top.style.zIndex = 8;
  document.body.append(cv, top);
  const fix = document.createElement("style");
  fix.textContent = "#zoom{margin:auto;height:fit-content;width:fit-content}";        // keeps a tapped photo in the middle
  document.head.append(fix);
  const rand = (a, b) => a + Math.random() * (b - a);
  const colors = ["255,111,156", "255,170,90", "190,120,255"];
  const glow = colors.map(c => {
    const g = document.createElement("canvas"); g.width = g.height = 64;
    const y = g.getContext("2d"), r = y.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, `rgba(${c},1)`); r.addColorStop(.3, `rgba(${c},.45)`); r.addColorStop(1, `rgba(${c},0)`);
    y.fillStyle = r; y.fillRect(0, 0, 64, 64);
    return g;
  });
  let W, H, lastY = scrollY, last = 0, slow = 0, lite = false, rings = [], sparks = [];
  const touch = {x: -999, y: -999};
  const size = () => {
    if (innerWidth === W && innerHeight <= H) return;
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = Math.max(innerHeight, H || 0); cv.width = W * d; cv.height = H * d; cv.style.width = W + "px"; cv.style.height = H + "px";
    top.width = cv.width; top.height = cv.height; top.style.width = cv.style.width; top.style.height = cv.style.height; tx.setTransform(d, 0, 0, d, 0, 0); x.setTransform(d, 0, 0, d, 0, 0);
  };
  addEventListener("resize", size); size();
  // sky lanterns: far ones are small and slow, near ones big and bright
  const lanterns = Array.from({length: 14}, (_, i) => ({x: rand(0, W), y: rand(0, H), z: i < 3 ? rand(.6, .8) : rand(.4, 1.1), p: rand(0, 7)}));
  const paper = document.createElement("canvas"); paper.width = 120; paper.height = 160;
  (function () {
    const y = paper.getContext("2d");
    const body = y.createLinearGradient(0, 10, 0, 140);
    body.addColorStop(0, "#b8391f"); body.addColorStop(.45, "#f07a2a"); body.addColorStop(.8, "#ffbf55"); body.addColorStop(1, "#fff0b0");
    y.fillStyle = body; y.beginPath(); y.moveTo(30, 138);
    y.bezierCurveTo(16, 100, 4, 62, 14, 36); y.bezierCurveTo(24, 6, 96, 6, 106, 36);
    y.bezierCurveTo(116, 62, 104, 100, 90, 138); y.closePath(); y.fill();
    y.save(); y.clip();
    const shade = y.createLinearGradient(8, 0, 112, 0);       // rounded paper
    shade.addColorStop(0, "rgba(90,15,10,.5)"); shade.addColorStop(.35, "rgba(255,220,150,.1)"); shade.addColorStop(.65, "rgba(255,220,150,.1)"); shade.addColorStop(1, "rgba(90,15,10,.5)");
    y.fillStyle = shade; y.fillRect(0, 0, 120, 160);
    y.strokeStyle = "rgba(120,30,10,.3)"; y.lineWidth = 1.5;
    for (const k of [36, 60, 84]) { y.beginPath(); y.moveTo(k, 10); y.quadraticCurveTo(k + (k - 60) * .5, 70, k + (60 - k) * .1, 140); y.stroke(); }
    y.restore();
    y.fillStyle = "rgba(150,25,50,.75)"; y.font = "34px serif"; y.textAlign = "center"; y.fillText("♥", 60, 78);
    y.fillStyle = "#6b2a12"; y.fillRect(30, 136, 60, 5);
    const fire = y.createRadialGradient(60, 142, 1, 60, 142, 17);
    fire.addColorStop(0, "#fffbe0"); fire.addColorStop(.35, "#ffc02e"); fire.addColorStop(1, "rgba(255,110,0,0)");
    y.fillStyle = fire; y.fillRect(40, 124, 40, 36);
  })();
  const flies = Array.from({length: 28}, (_, i) => ({x: rand(0, W), y: rand(0, H), c: i % 3, p: rand(0, 7)}));
  const dot = (c, px, py, s, a) => { x.globalAlpha = a; x.drawImage(glow[c], px - s, py - s, s * 2, s * 2); };
  const heart = (px, py, s, c = x) => {
    c.beginPath(); c.moveTo(px, py + s);
    c.bezierCurveTo(px - s * 1.6, py - s * .1, px - s * .7, py - s * 1.3, px, py - s * .4);
    c.bezierCurveTo(px + s * .7, py - s * 1.3, px + s * 1.6, py - s * .1, px, py + s);
    c.fill();
  };
  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.7 || 1), t = now / 1000; last = now;
    slow = dt > 1.6 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 90) lite = true;            // slow phone: draw less
    x.clearRect(0, 0, W, H);
    // how far the page moved since the last picture
    const moved = (scrollY - lastY) * Math.min(1, .16 * dt); lastY += moved;
    const around = (v, m) => ((v + m) % (H + 2 * m) + H + 2 * m) % (H + 2 * m) - m;
    for (const l of lanterns) l.y = around(l.y - moved * .7, 80);
    for (const f of flies) f.y = around(f.y - moved * .4, 10);
    for (const o of rings) o.y -= moved;
    for (const o of sparks) o.y -= moved;
    const sky = Math.max(.3, 1 - scrollY / (innerHeight * 1.1));   // 1 at the top, 0 further down
    for (let i = 0; i < (lite ? 8 : lanterns.length); i++) {
      const l = lanterns[i], show = i < 3 ? 1 : sky;
      l.y = around(l.y - (.25 + l.z * .45) * dt, 90); l.x += (Math.sin(t * .5 + l.p) * .3 + .06) * l.z * dt;
      const ax = l.x - touch.x, ay = l.y - touch.y, near = Math.hypot(ax, ay) || 1;
      if (near < 110) { const f = (1 - near / 110) * 1.3 * dt; l.vx = (l.vx || 0) + ax / near * f; l.vy = (l.vy || 0) + ay / near * f; }
      if (l.vx || l.vy) { l.x += l.vx * dt; l.y += l.vy * dt; const calmDown = Math.pow(.94, dt); l.vx *= calmDown; l.vy *= calmDown; }
      if (l.x > W + 50) l.x = -50;
      if (l.x < -55) l.x = W + 45;
      if (show < .03) continue;
      const w = 42 * l.z, h = 56 * l.z, flick = .85 + Math.sin(t * 11 + l.p) * .08 + Math.sin(t * 23 + l.p * 2) * .07;
      dot(1, l.x, l.y + h * .15, w * 1.5 * flick, .5 * show * flick);
      x.save(); x.translate(l.x, l.y); x.rotate(Math.sin(t * .9 + l.p) * .08 + Math.max(-.35, Math.min(.35, (l.vx || 0) * .09)));
      x.globalAlpha = show * (.45 + l.z * .45); x.drawImage(paper, -w / 2, -h / 2, w, h); x.restore();
      dot(1, l.x, l.y + h * .4, 9 * l.z * flick, .9 * show);
    }
    for (const f of lite ? flies.slice(0, 12) : flies) {
      const dx = touch.x - f.x, dy = touch.y - f.y, d = Math.hypot(dx, dy);
      if (d < 180) { f.x += dx * .025 * dt; f.y += dy * .025 * dt; }
      f.x = (f.x + Math.sin(t + f.p) * .7 + W) % W; f.y = around(f.y + Math.cos(t * .8 + f.p) * .6 - .2, 10);
      dot(f.c, f.x, f.y, 9, .5 + Math.sin(t * 3 + f.p) * .4);
    }
    tx.clearRect(0, 0, W, H);
    rings = rings.filter(r => (r.life -= .022 * dt) > 0);
    for (const r of rings) {
      tx.globalAlpha = r.life; tx.strokeStyle = `rgb(${colors[r.c]})`; tx.lineWidth = 2;
      tx.beginPath(); tx.arc(r.x, r.y, (1 - r.life) * 90, 0, 7); tx.stroke();
    }
    sparks = sparks.filter(s => (s.life -= .022 * dt) > 0);
    for (const s of sparks) {
      s.x += s.vx * dt; s.y += s.vy * dt; s.vy += .07 * dt;
      tx.globalAlpha = s.life; tx.fillStyle = `rgb(${colors[s.c]})`; heart(s.x, s.y, 6 * s.life + 2, tx);
    }
    requestAnimationFrame(frame);
  }
  addEventListener("pointerdown", e => {
    touch.x = e.clientX; touch.y = e.clientY;
    const c = rand(0, 3) | 0;
    rings.push({x: touch.x, y: touch.y, c, life: 1});
    for (let i = 0; i < 10 && sparks.length < 60; i++) sparks.push({x: touch.x, y: touch.y, c, life: 1, vx: rand(-3.5, 3.5), vy: rand(-4.5, 1)});
    // keep the layer above the letter popup
    const box = e.target.closest("dialog:not(#lock):not(#zoom)");
    (box || document.body).append(top);
  }, {passive: true});
  addEventListener("pointermove", e => { touch.x = e.clientX; touch.y = e.clientY; }, {passive: true});
  addEventListener("pointerup", () => setTimeout(() => { touch.x = touch.y = -999; }, 900), {passive: true});
  document.querySelectorAll("dialog").forEach(d => d.addEventListener("close", () => document.body.append(top)));
  addEventListener("pointercancel", () => { touch.x = touch.y = -999; }, {passive: true});
  requestAnimationFrame(frame);
})();

/* One night sky behind the whole page: stars, a real-looking moon, shooting stars, hills at the end */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const make = () => document.createElement("canvas");
  const cv = make(), x = cv.getContext("2d"), still = make(), y = still.getContext("2d"), moon = make(), hills = make();
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;left:0;top:0;z-index:-2;pointer-events:none";
  document.body.prepend(cv);
  const css = document.createElement("style");
  css.textContent = `
  html body{background:#0b0720}
  main h2,footer,.hero h1,.hero p{color:#fff3ea;text-shadow:0 2px 14px #05020f}
  .hero .heart{color:#ff8fab}
  body #openLetter{padding:.95rem 2.2rem;font:600 1rem "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.03em;color:#6b1e35;
    background:linear-gradient(180deg,#fffaf5,#ffdfe6);border:1px solid #fff;border-radius:99px;text-shadow:none;
    box-shadow:0 0 0 5px #ffffff1f,0 8px 28px #ff8fab66;animation:breathe 3s ease-in-out infinite}
  body .glass{background:#fff5f1ee}
  body button.main{border-color:#f7b6c2}
  body #openLetter:active{scale:.96}
  @keyframes breathe{50%{scale:1.04;box-shadow:0 0 0 8px #ffffff14,0 10px 36px #ff8fabaa}}
  body #more{top:auto;right:.8rem;bottom:calc(.9rem + env(safe-area-inset-bottom,0px));width:38px;height:38px;border-radius:50%;font-size:1.1rem;opacity:.85}
  @media(prefers-reduced-motion:reduce){body #openLetter{animation:none}}`;
  document.head.append(css);
  const rand = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, d = 1, twinkle = [], shots = [], wait = 1, last = 0;

  /* the moon, painted once: round shading, grey seas and craters */
  (function () {
    moon.width = moon.height = 320;
    const m = moon.getContext("2d");
    const halo = m.createRadialGradient(160, 160, 52, 160, 160, 160);
    halo.addColorStop(0, "rgba(255,244,220,.42)"); halo.addColorStop(.35, "rgba(200,190,255,.13)"); halo.addColorStop(1, "rgba(200,190,255,0)");
    m.fillStyle = halo; m.fillRect(0, 0, 320, 320);
    m.save(); m.beginPath(); m.arc(160, 160, 58, 0, 7); m.clip();
    const ball = m.createRadialGradient(140, 140, 6, 160, 160, 62);
    ball.addColorStop(0, "#fffdf2"); ball.addColorStop(.7, "#e9e1cc"); ball.addColorStop(1, "#b9b09e");
    m.fillStyle = ball; m.fillRect(100, 100, 120, 120);
    const blot = (bx, by, r, alpha) => {
      const g = m.createRadialGradient(bx, by, 0, bx, by, r);
      g.addColorStop(0, `rgba(110,105,110,${alpha})`); g.addColorStop(.6, `rgba(110,105,110,${alpha * .6})`); g.addColorStop(1, "rgba(110,105,110,0)");
      m.fillStyle = g; m.beginPath(); m.arc(bx, by, r, 0, 7); m.fill();
    };
    [[140, 136, 24, .45], [170, 130, 17, .4], [183, 152, 20, .38], [134, 168, 18, .3], [158, 154, 14, .3], [172, 184, 12, .25]].forEach(k => blot(...k));
    for (let i = 0; i < 46; i++) {
      const bx = rand(106, 214), by = rand(106, 214), r = rand(1, i < 5 ? 6 : 2.8);
      m.fillStyle = "rgba(95,88,90,.22)"; m.beginPath(); m.arc(bx, by, r, 0, 7); m.fill();
      m.strokeStyle = "rgba(255,255,250,.55)"; m.lineWidth = .8; m.beginPath(); m.arc(bx, by, r, .2, 2.4); m.stroke();
    }
    const shade = m.createLinearGradient(118, 118, 214, 205);
    shade.addColorStop(.45, "rgba(10,8,30,0)"); shade.addColorStop(1, "rgba(10,8,30,.6)");
    m.fillStyle = shade; m.fillRect(100, 100, 120, 120);
    m.restore();
  })();

  function paintHills() {
    hills.width = W; hills.height = 190;
    const h = hills.getContext("2d");
    const glow = h.createRadialGradient(W / 2, 150, 5, W / 2, 150, 145);
    glow.addColorStop(0, "rgba(255,150,130,.35)"); glow.addColorStop(1, "rgba(255,150,130,0)");
    h.fillStyle = glow; h.fillRect(0, 0, W, 190);
    [["#2d1038", 92, 32, 0], ["#1a0828", 60, 24, 2], ["#0a0418", 30, 14, 4]].forEach(([colour, height, wave, shift]) => {
      h.fillStyle = colour; h.beginPath(); h.moveTo(0, 190);
      for (let px = 0; px <= W + 8; px += 8) h.lineTo(px, 190 - height + Math.sin(px / W * 6 + shift) * wave * .6 + Math.sin(px / W * 13 + shift) * wave * .25);
      h.lineTo(W, 190); h.fill();
    });
  }

  function build() {
    if (innerWidth === W && innerHeight <= H) return;      // ignore the address bar moving
    W = innerWidth; H = Math.max(innerHeight, H); d = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = still.width = W * d; cv.height = still.height = H * d;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    x.setTransform(d, 0, 0, d, 0, 0); y.setTransform(d, 0, 0, d, 0, 0);
    const sky = y.createLinearGradient(0, 0, 0, H);
    [[0, "#050314"], [.4, "#140b30"], [.75, "#2c1244"], [1, "#4a1a48"]].forEach(k => sky.addColorStop(k[0], k[1]));
    y.fillStyle = sky; y.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) {
      const band = i > 170;                                  // faint milky way across the sky
      const px = rand(0, W), py = band ? H * .65 - px / W * H * .45 + rand(-45, 45) : rand(0, H);
      y.globalAlpha = band ? rand(.12, .45) : rand(.2, .85); y.fillStyle = i % 7 ? "#fff" : i % 2 ? "#ffd9a8" : "#b9d4ff";
      y.beginPath(); y.arc(px, py, band ? rand(.3, .7) : rand(.4, 1.2), 0, 7); y.fill();
    }
    y.globalAlpha = 1;
    twinkle = Array.from({length: 30}, () => ({x: rand(0, W), y: rand(0, H), r: rand(.8, 1.8), p: rand(0, 7), v: rand(.8, 2.6)}));
    paintHills();
  }

  function draw(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016), t = now / 1000; last = now;
    x.drawImage(still, 0, 0, W, H);
    x.fillStyle = "#fff";
    for (const s of twinkle) {
      const a = .5 + Math.sin(t * s.v + s.p) * .5;
      x.globalAlpha = a; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill();
      x.globalAlpha = a * .4; x.fillRect(s.x - s.r * 3.5, s.y - .4, s.r * 7, .8); x.fillRect(s.x - .4, s.y - s.r * 3.5, .8, s.r * 7);
    }
    x.globalAlpha = 1;
    const my = H * .1 - scrollY * .35;
    if (my > -90) x.drawImage(moon, W * .8 - 80, my - 80, 160, 160);
    if ((wait -= dt) < 0) {
      wait = rand(1.4, 4);
      shots.push({x: rand(-.1, .7) * W, y: rand(0, .35) * H, vx: rand(420, 620), vy: rand(150, 280), age: 0, life: rand(.8, 1.2)});
    }
    shots = shots.filter(s => (s.age += dt) < s.life);
    for (const s of shots) {
      s.x += s.vx * dt; s.y += s.vy * dt;
      const a = Math.sin(Math.PI * s.age / s.life), tx = s.x - s.vx * .22, ty = s.y - s.vy * .22;
      const tail = x.createLinearGradient(s.x, s.y, tx, ty);
      tail.addColorStop(0, `rgba(255,255,255,${a})`); tail.addColorStop(1, "rgba(160,190,255,0)");
      x.strokeStyle = tail; x.lineWidth = 2; x.lineCap = "round";
      x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(tx, ty); x.stroke();
      x.globalAlpha = a; x.beginPath(); x.arc(s.x, s.y, 1.8, 0, 7); x.fill(); x.globalAlpha = 1;
    }
    // hills rise into view only near the end of the page
    const left = document.documentElement.scrollHeight - innerHeight - scrollY;
    if (left < 190) x.drawImage(hills, 0, innerHeight - 190 + left, W, 190);
    if (!calm) requestAnimationFrame(draw);
  }

  addEventListener("resize", build);
  if (calm) addEventListener("scroll", () => requestAnimationFrame(draw), {passive: true});
  build();
  requestAnimationFrame(draw);
})();

/* Birthday party inside the "Make a wish" card only: fireworks, balloons, glowing dust, confetti, jumping text */
(function () {
  const card = document.getElementById("wish");
  if (!card) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.createElement("canvas"), x = cv.getContext("2d");
  cv.className = "party";
  cv.setAttribute("aria-hidden", "true");
  card.prepend(cv);
  const css = document.createElement("style");
  css.textContent = "#wish{position:relative;overflow:hidden}#wish>:not(.party){position:relative;z-index:1}" +
    "#wish>.party{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none}" +
    "#wish h3,#wish p{text-shadow:0 2px 12px #1a0610}#wish h3 span,#wish p span{display:inline-block}";
  document.head.append(css);

  const rand = (a, b) => a + Math.random() * (b - a);
  const colors = ["255,122,195", "255,191,85", "111,231,255", "197,139,255", "120,255,200"];
  const glow = colors.map(c => {
    const g = document.createElement("canvas"); g.width = g.height = 64;
    const y = g.getContext("2d"), r = y.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, `rgba(${c},1)`); r.addColorStop(.25, `rgba(${c},.5)`); r.addColorStop(1, `rgba(${c},0)`);
    y.fillStyle = r; y.fillRect(0, 0, 64, 64);
    return g;
  });
  const dot = (c, px, py, s, a) => { x.globalAlpha = a; x.drawImage(glow[c], px - s, py - s, s * 2, s * 2); };
  let W = 0, H = 0, seen = false, running = false, last = 0, wait = 0;
  let dust = [], balloons = [], confetti = [], sparks = [];

  function size() {
    const w = card.clientWidth, h = card.clientHeight;
    if (!w || (w === W && h === H)) return;
    W = w; H = h; cv.width = w; cv.height = h;
    dust = Array.from({length: 45}, (_, i) => ({x: rand(0, W), y: rand(0, H), s: rand(3, 9), c: i % 5, p: rand(0, 7)}));
    balloons = Array.from({length: 6}, (_, i) => ({x: (i % 2 ? rand(.02, .18) : rand(.82, .98)) * W, y: rand(0, H), r: rand(13, 21), c: i % 5, p: rand(0, 7)}));
    confetti = Array.from({length: 40}, (_, i) => ({x: rand(0, W), y: rand(0, H), v: rand(.6, 1.6), c: i % 5, p: rand(0, 7)}));
  }
  function burst(px, py) {
    const c = rand(0, 5) | 0;
    for (let i = 0; i < 26 && sparks.length < 130; i++) {
      const a = i / 26 * 6.283, v = rand(1.6, 3.6);
      sparks.push({x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c});
    }
  }
  function frame(now) {
    if (!seen || document.hidden) { running = false; return; }   // off screen: no work at all
    const dt = Math.min(3, (now - last) / 16.7 || 1), t = now / 1000; last = now;
    size();
    x.clearRect(0, 0, W, H);
    x.globalCompositeOperation = "lighter";
    for (const d of dust) {
      d.y -= .35 * dt; d.x += Math.sin(t + d.p) * .25;
      if (d.y < -10) { d.y = H + 10; d.x = rand(0, W); }
      dot(d.c, d.x, d.y, d.s, .4 + Math.sin(t * 2 + d.p) * .35);
    }
    if ((wait -= dt) < 0) {
      wait = rand(45, 90);
      const view = card.getBoundingClientRect();                  // burst where she is looking
      burst(rand(.12, .88) * W, Math.max(40, Math.min(H - 40, rand(.1, .7) * innerHeight - view.top)));
    }
    sparks = sparks.filter(s => (s.life -= .014 * dt) > 0);
    for (const s of sparks) {
      s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= .975; s.vy = s.vy * .975 + .035 * dt;
      dot(s.c, s.x, s.y, 7 * s.life + 2, s.life);
    }
    x.globalCompositeOperation = "source-over";
    for (const b of balloons) {
      b.y -= (.3 + b.r * .012) * dt;
      if (b.y < -b.r * 5) b.y = H + b.r * 2;
      const px = b.x + Math.sin(t * .9 + b.p) * 9;
      x.globalAlpha = .7; x.fillStyle = `rgb(${colors[b.c]})`; x.strokeStyle = x.fillStyle;
      x.beginPath(); x.ellipse(px, b.y, b.r, b.r * 1.25, Math.sin(t + b.p) * .08, 0, 7); x.fill();
      x.lineWidth = 1; x.beginPath(); x.moveTo(px, b.y + b.r * 1.25);
      x.quadraticCurveTo(px + Math.sin(t * 2 + b.p) * 9, b.y + b.r * 2.4, px, b.y + b.r * 3.4); x.stroke();
      dot(1, px - b.r * .35, b.y - b.r * .5, b.r * .5, .5);
    }
    for (const c of confetti) {
      c.y += c.v * dt; c.x += Math.sin(t * 2 + c.p) * .7;
      if (c.y > H + 8) { c.y = -8; c.x = rand(0, W); }
      x.save(); x.translate(c.x, c.y); x.rotate(t * 2 + c.p); x.scale(1, Math.abs(Math.sin(t * 4 + c.p)));
      x.globalAlpha = .75; x.fillStyle = `rgb(${colors[c.c]})`; x.fillRect(-3, -5, 6, 10); x.restore();
    }
    x.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  const start = () => { if (!running && seen && !calm) { running = true; last = performance.now(); requestAnimationFrame(frame); } };

  /* letters of the title and words of the message jump in one by one */
  function jump(el, byLetter, delay) {
    if (!el || calm) return;
    if (!el.querySelector("span")) {
      const text = el.textContent;
      el.setAttribute("aria-label", text);
      el.replaceChildren(...(byLetter ? text.split(/(\s)/).flatMap(w => /\s/.test(w) ? [w] : [Array.from(w)]) : text.split(/(\s+)/)).map(part => {
        if (typeof part === "string" && /^\s*$/.test(part)) return document.createTextNode(part);
        const word = document.createElement("span");
        word.setAttribute("aria-hidden", "true");
        if (typeof part === "string") word.textContent = part;
        else word.append(...part.map(ch => { const s = document.createElement("span"); s.textContent = ch; return s; }));
        return word;
      }));
    }
    const pieces = el.querySelectorAll(byLetter ? "span span" : "span");
    pieces.forEach((s, i) => s.animate(
      [{opacity: 0, transform: "translateY(40px) rotate(14deg) scale(.6)"}, {opacity: 1, transform: "none"}],
      {duration: 800, delay: delay + i * (byLetter ? 70 : 55), easing: "cubic-bezier(.2,1.6,.4,1)", fill: "backwards"}));
  }
  const play = () => { jump(card.querySelector("h3"), true, 200); jump(card.querySelector("h3 ~ p"), false, 800); };

  new IntersectionObserver(e => {
    const now = e[0].isIntersecting;
    if (now && !seen) { seen = true; size(); play(); start(); }
    else if (!now) seen = false;
  }).observe(card);
  card.addEventListener("click", e => {
    const r = card.getBoundingClientRect();
    burst(e.clientX - r.left, e.clientY - r.top);
    if (e.target.closest("#replay")) play();
  });
  document.addEventListener("visibilitychange", start);
})();

/* Text cannot be selected or copied by pressing on it. Buttons, taps and scrolling work as before */
(function () {
  const css = document.createElement("style");
  css.textContent = "body,body *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent}" +
    "body input,body textarea{-webkit-user-select:text!important;user-select:text!important}";   // password box still types normally
  document.head.append(css);
  ["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach(name => document.addEventListener(name, e => {
    if (!(e.target instanceof Element && e.target.closest("input, textarea"))) e.preventDefault();
  }));
})();

/* Loads the last surprise page (love.js), so index.html does not need any change */
document.body.append(Object.assign(document.createElement("script"), {src: "love.js"}));
