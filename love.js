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
  #love figure{margin:auto 0 0;background:#fffdf9;padding:.55rem;border-radius:.5rem;box-shadow:0 30px 60px #1a0e0070,0 4px 12px #1a0e0040;animation:lvPhoto 1.8s 3s cubic-bezier(.22,1,.36,1) both}
  #love figure img{display:block;max-width:min(18rem,76vw);max-height:44vh;border-radius:.25rem}
  #love h2{font:600 clamp(2.2rem,9.5vw,3.6rem)/1.2 "Cormorant Garamond",Georgia,serif;letter-spacing:.01em;color:#fff;margin:1.6rem 0 1.4rem;text-shadow:0 2px 6px #2a1400cc,0 0 28px #3a1c0099}
  #love h2::after{display:none}
  #love h2 span{display:inline-block;margin:0 .14em;animation:lvWord 1.8s cubic-bezier(.22,1,.36,1) both}
  #love .too{flex:none;margin-bottom:auto;font:600 1.02rem "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.04em;color:#4a1525;background:#fffdf9;border:0;border-radius:99px;padding:1rem 2.8rem;box-shadow:0 10px 30px #1a0e0066;animation:lvUp 1.4s 6.2s cubic-bezier(.22,1,.36,1) both}
  #love .x{position:fixed;top:.7rem;right:.7rem;z-index:2;background:#00000045;color:#fff;border:0;min-height:0;padding:.4rem .9rem}
  @keyframes lvIn{from{opacity:0}}
  @keyframes lvUp{from{opacity:0;transform:translateY(22px)}}
  @keyframes lvPhoto{from{opacity:0;transform:translateY(34px) scale(.82);filter:blur(12px)}}
  @keyframes lvWord{from{opacity:0;transform:translateY(20px) scale(1.08);filter:blur(10px)}}
  @media(prefers-reduced-motion:reduce){#love *,#teaser *{animation:none!important}}
  </style>`);

  /* ---------- painted once, reused: flower heads, leaf, cloud ---------- */
  const sheet = (w, h) => { const c = make("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };

  function flowerHead() {
    const [c, x] = sheet(400, 400);
    x.translate(200, 200);
    const petals = (count, length, width, offset) => {
      for (let i = 0; i < count; i++) {
        const len = length * rand(.86, 1.08), w = width * rand(.8, 1.15), bend = rand(-16, 16);
        x.save(); x.rotate(i / count * 6.2832 + offset + rand(-.07, .07));
        x.shadowColor = "rgba(90,40,0,.45)"; x.shadowBlur = 9; x.shadowOffsetY = 3;
        const g = x.createLinearGradient(0, 55, 0, len);
        g.addColorStop(0, "#b85a00"); g.addColorStop(.3, "#f29d00"); g.addColorStop(.72, `hsl(${rand(43, 50)},100%,${rand(52, 60)}%)`); g.addColorStop(1, "#ffe476");
        x.fillStyle = g; x.beginPath(); x.moveTo(-8, 55);
        x.bezierCurveTo(-w, 90, -w * .85, len * .78, bend, len);
        x.bezierCurveTo(w * .85, len * .78, w, 90, 8, 55); x.fill();
        x.shadowColor = "transparent"; x.lineWidth = .9;
        for (const k of [-.42, 0, .42]) {                    // veins
          x.strokeStyle = k ? "rgba(180,95,0,.3)" : "rgba(255,240,170,.55)";
          x.beginPath(); x.moveTo(k * 8, 62); x.quadraticCurveTo(k * w, len * .6, bend * .8 + k * 4, len - 16); x.stroke();
        }
        x.restore();
      }
    };
    petals(24, 192, 24, 0); petals(22, 170, 23, .14); petals(18, 128, 17, .05);
    x.shadowColor = "rgba(30,12,0,.7)"; x.shadowBlur = 16;
    const disc = x.createRadialGradient(-20, -24, 6, 0, 0, 82);
    disc.addColorStop(0, "#6d3d12"); disc.addColorStop(.55, "#3b1d06"); disc.addColorStop(.85, "#5a3008"); disc.addColorStop(1, "#2a1503");
    x.fillStyle = disc; x.beginPath(); x.arc(0, 0, 78, 0, 7); x.fill();
    x.shadowColor = "transparent";
    for (let i = 1; i < 620; i++) {                           // seeds in the golden-angle spiral
      const r = Math.sqrt(i / 620) * 75, a = i * 2.39996, px = Math.cos(a) * r, py = Math.sin(a) * r, size = 1 + r / 34;
      const ringed = r > 50 && r < 68;
      x.fillStyle = "#160a01"; x.beginPath(); x.arc(px + .8, py + 1, size, 0, 7); x.fill();
      x.fillStyle = ringed ? `hsl(${rand(32, 46)},${rand(70, 95)}%,${rand(30, 52)}%)` : `hsl(${rand(22, 32)},70%,${rand(10, 26)}%)`;
      x.beginPath(); x.arc(px - .2, py - .3, size * .72, 0, 7); x.fill();
    }
    const light = x.createRadialGradient(-60, -80, 10, 0, 0, 200);
    light.addColorStop(0, "rgba(255,250,210,.35)"); light.addColorStop(.5, "rgba(255,230,150,0)"); light.addColorStop(1, "rgba(120,50,0,.22)");
    x.globalCompositeOperation = "source-atop"; x.fillStyle = light; x.fillRect(-200, -200, 400, 400);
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

  function cloudShape(puffs) {
    const [c, x] = sheet(520, 220);
    for (let i = 0; i < puffs; i++) {                         // many faint puffs make a soft, uneven cloud
      const px = 260 + (Math.random() + Math.random() + Math.random() - 1.5) * 150;
      const edge = 1 - Math.abs(px - 260) / 240;
      const py = 150 - Math.random() * 95 * edge, s = rand(9, 34) * (.45 + edge);
      const lit = py < 120;
      const g = x.createRadialGradient(px, py - s * .3, 0, px, py, s);
      g.addColorStop(0, lit ? "rgba(255,252,244,.3)" : "rgba(226,214,222,.2)"); g.addColorStop(1, "rgba(255,240,230,0)");
      x.fillStyle = g; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill();
    }
    return c;
  }

  /* ---------- the living, zooming landscape ---------- */
  function garden(cv) {
    const x = cv.getContext("2d");
    const [sky, s] = sheet(1, 1), [far, f] = sheet(1, 1);
    let heads, leaf, clouds, W, H, running = false, began = 0, rows, pollen, petals, sunX, sunY;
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
      cv.width = sky.width = far.width = W * d; cv.height = sky.height = far.height = H * d;
      [x, s, f].forEach(c => c.setTransform(d, 0, 0, d, 0, 0));
      heads ||= [flowerHead(), flowerHead(), flowerHead()];
      leaf ||= leafShape();
      clouds ||= [cloudShape(420), cloudShape(300), cloudShape(220)];
      paintSky(); paintFar();
      rows = [[7, .835, 26, 38], [5, .9, 46, 62], [3, 1.0, 82, 108]].map(([n, level, low, high]) =>
        Array.from({length: n}, (_, i) => ({x: (i + rand(.2, .8)) / n * W, y: H * level + rand(-14, 14), s: rand(low, high), p: rand(0, 7), h: rand(0, 3) | 0, tilt: rand(-.18, .18)})));
      pollen = Array.from({length: 34}, () => ({x: rand(0, W), y: rand(H * .3, H), r: rand(1, 4.5), p: rand(0, 7)}));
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
      x.save(); x.translate(hx, top); x.rotate(q.tilt + Math.sin(t * .7 + q.p) * .045); x.scale(1, .9);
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
      /* sunshine: a white hot core, soft bloom and faint light shafts, all added as light */
      x.save(); lens(zoom, .08); x.globalCompositeOperation = "lighter";
      const pulse = 1 + Math.sin(t * .9) * .03;
      const bloom = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, 130 * pulse);
      [[0, "rgba(255,255,255,1)"], [.09, "rgba(255,255,245,.98)"], [.14, "rgba(255,240,190,.55)"], [.4, "rgba(255,210,130,.16)"], [1, "rgba(255,190,100,0)"]].forEach(k => bloom.addColorStop(...k));
      x.globalAlpha = photo ? .55 : 1; x.fillStyle = bloom; x.fillRect(sunX - 140, sunY - 140, 280, 280);
      const shaft = x.createRadialGradient(sunX, sunY, 30, sunX, sunY, H * .85);
      shaft.addColorStop(0, "rgba(255,226,160,.5)"); shaft.addColorStop(1, "rgba(255,210,140,0)");
      x.fillStyle = shaft;
      for (let i = 0; i < 9; i++) {
        const a = 1.15 + i * .24 + Math.sin(t * .11 + i * 2.3) * .06, wide = .025 + (i % 3) * .018;
        x.globalAlpha = .1 + .08 * Math.sin(t * .4 + i * 1.7);
        x.beginPath(); x.moveTo(sunX, sunY); x.arc(sunX, sunY, H * .85, a, a + wide); x.fill();
      }
      for (const [at, r, a] of [[.45, 14, .12], [.75, 34, .06], [1.1, 9, .14]]) {   // lens flare
        x.globalAlpha = a; x.fillStyle = "#ffdca0";
        x.beginPath(); x.arc(sunX + (W * .5 - sunX) * at, sunY + (H * .5 - sunY) * at, r, 0, 7); x.fill();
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
  const page = make("dialog"), bg = make("canvas", "", "bg"), inner = make("div", "", "page"), close = make("button", "Back", "x");
  page.id = "love"; page.setAttribute("aria-label", "One last surprise"); bg.setAttribute("aria-hidden", "true");
  page.append(bg, inner, close);
  document.body.append(page);
  const scene = garden(bg);
  close.onclick = () => page.close();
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
