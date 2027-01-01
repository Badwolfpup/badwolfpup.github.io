// The start page's top: a short recording from one project at a time, in that project's colours.
(() => {
  const alla = SYNLIGA.filter((p) => p.hjalte), hero = document.getElementById("hero"), skarm = document.getElementById("skarmen"), val = document.getElementById("val"), paus = document.getElementById("paus");
  let nu = 0, stopp = matchMedia("(prefers-reduced-motion:reduce)").matches, syns = true;
  skarm.innerHTML = alla.map((p) => `<video muted playsinline preload="none" poster="media/${p.hjalte.affisch}?v=27" src="media/${p.hjalte.fil}?v=27" width="960" height="540" aria-hidden="true"></video>`).join("");
  val.innerHTML = alla.map((p) => `<button type="button"><i></i>${p.namn}</button>`).join("");
  const filmer = [...skarm.children], knappar = [...val.children];
  const kor = () => { if (stopp || !syns) filmer[nu].pause(); else filmer[nu].play().catch(() => {}); paus.textContent = stopp ? "▶" : "❚❚"; paus.setAttribute("aria-label", stopp ? "Play" : "Pause"); };
  function visa(i) {
    filmer[nu].pause();
    nu = i;
    const p = alla[i];
    filmer.forEach((f, k) => f.classList.toggle("nu", k === i));
    knappar.forEach((b, k) => { b.setAttribute("aria-pressed", String(k === i)); b.firstChild.style.transform = "scaleX(0)"; });
    hero.style.setProperty("--f", p.farg); hero.style.setProperty("--t", p.text);
    skarm.href = `project.html?p=${p.slug}`;
    skarm.setAttribute("aria-label", `Open ${p.namn}`);
    filmer[i].currentTime = 0;
    kor();
    // The next one is fetched while this one is shown.
    filmer[(i + 1) % filmer.length].preload = "auto";
  }
  filmer.forEach((f, i) => {
    f.muted = true;
    f.addEventListener("ended", () => visa((i + 1) % filmer.length));
    f.addEventListener("timeupdate", () => { if (f.duration) knappar[i].firstChild.style.transform = `scaleX(${f.currentTime / f.duration})`; });
  });
  knappar.forEach((b, i) => b.addEventListener("click", () => visa(i)));
  paus.addEventListener("click", () => { stopp = !stopp; kor(); });
  new IntersectionObserver(([e]) => { syns = e.isIntersecting; kor(); }, { threshold: .2 }).observe(skarm);
  visa(0);
})();
