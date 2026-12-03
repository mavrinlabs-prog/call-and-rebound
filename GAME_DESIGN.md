# Call & Rebound: design and build plan for Harvest

Deadline: **Friday Dec 4 2026, 11:59 PM EST**, with no grace period. The jam page says "Wednesday", but Dec 4 is a Friday and the page's countdown ends Friday night. Target: submit by **9:30 PM Friday**.

## Why this game (from the research files)

- Of 178 current entries, about 45 are bounce platformers and 10 are "your corpse/ghost helps you" games. A third are pixel art. Those lanes are crowded, and the strongest entries already sit in them (`research/current_entries_landscape.md`).
- No entry is a real rhythm game. None uses photographed real objects as art, and none records real bouncing objects for its sound. That is open ground for Creativity, Artwork and Audio at once.
- Winners make the theme the action the player repeats every few seconds, and the best ones use two readings of it (`research/hackclub_past_winners.md`, DeathLeap, Corpse Climber, Canary). This game uses three: the ball physically bounces, the sound bounces back as an echo, and the player comes back from mistakes.
- Raters decide in the first 30 seconds, want 2–5 minute runs and a one-key restart, and lose the Audio score if sound doesn't start on the first click (`research/jam_winning_patterns.md`, part 3).
- At Ember, Hack Club's judges left the peer-vote favourite (Slurping of the Caves, 1st with voters) out of their winners and put Drillin' (10th with voters, a deeper upgrade-and-boss game) first in the Overall winners row. The peer ranks are confirmed on itch.io/jam/ember/results; that the judges ranked Drillin' first is inferred from the row order, because the page gives no labels. Instant fun gets you into the top 50; depth wins with the judges. This game's five levels each add one new twist, which gives it that depth.
- A rival to know about: Blounce (a 1-bit well-climbing bounce game) says on its page that it won 1st at Haven, and it is entered in Harvest. You won't beat it by making a better bounce platformer, only by being a different kind of game.
- Taken lane to avoid: "Echo's Great Feast" already does bat echolocation, and "Fall Higher" already does "fall further, bounce higher". Mirror Mirror copies poses, not sound.

## The game in one sentence

A real object bounces a short rhythm (the **call**), and you bounce it back on the same beats (the **rebound**). Your ball's bounce height shows how close you were, and missing drains the colour and volume from the world until you bounce back.

## Core loop (every ~4 seconds)

1. **Call bar:** the caller's object bounces a pattern. You hear it and see it.
2. **Rebound bar:** you press Space on the same beats. Each press makes your ball bounce: a tall bounce for Perfect (±50 ms), a small one for Good (±110 ms), and a thud with a squashed ball for a Miss.
3. **Comeback meter, replacing lives:** misses drain it, and the screen desaturates and the music gets quieter. After a miss, the next call glows gold. Nail that **comeback phrase** and the meter refills by more the emptier it was. This is the "bounce back" rule in a mechanic, not in a story.
4. At zero: one key (R) restarts the current level instantly.

## Five levels, about 6 minutes in total, each adding one new idea

| # | Object (photo + recording) | New idea | Length |
|---|---|---|---|
| 1 | Ping-pong ball | Straight echo, quarter notes. The tutorial is the level itself: the first call is one bounce, with the handwritten label "hear it, bounce it back". | ~60 s |
| 2 | Basketball | Eighth notes and offbeats, with a deep heavy sound | ~70 s |
| 3 | Rubber superball | **Mirror rebound:** bounce the call back in reverse order | ~70 s |
| 4 | Both balls | Two keys: F/← for the basketball, J/→ for the ping-pong ball. The call mixes both. | ~80 s |
| 5 | All objects, lights out | The screen goes dark and you play by ear. Every correct answer adds one layer of the backing song until the full track plays at the end. | ~90 s |

After level 5, unlock "Endless" (random calls that get faster) for raters and judges who want more. Unlock every level from the menu so stuck raters still see level 5.

## How it scores in each category

- **Creativity:** the only rhythm game in the jam, with a craft-table look made of real objects and paper. The mirror level and the lights-out level surprise players halfway through.
- **Theming:** you literally bounce a ball, the sound bounces back, and the comeback meter makes you bounce back from failure. All three happen every few seconds.
- **Artwork:** photographs of real balls on coloured paper, paper cut-out backgrounds and handwritten labels. Code animates them with squash and stretch, with drained colour on misses and full colour on a comeback. Nobody else used this style.
- **Audio:** every sound effect is your own phone recording of a real object, and the music is a loop you compose. Sound is the mechanic, which is how the big-jam Audio winners did it.
- **Enjoyment:** one key, instant feedback, short levels, R to restart, and easier than you think. Include a calibration screen so it feels fair on any laptop.

## First 30 seconds (script it exactly)

0 s: the itch page shows a "click to play" overlay. That click starts the audio. 1 s: the title is a photo of your hand holding the ball, with "Space to start". 3 s: Level 1 starts with no menu. The caller bounces once, and the label reads "hear it, bounce it back (Space)". 5 s: you press and the ball bounces high, with "PERFECT" and a burst of paper confetti. 10–30 s: the calls grow from one bounce to four.

