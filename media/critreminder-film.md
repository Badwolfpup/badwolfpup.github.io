# Crit Reminder demo film

Crit Reminder is an add-on for World of Warcraft: a program that runs inside the game. In the game's hardest fights 20 people face one boss together for up to ten minutes, and each of them has to use the right ability at the right second. Crit Reminder tells every player when it is time, and helps the leader of the group make the plan that everyone follows.

The film shows version 0.9.0, first what a single player uses and then what the leader of the group uses. All names of players and the group are made up. There is no sound; in the game the reminders are also read out by a voice.

## critreminder-film.mp4 (59 s, 1280x720)

| Time | What is shown |
|---|---|
| 0:00 | A player's own abilities, sorted by what they are for: attack, big defense, smaller defense. Each one can have its own voice, countdown and warning. |
| 0:07 | The player picks a defensive ability and moves it earlier in the list, so that the add-on suggests it sooner. |
| 0:12 | A plan of the player's own: which ability to use at which second of the fight. We start it. |
| 0:15 | The same plan while playing. The next thing to do is counted down in the middle of the screen, and the small icons show what comes after it. |
| 0:27 | After a death, a window explains it: what killed the player, that there were four seconds to react, and which life-saving abilities were ready but never used. |
| 0:34 | Now the leader of the group. The 20 players and their roles are listed, and one click on Generate makes a plan for the whole group. |
| 0:38 | The finished draft: a row per player, with the abilities placed where the boss does the most damage. It is based on how 50 other groups beat the same boss. |
| 0:45 | The plan is saved under a name. |
| 0:48 | The saved plan can be changed in detail. Here one player's healing ability is selected, with its time and countdown. |
| 0:53 | The same plan for the next stage of the fight. |

## hero-critreminder.mp4 (12 s, 960x540)

Changing the order of the abilities, the reminders on screen, and the plan for the whole group being made with one click.

## Screenshots (1600x900)

| File | Caption |
|---|---|
| critreminder-1.webp | A player's abilities in the order they want to use them, with voice and countdown for each. |
| critreminder-2.webp | Reminders during play: what to do now, what to do next, and how many seconds are left. |
| critreminder-3.webp | Why did I die? What killed the player, and what they still had left to use. |
| critreminder-4.webp | A plan for the whole group, made with one click: who uses what, and when. |

## Built with

- Lua 5.1 and the game's own interface for add-ons, with no other libraries
- An own set of interface parts (buttons, windows, timelines), all drawn in code
- Python scripts that turn the game's data files and recorded fights from Warcraft Logs into the add-on's data
- Tests that run the whole add-on outside the game, against a simulated version of its interface
- Voice clips made with xAI text-to-speech
