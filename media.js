(function () {
  const v = "?v=" + Date.now();
  document.querySelectorAll(".photo").forEach((box, i) => {
    const img = new Image();
    img.alt = "Our photo " + (i + 1);
    img.onload = () => {
      const fresh = box.cloneNode(false);
      fresh.append(img);
      document.querySelectorAll(".photo")[i].replaceWith(fresh);
    };
    img.src = "pic" + (i + 1) + ".jpg" + v;
  });
  fetch("song.mp3" + v, { method: "HEAD" }).then(r => {
    if (!r.ok) return;
    const playing = !song.paused;
    song.onerror = null;
    song.src = "song.mp3" + v;
    if (playing) song.play();
  });
})();

/* Photos keep their own shape, and open full screen on tap */
(function () {
  const css = document.createElement("style");
  css.textContent = `
  .cards{align-items:start}
  .photo:has(img){aspect-ratio:auto}
  .photo img{height:auto;display:block;cursor:zoom-in}
  #zoom{border:0;padding:0;background:none;max-width:96vw;max-height:92vh;overflow:hidden;cursor:zoom-out}
  #zoom[open]{animation:pop .4s ease}
  #zoom img{display:block;max-width:96vw;max-height:92vh;border-radius:1rem}
  #zoom::backdrop{background:#3d0f20ee}
  @keyframes pop{from{opacity:0;transform:scale(.7)}}`;
  document.head.append(css);

  const zoom = document.createElement("dialog"), big = new Image();
  zoom.id = "zoom";
  zoom.setAttribute("aria-label", "Photo, tap to close");
  zoom.append(big);
  zoom.onclick = () => zoom.close();
  document.body.append(zoom);

  const open = e => {
    const img = e.target.closest(".photo img");
    if (!img || zoom.open) return;
    big.src = img.src;
    big.alt = img.alt;
    zoom.showModal();
  };
  document.addEventListener("click", open);
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches(".photo img")) { e.preventDefault(); open(e); }
  });
  const focusable = () => document.querySelectorAll(".photo img").forEach(i => i.tabIndex = 0);
  new MutationObserver(focusable).observe(document.body, { childList: true, subtree: true });
  focusable();
})();

/* Open -> surprise photo -> Open Again -> the wish */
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
  img.src = "wish.jpg?v=" + Date.now();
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

/* Another photo above the cake */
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
  img.src = "cake.jpg?v=" + Date.now();
})();
/* Button after 2 replays */
(function () {
  const number = "8801631010310"; // tomar WhatsApp number
  const message = "Here are my beautiful pics for you ❤️";
  const replay = document.getElementById("replay");
  let count = 0;
  replay.addEventListener("click", () => {
    if (++count !== 2) return;
    const b = document.createElement("button");
    b.textContent = "Send Me Your Beautiful Pics";
    b.className = "main in";
    b.style.cssText = "display:block;margin:1rem auto 0;border-color:#eab8bd";
    b.onclick = () => location.href =
      "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
    replay.after(b);
  });
})();
