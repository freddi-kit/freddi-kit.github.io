// トップページの遊び：名前のスクランブル、ときどきのグリッチ、スクロールで出てくる見出し
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const name = document.querySelector(".name");
  const finalText = name.dataset.text;
  const glyphs = "アイウエオカキクケコサシスセソ#%&*+=?@01ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  // 名前の文字が、ばらばらの文字から少しずつ正しい文字にそろう
  let scrambling = false;
  function scramble(duration = 700) {
    if (reduce || scrambling) return;
    scrambling = true;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const fixed = Math.floor(p * finalText.length);
      let s = "";
      for (let i = 0; i < finalText.length; i++) {
        const c = finalText[i];
        s += (i < fixed || c === " ") ? c : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      name.textContent = s;
      name.dataset.text = s;
      if (p < 1) requestAnimationFrame(tick);
      else { name.textContent = finalText; name.dataset.text = finalText; scrambling = false; }
    };
    requestAnimationFrame(tick);
  }

  // 一瞬だけ、絵のタイトルのように横にずれる
  function glitch(strong = false) {
    if (reduce) return;
    name.classList.remove("glitching", "glitching-strong");
    void name.offsetWidth; // アニメーションをやり直すため
    name.classList.add(strong ? "glitching-strong" : "glitching");
    setTimeout(() => name.classList.remove("glitching", "glitching-strong"), strong ? 700 : 350);
  }

  // ときどき勝手にグリッチする
  function scheduleGlitch() {
    setTimeout(() => { if (!document.hidden) glitch(); scheduleGlitch(); }, 3500 + Math.random() * 5000);
  }

  name.addEventListener("mouseenter", () => scramble(450));
  name.addEventListener("click", () => { glitch(true); scramble(900); });

  // スクロールで見えたものから順に出てくる
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  if (!reduce) {
    scramble(1100);
    setTimeout(() => glitch(true), 1150);
    scheduleGlitch();
  }
})();
