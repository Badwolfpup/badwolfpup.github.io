const stora = PROJEKT.filter((p) => p.stor);
const p = stora.find((x) => x.slug === new URLSearchParams(location.search).get("p"));
const sida = document.getElementById("sida");
const topp = `<div class="topp"><a href="index.html"><b>Adam Folke</b></a><nav><a href="index.html#projekt">Alla projekt</a></nav></div>`;

if (!p) {
  sida.innerHTML = `<main class="inre">${topp}<h1>Projektet finns inte.</h1><p><a href="index.html#projekt">Se alla projekt</a></p></main>`;
} else {
  document.title = `${p.namn} – Adam Folke`;
  const nasta = stora[(stora.indexOf(p) + 1) % stora.length];
  const media = p.youtube
    ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${p.youtube}" title="Film om ${p.namn}" allowfullscreen loading="lazy"></iframe></div>`
    : p.film ? `<video controls playsinline preload="none" poster="media/${p.film.affisch}" src="media/${p.film.fil}" width="1280" height="720"></video>`
    : omslag(p);
  const bilder = p.bilder.map(([f, t]) => `<figure><a href="media/${f}"><img src="media/${f}" alt="${t}" class="${bildklass(f)}" loading="lazy"></a><figcaption>${t}</figcaption></figure>`).join("");
  sida.innerHTML = `
  <header class="phuvud" style="--f:${p.farg};--t:${p.text}"><div class="inre">${topp}
    <h1>${p.namn}</h1><p class="ingress">${p.kort}</p><div class="stor">${media}</div></div></header>
  <main>
    <div class="pkropp inre">
      <div class="om">${p.om.map((t) => `<p>${t}</p>`).join("")}${p.not ? `<p class="not">${p.not}</p>` : ""}</div>
      <aside class="sida">
        ${p.lankar.length ? `<div>${p.lankar.map(([t, u]) => `<a class="lank" href="${u}">${t}</a>`).join("")}</div>` : ""}
        ${p.fakta ? `<div><dl class="fakta">${p.fakta.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl></div>` : ""}
        <div><h2>Typ och läge</h2><p>${typrad(p)}</p></div>
        <div><h2>Byggt med</h2><p>${p.teknik.join(", ")}</p></div>
      </aside>
    </div>
    ${p.rad ? `<section class="rad" style="--f:${p.farg};--t:${p.text}"><div class="inre"><h2>${p.rad.rubrik}</h2><ul>${p.rad.filer.map(([f, n]) => `<li><img src="media/${f}" alt="" loading="lazy">${n}</li>`).join("")}</ul></div></section><div style="height:clamp(2rem,5vw,4rem)"></div>` : ""}
    ${bilder ? `<section class="bilder inre" aria-label="Bilder">${bilder}</section>` : ""}
    <a class="nasta inre" href="projekt.html?p=${nasta.slug}">Nästa projekt<strong>${nasta.namn}</strong></a>
  </main>`;
}
