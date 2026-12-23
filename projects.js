/*
  ALLA PROJEKT LIGGER HÄR. Ett nytt projekt = ett nytt block i listan.

  slug      adressen: projekt.html?p=slug
  typer     vilka filter det syns under (se TYPER nedan)
  stor      true = stort kort på startsidan
  omslag    { bild } eller { logga: true } för LogCrafts ritade omslag
  farg      kortets bakgrund, text = färgen på texten ovanpå
  youtube   videons id, det som står efter "v=" i adressen (frivilligt)
  film      { fil, affisch } för en egen videofil (frivilligt)
  bilder    [fil, bildtext] (frivilligt)
  lankar    [text, adress]
*/
const TYPER = [
  ["webb", "Webb"],
  ["mobil", "Mobil"],
  ["windows", "Windows"],
  ["spel", "Spel"],
];

const PROJEKT = [
  {
    slug: "cul-coding",
    namn: "CUL coding",
    kort: "En interaktiv kurssajt som lär ut webbutveckling från noll.",
    typer: ["webb"], stor: true, status: "Live",
    farg: "#17130d", text: "#ffd9a0",
    omslag: { bild: "kurs-home-lit.webp", alt: "Kurssajtens startsida med tre av sajterna man bygger" },
    om: [
      "CUL coding är för vuxna som aldrig har skrivit en rad kod. Man bygger sex riktiga sajter, en i taget: först med HTML och CSS, sedan med JavaScript som får dem att leva.",
      "Lektionerna läses steg för steg bredvid en levande figur. Övningarna skrivs i en riktig kodeditor i webbläsaren och rättas direkt. Efter grunderna finns spår i React, TypeScript, backend och Git.",
    ],
    fakta: [["15", "kurser i HTML, CSS och JavaScript"], ["90", "workshoppar och övningar"], ["30", "projekt att bygga på egen hand"], ["2", "språk, svenska och engelska"]],
    teknik: ["React 19", "TypeScript", "Vite", "Tailwind", "Monaco Editor", "Three.js", "Vitest", "Cloudflare"],
    film: { fil: "kurs-film.mp4", affisch: "kurs-film.webp" },
    bilder: [
      ["kurs-lesson-3.webp", "En lektion: texten till vänster, figuren svarar i mitten."],
      ["kurs-ws-34.webp", "En workshop i editorn, med resultatet i mobilformat bredvid."],
      ["web-react.webp", "React-spåret, där samma slags sajter byggs av komponenter."],
      ["web-backend.webp", "Backendspåret, från första servern till inloggning."],
    ],
    lankar: [["Öppna culcoding.com", "https://www.culcoding.com"]],
  },
  {
    slug: "space-hunt",
    namn: "Space Hunt",
    kort: "Ett rymdskjutspel för Android där någon stjäl stjärnorna.",
    typer: ["mobil", "spel"], stor: true, status: "Under utveckling",
    farg: "#11173d", text: "#cfd9ff",
    omslag: { bild: "spel-serie-empty_ships.webp", alt: "Tecknad ruta ur spelet: tomma skepp på väg ut ur ett svart hål" },
    om: [
      "Våren 2391 slocknar en stjärna. Till hösten är det ett hål på himlen, stort som en hand. Falk, yngst på rymdstationen Aurora, får ta det gamla skeppet i hangar nio och ta reda på vem som släcker dem.",
      "Varje flygning är en egen omgång: våg efter våg av fiender, ett nytt kort att välja efter varje våg och en väktare i slutet av varje område. Mellan flygningarna bygger man ut stationen, tränar piloter och sätter ihop sin kortlek. Berättelsen visas som en tecknad serie.",
      "Skepp, bossar och miljöer renderas i Blender av skript, så att en ändring kan köras om för hela spelet.",
    ],
    fakta: [["6", "galaxer med handskriven berättelse"], ["50", "banor bara i den första galaxen"], ["17 000", "rader Kotlin"]],
    teknik: ["Kotlin", "Jetpack Compose", "Blender", "Python", "GitHub Actions"],
    bilder: [
      ["spel-serie-missing_stars.webp", "Hålet på himlen, ur introt."],
      ["spel-serie-hangar.webp", "Hangar nio och skeppet ingen får röra."],
      ["spel-serie-lighthouse.webp", "Fyren."],
      ["spel-serie-city.webp", "Staden efter mörkrets inbrott."],
    ],
    rad: { rubrik: "Några man möter", filer: [["spel-cast-falk.webp", "Falk"], ["spel-cast-vega.webp", "Kapten Vega"], ["spel-cast-echo.webp", "Echo"], ["spel-cast-pip.webp", "Pip"], ["spel-cast-okto.webp", "Okto"], ["spel-cast-nix.webp", "Nix"]] },
    lankar: [],
  },
  {
    slug: "logcraft",
    namn: "LogCraft",
    kort: "Visar World of Warcraft-spelare vad som dödade dem och vad de borde byta ut.",
    typer: ["windows"], stor: true, status: "Går att ladda ner",
    farg: "#1f646e", text: "#fbe6bd",
    omslag: { logga: true },
    om: [
      "Efter ett misslyckat bossförsök vill man veta varför. LogCraft läser spelets stridslogg på den egna datorn och visar de första dödsfallen sida vid sida, vad varje spelare hade kvar att använda och en repris av vad som hände.",
      "Programmet kör också simuleringar med SimulationCraft. Det jämför utrustningen man har i väskan, räknar ut vilka bossar som är mest värda att döda och provar olika talanger.",
      "Appen uppdaterar sig själv. Den hämtar även senaste SimulationCraft från ett eget repo, som varje natt testar och publicerar en ny version.",
    ],
    teknik: ["Windows", "SimulationCraft", "GitHub Releases"],
    bilder: [],
    lankar: [["Ladda ner och läs mer på GitHub", "https://github.com/Badwolfpup/LogCraft"], ["Nattbyggena av SimulationCraft", "https://github.com/Badwolfpup/simc-nightly"]],
  },
  {
    slug: "kursadministration",
    namn: "Kursadministration",
    kort: "Systemet som personalen på en programmeringskurs arbetar i.",
    typer: ["webb"], stor: true, status: "I drift",
    farg: "#e9e1d0", text: "#1d4852",
    omslag: { bild: "admin-deltagare.webp", alt: "Deltagarsidan med kort för varje person" },
    om: [
      "Lärare och coacher behöver veta vem som är på plats, vem som har varit borta länge, var alla sitter och vem som lånar vilken dator. Här finns allt på ett ställe.",
      "Den som har varit borta för länge hamnar överst med röd ram. Distansperioder och pauser räknas in, så att ingen flaggas i onödan. Coacher ser bara sina egna deltagare, och då som initialer.",
      "Projektet består av två delar: gränssnittet i React och en egen server i ASP.NET Core med databas och inloggning via engångskod.",
    ],
    teknik: ["React 19", "TypeScript", "TanStack Query", "Tailwind", "ASP.NET Core 10", "Entity Framework", "SQL Server"],
    bilder: [
      ["admin-narvaro.webp", "Närvaron för dagen, med tider för när var och en kom och gick."],
      ["admin-sal.webp", "Klassrummet med bordsplacering för varje halvdag."],
      ["admin-datorer.webp", "Datorerna och hur bokade de är."],
    ],
    not: "Alla personer på bilderna är påhittade.",
    lankar: [],
  },
  {
    slug: "receptbanken",
    namn: "Receptbanken",
    kort: "Recept där varje kalori är uträknad, med veckoplan och inköpslista i telefonen.",
    typer: ["webb", "mobil"], stor: true, status: "Demo finns",
    farg: "#dcebdd", text: "#1f4a37",
    omslag: { bild: "rec.webp", alt: "Receptbankens startsida med kvällens middag" },
    om: [
      "Receptbanken räknar näringsvärdet gram för gram, med siffror från Livsmedelsverket och från butikens förpackningar. Byter man produkt eller mängd räknas allt om direkt.",
      "Veckan planeras på datorn, och inköpslistan följer med till affären i en Android-app. Allt sparas på den egna datorn, utan konto och utan moln. Nya recept läggs in av en AI-assistent som får sina instruktioner av projektet.",
    ],
    teknik: ["React", "TypeScript", "Vite", "Node.js", "Capacitor", "Android"],
    bilder: [
      ["rec2.webp", "Veckan, med kalorier för varje kväll."],
      ["rec3.webp", "Ett recept med uträknad portion."],
    ],
    lankar: [["Prova demon", "https://badwolfpup.github.io/receptbanken/"], ["Koden på GitHub", "https://github.com/Badwolfpup/receptbanken"]],
  },
  {
    slug: "into-the-depths",
    namn: "Into the Depths",
    kort: "Ett turordningsbaserat rollspel i en labyrint som är ny varje gång.",
    typer: ["windows", "spel"], stor: true, status: "Under utveckling",
    farg: "#2a1d10", text: "#f2cf94",
    omslag: { bild: "depths-krypta.webp", alt: "Förstapersonsvy ner i en mörk stenkorridor", pixlar: true },
    om: [
      "Fyra hjältar går ner i en labyrint som spelet skapar på nytt för varje nivå. Man ser allt i förstaperson, i samma anda som nittiotalets dungeon crawlers.",
      "Det är också ett sätt att lära sig bygga en modern Windows-app ordentligt, med spelregler, sparade data och gränssnitt i skilda delar och med tester. Spelet byggs just nu om från grunden.",
    ],
    teknik: ["C#", ".NET 10", "WPF", "SQLite", "Entity Framework", "xUnit", "Blender"],
    bilder: [["depths-hjaltar.webp", "Krigare, magiker, präst och tjuv."]],
    lankar: [],
  },
  { slug: "opensenpai", namn: "OpenSenpai", kort: "AI-chatt direkt i VS Code, med egen server.", typer: ["webb"], teknik: ["TypeScript", "ASP.NET Core", "SignalR", "Claude API"] },
  { slug: "harpan", namn: "Harpan", kort: "Patiensen, med en autospelare som letar upp nästa drag.", typer: ["windows", "spel"], teknik: ["C#", "WPF"] },
  { slug: "yatzy", namn: "Yatzy", kort: "Yatzy mot andra över nätet, med lobby och chatt.", typer: ["windows", "spel"], teknik: ["C#", "WPF", "SignalR"], repo: "https://github.com/Badwolfpup/Yatzy" },
  { slug: "black-jack", namn: "Black Jack", kort: "Kasinobord med marker, split, försäkring och ljud.", typer: ["windows", "spel"], teknik: ["C#", "Windows Forms"], repo: "https://github.com/Badwolfpup/Black-Jack" },
  { slug: "schack", namn: "Schack", kort: "Schackbräde som kontrollerar dragen och varnar för schack.", typer: ["windows", "spel"], teknik: ["C#", "WPF"], repo: "https://github.com/Badwolfpup/Chess" },
  { slug: "patiens", namn: "Patiens", kort: "Patiens i webbläsaren, utan ramverk.", typer: ["webb", "spel"], teknik: ["JavaScript", "HTML", "CSS"], repo: "https://github.com/Badwolfpup/Patiens" },
];
