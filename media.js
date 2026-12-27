/* ===== SETTINGS ===== */
const V = "?v=12";   // change this number after replacing any photo, song or video
const WA = "";      // empty = she picks your chat herself. A number here is PUBLIC.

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
  const WA = "8801631010310";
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

/* ===== Song: try right away; if blocked, the first tap starts it ===== */
(function () {
  song.preload = "auto";
  fetch("song.mp3" + V, { method: "HEAD" })
    .then(r => {
      if (!r.ok) return;           // otherwise keeps the file named in index.html
      song.onerror = null;
      song.src = "song.mp3" + V;
    })
    .finally(() => song.play().catch(() => {}));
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
