/* ===== SETTINGS ===== */
const V = "?v=19";   // change this number after replacing any photo, song or video
const PASSWORD = "Heart";  // change it; capital or small letters both work
const WA = "8801631010310";      // empty = she picks your chat herself. A number here is PUBLIC.

/* Tries wish.jpg, wish.jpeg, wish.png ... until one loads */
function findPhoto(img, name, fail) {
  const list = ["jpg", "jpeg", "png", "JPG"].map(ext => name + "." + ext + V);
  let k = 0;
  img.onerror = () => {
    if (++k < list.length) img.src = list[k];
    else if (fail) fail();
  };
  img.src = list[0];
}

/* ===== Card photos: pic1.jpg to pic4.jpg ===== */
(function () {
  document.querySelectorAll(".photo").forEach((box, i) => {
    const img = new Image();
    img.alt = "Our photo " + (i + 1);
    img.onload = () => {
      const fresh = box.cloneNode(false);
      fresh.append(img);
      document.querySelectorAll(".cards .photo")[i].replaceWith(fresh);
    };
    findPhoto(img, "pic" + (i + 1));
  });
})();

/* ===== Big photos, full screen on tap ===== */
(function () {
  const css = document.createElement("style");
  css.textContent = `
  .cards{align-items:start}
  .photo:has(img){aspect-ratio:auto}
  .photo img{height:auto;display:block;cursor:zoom-in}
  #zoom{border:0;padding:0;background:none;max-width:96vw;max-height:92vh;overflow:hidden}
  #zoom[open]{animation:pop .4s ease}
  #zoom img{display:block;max-width:96vw;max-height:92vh;border-radius:1rem}
  #zoom::backdrop{background:#3d0f20ee}
  @keyframes pop{from{opacity:0;transform:scale(.7)}}`;
  document.head.append(css);

  const zoom = document.createElement("dialog"), big = new Image();
  zoom.id = "zoom";
  zoom.append(big);
  zoom.onclick = () => zoom.close();
  document.body.append(zoom);
  document.addEventListener("click", e => {
    const img = e.target.closest(".photo img");
    if (!img || zoom.open) return;
    big.src = img.src;
    big.alt = img.alt;
    zoom.showModal();
  });
})();

/* ===== Open -> wish.jpg -> Open Again -> the wish ===== */
(function () {
  const first = document.getElementById("wishBtn");
  const stage = document.createElement("div");
  const box = document.createElement("div");
  const again = document.createElement("button");
  const img = new Image();
  stage.hidden = true;
  stage.style.cssText = "max-width:24rem;margin:0 auto";
  box.className = "photo";
  box.textContent = "♥";
  img.alt = "Your surprise photo";
  img.onload = () => box.replaceChildren(img);
  findPhoto(img, "wish");
  again.className = "main";
  again.textContent = "Open Again";
  stage.append(box, again);
  first.after(stage);

  first.textContent = "Open";
  first.onclick = () => {
    first.hidden = true;
    stage.hidden = false;
    stage.classList.add("in");
  };
  again.onclick = () => {
    stage.hidden = true;
    surprise();
  };
})();

/* ===== cake.jpg above the cake ===== */
(function () {
  const box = document.createElement("div");
  const img = new Image();
  box.className = "photo";
  box.style.cssText = "max-width:20rem;margin:0 auto 1.2rem";
  img.alt = "A photo for your wish";
  img.onload = () => {
    box.append(img);
    document.getElementById("wish").prepend(box);
  };
  findPhoto(img, "cake");
})();

/* ===== Button after 2 replays ===== */
(function () {
  const replay = document.getElementById("replay");
  let count = 0;
  replay.addEventListener("click", () => {
    if (++count !== 2) return;
    const b = document.createElement("button");
    b.textContent = "Send Me Your Beautiful Pics";
    b.className = "main in";
    b.style.cssText = "display:block;margin:1rem auto 0;border-color:#eab8bd";
    b.onclick = () => location.href = "https://wa.me/" + WA + "?text=" +
      encodeURIComponent("Here are my beautiful pics for you ❤️");
    replay.after(b);
  });
})();

/* ===== Song: starts only after the password ===== */
let unlocked = false;
(function () {
  // stop index.html from starting the song on any tap
  if (typeof startSong === "function") events.forEach(n => removeEventListener(n, startSong, true));
  song.pause();
  song.preload = "auto";
  fetch("song.mp3" + V, { method: "HEAD" }).then(r => {
    if (!r.ok) return;              // otherwise keeps the file named in index.html
    song.onerror = null;
    song.src = "song.mp3" + V;
    if (unlocked) song.play().catch(() => {});
  });
})();

