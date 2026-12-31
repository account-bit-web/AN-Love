/* The last surprise: "Send Me Your Beautiful Pics" -> "Open It" -> sunflower page -> "I Love You Too" */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const rand = (a, b) => a + Math.random() * (b - a);

  document.head.insertAdjacentHTML("beforeend", `<style>
  #teaser{margin:1.4rem auto 0;text-align:center;animation:lvUp .8s both}
  #teaser p{font:italic 600 1.6rem/1.4 "Cormorant Garamond",Georgia,serif;margin-bottom:.9rem}
  #teaser button{background:linear-gradient(180deg,#fff6c9,#ffc83d);color:#5a2c00;border:0;font-size:1.05rem;padding:.9rem 2.4rem;box-shadow:0 0 30px #ffd45e99;animation:lvBeat 1.6s ease-in-out infinite}
  #love{border:0;margin:0;padding:0;width:100%;height:100%;max-width:100%;max-height:100%;overflow:hidden;background:#79c4f2}
  #love[open]{animation:lvIn 1s ease both}
  #love .bg{position:fixed;left:0;top:0;width:100%;height:100%}
  #love .page{position:relative;z-index:1;height:100%;overflow-y:auto;text-align:center;padding:3.5rem 1.2rem 6rem}
  #love figure{margin:0 auto;width:min(19rem,82vw);background:#fff;padding:.6rem;border-radius:1.2rem;box-shadow:0 18px 45px #3a220055;animation:lvPhoto 1.2s .4s cubic-bezier(.2,1.4,.4,1) both}
  #love figure div{animation:lvFloat 4s 2s ease-in-out infinite}
  #love figure img{display:block;width:100%;max-height:52vh;object-fit:contain;border-radius:.8rem}
  #love h2{font:700 clamp(3.2rem,17vw,6rem)/1.15 "Cormorant Garamond",Georgia,serif;color:#b30f45;margin:1.4rem 0;text-shadow:0 3px 0 #fff,0 0 30px #fff}
  #love h2 span{display:inline-block;white-space:pre;animation:lvLetter .9s cubic-bezier(.2,1.6,.4,1) both}
  #love .too{font:700 1.45rem "Plus Jakarta Sans",system-ui,sans-serif;color:#fff;border:3px solid #fff;padding:1.1rem 2.2rem;width:min(20rem,100%);background:linear-gradient(135deg,#ff5c8a,#c9184a);box-shadow:0 12px 34px #c9184a88;animation:lvUp .9s 2.4s both,lvBeat 1.5s 3.4s ease-in-out infinite}
  #love .x{position:fixed;top:.7rem;right:.7rem;z-index:2;background:#ffffffcc;color:#5a2c00;border:0;min-height:0;padding:.4rem .9rem}
  @keyframes lvIn{from{opacity:0;clip-path:circle(0 at 50% 60%)}to{opacity:1;clip-path:circle(150% at 50% 60%)}}
  @keyframes lvUp{from{opacity:0;transform:translateY(30px)}}
  @keyframes lvPhoto{from{opacity:0;transform:translateY(60px) rotate(-10deg) scale(.6)}}
  @keyframes lvFloat{50%{transform:translateY(-8px)}}
  @keyframes lvLetter{from{opacity:0;transform:translateY(60px) rotate(20deg) scale(.3)}}
  @keyframes lvBeat{15%{scale:1.07}30%{scale:1}45%{scale:1.04}}
  @media(prefers-reduced-motion:reduce){#love *,#teaser *{animation:none!important}}
  </style>`);

  /* ---------- sunflower, painted once and reused ---------- */
  function flower() {
    const c = make("canvas"); c.width = c.height = 300;
    const x = c.getContext("2d"); x.translate(150, 150);
    const ring = (count, length, width, inner, outer, turn) => {
      for (let i = 0; i < count; i++) {
        x.save(); x.rotate(i / count * 6.2832 + turn);
        const g = x.createLinearGradient(0, 40, 0, length); g.addColorStop(0, inner); g.addColorStop(1, outer);
        x.fillStyle = g; x.beginPath(); x.moveTo(0, 36);
        x.bezierCurveTo(width, 65, width * .8, length - 30, 0, length);
        x.bezierCurveTo(-width * .8, length - 30, -width, 65, 0, 36); x.fill();
        x.strokeStyle = "rgba(170,90,0,.35)"; x.beginPath(); x.moveTo(0, 55); x.lineTo(0, length - 22); x.stroke();
        x.restore();
      }
    };
    ring(22, 146, 22, "#c96a00", "#ffc21a", 0);
    ring(20, 122, 19, "#e08600", "#ffe14d", .16);
    const disc = x.createRadialGradient(-12, -14, 4, 0, 0, 62);
    disc.addColorStop(0, "#8a4b17"); disc.addColorStop(.6, "#4a2408"); disc.addColorStop(1, "#1f0e02");
    x.fillStyle = disc; x.beginPath(); x.arc(0, 0, 60, 0, 7); x.fill();
    for (let i = 1; i < 260; i++) {              // seeds in the golden-angle spiral of a real sunflower
      const r = Math.sqrt(i / 260) * 57, a = i * 2.39996;
      x.fillStyle = i > 190 ? "#d99a1e" : i % 2 ? "#2a1204" : "#7a4514";
      x.beginPath(); x.arc(Math.cos(a) * r, Math.sin(a) * r, 1.3 + r / 45, 0, 7); x.fill();
    }
    return c;
  }

  /* ---------- the living background ---------- */
  function garden(cv) {
    const x = cv.getContext("2d"), back = make("canvas"), b = back.getContext("2d"), head = flower();
    const rays = make("canvas"); rays.width = rays.height = 512;
    const r = rays.getContext("2d"); r.translate(256, 256);
    for (let i = 0; i < 18; i++) {
      const g = r.createRadialGradient(0, 0, 20, 0, 0, 256);
      g.addColorStop(0, "rgba(255,246,190,.55)"); g.addColorStop(1, "rgba(255,246,190,0)");
      r.fillStyle = g; r.beginPath(); r.moveTo(0, 0); r.arc(0, 0, 256, i * .349, i * .349 + (i % 2 ? .1 : .18)); r.fill();
    }
    const cloud = make("canvas"); cloud.width = 260; cloud.height = 120;
    const k = cloud.getContext("2d");
    [[70, 75, 42], [120, 58, 52], [170, 68, 46], [205, 82, 32], [110, 85, 34]].forEach(([px, py, s]) => {
      const g = k.createRadialGradient(px, py, 0, px, py, s);
      g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.7, "rgba(255,255,255,.7)"); g.addColorStop(1, "rgba(255,255,255,0)");
      k.fillStyle = g; k.beginPath(); k.arc(px, py, s, 0, 7); k.fill();
    });
    let W, H, running = false, flowers, petals, motes, flies;

    function size() {
      W = innerWidth; H = innerHeight;
      const d = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = back.width = W * d; cv.height = back.height = H * d;
      x.setTransform(d, 0, 0, d, 0, 0); b.setTransform(d, 0, 0, d, 0, 0);
      const sky = b.createLinearGradient(0, 0, 0, H);
      [[0, "#4aa3e8"], [.45, "#a9dcf7"], [.68, "#ffe9b0"], [1, "#ffd27a"]].forEach(s => sky.addColorStop(...s));
      b.fillStyle = sky; b.fillRect(0, 0, W, H);
      const sun = b.createRadialGradient(W * .8, H * .12, 8, W * .8, H * .12, Math.max(W, H) * .55);
      sun.addColorStop(0, "rgba(255,255,245,1)"); sun.addColorStop(.06, "rgba(255,240,150,.95)"); sun.addColorStop(.25, "rgba(255,215,90,.35)"); sun.addColorStop(1, "rgba(255,200,80,0)");
      b.fillStyle = sun; b.fillRect(0, 0, W, H);
      [["#9ccc65", .72, 26, 0], ["#6fae3e", .8, 22, 2], ["#4c8c2b", .89, 16, 4]].forEach(([colour, level, wave, shift]) => {
        b.fillStyle = colour; b.beginPath(); b.moveTo(0, H);
        for (let px = 0; px <= W + 10; px += 10) b.lineTo(px, H * level + Math.sin(px / W * 5 + shift) * wave);
        b.lineTo(W, H); b.fill();
      });
      flowers = [[9, .74, 24, 38], [6, .84, 44, 62], [4, .97, 78, 104]].flatMap(([n, level, low, high]) =>
        Array.from({length: n}, (_, i) => ({x: (i + rand(.2, .8)) / n * W, y: H * level + rand(-18, 14), s: rand(low, high), p: rand(0, 7)})));
      petals = Array.from({length: 24}, () => ({x: rand(0, W), y: rand(0, H), v: rand(.4, 1.1), s: rand(5, 10), p: rand(0, 7)}));
      motes = Array.from({length: 30}, () => ({x: rand(0, W), y: rand(0, H), p: rand(0, 7)}));
      flies = Array.from({length: 4}, (_, i) => ({p: rand(0, 7), c: ["#ff7ab6", "#fff", "#ff9f43", "#b388ff"][i]}));
    }

    function draw(now) {
      if (!running) return;
      const t = now / 1000;
      x.drawImage(back, 0, 0, W, H);
      const span = Math.max(W, H) * 1.3;
      x.save(); x.translate(W * .8, H * .12); x.rotate(t * .07); x.globalAlpha = .65 + Math.sin(t * 1.3) * .2;
      x.drawImage(rays, -span / 2, -span / 2, span, span); x.restore();
      for (let i = 0; i < 3; i++) x.drawImage(cloud, (t * (9 + i * 5) + i * W * .45) % (W + 280) - 260, H * (.06 + i * .11), 220 - i * 35, 100 - i * 16);
      for (const f of flowers) {
        const sway = Math.sin(t * 1.1 + f.p) * f.s * .14, turn = .9 + Math.sin(t * .6 + f.p) * .1, top = f.y - f.s * 1.5;
        x.strokeStyle = "#3f7d20"; x.lineWidth = f.s * .13; x.lineCap = "round";
        x.beginPath(); x.moveTo(f.x, H + 20); x.quadraticCurveTo(f.x - sway, f.y, f.x + sway, top); x.stroke();
        x.fillStyle = "#4f9a2a";
        for (const side of [-1, 1]) { x.beginPath(); x.ellipse(f.x + side * f.s * .42, f.y + side * f.s * .2, f.s * .48, f.s * .2, side * -.55 + Math.sin(t + f.p) * .08, 0, 7); x.fill(); }
        x.save(); x.translate(f.x + sway, top); x.rotate(Math.sin(t * .8 + f.p) * .1); x.scale(turn, .9);
        x.drawImage(head, -f.s, -f.s, f.s * 2, f.s * 2); x.restore();
      }
      x.fillStyle = "#ffd21f";
      for (const p of petals) {
        p.y += p.v; p.x += Math.sin(t + p.p) * .8 + .25;
        if (p.y > H + 12) { p.y = -12; p.x = rand(0, W); }
        x.save(); x.translate(p.x, p.y); x.rotate(t + p.p);
        x.beginPath(); x.ellipse(0, 0, p.s, p.s * .42 * Math.abs(Math.sin(t * 2 + p.p)) + 1, 0, 0, 7); x.fill(); x.restore();
      }
      x.fillStyle = "#fffbe0";
      for (const m of motes) {
        m.y -= .25; if (m.y < 0) m.y = H;
        x.globalAlpha = .35 + Math.sin(t * 2 + m.p) * .35; x.beginPath(); x.arc(m.x + Math.sin(t + m.p) * 12, m.y, 2.2, 0, 7); x.fill();
      }
      x.globalAlpha = 1;
      for (const f of flies) {
        const px = W / 2 + Math.sin(t * .35 + f.p) * W * .45, py = H * .5 + Math.sin(t * .8 + f.p * 2) * H * .22, flap = .25 + Math.abs(Math.sin(t * 9 + f.p)) * .75;
        x.save(); x.translate(px, py); x.rotate(Math.cos(t * .35 + f.p) * .4); x.fillStyle = f.c;
        for (const side of [-1, 1]) {
          x.beginPath(); x.ellipse(side * 8 * flap, -4, 8 * flap, 9, side * .5, 0, 7); x.fill();
          x.beginPath(); x.ellipse(side * 6 * flap, 6, 5.5 * flap, 6, side * -.5, 0, 7); x.fill();
        }
        x.fillStyle = "#4a2c14"; x.fillRect(-1.2, -9, 2.4, 19); x.restore();
      }
      if (!calm) requestAnimationFrame(draw);
    }
    return {
      start() { size(); running = true; requestAnimationFrame(draw); },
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
    if (data.lovePhoto) {
      const frame = make("figure"), float = make("div"), img = make("img");
      img.src = data.lovePhoto; img.alt = "A photo for you";
      float.append(img); frame.append(float); inner.append(frame);
    }
    const title = make("h2");
    title.setAttribute("aria-label", "I Love You");
    [..."I Love You"].forEach((ch, i) => { const s = make("span", ch); s.style.animationDelay = 1.2 + i * .11 + "s"; s.setAttribute("aria-hidden", "true"); title.append(s); });
    const too = make("button", "I Love You Too ❤️", "too");
    too.onclick = () => {
      const number = String(data.whatsapp || "").replace(/\D/g, "").replace(/^01/, "8801");
      location.href = "https://wa.me/" + number + "?text=" + encodeURIComponent("Amar pic lagbe ? 😏");
    };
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
