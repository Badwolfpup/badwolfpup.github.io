const TYPNAMN = Object.fromEntries(TYPER);
const STOCKAR = [[20, 88], [52, 66], [84, 44]].map(([y, l]) =>
  `<rect x="16" y="${y}" width="${l}" height="22" rx="11" fill="#cb8b50"/><circle cx="27" cy="${y + 11}" r="11" fill="#fbe6bd"/><circle cx="27" cy="${y + 11}" r="5.6" fill="none" stroke="#b9743c" stroke-width="2"/><circle cx="27" cy="${y + 11}" r="1.8" fill="#b9743c"/>`).join("");
const LOGGA = `<svg viewBox="14 18 92 90" role="img" aria-label="LogCrafts märke: tre stockar som stapeldiagram">${STOCKAR}</svg>`;
const omslag = (p) => p.omslag.logga ? LOGGA
  : `<img src="media/${p.omslag.bild}" alt="${p.omslag.alt}"${p.omslag.pixlar ? ' class="pixlar"' : ""}>`;
const typrad = (p) => [...p.typer.map((t) => TYPNAMN[t]), p.status].filter(Boolean).join(", ");
