/*
  ALL PROJECTS LIVE HERE. A new project = a new block in the list.

  slug      the address: project.html?p=slug
  typer     which filters it appears under (see TYPER below)
  stor      true = large card, built with AI. Without it = the list "Projects I coded myself"
  dold      true = hidden everywhere on the site (optional)
  knapp     [text, address] for the main button, such as a download (optional)
  fler      [[text, address]] more buttons beside knapp, when there is more than one file (optional)
  filer     { rubrik, text, windows: [text, address], android: [text, address] } downloads in a box at the top of the
            right column. One that the device can't use is shown grey and can't be pressed (optional)
  baraDator true = phones and tablets see a line about that instead of the buttons (optional)
  steg      { lista: [text], not } box with the steps to install, below the buttons (optional)
  knappAndroid  [text, address] shown instead of knapp on Android; the other one becomes a link (optional)
  hjalte    { fil, affisch } short clip without sound for the top of the start page (optional)
  spelfilm  [{ fil, affisch, namn, text }] upright recordings from a phone (optional)
  spel      true = the small game with the ship is shown on the page (optional)
  omslag    { bild } or { logga: true } for LogCraft's drawn cover
  farg      card background, text = colour of the text on top of it
  youtube   the video id, the part after "v=" in the address (optional)
  film      { fil, affisch, texter } for a video file of our own (optional). texter = [second, text] shown below it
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
    kort: "A course site that takes an adult beginner from a first line of HTML to React, TypeScript and a server of their own.",
    typer: ["web"], stor: true, status: "Live",
    farg: "#17130d", text: "#ffd9a0",
    omslag: { bild: "kurs-home-lit.webp", alt: "The first track's start page: three of its six sites, each with its courses listed below it" },
    om: [
      "CUL coding is for adults who have never written a line of code, and it goes on long after the basics. It has four tracks, one after the other: HTML, CSS and JavaScript, then React, then TypeScript, then backend. Beside them is a course in Git and GitHub. In every track you learn by building whole sites, a step at a time.",
      "The first track has fifteen courses and six sites. Each site starts as a drawing. A course in HTML and CSS builds it into a finished page, and the JavaScript courses that follow switch it on: a festival line-up written from data, a shop window that filters by category, a cart that remembers what you put in it. Around the sites there are 90 workshops and exercises, 30 projects that only say what to build, and short drills for one thing at a time.",
      "In React you build four sites from components, and 75 small courses teach one thing each, read when a step needs it. The TypeScript track writes the React sites again with types, in four courses. The five backend courses go from sending requests by hand to a server you write yourself, a database, login and security, and last Supabase. Git is practised in a terminal on the page, with nothing to install.",
      "A lesson is read one step at a time beside a figure that changes with the text. Then you type the code yourself, in a real editor in the browser, and every step is checked as you write. The checks read what your code does and accept each way the courses have taught to write it. If you get stuck there are hints, and the last one always gives the lines. A built-in wiki explains every term.",
      "Every text exists in Swedish and in English. I planned the courses and judged every part. Each chapter is also played through by an AI agent that sees only what a student sees, and about 900 test files hold the checks and the texts in place.",
    ],
    fakta: [["4", "tracks: HTML, CSS and JavaScript, React, TypeScript and backend"], ["15", "courses and six sites in the first track"], ["4", "React sites, with 75 small courses"], ["4", "TypeScript courses, with 25 small courses"], ["5", "backend courses, from a first request to Supabase"], ["8", "small courses in Git and GitHub"], ["2", "languages, Swedish and English"]],
    teknik: ["React 19", "TypeScript", "Vite", "Tailwind", "Monaco Editor", "Three.js", "SQLite (WebAssembly)", "Vitest", "Playwright", "Cloudflare Pages"],
    film: { fil: "kurs-film.mp4", affisch: "kurs-film.webp" },
    hjalte: { fil: "hero-kurs.mp4", affisch: "hero-kurs.webp" },
    bilder: [
      ["kurs-lesson-3.webp", "A lesson on the box model: the text a step at a time on the left, the figure in the middle, the terms to look up on the right."],
      ["kurs-ws-34.webp", "The last step of a workshop: the instruction, the code you have written, and the page at a phone's width beside it."],
      ["web-react.webp", "The React track: four sites, each built step by step from components."],
      ["web-backend.webp", "The backend track: five courses, each a site whose page talks to a server."],
    ],
    knapp: ["Open culcoding.com", "https://www.culcoding.com"],
    lankar: [],
  },
  {
    slug: "star-thief",
    namn: "Star Thief",
    kort: "An Android game in three parts, where somebody has taken the stars.",
    typer: ["mobile", "games"], stor: true, status: "Free download",
    farg: "#11173d", text: "#cfd9ff",
    knapp: ["Download for Android", "https://github.com/Badwolfpup/star-thief/releases/latest/download/star-thief.apk"],
    omslag: { bild: "spel-serie-empty_ships.webp", alt: "Comic panel from the game: empty ships coming out of a black hole" },
    hjalte: { fil: "hero-spel.mp4", affisch: "hero-spel.webp" },
    spelfilm: [
      { fil: "st-space.mp4", affisch: "st-space.webp", namn: "Space", text: "Fly through the waves, pick a card after each one and take on the boss." },
      { fil: "st-planets.mp4", affisch: "st-planets.webp", namn: "Planets", text: "Up to four pilots walk and fight side by side. You choose what they learn." },
      { fil: "st-dungeon.mp4", affisch: "st-dungeon.webp", namn: "The dungeon", text: "Explore in 3D and fight in turns, where every enemy shows its next move." },
    ],
    spel: true,
    om: [
      "In the spring of 2391, a star goes out. By the autumn there is a hole in the sky, as large as a hand. The space station Aurora has one pilot left: Falk, with nine hundred hours in the simulator and not a single one outside it. In hangar nine stands an old ship that nobody is allowed to touch. Falk takes it, and flies out to find who is taking the stars.",
      "It is three games that share one story. In space you fly through waves of enemies, build your ship from the cards you are offered and meet a new boss at the end of every stage. On the planets up to four pilots walk and fight by themselves, while you choose who goes, what they learn and when to use their strongest moves. The dungeon is in 3D and played in turns: you see what every enemy is about to do, and decide how your party answers.",
      "You need all three, since what you find in one part makes you stronger in the others. Two rules have shaped the whole game. No planet and no floor is put together at random: every planet plays by a rule of its own, and every floor of the dungeon has its own map. And you grow by what you gather, so the game never makes itself easier because you lost.",
      "Nearly everything you see and hear is made by scripts. Ships, bosses and planets are rendered in Blender, the story is a comic that gets its ink and dots in Python, and the music and sounds are synthesised. The dungeon runs on a small 3D engine of its own. To balance it all, simulated players go through the whole game and show where it gets too hard, too easy or too slow.",
    ],
    fakta: [["159", "stages in seven galaxies, each with its own boss"], ["15", "planets to land on"], ["35", "floors in the dungeon"], ["23", "pilots, among them a fox, a ghost and an octopus"]],
    teknik: ["Kotlin", "Jetpack Compose", "OpenGL ES", "Blender", "Python", "GitHub Actions"],
    bilder: [
      ["spel-serie-missing_stars.webp", "The hole in the sky, from the intro."],
      ["spel-serie-hangar.webp", "Hangar nine and the ship nobody is allowed to touch."],
      ["spel-serie-lighthouse.webp", "The lighthouse."],
      ["spel-serie-city.webp", "The city after dark."],
    ],
    rad: { rubrik: "Some of the characters", filer: [["spel-cast-falk.webp", "Falk"], ["spel-cast-vega.webp", "Captain Vega"], ["spel-cast-echo.webp", "Echo"], ["spel-cast-pip.webp", "Pip"], ["spel-cast-okto.webp", "Okto"], ["spel-cast-nix.webp", "Nix"]] },
    not: "Free, without ads, and it tells you by itself when there is a new version. Needs Android 8 or later. It isn't in Google Play, so Android asks whether your browser may install apps the first time.",
    lankar: [["How to install it", "https://github.com/Badwolfpup/star-thief#get-it"]],
  },
  {
    slug: "logcraft",
    namn: "LogCraft",
    kort: "Shows World of Warcraft players why they lost, and what would make them stronger.",
    typer: ["windows"], stor: true, status: "Free download",
    farg: "#1f646e", text: "#fbe6bd",
    knapp: ["Download for Windows", "https://github.com/Badwolfpup/LogCraft/releases/latest/download/LogCraft-win-Setup.exe"],
    baraDator: true,
    omslag: { logga: true },
    film: { fil: "logcraft-film.mp4", affisch: "logcraft-film.webp", texter: [[0, "The recorded evenings. This group of 20 tried the same boss 27 times without winning."], [5, "The last attempt: who died first, how their health moved and what they still had left to use."], [14, "One click replays the moment on a map, with every player's position."], [21, "The same replay for the second death."], [27, "The whole evening: every player in every attempt, and what killed people most often."], [34, "The spells that have to be interrupted: 74 of 76 were stopped, and by whom."], [38, "One player's damage beside logs from others who beat the same boss."], [44, "The game gives one reward a week to choose. The app has simulated them all and says which one to take."], [49, "Which bosses to go for next, by how much they would improve this character."]] },
    hjalte: { fil: "hero-logcraft.mp4", affisch: "hero-logcraft.webp" },
    om: [
      "In World of Warcraft, 20 people can spend a whole evening on the same boss and lose every time. The game writes down everything that happens, and the 27 attempts in the film come to three million lines of text. LogCraft reads them on your own computer and shows what went wrong.",
      "For each attempt you see the first deaths side by side: what killed each player, which life-saving abilities they had ready but never used, and a replay on a map or in your own video. The log doesn't say what was ready. The app works it out from each player's talents and what they had already used.",
      "You can also go through the whole evening: what killed people most often, who stopped which spell, and where you lost damage compared with others who beat the same boss. So far that comparison covers one boss. An evening can be shared with the group, live or afterwards, but nothing is shared unless you turn it on.",
      "The other half of the app is about what to improve. It simulates fights with SimulationCraft, an open source program, to compare talents and gear, and ranks the bosses by how much their rewards would help you. The strength of an item is always simulated, never guessed.",
      "The app updates itself, and SimulationCraft with it. A nightly job in a separate repository tests each new version of SimulationCraft before the app can download it.",
    ],
    teknik: ["C#", ".NET 10", "WinUI 3", "xUnit", "SimulationCraft", "Velopack", "Cloudflare Workers"],
    bilder: [
      ["logcraft-1.webp", "The first three deaths of a failed attempt, and what each player still had left to use."],
      ["logcraft-2.webp", "A replay on the map, starting four seconds before a death."],
      ["logcraft-3.webp", "A whole evening at a glance: 27 attempts, 20 players and what killed them."],
      ["logcraft-4.webp", "Simulated results, with the bosses ranked by how much they would improve the character."],
    ],
    not: "All players in the film and the pictures have made-up names. The app isn't signed, so Windows may warn you the first time. Choose More info, then Run anyway.",
    lankar: [["Read more on GitHub", "https://github.com/Badwolfpup/LogCraft"], ["The nightly SimulationCraft builds", "https://github.com/Badwolfpup/simc-nightly"]],
  },
  {
    slug: "crit-reminder",
    namn: "Crit Reminder",
    kort: "Tells World of Warcraft players what to press, and when.",
    typer: ["games"], stor: true, status: "Free download, coming soon to CurseForge",
    farg: "#3a1b57", text: "#ffe08a",
    knapp: ["Download the add-on", "https://github.com/Badwolfpup/CritReminder/releases/latest/download/CritReminder.zip"],
    fler: [["Download the sounds", "https://github.com/Badwolfpup/CritReminder/releases/download/sounds/CritReminder-sounds.zip"]],
    baraDator: true,
    steg: {
      lista: [
        "Close the game and open its folder for add-ons. It is usually <code>C:\\<wbr>Program Files (x86)\\<wbr>World of Warcraft\\<wbr>_retail_\\<wbr>Interface\\<wbr>AddOns</code>.",
        "Unpack <b>CritReminder.zip</b> into the <b>AddOns</b> folder.",
        "Then unpack <b>CritReminder-sounds.zip</b> into the same <b>AddOns</b> folder. Do not unpack it into the <b>CritReminder</b> folder: the sounds end up there by themselves.",
        "Start the game and write <code>/cr</code> in chat, or click the minimap button. The first time, a short tour shows you around.",
      ],
      not: "<b>Extract All</b> in Windows suggests a new folder named after the zip file. Choose the <b>AddOns</b> folder itself instead, both times.",
    },
    omslag: { bild: "critreminder-2.webp", alt: "Reminders in the game, with the seconds counted down" },
    film: { fil: "critreminder-film.mp4", affisch: "critreminder-film.webp", texter: [[0, "A player's own abilities, sorted by what they are for. Each one can have its own voice and countdown."], [7, "Moved earlier in the list, an ability is suggested sooner."], [12, "A plan of the player's own: which ability to use at which second of the fight."], [15, "The same plan while playing. The next thing to do is counted down, and the small icons show what comes after it."], [27, "After a death: what killed the player, and what was ready but never used."], [34, "Now the leader of the group. One click makes a plan for the whole group."], [38, "The draft, based on how 50 other groups beat the same boss. Each row is a player."], [45, "The plan is saved under a name."], [48, "Everything in it can be changed, down to the second."], [53, "The same plan for the next stage of the fight."]] },
    hjalte: { fil: "hero-critreminder.mp4", affisch: "hero-critreminder.webp" },
    om: [
      "In the hardest fights in World of Warcraft, 20 people face one boss together for up to ten minutes, and each of them has to use the right ability at the right second. Crit Reminder is an add-on that runs inside the game and tells every player when it is their turn, with text on the screen and a recorded voice.",
      "Players are told when their strongest attacks are ready again, and can plan a whole fight of their own, second by second.",
      "The leader of the group makes one plan for everyone and sends it out before the fight, where each player is only shown what concerns them. When it is time for everyone to protect themselves, the add-on picks the first ability that is ready from the player's own list. For two bosses so far, one click makes a first draft, based on how other groups have beaten them.",
      "When somebody dies, a window shows what killed them, whether it could have been avoided and what they still had left to use.",
      "During a boss fight the game doesn't tell add-ons how long is left until an ability is ready, and doesn't let them send anything to each other. So Crit Reminder times the player's abilities itself and learns how long each one takes. If a healer dies, every player's copy can work out a new plan on its own, by the same rules.",
      "The buttons, windows and timelines are drawn in code, without any other libraries, and the tests run the whole add-on outside the game, against a simulated version of its interface. The code is open, under the MIT license.",
    ],
    teknik: ["Lua", "Python", "xAI text-to-speech"],
    bilder: [
      ["critreminder-1.webp", "A player's abilities in the order they want to use them, with voice and countdown for each."],
      ["critreminder-2.webp", "Reminders during play: what to do now, what to do next and how many seconds are left."],
      ["critreminder-3.webp", "After a death: what killed the player, and what they still had left to use."],
      ["critreminder-4.webp", "A plan for the whole group, made with one click: who uses what, and when."],
    ],
    not: "All players in the film and the pictures have made-up names. The add-on is still being tested, and some of the newest parts haven't been tried in a real raid yet.",
    lankar: [["The code on GitHub", "https://github.com/Badwolfpup/CritReminder"]],
  },
  {
    slug: "gamba",
    namn: "Gamba",
    kort: "For people who play Stryktipset and Europatipset in Sweden: works out the odds and builds the coupons.",
    typer: ["windows", "mobile"], stor: true, status: "Free download",
    farg: "#10402a", text: "#d9f7b8",
    knapp: ["Download for Windows", "https://github.com/Badwolfpup/gamba/releases/latest/download/Gamba-win-Setup.exe"],
    knappAndroid: ["Download for Android", "https://github.com/Badwolfpup/gamba/releases/latest/download/Gamba.apk"],
    omslag: { bild: "gamba-1.webp", alt: "An open round: the systems on the left, and the chosen system's 13 matches with their signs on the right" },
    film: { fil: "gamba-film.mp4", affisch: "gamba-film.webp", texter: [[0, "A round has 13 matches: home win, draw or away win. The app has built seven systems for it, one per row."], [7.4, "One of them: 495 combinations. Each match shows which outcomes are covered, what everyone else has picked and what the model thinks."], [14, "What the system promises. Matches of one colour belong together, with a rule such as one or two of three right."], [18.5, "A system of your own starts with the matches you are sure about."], [25.5, "The app fills in the rest, within 300 combinations. Its own choices are paler than yours."], [34.2, "While the matches are played: the current outcome is outlined, and a red cell is a match the system has lost."], [42.9, "Afterwards: how close every system came, round by round, and what it cost."], [49.4, "The same rounds on the phone, where systems can be built too. It syncs with the computer over the home network."]] },
    hjalte: { fil: "hero-gamba.mp4", affisch: "hero-gamba.webp" },
    om: [
      "Gamba is made for two games, Stryktipset and Europatipset, and works with no others. They are football pools run by Svenska Spel, Sweden's state-owned betting company. So the app is in Swedish, and it is mainly of use to people who play in Sweden.",
      "In both games you guess the outcome of 13 matches. There are 1,594,323 possible rows, and everyone who gets all 13 right shares the same prize. So a good row is not only likely. It should also be one that few others have picked.",
      "The app works out how likely a row is and what it would pay. A statistical model learns how strong every team is in attack and defence from the results in 17 leagues, and gives each match its chances. The payout is estimated from how the public has picked and how much money is expected in the pool.",
      "From that it builds seven systems for each round, from 128 to about a thousand rows. It searches through many thousands of combinations for the one with the best chance of 13 right that still pays enough. You can also build a system of your own, set the matches you are sure about and let the app fill in the rest.",
      "During the matches it shows what each system still has left. Afterwards it fetches the result and keeps the statistics, so you can see how close the systems really come. It is a way to explore probability, not a way to earn money: 65 öre of every krona goes back to the players.",
      "It began as a web page with a server in Python and a database. Now it is one code base in TypeScript that runs as a Windows program and as an Android app, with no server at all. Even the phone trains the model itself. The new calculations were checked against the old ones, and no chance differed by more than 0.05 percentage points.",
      "The computer and the phone are paired with a QR code and send their changes to each other encrypted, over the home network, with no account. The program updates itself, and the phone app says when there is a new version.",
    ],
    fakta: [["17", "leagues that the model learns from"], ["7", "systems built for every round"], ["13", "matches in a round, which makes 1.6 million possible rows"], ["1", "code base for Windows and Android"], ["0", "servers and accounts"]],
    teknik: ["TypeScript", "React 19", "Electron", "Capacitor", "Android", "Vite", "Velopack"],
    bilder: [
      ["gamba-1.webp", "An open round. The systems are on the left, and the chosen one's matches and signs on the right."],
      ["gamba-2.webp", "The editor for a system of your own, with three groups of matches and their rules."],
      ["gamba-3.webp", "A round being played: two systems side by side, with the scores as they stand."],
      ["gamba-4.webp", "On the phone: the round, one system and the editor."],
    ],
    not: "The rounds in the film and the pictures are made up. The app is in Swedish, only covers Svenska Spel's Stryktipset and Europatipset, and never places a bet. Results come from football-data.co.uk and the rounds from Svenska Spel; the project has no connection to either. The Windows program isn't signed, so Windows may warn you the first time. Choose More info, then Run anyway. The Android app isn't in Google Play, so Android asks whether your browser may install apps.",
    lankar: [["The code on GitHub", "https://github.com/Badwolfpup/gamba"]],
  },
  {
    slug: "course-admin",
    namn: "Course admin",
    kort: "Shows the staff of a programming course who is here, who has been away too long and where there is a free seat.",
    typer: ["web"], stor: true, status: "In daily use",
    farg: "#e9e1d0", text: "#1d4852",
    omslag: { bild: "admin-deltagare.webp", alt: "The participants page with a card for each person" },
    film: { fil: "admin-film.mp4", affisch: "admin-film.webp", texter: [[0, "Everyone on the course, and who is in the room right now. Whoever has been away for long comes first."], [4.7, "One person's weeks: the light bar is when they were expected, the dark bar when they were here."], [11.3, "The days this person is scheduled, morning and afternoon."], [14.6, "Somebody arrives. The teacher picks the time in the day's list, and it is saved at once."], [20, "Those who study from home have a list of their own, and are never marked as absent."], [24.9, "The whole week in one table."], [29, "Statistics for any period: how many come, on which days and for how long."], [32, "How full the two classrooms are, for every half day."], [34.4, "A participant without a seat gets a free table on Monday afternoons."], [39.6, "The computers, and how many can still be lent out."], [42.4, "The same participant borrows computer 5, one afternoon at a time."], [49.8, "Now a coach has logged in. Coaches only see their own participants, and only as initials."], [52.5, "They can't change anything, but they see which teacher to contact and the last four weeks."], [58.9, "And a dark mode."]] },
    hjalte: { fil: "hero-admin.mp4", affisch: "hero-admin.webp" },
    om: [
      "On this course everyone has a schedule of their own. Some come every day, others only in the mornings, a few study from home and some are taking a break. That makes simple questions hard to answer: who should be here now, who hasn't been here for a while, and is there a free seat on Thursday? Here the answers are in one place.",
      "When somebody arrives, the teacher picks the time in the day's list. Everything else is worked out from that: the card that says who is in the room, the table of the week and the statistics for any period.",
      "Anyone who has been away too long is moved to the top with a red border. A fixed number of days would be unfair to those who only come once a week, so the app counts the scheduled days they have missed. Six in a row is too long, and so is more than two weeks away with at least two of them missed. Cancelled days, remote periods and breaks don't count.",
      "The classrooms are drawn from above, and the staff furnish them on the page by placing and turning the tables. Every table has one seat for the morning and one for the afternoon, and the list only offers people who still need a seat. Computers are lent out in the same way, by the half day, or given to one person.",
      "Coaches log in to a view of their own. They see their own participants and can't change anything. The server cuts the names down to initials before it sends the list to a coach.",
      "The project has two parts: the interface in React, and its own server in ASP.NET Core with a database and login by one-time code. Both have automated tests, and those for the server also check what each role is allowed to see and do.",
    ],
    fakta: [["8", "half days a week, each with its own schedule, seats and computers"], ["6", "scheduled days missed in a row before somebody is flagged"], ["514", "automated tests, 287 for the interface and 227 for the server"]],
    teknik: ["React 19", "TypeScript", "TanStack Query", "Tailwind", "ASP.NET Core 10", "Entity Framework", "SQL Server", "Vitest", "xUnit"],
    bilder: [
      ["admin-person.webp", "One person's week: when they were expected, when they were here, and the days they are scheduled."],
      ["admin-narvaro.webp", "Attendance for the day, with the times each person came and left."],
      ["admin-sal.webp", "A classroom from above, with a seat for the morning and one for the afternoon at every table."],
      ["admin-coach.webp", "The coach's view: only their own participants, and only as initials."],
    ],
    not: "The system is in Swedish. Everyone in the film and the pictures is made up.",
    lankar: [],
  },
  {
    slug: "receptbanken",
    namn: "Recipe Bank",
    kort: "Take a photo of a recipe, and your own AI turns it into yours, with every calorie worked out.",
    typer: ["windows", "mobile"], stor: true, status: "Free, open source",
    farg: "#dcebdd", text: "#1f4a37",
    knapp: ["See it on GitHub", "https://github.com/Badwolfpup/receptbanken"],
    filer: {
      rubrik: "Without AI", text: "The same app, finished and ready to install. You add the recipes by hand.",
      windows: ["Download for Windows", "https://github.com/Badwolfpup/receptbanken/releases/latest/download/Receptbanken-win-Setup.exe"],
      android: ["Download for Android", "https://github.com/Badwolfpup/receptbanken/releases/latest/download/Receptbanken.apk"],
    },
    omslag: { bild: "receptbanken-start.webp", alt: "Recipe Bank's start page: tonight's dinner with its calories, and the rest of the week below" },
    hjalte: { fil: "receptbanken-hjalte.mp4", affisch: "receptbanken-hjalte.webp" },
    film: { fil: "receptbanken.mp4", affisch: "receptbanken-film.webp", texter: [[0, "A recipe card, photographed."], [2.3, "You give the picture to your AI. A link or some text works too."], [7.2, "It reads the card, finds the ingredients among the groceries and writes the steps. The waiting is cut out here."], [9.6, "Done in 23 seconds, for 5 US cents. It took single cream instead of double, and lets you decide."], [12.9, "You pick a photo."], [15.6, "The finished recipe. The AI chose the ingredients, and the app worked out the calories."], [24.4, "Now a wish: lighter, and there is rice at home but no potatoes."], [31.8, "Only what would change is shown. 620 kcal becomes 538, and nothing is saved until you say so."], [39.5, "Cooking, one step at a time. The step for the potatoes is now one for the rice."], [46.7, "The week, and a shopping list that adds up five dinners."], [55.2, "All of it is on the phone too, in large type and with timers."], [63.0, "Tick off what you have at home. The rest is sorted by aisle in the shop."]] },
    om: [
      "Most recipes are not quite what you want. They are for six people, or too heavy, or need something you don't have at home. Recipe Bank lets an AI sort that out. You give it a recipe, and it comes back as one of your own.",
      "The recipe can be a photo of a handwritten card, a page in a cookbook, a link or some text. The AI reads it, finds every ingredient among the groceries and writes the steps. Later you can ask for a change, such as lighter, another meat or rice instead of potatoes. You see only what would be different, and nothing is saved until you say so.",
      "The AI never counts anything. It chooses, and the app does the arithmetic, gram by gram, with figures from national food tables and the labels on packets. It also checks the answer, and sends it back to the AI if something doesn't add up. Language models are good at reading recipes and bad at adding up fifteen ingredients.",
      "The recipes then go into the week, and the week becomes a shopping list. Three dishes with onions give one line with onions, and chicken is counted in packs. The phone has all of it, and works without the computer: one step at a time while you cook, with timers, and the list in the shop.",
      "No AI is built in. You fetch the project and give it to the AI tool you already use, such as Claude Code or Codex. There are instructions in the project that are written for the AI. It picks a model, connects it with your own key and builds the program and the phone app. You pay the AI service for each question: about 5 to 20 US cents for a recipe when I tried it.",
      "Everything is stored on your own computer and phone, with no account and no cloud. The two sync over the home network, encrypted.",
      "It speaks six languages: English, Swedish, German, French, Spanish and Italian. Each one has its own country's food table, groceries, shop and measures, and knows that a British recipe says 300ml double cream where a Swedish one says 3 dl vispgrädde.",
    ],
    fakta: [["6", "languages, each with its own country's groceries"], ["23", "seconds from photo to finished recipe in the film"], ["5", "US cents was what that recipe cost to make"], ["0", "accounts and servers"]],
    teknik: ["TypeScript", "React 19", "Electron", "Capacitor", "Android", "Claude API", "Vite", "Velopack"],
    bilder: [
      ["receptbanken-recept.webp", "The recipe that came out of the photo."],
      ["receptbanken-forslag.webp", "A change: lighter, and with rice. The old ingredients are struck out."],
      ["receptbanken-vecka.webp", "The week, with calories for every evening."],
      ["receptbanken-telefon.webp", "On the phone: the week, a step with a timer, and the shopping list."],
    ],
    not: "The film shows the real app and real answers from Claude, and the waiting is cut out. The recipes are made for the film, and the food photos come from Pexels. The downloads here have no AI in them: that version is built from the project on GitHub. The Windows program isn't signed, so Windows may warn you the first time. Choose More info, then Run anyway. The Android app isn't in Google Play, so Android asks whether your browser may install apps. In Windows and on the phone the app goes by its Swedish name, Receptbanken.",
    lankar: [],
  },
  {
    slug: "into-the-depths",
    dold: true,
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

  // Coded by myself: no "stor", shown in the lower list
  { slug: "harpan", namn: "Harpan", kort: "Klondike solitaire, with an autoplayer that finds the next move.", typer: ["windows", "games"], teknik: ["C#", "WPF"], lankar: [["Code", "https://github.com/Badwolfpup/Harpan"]] },
  { slug: "yatzy", namn: "Yatzy", kort: "Yatzy against others online, with a lobby, chat and a server of its own.", typer: ["windows", "games"], teknik: ["C#", "WPF", "SignalR"], lankar: [["Code", "https://github.com/Badwolfpup/Yatzy"], ["Server", "https://github.com/Badwolfpup/YatzyServer"]] },
  { slug: "black-jack", namn: "Black Jack", kort: "A casino table with chips, splits, insurance and sound.", typer: ["windows", "games"], teknik: ["C#", "Windows Forms"], lankar: [["Code", "https://github.com/Badwolfpup/Black-Jack"]] },
  { slug: "chess", namn: "Chess", kort: "A chessboard that validates moves and warns of check.", typer: ["windows", "games"], teknik: ["C#", "WPF"], lankar: [["Code", "https://github.com/Badwolfpup/Chess"]] },

  // Hidden for now
  { slug: "opensenpai", dold: true, namn: "OpenSenpai", kort: "AI chat inside VS Code, with its own server.", typer: ["web"], teknik: ["TypeScript", "ASP.NET Core", "SignalR", "Claude API"], lankar: [] },
  { slug: "patiens", dold: true, namn: "Patiens", kort: "Solitaire in the browser, without a framework.", typer: ["web", "games"], teknik: ["JavaScript", "HTML", "CSS"], lankar: [["Code", "https://github.com/Badwolfpup/Patiens"]] },
];
