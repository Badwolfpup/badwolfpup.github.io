# LogCraft demo film

LogCraft is a Windows app for players of World of Warcraft. Groups of 20 people try to beat a difficult boss together, often dozens of times in one evening. The game writes everything that happens to a log file. LogCraft reads that file and shows what went wrong, and it simulates which equipment would make a character stronger.

The film shows version 0.4.0. All names of players and the guild are made up. There is no sound.

## logcraft-film.mp4 (54 s, 1280x720)

| Time | What is shown |
|---|---|
| 0:00 | A list of recorded evenings. We pick one where the group tried the same boss 27 times without winning, and open it. |
| 0:05 | The last attempt. The first three players to die are shown side by side: what killed them, how their health moved, and which life-saving abilities they still had but never used. |
| 0:14 | One click replays the moment on a map: four seconds before the first death, with every player's position. |
| 0:21 | The same replay for the second death. |
| 0:27 | The whole evening on one page: what killed people most often, and every player in every attempt. In 20 of 21 deaths, the player still had something left that could have helped. |
| 0:34 | The enemy spells that have to be interrupted: 74 of 76 were stopped, and by whom. |
| 0:38 | One player's damage compared with recordings of others who beat the same boss: where time was lost and which abilities were used too late. |
| 0:44 | Simulations. The game lets you choose one reward a week. The app has simulated a fight with each of them and says which one to take. |
| 0:49 | Which bosses to go for next, ranked by how much their rewards would improve this character. |

## hero-logcraft.mp4 (12 s, 960x540)

From the first deaths side by side to the replay on the map.

## Screenshots (1600x900)

| File | Caption |
|---|---|
| logcraft-1.webp | The first three deaths of a failed attempt, and what each player still had left to use. |
| logcraft-2.webp | A replay on the map, starting four seconds before a death. |
| logcraft-3.webp | A whole evening at a glance: 27 attempts, 20 players, and what killed them. |
| logcraft-4.webp | Simulated results, ranking the bosses by how much their rewards would improve the character. |

## Built with

- C# and .NET 10, with WinUI 3 (Windows App SDK) and MVVM (CommunityToolkit.Mvvm)
- All logic in a library of its own without any UI, tested with xUnit
- SimulationCraft, an open source simulator, which the app downloads and runs
- Velopack for the installer and automatic updates
- Optional sharing of logs through a Cloudflare Worker with Workers KV and a Durable Object (not used in the film)
