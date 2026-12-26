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
