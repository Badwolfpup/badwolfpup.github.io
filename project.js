const stora = SYNLIGA.filter((p) => p.stor);
// Old addresses that may have been shared.
const FLYTTAT = { "space-hunt": "star-thief" };
const sokt = new URLSearchParams(location.search).get("p");
const p = stora.find((x) => x.slug === (FLYTTAT[sokt] || sokt));
const sida = document.getElementById("sida");
const topp = `<div class="topp"><a href="index.html"><b>Adam Folke</b></a><nav><a href="index.html#projects">All projects</a></nav></div>`;

if (!p) {
  sida.innerHTML = `<main class="inre">${topp}<h1>This project does not exist.</h1><p><a href="index.html#projects">See all projects</a></p></main>`;
} else {
  document.title = `${p.namn} – Adam Folke`;
  const nasta = stora[(stora.indexOf(p) + 1) % stora.length];
  const media = p.youtube
    ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${p.youtube}" title="Film about ${p.namn}" allowfullscreen loading="lazy"></iframe></div>`
    : p.film ? `<video controls playsinline preload="none" poster="media/${p.film.affisch}?v=4" src="media/${p.film.fil}?v=4" width="1280" height="720"></video>`
    : p.skarmar ? `<div class="skarmar">${p.skarmar.map(([f, t]) => `<img src="media/${f}?v=4" alt="${t}">`).join("")}</div>`
    : omslag(p);
  const bilder = p.bilder.map(([f, t]) => `<figure><a href="media/${f}?v=4"><img src="media/${f}?v=4" alt="${t}" class="${bildklass(f)}" loading="lazy"></a><figcaption>${t}</figcaption></figure>`).join("");
  sida.innerHTML = `
  <header class="phuvud" style="--f:${p.farg};--t:${p.text}"><div class="inre">${topp}
    <h1>${p.namn}</h1><p class="ingress">${p.kort}</p>${p.knapp ? `<a class="knapp" href="${p.knapp[1]}">${p.knapp[0]}</a>` : ""}<div class="stor">${media}</div></div></header>
  <main>
    <div class="pkropp inre">
      <div class="om">${p.om.map((t) => `<p>${t}</p>`).join("")}${p.not ? `<p class="not">${p.not}</p>` : ""}</div>
      <aside class="sida">
        ${p.lankar.length ? `<div>${p.lankar.map(([t, u]) => `<a class="lank" href="${u}">${t}</a>`).join("")}</div>` : ""}
        ${p.fakta ? `<div><dl class="fakta">${p.fakta.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl></div>` : ""}
        <div><h2>Type and status</h2><p>${typrad(p)}</p></div>
        <div><h2>Built with</h2><p>${p.teknik.join(", ")}</p></div>
      </aside>
    </div>
    ${p.rad ? `<section class="rad" style="--f:${p.farg};--t:${p.text}"><div class="inre"><h2>${p.rad.rubrik}</h2><ul>${p.rad.filer.map(([f, n]) => `<li><img src="media/${f}" alt="" loading="lazy">${n}</li>`).join("")}</ul></div></section><div style="height:clamp(2rem,5vw,4rem)"></div>` : ""}
    ${bilder ? `<section class="bilder inre" aria-label="Pictures">${bilder}</section>` : ""}
    <a class="nasta inre" href="project.html?p=${nasta.slug}">Next project<strong>${nasta.namn}</strong></a>
  </main>`;
}
