// The start page's space: Space Hunt's own sprites. The ship follows the pointer and fires by itself.
(() => {
  const hero = document.getElementById("hero"), c = hero.querySelector("canvas"), g = c.getContext("2d"), poang = document.getElementById("poang");
  const lugn = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const bild = (n) => Object.assign(new Image(), { src: `media/spel-${n}.webp` });
  const skepp = bild("player"), geting = bild("hornet"), small = bild("explosion"), galax = bild("galax");
  let b, h, stjarnor, x, y, mx, my, styrd = false, skott = [], fiender = [], smallar = [], nastaSkott = 0, nastaFiende = 0, traffar = 0, forra = 0, synlig = true, id = 0;

  function matt() {
    const r = Math.min(devicePixelRatio || 1, 2), forstb = b;
    b = hero.clientWidth; h = hero.clientHeight;
    c.width = b * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0);
    if (b === forstb && stjarnor) return;
    stjarnor = Array.from({ length: Math.round(b * h / 7000) }, () => ({ x: Math.random() * b, y: Math.random() * h, d: .3 + Math.random() }));
    x = mx = b * .76; y = my = h * .8;
  }
  // Each sprite file is one row of square frames.
  function ruta(img, n, px, py, s, upp) {
    if (!img.complete || !img.naturalWidth) return;
    const q = img.naturalHeight, antal = Math.max(1, Math.round(img.naturalWidth / q));
    g.save(); g.translate(px, py); if (upp) g.rotate(Math.PI);
    g.drawImage(img, (n % antal) * q, 0, q, q, -s / 2, -s / 2, s, s); g.restore();
  }
  function rita(t) {
    const S = b < 700 ? 74 : 104;
    g.clearRect(0, 0, b, h);
    if (galax.complete && galax.naturalWidth) { const mob = b < 700, s = Math.min(b * .8, 620); g.globalAlpha = mob ? .35 : .55; g.drawImage(galax, b - s * .82, mob ? 46 : -s * .12, s, s); g.globalAlpha = 1; }
    g.fillStyle = "#fff";
    for (const s of stjarnor) { g.globalAlpha = .25 + s.d * .45; g.fillRect(s.x, s.y, s.d * 1.7, s.d * 1.7); }
    g.globalAlpha = 1; g.fillStyle = "#7fe3ff";
    for (const s of skott) g.fillRect(s.x - 1.5, s.y - 9, 3, 18);
    for (const f of fiender) ruta(geting, 2, f.x, f.y, S * .8, false);
    for (const e of smallar) ruta(small, Math.floor(e.t / 35), e.x, e.y, S * 1.2);
    const lut = Math.max(-2, Math.min(2, Math.round((mx - x) / 45)));
    ruta(skepp, 2 + lut, x, y, S);
  }
  function steg(t) {
    id = 0;
    const dt = Math.min(t - forra, 40); forra = t;
    if (!styrd) { mx = b * (.72 + Math.sin(t / 1700) * .2); my = h * .82; }
    x += (mx - x) * Math.min(1, dt * .009); y += (my - y) * Math.min(1, dt * .009);
    for (const s of stjarnor) { s.y += s.d * dt * .035; if (s.y > h) { s.y = 0; s.x = Math.random() * b; } }
    if (t > nastaSkott) { skott.push({ x: x - 12, y: y - 40 }, { x: x + 12, y: y - 40 }); nastaSkott = t + 230; }
    if (t > nastaFiende) { fiender.push({ x: b * (.08 + Math.random() * .84), y: -50, v: .06 + Math.random() * .06, f: Math.random() * 6 }); nastaFiende = t + 1100; }
    for (const s of skott) s.y -= dt * .75;
    for (const f of fiender) { f.y += f.v * dt; f.x += Math.sin(t / 600 + f.f) * .6; }
    for (const f of fiender) for (const s of skott) if (!f.dod && !s.dod && Math.abs(f.x - s.x) < 34 && Math.abs(f.y - s.y) < 34) {
      f.dod = s.dod = true; smallar.push({ x: f.x, y: f.y, t: 0 });
      if (styrd) poang.textContent = `Hits: ${++traffar}`;
    }
    for (const e of smallar) e.t += dt;
    const n = small.naturalHeight ? Math.round(small.naturalWidth / small.naturalHeight) : 18;
    skott = skott.filter((s) => !s.dod && s.y > -20); fiender = fiender.filter((f) => !f.dod && f.y < h + 60); smallar = smallar.filter((e) => e.t < n * 35);
    rita(t); kor();
  }
  function kor() { if (synlig && !lugn && !id) id = requestAnimationFrame(steg); }

  matt();
  addEventListener("resize", () => { matt(); if (lugn) rita(0); });
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); styrd = true; mx = e.clientX - r.left; my = e.clientY - r.top - (e.pointerType === "touch" ? 60 : 0); });
  hero.addEventListener("pointerdown", (e) => { const r = hero.getBoundingClientRect(); styrd = true; mx = e.clientX - r.left; my = e.clientY - r.top - (e.pointerType === "touch" ? 60 : 0); });
  hero.addEventListener("pointerleave", () => { styrd = false; });
  new IntersectionObserver(([e]) => { synlig = e.isIntersecting; kor(); }).observe(hero);
  if (lugn) for (const i of [skepp, galax]) i.onload = () => rita(0);
  kor();
})();
