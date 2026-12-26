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