/* ===== Password screen ===== */
(function () {
  const css = document.createElement("style");
  css.textContent = `
  #lock{border:0;width:100%;height:100%;max-width:100%;max-height:100%;padding:1.5rem;overflow:hidden;text-align:center;
    background:radial-gradient(circle,#7a2440,#2a0914);color:#fff8ef;transition:opacity .8s,transform .8s}
  #lock[open]{display:grid;place-content:center;justify-items:center;gap:1rem}
  #lock.gone{opacity:0;transform:scale(1.3)}
  #lock h2{color:#f7dcda;margin:0}
  #lock form{display:grid;gap:.8rem;justify-items:center;position:relative;z-index:1}
  #lock input{font:600 1.1rem system-ui;text-align:center;padding:.8rem 1rem;border-radius:99px;border:2px solid #eab8bd;background:#fff8ef;color:#3d0f20;width:min(17rem,80vw)}
  #lock .big{font-size:5rem;line-height:1;color:#eab8bd;text-shadow:0 0 40px #ff8fab;animation:throb 1.4s infinite}
  #lock i{position:absolute;bottom:-3rem;font-style:normal;color:#eab8bd;opacity:.5;animation:up linear infinite}
  #lock .shake{animation:shake .4s}
  @keyframes throb{20%{scale:1.2}}
  @keyframes up{to{transform:translateY(-110vh) rotate(360deg)}}
  @keyframes shake{25%{translate:-12px 0}75%{translate:12px 0}}`;
  document.head.append(css);

  const lock = document.createElement("dialog");
  lock.id = "lock";
  lock.innerHTML = `<div class="big">♥</div><h2>Only for you</h2>
  <form><input type="password" aria-label="Password" placeholder="Enter our password" autocomplete="off">
  <button>Unlock My Heart</button><p aria-live="polite"></p></form>`;
  for (let i = 0; i < 22; i++) {
    const h = document.createElement("i");
    h.textContent = i % 4 ? "♥" : "✦";
    h.style.cssText = `left:${Math.random() * 95}%;font-size:${1 + Math.random() * 1.8}rem;animation-duration:${5 + Math.random() * 7}s;animation-delay:-${Math.random() * 10}s`;
    lock.append(h);
  }
  document.body.append(lock);
  lock.addEventListener("cancel", e => e.preventDefault());
  lock.showModal();

  const form = lock.querySelector("form"), input = lock.querySelector("input");
  const clean = t => String(t).trim().toLowerCase();
  form.onsubmit = e => {
    e.preventDefault();
    if (clean(input.value) !== clean(CONFIG.password || PASSWORD)) {
      lock.querySelector("p").textContent = "Not quite, my love. Try again.";
      form.classList.remove("shake");
      void form.offsetWidth;
      form.classList.add("shake");
      return;
    }
    unlocked = true;
    song.play().catch(() => {});
    lock.classList.add("gone");
    setTimeout(() => {
      lock.close();
      lock.remove();
      if (!calm) for (let i = 0; i < 120; i++)
        add(i % 3 ? "heart" : "spark", innerWidth / 2, innerHeight / 2, { vx: rand(-6, 6), vy: rand(-7, 4), s: rand(12, 26), fade: .009 });
    }, 800);
  };
})();

/* ===== Silent looping video above the hug button: video.mp4 ===== */
(function () {
  const video = document.createElement("video");
  video.muted = video.defaultMuted = true;
  video.autoplay = video.loop = video.playsInline = true;
  video.preload = "auto";
  video.style.cssText = "display:block;width:100%;border-radius:1rem;margin-top:1rem";
  video.onloadeddata = () => {
    video.onloadeddata = null;
    document.getElementById("hug").parentElement.before(video);
    new IntersectionObserver(e => {
      if (e[0].isIntersecting) video.play().catch(() => {});
    }).observe(video);
  };
  video.src = "video.mp4" + V;
})();

/* ===== Photo under each "Open when" message ===== */
(function () {
  const pics = ["pic7", "pic8", "pic6", "pic5"]; // same order as the buttons
  document.querySelectorAll("#whens button").forEach((button, i) => {
    button.addEventListener("click", () => {
      const box = document.createElement("div");
      const img = new Image();
      box.className = "photo";
      box.style.cssText = "width:100%;margin-top:1rem";
      img.alt = button.textContent;
      img.onload = () => box.replaceChildren(img);
      findPhoto(img, pics[i]);
      document.getElementById("note").append(box);
    });
  });
})();

/* ===== video1.mp4 under the pics button, after 2 replays ===== */
(function () {
  const replay = document.getElementById("replay");
  let count = 0;
  replay.addEventListener("click", () => {
    if (++count !== 2) return;
    const video = document.createElement("video");
    video.muted = video.defaultMuted = true;
    video.autoplay = video.loop = video.playsInline = true;
    video.style.cssText = "display:block;width:100%;margin-top:1rem;border-radius:1rem";
    video.src = "video1.mp4" + V;
    document.getElementById("wish").append(video);
    video.play().catch(() => {});
  });
})();

/* ===== Locked until 1 January 2027 (add ?preview to the link to skip) ===== */
(function () {
  const openAt = new Date(2026, 11, 27, 18, 36, 0).getTime();
  if (Date.now() >= openAt || location.search.includes("preview")) return;
  const gate = document.createElement("dialog");
  gate.style.cssText = "border:0;width:100%;height:100%;max-width:100%;max-height:100%;background:#2a0914;color:#fff8ef;text-align:center;font:600 1.3rem/2 system-ui;padding:30vh 1rem";
  gate.addEventListener("cancel", e => e.preventDefault());
  document.body.append(gate);
  gate.showModal();
  const tick = () => {
    const s = Math.ceil((openAt - Date.now()) / 1000);
    if (s <= 0) { clearInterval(timer); gate.close(); gate.remove(); return; }
    gate.textContent = `♥ Your surprise opens in ${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s ♥`;
  };
  const timer = setInterval(tick, 1000);
  tick();
})();