## Art and audio: how to make them yourself, with no AI (rule)

- **Sounds (about 45 minutes):** record on your phone in a quiet room with Voice Memos: a ping-pong ball on a table, a basketball on the floor, a superball, a hand clap, and a "thud" (a ball dropped on a pillow). Trim each to under 0.4 s in Audacity (free) and export as .wav or .mp3. Five takes of each makes it sound natural; the code can pick one at random.
- **Music (about 45 minutes):** make one 8-bar loop at **100 BPM** in BeepBox (beepbox.co, free, you place the notes yourself) or Chrome Music Lab Song Maker. Export it as .wav. For level 5, export 3 stems (drums, bass, melody) so they can be layered in.
- **Art (about 45 minutes):** photograph each ball from above on bright coloured paper, in daylight. Cut paper shapes for the floor and the caller's platform and photograph those too. Write the labels by hand with a thick marker and photograph them. Crop them square; a white paper background is fine and is part of the look. Don't use AI background removal or any AI image tool.
- **Allowed fallback** if you run out of time: Kenney.nl CC0 packs (credit them on the page). Your own recordings will score better.

## Who writes what (at most 1/3 of the code may be written with AI)

- **Written by Claude:** `starter/game.js`, the timing core (audio clock, beat scheduler, input judging against the audio clock, calibration offset, a placeholder ball draw, one test pattern). The line count is in `AI_USE_LOG.md`.
- **Written by you (at least 2/3 of the code):** level data and loading for all 5 levels, the comeback meter and colour drain, the mirror and two-key rules, lights-out mode with layered music, the title, calibration, level-select and end screens, loading and drawing your photos with squash and stretch, particles and screen shake, the restart key, the Endless mode, and the itch page.
- Count the lines at the end: `wc -l` of your files against the starter. If your part is under twice the starter's size, you're over the limit, so write more of the game yourself rather than asking AI for more.
- Ask AI to **explain** things or review a bug, and write the fix yourself. Log any AI-written lines in `AI_USE_LOG.md`.

## Build plan (hour budget)

| When (EST) | Do | Done when |
|---|---|---|
| Thu 3:00–3:45 PM | Play the starter. Make a public GitHub repo with an MIT licence and push the starter. Make an itch.io project as a **draft**: HTML kind, "Embed in page", 960×600, with a fullscreen button. | Repo URL exists; draft page loads the starter |
| Thu 3:45–5:15 PM | Record the sounds, photograph the objects, write the labels | Files in `assets/` |
| Thu 5:15–6:00 PM | Make the BeepBox loop | `music.wav` exists |
| Thu 6:30–10:30 PM | Code: swap in your sounds and photos, the level data format, levels 1–2, the comeback meter, R to restart | Levels 1–2 are fully playable |
| Thu 10:30 PM | **Sleep.** A tired Friday costs more than it saves. | |
| Fri after school to 6:30 PM | Levels 3–5, the title, calibration and end screens, level select | All 5 levels can be beaten |
| Fri 6:30–7:15 PM | Have someone who has never seen it play while you watch **without helping**. Write down where they get stuck. | A list of fixes |
| Fri 7:15–8:30 PM | Fix that list, add juice (confetti, shake, colour drain), and make it easier | |
| Fri 8:30–9:15 PM | itch page: cover (630×500), 3 screenshots and a GIF, the controls listed, and **your own description** (no AI). Zip with `index.html` at the top level. Test in Chrome and Safari. | Plays on the live page with sound |
| **Fri 9:30 PM** | **Submit to the jam.** Leave 2.5 h of buffer. | Shows in the entries list |
| Sat Dec 5 – Mon Dec 7 | Rate 20 or more games (at least 5 are required). Games with fewer ratings than the median get their score scaled down, and people who rate get visited back. | |

**Cut order if you're behind:** first Endless, then level 4, then the layered music in level 5 (use the full loop). Never cut the comeback meter, calibration or restart.

## Rule check (Harvest page, read Dec 3)

| Rule | How this plan meets it |
|---|---|
| Runs in the browser on itch.io | Plain HTML5 canvas + JS with no engine, so it loads in under a second |
| Open source on GitHub | A public repo with an MIT licence, linked on the itch page |
| No AI-generated art, music or assets | All are your own photos, recordings, BeepBox loop and handwriting |
| At most 1/3 written with AI | The starter is the only AI code; it's counted and logged, and you write at least 2/3 |
| Description not written with AI | You write it yourself; this file gives facts, not wording |
| Ages 13–18, solo or a team of up to 3 | Solo (or add up to 2 friends; each must be 18 or under) |
| No NSFW, hateful or graphic content | None |
| Playability first | Calibration, an easy curve, instant restart, all levels unlocked |

## Submission checklist

- [ ] It plays on the live itch page in Chrome and Safari, with sound after one click
- [ ] Controls are shown in the game and on the page
- [ ] A cover image, 3 screenshots and a short GIF
- [ ] The description is in your own words, with a credits line and the AI-use note
- [ ] The GitHub link is on the page; the README has the AI-use note and how to run it
- [ ] Submitted to the Harvest jam (not just published) by 9:30 PM Friday
- [ ] Rate 20 or more other games by Dec 7, 11:59 PM EST
