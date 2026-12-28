const kort = document.getElementById("kort"), mindre = document.getElementById("mindre"), filter = document.getElementById("filter");

function visa(typ) {
  const val = SYNLIGA.filter((p) => !typ || p.typer.includes(typ));
  kort.classList.toggle("filtrerad", !!typ);
  kort.innerHTML = val.filter((p) => p.stor).map((p) =>
    `<a href="project.html?p=${p.slug}" style="--f:${p.farg};--t:${p.text}"><div class="omslag">${omslag(p)}</div>
     <div class="txt"><h3>${p.namn}</h3><p>${p.kort}</p><span class="typ">${typrad(p)}</span></div></a>`).join("");
  const sma = val.filter((p) => !p.stor);
  mindre.hidden = !sma.length;
  mindre.querySelector("ul").innerHTML = sma.map((p) =>
    `<li><h3>${p.namn}</h3><span>${p.kort}</span><span><small>${p.teknik.join(", ")}</small> ${p.lankar.map(([t, u]) => `<a href="${u}" aria-label="${t}: ${p.namn}">${t}</a>`).join("")}</span></li>`).join("");
  for (const b of filter.children) b.setAttribute("aria-pressed", String(b.dataset.typ === (typ || "")));
}

filter.innerHTML = [["", "All"], ...TYPER].map(([t, n]) => `<button type="button" data-typ="${t}">${n}</button>`).join("");
filter.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  // The filter is kept in the address, so a filtered list can be linked to.
  history.replaceState(null, "", b.dataset.typ ? `?type=${b.dataset.typ}#projects` : location.pathname);
  visa(b.dataset.typ);
});
const start = new URLSearchParams(location.search).get("type");
visa(TYPNAMN[start] ? start : "");
if (location.hash === "#projects") document.getElementById("projects").scrollIntoView();
