/* The last surprise: "Send Me Your Beautiful Pics" -> "Open It" -> sunflower page -> "I Love You Too" */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const rand = (a, b) => a + Math.random() * (b - a);

  document.head.insertAdjacentHTML("beforeend", `<style>
  #teaser{margin:1.4rem auto 0;text-align:center;animation:lvUp .8s both}
  #teaser p{font:italic 600 1.6rem/1.4 "Cormorant Garamond",Georgia,serif;margin-bottom:.9rem}
  #teaser button{background:#fff8ef;color:#5a1a2c;border:0;font-size:1.05rem;padding:.9rem 2.4rem;box-shadow:0 0 30px #ffd8a099}
  #love{border:0;margin:0;padding:0;width:100%;height:100%;max-width:100%;max-height:100%;overflow:hidden;background:#20364f}
  #love[open]{animation:lvIn 1.8s ease both}
  #love .bg{position:fixed;left:0;top:0;width:100%;height:100%}
  #love .page{position:relative;z-index:1;height:100%;overflow-y:auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding:4rem 1.2rem 2rem}
  #love figure{margin:auto 0 0;animation:lvPhoto 1.8s 3s cubic-bezier(.22,1,.36,1) both}
  #love figure img{display:block;max-width:min(24rem,92vw);max-height:50vh;filter:drop-shadow(0 18px 22px #1a0e0080)}
  #love h2{font:600 clamp(2.2rem,9.5vw,3.6rem)/1.2 "Cormorant Garamond",Georgia,serif;letter-spacing:.01em;color:#fff;margin:1.6rem 0 1.4rem;text-shadow:0 2px 6px #2a1400cc,0 0 28px #3a1c0099}
  #love h2::after{display:none}
  #love h2 span{display:inline-block;animation:lvWord 1.8s cubic-bezier(.22,1,.36,1) both}
  #love .too{flex:none;margin:2.8rem 0 auto;font:600 1.02rem "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.04em;color:#4a1525;background:#fffdf9;border:0;border-radius:99px;padding:1rem 2.8rem;box-shadow:0 10px 30px #1a0e0066;animation:lvSoft 2s 12.1s ease both}
  @keyframes lvSoft{from{visibility:hidden;opacity:0;transform:translateY(14px)}}
  @keyframes lvIn{from{opacity:0}}
  @keyframes lvUp{from{opacity:0;transform:translateY(22px)}}
  @keyframes lvPhoto{from{opacity:0;transform:translateY(34px) scale(.82);filter:blur(12px)}}
  @keyframes lvWord{from{opacity:0;transform:translateY(20px) scale(1.08);filter:blur(10px)}}
  @media(prefers-reduced-motion:reduce){#love *,#teaser *{animation:none!important}}
  </style>`);

  /* ---------- painted once, reused: flower heads, leaf, cloud ---------- */
  const sheet = (w, h) => { const c = make("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };

  function flowerHead() {
    const [c, x] = sheet(420, 420);
    x.translate(210, 210);
    const blade = (angle, len, w, bend, base, colours, curl) => {
      x.save(); x.rotate(angle);
      const g = x.createLinearGradient(0, base, 0, len);
      colours.forEach((colour, i) => g.addColorStop(i / (colours.length - 1), colour));
      x.shadowColor = "rgba(70,30,0,.5)"; x.shadowBlur = 10; x.shadowOffsetY = 4;
      x.fillStyle = g; x.beginPath(); x.moveTo(-9, base);
      x.bezierCurveTo(-w * 1.05, base + (len - base) * .3, -w * .75, len * .82, bend, len);
      x.bezierCurveTo(w * .8 + bend * .4, len * .76, w, base + (len - base) * .34, 9, base); x.fill();
      x.shadowColor = "transparent";
      const fold = x.createLinearGradient(-w, 0, w, 0);          // one half catches the light, the other is in shade
      fold.addColorStop(0, "rgba(130,60,0,.34)"); fold.addColorStop(.48, "rgba(130,60,0,0)"); fold.addColorStop(.52, "rgba(255,248,190,.3)"); fold.addColorStop(1, "rgba(255,248,190,0)");
      x.fillStyle = fold; x.fill();
      x.lineWidth = .8;
      for (const k of [-.5, -.22, .08, .4]) {
        x.strokeStyle = k < 0 ? "rgba(160,80,0,.34)" : "rgba(255,238,160,.5)";
        x.beginPath(); x.moveTo(k * 9, base + 8); x.quadraticCurveTo(k * w * 1.1, len * .62, bend * .85 + k * 5, len - rand(8, 24)); x.stroke();
      }
      if (curl) { x.fillStyle = "rgba(255,236,150,.85)"; x.beginPath(); x.moveTo(bend, len); x.quadraticCurveTo(bend + w * .55, len - 14, bend + 2, len - 30); x.quadraticCurveTo(bend - 4, len - 12, bend, len); x.fill(); }
      x.restore();
    };
    for (let i = 0; i < 26; i++) blade(i / 26 * 6.2832 + rand(-.1, .1), rand(140, 182), rand(16, 22), rand(-18, 18), 50, ["#24400f", "#4f7a22", "#86a83c"]);
    [[23, 202, 23, 0, ["#8f3f00", "#e78f00", "#ffc414", "#ffdc4a"]],
     [21, 180, 22, .14, ["#a34c00", "#f5a000", "#ffce1f", "#ffe66c"]],
     [19, 136, 16, .06, ["#7a3300", "#dd8200", "#ffbd0d", "#ffd83d"]]].forEach(([count, len, w, turn, colours]) => {
      for (let i = 0; i < count; i++) blade(i / count * 6.2832 + turn + rand(-.11, .11), len * rand(.82, 1.05), w * rand(.7, 1.15), rand(-26, 26), 56, colours, Math.random() < .22);
    });
    x.shadowColor = "rgba(30,12,0,.75)"; x.shadowBlur = 20;
    const disc = x.createRadialGradient(-22, -28, 4, 0, 0, 86);
    disc.addColorStop(0, "#5b3410"); disc.addColorStop(.5, "#2e1604"); disc.addColorStop(.82, "#6a3a0a"); disc.addColorStop(1, "#1f0f02");
    x.fillStyle = disc; x.beginPath(); x.arc(0, 0, 82, 0, 7); x.fill();
    x.shadowColor = "transparent";
    for (let i = 1; i < 900; i++) {                             // seeds in the golden-angle spiral
      const r = Math.sqrt(i / 900) * 80, a = i * 2.39996, px = Math.cos(a) * r, py = Math.sin(a) * r, size = .8 + r / 38;
      const pollenRing = r > 50 && r < 70 && Math.random() < .75;
      x.fillStyle = "#120801"; x.beginPath(); x.arc(px + .9, py + 1.1, size, 0, 7); x.fill();
      x.fillStyle = pollenRing ? `hsl(${rand(34, 48)},${rand(75, 100)}%,${rand(34, 60)}%)` : `hsl(${rand(18, 32)},${rand(55, 75)}%,${rand(8, r < 30 ? 20 : 30)}%)`;
      x.beginPath(); x.arc(px - .2, py - .3, size * .68, 0, 7); x.fill();
    }
    x.globalCompositeOperation = "source-atop";
    const light = x.createLinearGradient(150, -170, -140, 170);  // warm light from the sun's side
    light.addColorStop(0, "rgba(255,244,190,.42)"); light.addColorStop(.45, "rgba(255,210,100,0)"); light.addColorStop(1, "rgba(60,20,0,.45)");
    x.fillStyle = light; x.fillRect(-210, -210, 420, 420);
    return c;
  }

  function leafShape() {
    const [c, x] = sheet(200, 120);
    const g = x.createLinearGradient(0, 10, 0, 110);
    g.addColorStop(0, "#7fa83a"); g.addColorStop(.5, "#4c7a22"); g.addColorStop(1, "#2a4d14");
    x.fillStyle = g; x.beginPath(); x.moveTo(6, 60);
    x.bezierCurveTo(30, -6, 130, 4, 196, 62); x.bezierCurveTo(130, 116, 36, 124, 6, 60); x.fill();
    x.strokeStyle = "rgba(210,230,140,.6)"; x.lineWidth = 2.2; x.beginPath(); x.moveTo(6, 60); x.quadraticCurveTo(100, 54, 192, 62); x.stroke();
    x.lineWidth = 1;
    for (let i = 1; i < 7; i++) for (const side of [-1, 1]) {
      x.beginPath(); x.moveTo(i * 26, 58); x.quadraticCurveTo(i * 26 + 16, 58 + side * 16, i * 26 + 30, 58 + side * (38 - i * 3)); x.stroke();
    }
    return c;
  }

  function cloudShape(seed) {
    const w = 320, h = 140, [c, x] = sheet(w, h), img = x.createImageData(w, h);
    const hash = (i, j) => { const n = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n); };
    const noise = (px, py) => {
      const i = Math.floor(px), j = Math.floor(py), u = px - i, v = py - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
    };
    const fbm = (px, py) => { let sum = 0, amp = .5; for (let k = 0; k < 5; k++) { sum += noise(px, py) * amp; px *= 2.03; py *= 2.03; amp *= .5; } return sum; };
    const density = (px, py) => {
      const dx = (px - w / 2) / (w / 2), dy = (py - h * .58) / (h * (py > h * .58 ? .24 : .52));
      const fade = Math.max(0, 1 - dx * dx) * Math.max(0, Math.min(1, py / 24, (h - py) / 24));   // soft on every side
      return fade * Math.max(0, Math.min(1, (fbm(px / 46, py / 38) - .17 - (dx * dx + dy * dy) * .3) * 3.2));
    };
    for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
      const d = density(px, py), k = (py * w + px) * 4;
      const lit = Math.max(0, Math.min(1, .55 + (d - density(px + 9, py - 12)) * .9 - (py - h * .45) / h * .5));
      img.data[k] = 182 + 73 * lit; img.data[k + 1] = 178 + 71 * lit; img.data[k + 2] = 196 + 44 * lit; img.data[k + 3] = d * 240;
    }
    x.putImageData(img, 0, 0);
    return c;
  }

  function sunGlare() {
    const [c, x] = sheet(640, 640);
    x.translate(320, 320); x.filter = "blur(2px)"; x.globalCompositeOperation = "lighter";
    for (let i = 0; i < 190; i++) {
      const a = rand(0, 6.2832), len = rand(60, i % 12 ? 190 : 315), half = rand(.002, .014);
      const g = x.createRadialGradient(0, 0, 8, 0, 0, len);
      g.addColorStop(0, `rgba(255,246,214,${rand(.12, .4)})`); g.addColorStop(1, "rgba(255,220,150,0)");
      x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, len, a - half, a + half); x.fill();
    }
    return c;
  }

  /* ---------- the living, zooming landscape ---------- */
  function garden(cv) {
    const x = cv.getContext("2d");
    const [sky, s] = sheet(1, 1), [far, f] = sheet(1, 1);
    let glare, heads, leaf, clouds, W, H, running = false, began = 0, rows, pollen, petals, sunX, sunY;
    let photo = null;                                         // optional real photo: field.jpg
    const real = new Image();
    real.onload = () => photo = real;
    real.src = "field.jpg";

    function paintSky() {
      const g = s.createLinearGradient(0, 0, 0, H * .72);
      [[0, "#1f5796"], [.3, "#4f8cc4"], [.58, "#9cbfd9"], [.78, "#ecd9c0"], [.92, "#ffd093"], [1, "#f6b36b"]].forEach(k => g.addColorStop(...k));
      s.fillStyle = g; s.fillRect(0, 0, W, H);
      const halo = s.createRadialGradient(sunX, sunY, 0, sunX, sunY, H * .62);   // warm light scattered around the sun
      [[0, "rgba(255,250,230,.95)"], [.05, "rgba(255,238,190,.7)"], [.18, "rgba(255,215,140,.34)"], [.45, "rgba(255,190,110,.12)"], [1, "rgba(255,180,100,0)"]].forEach(k => halo.addColorStop(...k));
      s.fillStyle = halo; s.fillRect(0, 0, W, H);
    }

    function paintFar() {                                     // distant hills and hundreds of tiny flowers in haze
      f.clearRect(0, 0, W, H);
      [["#8fa3a6", .665, 16, 1], ["#77905f", .695, 12, 3]].forEach(([colour, level, wave, shift]) => {
        f.fillStyle = colour; f.beginPath(); f.moveTo(0, H);
        for (let px = 0; px <= W + 6; px += 6) f.lineTo(px, H * level + Math.sin(px / W * 4 + shift) * wave + Math.sin(px / W * 17 + shift) * wave * .25);
        f.lineTo(W, H); f.fill();
      });
      const ground = f.createLinearGradient(0, H * .71, 0, H);
      ground.addColorStop(0, "#8a9a45"); ground.addColorStop(.25, "#4f6d24"); ground.addColorStop(1, "#1c2f0c");
      f.fillStyle = ground; f.fillRect(0, H * .715, W, H);
      for (let i = 0; i < 420; i++) {
        const depth = i / 420, py = H * (.718 + depth * depth * .2) + rand(-3, 3), size = 2.5 + depth * depth * 24;
        f.globalAlpha = .7 + depth * .3;
        f.drawImage(heads[i % 3], rand(-10, W + 10) - size, py - size * .8, size * 2, size * 1.6);
      }
      f.globalAlpha = 1;
      const haze = f.createLinearGradient(0, H * .66, 0, H * .8);
      haze.addColorStop(0, "rgba(255,214,160,.55)"); haze.addColorStop(1, "rgba(255,214,160,0)");
      f.globalCompositeOperation = "source-atop"; f.fillStyle = haze; f.fillRect(0, 0, W, H); f.globalCompositeOperation = "source-over";
    }

    function size() {
      W = innerWidth; H = innerHeight; sunX = W * .76; sunY = H * .17;
      const d = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = sky.width = W * d; cv.height = sky.height = H * d; far.width = W * .75; far.height = H * .75;
      [x, s].forEach(c => c.setTransform(d, 0, 0, d, 0, 0)); f.setTransform(.75, 0, 0, .75, 0, 0);
      heads ||= [flowerHead(), flowerHead(), flowerHead()];
      leaf ||= leafShape();
      clouds ||= [cloudShape(1), cloudShape(2), cloudShape(3)];
      glare ||= sunGlare();
      paintSky(); paintFar();
      rows = [[7, .835, 26, 38], [5, .9, 46, 62], [3, 1.0, 82, 108]].map(([n, level, low, high]) =>
        Array.from({length: n}, (_, i) => ({x: (i + rand(.2, .8)) / n * W, y: H * level + rand(-14, 14), s: rand(low, high), p: rand(0, 7), h: rand(0, 3) | 0, tilt: rand(-.18, .18)})));
      pollen = Array.from({length: 34}, () => ({x: rand(0, W), y: rand(H * .3, H), r: rand(.6, 2), p: rand(0, 7)}));
      petals = Array.from({length: 6}, () => ({x: rand(0, W), y: rand(0, H), p: rand(0, 7), v: rand(.3, .7)}));
    }

    const lens = (zoom, amount) => {                          // camera moves closer: near things grow more than far ones
      const k = 1 + zoom * amount;
      x.translate(W / 2, H * .7); x.scale(k, k); x.translate(-W / 2, -H * .7);
    };

    function plant(q, t, depth) {
      const sway = Math.sin(t * .9 + q.p) * q.s * .09, top = q.y - q.s * 1.55, hx = q.x + sway;
      const stem = x.createLinearGradient(q.x - q.s * .08, 0, q.x + q.s * .08, 0);
      stem.addColorStop(0, "#2c4a12"); stem.addColorStop(.6, "#77993a"); stem.addColorStop(1, "#3c5c18");
      x.strokeStyle = stem; x.lineWidth = q.s * .13; x.lineCap = "round";
      x.beginPath(); x.moveTo(q.x, H + 60); x.quadraticCurveTo(q.x - sway * 1.5, q.y, hx, top); x.stroke();
      for (const side of [-1, 1]) {
        x.save(); x.translate(q.x, q.y + side * q.s * .28); x.scale(side, 1); x.rotate(-.35 + Math.sin(t * .8 + q.p + side) * .05);
        x.drawImage(leaf, 0, -q.s * .36, q.s * 1.15, q.s * .72); x.restore();
      }
      x.save(); x.translate(hx, top); x.rotate(q.tilt + Math.sin(t * .7 + q.p) * .045); x.scale(.93 + Math.sin(q.p * 3) * .07, .84);
      x.drawImage(heads[q.h], -q.s, -q.s, q.s * 2, q.s * 2); x.restore();
    }

    function draw(now) {
      if (!running) return;
      const t = now / 1000, since = (now - began) / 1000;
      const p = calm ? 0 : Math.min(1, Math.max(0, (since - 2) / 6));
      const zoom = p * p * p * (p * (p * 6 - 15) + 10);       // very soft start and stop
      const breathe = zoom * Math.sin(t * .25) * .006;
      if (photo) {                                            // real photograph, slowly zooming
        const k = Math.max(W / photo.width, H / photo.height) * (1 + zoom * .16 + breathe);
        x.drawImage(photo, (W - photo.width * k) / 2, (H - photo.height * k) / 2, photo.width * k, photo.height * k);
      } else {
        x.save(); lens(zoom + breathe, .05); x.drawImage(sky, 0, 0, W, H);
        clouds.forEach((cloud, i) => {
          const w = W * (1.15 - i * .24), drift = (t * (3 + i * 2) + i * W * .7) % (W + w) - w;
          x.globalAlpha = .95 - i * .12; x.drawImage(cloud, drift, H * (.04 + i * .14), w, w * .42);
        });
        x.restore();
      }
      /* sunshine: blinding core, wide soft bloom and a slowly shimmering glare */
      x.save(); lens(zoom, .08); x.globalCompositeOperation = "lighter";
      const pulse = 1 + Math.sin(t * .8) * .025, strength = photo ? .55 : 1;
      const bloom = (radius, stops) => {
        const g = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, radius);
        stops.forEach(k => g.addColorStop(...k));
        x.fillStyle = g; x.fillRect(sunX - radius, sunY - radius, radius * 2, radius * 2);
      };
      x.globalAlpha = strength;
      bloom(H * .55, [[0, "rgba(255,226,160,.42)"], [.25, "rgba(255,200,120,.14)"], [1, "rgba(255,180,100,0)"]]);
      bloom(78 * pulse, [[0, "rgba(255,255,255,1)"], [.2, "rgba(255,255,252,1)"], [.3, "rgba(255,248,214,.72)"], [.6, "rgba(255,224,150,.22)"], [1, "rgba(255,200,110,0)"]]);
      const span = Math.min(W * 1.4, H) * pulse;
      for (const [turn, alpha] of [[t * .018, .6], [-t * .013 + 1.7, .32]]) {
        x.save(); x.translate(sunX, sunY); x.rotate(turn); x.globalAlpha = alpha * strength;
        x.drawImage(glare, -span / 2, -span / 2, span, span); x.restore();
      }
      x.restore();
      if (!photo) {
        x.save(); lens(zoom + breathe, .12); x.drawImage(far, 0, 0, W, H); x.restore();
        rows.forEach((row, depth) => { x.save(); lens(zoom + breathe, [.2, .3, .46][depth]); row.forEach(q => plant(q, t, depth)); x.restore(); });
      }
      x.save(); lens(zoom, .3); x.globalCompositeOperation = "lighter";
      for (const m of pollen) {
        m.y -= .12 + m.r * .03; if (m.y < H * .2) m.y = H;
        x.globalAlpha = .18 + Math.sin(t + m.p) * .14; x.fillStyle = "#ffe9a8";
        x.beginPath(); x.arc(m.x + Math.sin(t * .5 + m.p) * 16, m.y, m.r, 0, 7); x.fill();
      }
      x.globalCompositeOperation = "source-over"; x.globalAlpha = .9; x.fillStyle = "#f7b500";
      for (const m of petals) {
        m.y += m.v; m.x += Math.sin(t * .8 + m.p) * .7 + .2;
        if (m.y > H + 20) { m.y = -20; m.x = rand(0, W); }
        x.save(); x.translate(m.x, m.y); x.rotate(t * .7 + m.p);
        x.beginPath(); x.ellipse(0, 0, 9, 1.5 + Math.abs(Math.sin(t * 1.5 + m.p)) * 2.6, 0, 0, 7); x.fill(); x.restore();
      }
      x.restore();
      const warm = x.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .8);
      warm.addColorStop(0, "rgba(40,15,0,0)"); warm.addColorStop(1, "rgba(40,15,0,.38)");
      x.fillStyle = warm; x.fillRect(0, 0, W, H);
      if (!calm) requestAnimationFrame(draw);
    }
    return {
      start() { size(); running = true; began = performance.now(); requestAnimationFrame(draw); },
      stop() { running = false; }
    };
  }

  /* ---------- the page itself ---------- */
  const page = make("dialog"), bg = make("canvas", "", "bg"), inner = make("div", "", "page");
  page.id = "love"; page.setAttribute("aria-label", "One last surprise"); bg.setAttribute("aria-hidden", "true");
  page.append(bg, inner);
  document.body.append(page);
  const scene = garden(bg);
  page.addEventListener("cancel", e => e.preventDefault());   // this is the last page: no going back
  page.addEventListener("close", () => {
    scene.stop();
    page.querySelectorAll(":scope>canvas:not(.bg)").forEach(c => document.body.append(c));   // give back the touch effects
  });

  function open() {
    const data = window.CONTENT || {};
    inner.textContent = "";
    const title = make("h2");
    title.setAttribute("aria-label", "I Love You So Much");
    ["I", "Love", "You", "So", "Much"].forEach((word, i) => {
      const span = make("span", word);
      span.style.animationDelay = 4.2 + i * .28 + "s"; span.setAttribute("aria-hidden", "true");
      title.append(span, " ");
    });
    const too = make("button", "I Love You Too", "too");
    too.onclick = () => {
      const number = String(data.whatsapp || "").replace(/\D/g, "").replace(/^01/, "8801");
      location.href = "https://wa.me/" + number + "?text=" + encodeURIComponent("I love you tooo and here's my beautiful pics 😁");
    };
    if (data.lovePhoto) {
      const frame = make("figure"), img = make("img");
      img.src = data.lovePhoto; img.alt = "A photo for you";
      frame.append(img); inner.append(frame);
    } else title.style.marginTop = "auto";
    inner.append(title, too);
    page.showModal();
    inner.scrollTop = 0;
    scene.start();
  }

  /* catch the old WhatsApp button before it leaves the page */
  document.addEventListener("click", e => {
    const button = e.target.closest?.("button");
    if (!button || button.textContent.trim() !== "Send Me Your Beautiful Pics") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const teaser = make("div"), go = make("button", "Open It");
    teaser.id = "teaser";
    go.onclick = open;
    teaser.append(make("p", "Wait.. There's one more thing for you"), go);
    button.replaceWith(teaser);
    teaser.scrollIntoView({behavior: "smooth", block: "center"});
  }, true);
})();
