const stora = SYNLIGA.filter((p) => p.stor);
// Old addresses that may have been shared.
const FLYTTAT = { "space-hunt": "star-thief" };
const sokt = new URLSearchParams(location.search).get("p");
const p = stora.find((x) => x.slug === (FLYTTAT[sokt] || sokt));
const sida = document.getElementById("sida");
const topp = `<div class="topp"><a href="about.html"><b>About me</b></a><nav><a href="index.html#projects">All projects</a><a href="index.html#discord">Discord</a></nav></div>`;

if (!p) {
  sida.innerHTML = `<main class="inre">${topp}<h1>This project does not exist.</h1><p><a href="index.html#projects">See all projects</a></p></main>`;
} else {
  document.title = `${p.namn} – Adam Folke`;
  const nasta = stora[(stora.indexOf(p) + 1) % stora.length], forra = stora.at(stora.indexOf(p) - 1);
  const pil = (x, ord, d) => `<a class="${d < 0 ? "bak" : "fram"}" href="project.html?p=${x.slug}" aria-label="${ord} project: ${x.namn}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"}"/></svg><span>${x.namn}</span></a>`;
  // The main button fits the device, and the other download becomes the first link.
  // Android tablets often say that they are Linux computers, but they have a touch screen.
  const android = /Android/.test(navigator.userAgent) || (/Linux/.test(navigator.userAgent) && navigator.maxTouchPoints > 0);
  // iPads say that they are Macs, but no Mac has a touch screen.
  const mobil = android || /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 0);
  const [knapp, andra] = p.knappAndroid && android ? [p.knappAndroid, p.knapp] : [p.knapp, p.knappAndroid];
  const lankar = andra ? [andra, ...p.lankar] : p.lankar;
  // A program for Windows is no use on a phone, nor an app for Android on an iPhone: it is seen, but can't be fetched there.
  const fil = ([t, u], gar, annars) => gar ? `<a class="fil" href="${u}">${t}</a>` : `<span class="fil av" role="link" aria-disabled="true">${t}<small>${annars}</small></span>`;
  const filer = p.filer ? `<div class="filer"><h2>${p.filer.rubrik}</h2><p>${p.filer.text}</p>${fil(p.filer.windows, !mobil, "Open this page on a computer to get it")}${fil(p.filer.android, android || !mobil, "Needs an Android phone")}</div>` : "";
  const media = p.youtube
    ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${p.youtube}" title="Film about ${p.namn}" allowfullscreen loading="lazy"></iframe></div>`
    : p.film ? `<video controls playsinline preload="none" poster="media/${p.film.affisch}?v=27" src="media/${p.film.fil}?v=27" width="1280" height="720"${p.film.texter ? " muted loop" : ""}></video>${p.film.texter ? `<p class="filmtext" aria-live="off">${p.film.texter[0][1]}</p>` : ""}`
    : p.spelfilm ? `<div class="telefoner">${p.spelfilm.map((s) => `<figure><video muted loop playsinline preload="none" poster="media/${s.affisch}?v=27" src="media/${s.fil}?v=27" width="540" height="1080" aria-label="Recording from ${p.namn}: ${s.namn}"></video><button type="button" class="paus" aria-label="Play ${s.namn}">▶</button><figcaption><b>${s.namn}</b>${s.text}</figcaption></figure>`).join("")}</div>`
    : omslag(p);
  const bilder = p.bilder.map(([f, t]) => `<figure><a href="media/${f}?v=27"><img src="media/${f}?v=27" alt="${t}" class="${bildklass(f)}" loading="lazy"></a><figcaption>${t}</figcaption></figure>`).join("");
  sida.innerHTML = `
  <header class="phuvud" style="--f:${p.farg};--t:${p.text}"><div class="inre">${topp}
    <nav class="vaxla" aria-label="Other projects">${pil(forra, "Previous", -1)}${pil(nasta, "Next", 1)}</nav>
    <h1>${p.namn}</h1><p class="ingress">${p.kort}</p>${p.baraDator && mobil ? `<p class="ejmobil"><b>You can’t download this on a phone or tablet.</b> ${p.namn} only works on a computer, so open this page there to get it.</p>` : knapp ? `<div class="knappar">${[knapp, ...(p.fler || [])].map(([t, u]) => `<a class="knapp" href="${u}">${t}</a>`).join("")}</div>` : ""}${p.steg ? `<section class="steg"><h2>How to install it</h2><ol>${p.steg.lista.map((t) => `<li>${t}</li>`).join("")}</ol><p>${p.steg.not}</p></section>` : ""}<div class="stor">${media}</div></div></header>
  <main>
    <div class="pkropp inre">
      <div class="om">${p.om.map((t) => `<p>${t}</p>`).join("")}${p.not ? `<p class="not">${p.not}</p>` : ""}</div>
      <aside class="sida">
        ${filer}
        ${lankar.length ? `<div>${lankar.map(([t, u]) => `<a class="lank" href="${u}">${t}</a>`).join("")}</div>` : ""}
        ${p.fakta ? `<div><dl class="fakta">${p.fakta.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl></div>` : ""}
        <div><h2>Type and status</h2><p>${typrad(p)}</p></div>
        <div><h2>Built with</h2><p>${p.teknik.join(", ")}</p></div>
      </aside>
    </div>
    ${p.rad ? `<section class="rad" style="--f:${p.farg};--t:${p.text}"><div class="inre"><h2>${p.rad.rubrik}</h2><ul>${p.rad.filer.map(([f, n]) => `<li><img src="media/${f}" alt="" loading="lazy">${n}</li>`).join("")}</ul></div></section><div style="height:clamp(2rem,5vw,4rem)"></div>` : ""}
    ${bilder ? `<section class="bilder inre" aria-label="Pictures">${bilder}</section>` : ""}
    ${p.spel ? `<section class="hero rymd" id="hero" aria-label="A small game: steer the ship"><canvas aria-hidden="true"></canvas><div class="ord inre"><h2>Fly the ship yourself.</h2><p>Move the mouse, or drag with a finger. It fires by itself.</p></div><div class="poang" id="poang" aria-hidden="true"></div></section>` : ""}
    <a class="nasta inre" href="project.html?p=${nasta.slug}">Next project<strong>${nasta.namn}</strong></a>
  </main>`;

  // The arrow keys do the same as the arrows. A film in focus keeps them for itself, and Alt + arrow is the browser's own.
  addEventListener("keydown", (e) => {
    const val = { ArrowLeft: ".bak", ArrowRight: ".fram" }[e.key];
    if (!val || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented || e.target.closest?.("video,input,textarea,select")) return;
    sida.querySelector(`.vaxla ${val}`).click();
  });
  // The text below the film follows what is shown.
  const film = sida.querySelector(".stor > video"), text = sida.querySelector(".filmtext");
  if (film && text) film.addEventListener("timeupdate", () => {
    const nu = p.film.texter.filter(([t]) => t <= film.currentTime).at(-1)[1];
    if (text.textContent !== nu) text.textContent = nu;
  });
  // Recordings without sound start by themselves when they are seen, unless somebody has asked for less movement or paused them.
  const lugn = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const tysta = [...sida.querySelectorAll("video[muted]")];
  const syns = new IntersectionObserver((alla) => alla.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) v.pause(); else if (!lugn && !v.dataset.stopp) v.play().catch(() => {});
  }), { threshold: .4 });
  for (const v of tysta) {
    v.muted = true;
    syns.observe(v);
    const b = v.parentElement.querySelector(".paus");
    if (!b) continue;
    const namn = b.getAttribute("aria-label").replace("Play ", "");
    const visa = () => { b.textContent = v.paused ? "▶" : "❚❚"; b.setAttribute("aria-label", `${v.paused ? "Play" : "Pause"} ${namn}`); };
    v.addEventListener("play", visa); v.addEventListener("pause", visa);
    b.addEventListener("click", () => { if (v.paused) { delete v.dataset.stopp; v.play(); } else { v.dataset.stopp = 1; v.pause(); } });
  }
  if (p.spel) document.body.append(Object.assign(document.createElement("script"), { src: "rymden.js?v=27" }));
}
