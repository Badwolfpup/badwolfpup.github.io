/*
  ALL PROJECTS LIVE HERE. A new project = a new block in the list.

  slug      the address: project.html?p=slug
  typer     which filters it appears under (see TYPER below)
  stor      true = large card on the start page
  omslag    { bild } or { logga: true } for LogCraft's drawn cover
  farg      card background, text = colour of the text on top of it
  youtube   the video id, the part after "v=" in the address (optional)
  film      { fil, affisch } for a video file of our own (optional)
  bilder    [file, caption] (optional)
  lankar    [text, address]
*/
const TYPER = [
  ["web", "Web"],
  ["mobile", "Mobile"],
  ["windows", "Windows"],
  ["games", "Games"],
];

const PROJEKT = [
  {
    slug: "cul-coding",
    namn: "CUL coding",
    kort: "An interactive course site that teaches web development from zero.",
    typer: ["web"], stor: true, status: "Live",
    farg: "#17130d", text: "#ffd9a0",
    omslag: { bild: "kurs-home-lit.webp", alt: "The course site's start page with three of the sites you build" },
    om: [
      "CUL coding is for adults who have never written a line of code. You build six real sites, one at a time: first with HTML and CSS, then with the JavaScript that brings them to life.",
      "Lessons are read step by step next to a live figure. Exercises are typed in a real code editor in the browser and checked right away. After the basics there are tracks in React, TypeScript, backend and Git.",
    ],
    fakta: [["15", "courses in HTML, CSS and JavaScript"], ["90", "workshops and exercises"], ["30", "projects to build on your own"], ["2", "languages, Swedish and English"]],
    teknik: ["React 19", "TypeScript", "Vite", "Tailwind", "Monaco Editor", "Three.js", "Vitest", "Cloudflare"],
    film: { fil: "kurs-film.mp4", affisch: "kurs-film.webp" },
    bilder: [
      ["kurs-lesson-3.webp", "A lesson: the text on the left, the figure responds in the middle."],
      ["kurs-ws-34.webp", "A workshop in the editor, with the result in phone size beside it."],
      ["web-react.webp", "The React track, where the same kind of sites are built from components."],
      ["web-backend.webp", "The backend track, from a first server to logging in."],
    ],
    lankar: [["Open culcoding.com", "https://www.culcoding.com"]],
  },
  {
    slug: "space-hunt",
    namn: "Space Hunt",
    kort: "A space shooter for Android where somebody is stealing the stars.",
    typer: ["mobile", "games"], stor: true, status: "In development",
    farg: "#11173d", text: "#cfd9ff",
    omslag: { bild: "spel-serie-empty_ships.webp", alt: "Comic panel from the game: empty ships coming out of a black hole" },
    om: [
      "In the spring of 2391, a star goes out. By the autumn there is a hole in the sky, as large as a hand. Falk, the youngest pilot on the space station Aurora, takes the old ship in hangar nine to find out who is turning them off.",
      "Every flight is a run of its own: wave after wave of enemies, a new card to choose after each wave and a guardian at the end of every area. Between flights you expand the station, train pilots and put together your deck. The story is told as a comic.",
      "Ships, bosses and places are rendered in Blender by scripts, so a change can be run again for the whole game.",
    ],
    fakta: [["6", "galaxies with a handwritten story"], ["50", "stages in the first galaxy alone"], ["17,000", "lines of Kotlin"]],
    teknik: ["Kotlin", "Jetpack Compose", "Blender", "Python", "GitHub Actions"],
    bilder: [
      ["spel-serie-missing_stars.webp", "The hole in the sky, from the intro."],
      ["spel-serie-hangar.webp", "Hangar nine and the ship nobody is allowed to touch."],
      ["spel-serie-lighthouse.webp", "The lighthouse."],
      ["spel-serie-city.webp", "The city after dark."],
    ],
    rad: { rubrik: "Some of the characters", filer: [["spel-cast-falk.webp", "Falk"], ["spel-cast-vega.webp", "Captain Vega"], ["spel-cast-echo.webp", "Echo"], ["spel-cast-pip.webp", "Pip"], ["spel-cast-okto.webp", "Okto"], ["spel-cast-nix.webp", "Nix"]] },
    lankar: [],
  },
  {
    slug: "logcraft",
    namn: "LogCraft",
    kort: "Shows World of Warcraft raiders what killed them and which gear to go for.",
    typer: ["windows"], stor: true, status: "Free download",
    farg: "#1f646e", text: "#fbe6bd",
    omslag: { logga: true },
    om: [
      "After a failed boss attempt you want to know why. LogCraft reads the game's combat log on your own computer and shows the first deaths side by side, what each player had left to use and a replay of what happened.",
      "It also runs simulations with SimulationCraft. It compares the gear in your bags, works out which bosses are most worth killing and tries out different talents.",
      "The app updates itself. It also fetches the latest SimulationCraft from a separate repository, where a new version is tested and published every night.",
    ],
    teknik: ["Windows", "SimulationCraft", "GitHub Releases"],
    bilder: [],
    lankar: [["Download and read more on GitHub", "https://github.com/Badwolfpup/LogCraft"], ["The nightly SimulationCraft builds", "https://github.com/Badwolfpup/simc-nightly"]],
  },
  {
    slug: "course-admin",
    namn: "Course admin",
    kort: "The system that the staff of a programming course work in.",
    typer: ["web"], stor: true, status: "In daily use",
    farg: "#e9e1d0", text: "#1d4852",
    omslag: { bild: "admin-deltagare.webp", alt: "The participants page with a card for each person" },
    om: [
      "Teachers and coaches need to know who is on site, who has been away for long, where everyone sits and who is borrowing which computer. Here it is all in one place.",
      "Anyone who has been away too long is moved to the top with a red border. Remote periods and breaks are taken into account, so nobody is flagged without reason. Coaches only see their own participants, and only as initials.",
      "The project has two parts: the interface in React and its own server in ASP.NET Core, with a database and login by one-time code.",
    ],
    teknik: ["React 19", "TypeScript", "TanStack Query", "Tailwind", "ASP.NET Core 10", "Entity Framework", "SQL Server"],
    bilder: [
      ["admin-narvaro.webp", "Attendance for the day, with the times each person came and left."],
      ["admin-sal.webp", "The classroom, with seating for every half day."],
      ["admin-datorer.webp", "The computers and how booked they are."],
    ],
    not: "The system is in Swedish. Everyone in the pictures is made up.",
    lankar: [],
  },
  {
    slug: "receptbanken",
    namn: "Receptbanken",
    kort: "Recipes with every calorie worked out, a weekly plan and a shopping list on your phone.",
    typer: ["web", "mobile"], stor: true, status: "Demo available",
    farg: "#dcebdd", text: "#1f4a37",
    omslag: { bild: "rec.webp", alt: "Receptbanken's start page with tonight's dinner" },
    om: [
      "Receptbanken, Swedish for “the recipe bank”, works out nutrition gram by gram, with figures from the Swedish Food Agency and from the labels in the shop. Change a product or an amount and everything is recalculated at once.",
      "The week is planned on the computer, and the shopping list comes along to the shop in an Android app. Everything is stored on your own computer, with no account and no cloud. New recipes are added by an AI assistant that gets its instructions from the project.",
    ],
    teknik: ["React", "TypeScript", "Vite", "Node.js", "Capacitor", "Android"],
    bilder: [
      ["rec2.webp", "The week, with calories for every evening."],
      ["rec3.webp", "A recipe with its portion worked out."],
    ],
    not: "The app and the demo are in Swedish.",
    lankar: [["Try the demo", "https://badwolfpup.github.io/receptbanken/"], ["The code on GitHub", "https://github.com/Badwolfpup/receptbanken"]],
  },
  {
    slug: "into-the-depths",
    namn: "Into the Depths",
    kort: "A turn-based role-playing game in a labyrinth that is new every time.",
    typer: ["windows", "games"], stor: true, status: "In development",
    farg: "#2a1d10", text: "#f2cf94",
    omslag: { bild: "depths-krypta.webp", alt: "First-person view down a dark stone corridor", pixlar: true },
    om: [
      "Four heroes descend into a labyrinth that the game generates anew for every level. You see it all in first person, in the spirit of the dungeon crawlers of the nineties.",
      "It is also a way to learn how to build a modern Windows app properly, with game rules, saved data and interface kept apart, and with tests. The game is currently being rebuilt from the ground up.",
    ],
    teknik: ["C#", ".NET 10", "WPF", "SQLite", "Entity Framework", "xUnit", "Blender"],
    bilder: [["depths-hjaltar.webp", "Warrior, mage, priest and rogue."]],
    lankar: [],
  },
  { slug: "opensenpai", namn: "OpenSenpai", kort: "AI chat inside VS Code, with its own server.", typer: ["web"], teknik: ["TypeScript", "ASP.NET Core", "SignalR", "Claude API"] },
  { slug: "harpan", namn: "Harpan", kort: "Klondike solitaire, with an autoplayer that finds the next move.", typer: ["windows", "games"], teknik: ["C#", "WPF"] },
  { slug: "yatzy", namn: "Yatzy", kort: "Yatzy against others online, with a lobby and chat.", typer: ["windows", "games"], teknik: ["C#", "WPF", "SignalR"], repo: "https://github.com/Badwolfpup/Yatzy" },
  { slug: "black-jack", namn: "Black Jack", kort: "A casino table with chips, splits, insurance and sound.", typer: ["windows", "games"], teknik: ["C#", "Windows Forms"], repo: "https://github.com/Badwolfpup/Black-Jack" },
  { slug: "chess", namn: "Chess", kort: "A chessboard that validates moves and warns of check.", typer: ["windows", "games"], teknik: ["C#", "WPF"], repo: "https://github.com/Badwolfpup/Chess" },
  { slug: "patiens", namn: "Patiens", kort: "Solitaire in the browser, without a framework.", typer: ["web", "games"], teknik: ["JavaScript", "HTML", "CSS"], repo: "https://github.com/Badwolfpup/Patiens" },
];
