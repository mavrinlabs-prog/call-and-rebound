# What wins a rated browser game jam: patterns for Harvest ("Bounce Back!")

Researched Dec 3 2026 for Hack Club's Harvest jam (theme "Bounce Back!", closes Dec 4 2026, 11:59 PM EST). Harvest raters score 1 to 5 on Creativity, Theming, Artwork, Audio and Enjoyment. Harvest rules to keep in mind throughout: the game must run in the browser on itch.io, AI-made art and audio are banned, at most a third of the code may be AI-written, the description must be written by a person, and licensed asset packs are allowed.

All text below is in my own words. Every example is there to show a design *reason*. None of it is a game to copy.

**How to read the tags**

- **[DATA]** means a published results page shows it (ranks and scores on itch.io).
- **[CLAIM]** means a developer, organiser or commenter says it. It may be true, but no results page proves it.
- **[INFERRED]** means my own reading of the data or titles, not stated by any source.
- **[UNCONFIRMED]** means I looked and could not verify it.

---

## 0. What the results data itself shows (read this first)

These patterns come from the results pages, not from opinions.

1. **The #1 overall game is usually #1 for fun, and often mediocre on Theme.** [DATA]
   - Ludum Dare 40: *Samurai Shaver* placed 1st Overall, 1st Fun and 1st Audio, but 377th on Theme. Source: https://ddrkirby.com/articles/post-mortems/samurai-shaver/post-mortem.html
   - Brackeys Game Jam 2026.1 (1,421 entries, theme "Strange Places"): *Rulehouse* placed 1st Overall, 1st Enjoyment and 1st Gameplay, but 174th on Theme. Source: https://itch.io/jam/brackeys-15/results
   - GameDev.tv Jam 2025 (998 entries): *Mushy* placed 1st Overall, 1st Fun and 1st Mechanics, but 63rd on Theme. The 2nd-place game, *Linked Fate*, was 103rd on Theme. Source: https://itch.io/jam/gamedevtv-jam-2025/results
   - **What this means for Harvest** [INFERRED]: Harvest has no separate "Overall" vote. If first place is the average of the five scores, Theming counts for a full fifth, so you cannot treat it the way those winners could. Harvest's exact ranking method is **[UNCONFIRMED]**: I could not find the Harvest rules page through search. Ask the organisers how first place is computed.

2. **Category winners overlap.** [DATA] In GMTK 2025 (9,513 entries, with Creativity, Enjoyment, Narrative, Artwork and Audio voted separately), the same games show up in several top-10 lists. Source pages: https://itch.io/jam/gmtk-2025/results/creativity, /enjoyment, /artwork and /audio.
   - *RHYTHMETRIC* was #2 in Audio and tied #5 in Enjoyment.
   - *Mycelium Mayhem* was #1 in Creativity, #7 in Enjoyment and #8 in Audio.
   - *BOOTLOOP* was #7 in Artwork and #8 in Enjoyment.
   - *SHINSEI PROJECT: COLLAPSE* was #1 in Audio and tied #10 in Artwork.
   - [INFERRED] A game that feels like one confident whole lifts every score. The panda postmortem below says the same thing as a [CLAIM].

3. **Top audio scores go to games where the music is the mechanic.** [DATA, partly INFERRED]
   - *Samurai Shaver*, a rhythm game, was #1 in Audio at LD40.
   - *RHYTHMETRIC*, a rhythm shooter, was #2 in Audio at GMTK 2025.
   - *Cataclysmic Construction*, tagged Rhythm with voice acting, was #1 in Audio at Brackeys 2026.1 (https://skryblink.itch.io/cataclysmic-construction).
   - The GMTK 2025 Audio top 10 also includes *LOOPEDAL*, *RECORDECA*, *Beat Demon*, *Earworm* and *The Beat Strikes Back*. Those titles suggest music-driven play, but I judged that from the titles only, not by reading their pages [INFERRED].

4. **The number of ratings changes your score.** [CLAIM by itch.io admins, seen in forum search snippets; I did not open the admin post itself]
   - On itch.io, an entry with fewer ratings than the jam's median is scaled down. The factor is roughly the square root of (your ratings ÷ median).
   - An entry at or above the median keeps its raw score.
   - Thread: https://itch.io/jam/brackeys-12/topic/4145386/how-are-games-given-ranking

5. **Top scores sit near 4.5–4.7 out of 5.** [DATA]
   - GMTK 2023 #1 *I overscoped.* scored 4.608 (https://itch.io/jam/gmtk-2023/results).
   - GMTK 2024 #1, the panda game, scored 4.689 (https://itch.io/jam/gmtk-2024/results).
   - GMTK 2021 #1 *Word Factori* scored 4.572 (https://itch.io/jam/gmtk-2021/results).
   - [INFERRED] To win, nearly every rater has to give 5s. One clear annoyance, such as a bug, unclear controls or a slow restart, costs more than one extra feature gains.

6. **Big jams can be won with download-only games. Harvest cannot.** [DATA]
   - Download-only games ranked high in big jams: *Bricker Breaks Free* (GMTK 2023 #2), *Pinball Pioneer* (GMTK 2023 #7), *Mycelium Mayhem* and *RHYTHMETRIC*.
   - Harvest requires a browser build, so the web-build pitfalls in Part 3 matter more for you than for them.

---

## 1. Each category: the concrete things top entries do

### Creativity

1. **Turn a familiar genre around so the twist creates new decisions.**
   - *Bricker Breaks Free* (GMTK 2023, #2 overall) is Breakout played as the bricks. Shooting costs you bricks, so every attack shrinks your own body. https://angry-armadillo-games.itch.io/bricker-breaks-free
   - Mark Brown's GMTK 2023 roundup says the best reversals created real choices, not just a novelty. https://gmtk.substack.com/p/the-best-games-from-gmtk-game-jam [CLAIM]
2. **Make one small change to a game everyone already knows.**
   - In *Goop Snake* (GMTK 2025, top of Mark's Favourites), the snake moves aside instead of colliding with itself, so it can form loops.
   - The author says this took only a few extra lines of code. https://itch.io/devlog/1012779/goop-snake-postmortem.amp [CLAIM for the code size, DATA for the placement]
   - [INFERRED] Raters already know the base rules, so the twist lands in seconds.
3. **Let the player build or arrange the thing they then use.**
   - The panda game (GMTK 2024, #1 overall) has the player build the platforms the panda rolls on. https://colisan.itch.io/that-time-i-got-reincarnated-as-a-panda-a-h-t-c-c-b-r-a-o-b-t-s-p
   - *Mycelium Mayhem* (GMTK 2025, Creativity #1) has you drag abilities into a cycle that then fires on its own. https://ayayun.itch.io/myceliummayhem
4. **Break the frame (go meta).**
   - In *I overscoped.* (GMTK 2023, #1 overall), you help a developer finish his own over-ambitious jam game. https://nitramiuz.itch.io/i-overscoped
   - In *Our Dearest Player* (#5), you act as a jam judge.
   - In *Pause to Play*, the pause menu becomes the level. Source for both: the GMTK roundup above.
5. **Join two genres that rarely meet.**
   - *Mycelium Mayhem* combines a survivor-style action game with deck-building.
   - *RHYTHMETRIC* combines a rhythm game with a twin-stick shooter.
   - *Rulehouse* (Brackeys 2026.1, #1 overall, Innovation #7) is chess where every level changes the rules. https://dalichrome.itch.io/house-rules
6. **Let the player's body or state reshape how they move.**
   - Mark singles out games where the character's size or shape changes, because that changes play naturally. *Bricker Breaks Free* is his example. [CLAIM]

### Theming

(Part 2 goes deeper on this.)

1. **Put the theme in the main verb, not in the backdrop.** In each example below, you could not remove the theme without removing the game.
   - *Goop Snake* makes loops with the snake's own body.
   - *Mycelium Mayhem* plays a loop of abilities.
   - *Pinball Pioneer* (GMTK 2023, #7) puts you inside the pinball machine. Your job is to stop the ball from dropping in the holes, which reverses the usual goal. https://alexeckardt.itch.io/pinball-pioneer
2. **Show the theme on screen in the first few seconds, and say it in the description as well.**
   - The panda postmortem recommends making the theme obvious in both the gameplay and the page text.
   - It also warns that a pun-only link to the theme may score lower. https://itch.io/devlog/789531/that-time-i-got-accidentally-first-in-a-gamejam-and-had-to-write-a-postmortem-about-game-quality-getting-rated-and-marketing.amp [CLAIM]
3. **Use the theme on more than one layer.**
   - *Draftula* (GMTK 2025, Enjoyment #1) fits "loop" in its story (the vampire returns every hundred years) and in its structure (repeated building cycles). https://joespacio.itch.io/draftula
   - *Mycelium Mayhem* fits "loop" in its ability cycle, its repeating waves and even its social links.
4. **Skip the first idea everyone else will have.**
   - The Defold "Big list of game jam advice" (Ian Campbell) says to brainstorm on paper and drop the most common readings, because quirky ideas stand out in crowded jams. https://defold.com/2022/07/22/Big-list-of-game-jam-advice/ [CLAIM]
   - Mark's roundup lists the readings most GMTK 2023 entrants chose: play as the enemy or minion, flip a popular genre, play as an animal or NPC. [DATA-ish: he played the top 100]
5. **Make the theme a goal the player chases.**
   - *Pinball Pioneer*'s win condition is the theme itself.
   - *Ritual* (GMTK 2025, Artwork #1) makes the nightly repeat of charting the sky the goal. https://deadrockgames.itch.io/ritual

### Artwork

1. **Pick a small, consistent palette over detailed art.**
   - *I overscoped.* uses black-and-white pixel art. The only colour is on items the player makes, so colour itself tells you what matters. [CLAIM from commenters on the page]
   - The Defold advice puts consistency and a shared palette above high-end art. [CLAIM]
2. **Make things easy to read before making them realistic.**
   - The panda game made the pandas oversized and the coins small so the screen reads at a glance. [CLAIM, panda postmortem]
3. **Choose one clear art direction and keep it everywhere, including the menu, the fonts and the itch page.**
   - *Ritual* (Artwork #1, score 4.933) has a dedicated illustrator. It pairs painterly backgrounds with flat graphic shapes, and commenters praised its typography too.
   - Kenney suggests styling the itch page colours and fonts to match the game. https://kenney.nl/learn/improving-the-presentation-of-jam-games [CLAIM]
4. **Use animation and effects that react to the player ("juice"), and only where they fit the game's world.**
   - The well-known talk *Juice It or Lose It* (Martin Jonasson and Petri Purho, GDC Europe 2012) adds particles, screen shake, sound and squash to a **Breakout clone, a bouncing-ball game**. https://gdcvault.com/play/1016789/Juice-It-or-Lose
   - *The Art of Screenshake* (Jan Willem Nijman, Vlambeer) makes the same case for a shooter. https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games
   - The counterweight is *Don't Juice It or Lose It* (Folmer Kelly, GDC Europe 2014). It argues that effects which don't fit the world, such as dust where there is no dust or wobbly tweens on hard surfaces, hurt immersion. https://gdcvault.com/play/1020861/Don-t-Juice-It-or
   - A practical warning: commenters on *Draftula* asked for a way to turn off its screen shake.
5. **Finish the framing screens: title, results and end.**
   - *Samurai Shaver* finished its core early and spent the last day on a results screen, title and menu screens, level names and hit effects. https://ddrkirby.com/articles/post-mortems/samurai-shaver/post-mortem.html [CLAIM]
6. **Licensed packs are fine, but only if they all match.** Kenney packs are a common source (https://kenney.nl). Don't mix styles from different packs. [CLAIM, Defold and Kenney advice]

### Audio

1. **Tie the gameplay to the music.**
   - *Samurai Shaver* (LD40, Audio 1st at 4.817) locks every action to the beat. Its author also wrote most of the soundtrack in one evening.
   - *RHYTHMETRIC* re-syncs its music every loop and makes sprites pulse with the sound. https://whitehawk9571.itch.io/rhythmetric
2. **Give every action a sound, and vary the sounds that repeat.**
   - The Defold advice suggests making frequent sounds like footsteps quieter, with slight random changes to pitch and volume so they don't grate. [CLAIM]
   - [INFERRED] In a bounce game the impact sound plays hundreds of times, so this matters a lot.
3. **Even out the volume of everything.**
   - Kenney suggests checking your levels against another game or a video so nothing is too loud or too quiet. [CLAIM]
4. **Add a voice or a sense of character.**
   - *I overscoped.* (GMTK 2023 #1) is fully voiced, with subtitles.
   - *Cataclysmic Construction* (Brackeys 2026.1, Audio #1) has voice acting.
   - Harvest note: only human voices are allowed, because the AI-audio ban covers AI voices.
5. **Make sound effects respond to what is happening.**
   - The *Knocking Over It* postmortem (GMTK 2024) calls its adaptive sound effects the highlight of the project, built in about three hours. https://itch.io/devlog/789621/a-very-successful-experiment-gmtk-jam-2024-postmortem.amp [CLAIM]
   - [INFERRED] For example, make a bounce sound higher or louder the harder the impact.
6. **Schedule time for audio and don't leave it to the last hour. Licensed music is allowed.**
   - *Samurai Shaver*'s author set aside dedicated music time.
   - *Bricker Breaks Free* (GMTK 2023 #2) used a licensed track and library sound effects.
   - Harvest note: check that any pack you use was made by people, not AI.

### Enjoyment

1. **Keep the scope small and spend about half the jam on fixes and polish.**
   - The panda developer says about 50% of the jam went to bugfixing and polish. [CLAIM]
   - *Goop Snake* cut enemies, conveyors, portals and recursive blocks. [CLAIM]
   - The Rulehouse team says they limited scope before the theme was even announced (from the search summary of their blog; I could not open the full post). [CLAIM]
2. **Make every loss feel like the player's own fault, and make the game forgiving at the edges.**
   - In the panda game, losses come from the player being greedy. Hitting an obstacle only nudges you, and building under the panda saves it. [CLAIM]
3. **Start gently, speed up, and keep a run to about 2 minutes.**
   - That is the panda game's target for an average player. [CLAIM]
   - Commenters on *I overscoped.* wanted it longer. [INFERRED] Being too short is a much smaller sin than being too long.
4. **Playtest early. You will always think your game is easier than it is.**
   - *Goop Snake*'s testers got stuck on levels the author thought were trivial.
   - *Knocking Over It* regretted testing late.
   - The Defold advice says that if a game is hard for its maker, it will be impossible for casual players. [CLAIM]
5. **Show a clear goal and give a payoff at the end.**
   - *Knocking Over It* says leaving out a victory screen made the game feel flat. [CLAIM]
6. **Give a reason to play again: score, escalating waves, or a choice of build.**
   - The panda game has a leaderboard, *Mycelium Mayhem* has endless waves, and *Draftula* has building runs.
   - The panda developer regrets asking for a player name right after an instant death, which filled the board with junk names. [CLAIM]

---

## 2. Theme: how winners turned a theme into a mechanic

### Worked examples (theme, then the mechanic)

| Jam (theme) | Game | Placement | How the theme became a rule of play |
|---|---|---|---|
| GMTK 2024 ("Built to Scale") | Panda game by Colisan | #1 overall, 4.689 [DATA] | The player builds the platforms that a rolling panda uses. The theme is the player's main action. |
| GMTK 2023 ("Roles Reversed") | *I overscoped.* | #1 overall [DATA] | The player does the developer's job and finishes his game. The reversal is the premise and the puzzles. |
| GMTK 2023 ("Roles Reversed") | *Bricker Breaks Free* | #2 overall [DATA] | Breakout from the bricks' side. Your health and your ammo are the same bricks. |
| GMTK 2023 ("Roles Reversed") | *Pinball Pioneer* | #7 overall [DATA] | You run the pinball table and must keep the ball *out* of the holes. |
| GMTK 2023 ("Roles Reversed") | *Ragdolf* (Mark's pick) | Featured [CLAIM] | The golf ball launches the golfer, which turns golf into a platformer. |
| GMTK 2025 ("Loop") | *Goop Snake* | Top of Mark's Favourites [DATA] | The snake can loop around itself, and loops solve the puzzles. |
| GMTK 2025 ("Loop") | *Mycelium Mayhem* | Creativity #1 [DATA] | Your attacks are an editable loop that fires on its own. |
| GMTK 2025 ("Loop") | *Draftula* | Enjoyment #1 [DATA] | Each century repeats, and you build a taller castle to break the cycle. |
| Trijam #262 ("wall bounce", 3-hour jam, 90 entries) | *Like a brick* | #1 overall, Theme 5.0 from 6 ratings [DATA, tiny sample] | A dash that rebounds off walls if you hold a key. The rebound is the movement system. https://somnauta.itch.io/like-a-brick |

Pattern [INFERRED from the table]: in each case, removing the theme would delete the core verb. None of these winners used the theme only for setting, story or a sprite.

### Past themes close to "bounce back"

- **Trijam #262, theme "wall bounce."** Results: https://itch.io/jam/trijam-262/results. [DATA]
  - The top 10 are mostly literal ball or bounce games, with titles like *Ball Buster*, *Out of Bounds*, *Orin Bounce*, *REBOUND!*, *Infinite Bouncer*, *Bounce the ball!* and *Bouncy The Ball*.
  - The winner put bouncing into a movement verb (dash-rebounding).
  - The winner's author says the controls were the most common complaint, because you had to hold one key while pressing another mid-air. That is a warning for any bounce-movement design. [CLAIM]
  - This jam was tiny (5 to 25 ratings per game), so its scores are noisy.
- **Recovery-themed entries.** Search turned up *I Will Recover* (#1 Use of Theme, #4 overall, 12 ratings) and *Starting Again* (a recovery story; #3 Creativity, #40 overall). Neither page told me which jam it was or what the jam's theme was. [UNCONFIRMED]
- **A "Bouncing Back" jam** exists on itch (https://itch.io/games-like/4362576/bouncing-back.amp), but I could not confirm its theme text or results. [UNCONFIRMED]
- I found **no GMTK, Ludum Dare, Brackeys, Mini Jam or GDTV jam** with a bounce, rebound, comeback or resilience theme. [UNCONFIRMED: none surfaced in searches]

### The obvious readings most Harvest entrants will pick [INFERRED]

1. A bouncing-ball platformer, or "you are a ball."
2. A Breakout or Pong variant.
3. A ricochet shooter where bullets bounce off walls.
4. Trampoline or pogo jumping for height.
5. Die and come back stronger, as in a roguelite with permanent upgrades.
6. A comeback *story*, such as an injured athlete or a failed farmer, with ordinary gameplay. This is theme as story only.
7. Parry or reflect projectiles back at enemies.
8. A boomerang or a returning weapon.

Trijam #262's entry list matches readings 1 to 4 almost one-to-one. [DATA for that jam]

### Less obvious readings, each a *mechanic* (starting points, not finished designs) [INFERRED]

1. **You are the surface, not the ball.** You place, tilt or stretch the surfaces that something else bounces off, such as a falling seed or a lost creature. The reverse-control idea worked for *Pinball Pioneer*; this applies it to bouncing.
2. **The further you fall, the higher you rebound.** Every fall stores energy, so failure becomes the fuel for recovery. This is the bounce and the resilience meaning in one rule, and it is easy to show in the first 10 seconds.
3. **Damage is your movement.** Getting hit knocks you back, and that knockback is the only way you move. The lower your health, the stronger each launch, so a near-loss becomes a comeback.
4. **Everything you send out comes back.** Each throw, shot or word returns later from the other side, so your past actions become tomorrow's hazards or tools. This is a "bounce back" of consequences.
5. **See by echo.** The world is dark, and you only see where your sound or pulse bounces back. Each clap reveals the map briefly, but noise also draws threats.
6. **Rebound as in basketball.** You don't take the shot; you collect what misses and return it. Every miss becomes your chance.
7. **Things bounced back to sender.** Letters, packages or seeds come back "undeliverable," and you re-route them through a changing map. This works as a sorting puzzle with humour.
8. **A world that recovers.** Disasters knock the field or the ecosystem down, and the pieces that bounce off become your rebuilding material. This also fits the jam's "Harvest" name.
9. **The game recovers from its own crash.** The game "breaks" (glitches, missing sprites, broken physics), and you bounce it back level by level. This is the meta route that won GMTK 2023, but it needs strong writing.
10. **Elastic time.** Time stretches like a rubber band while you hold a button, then snaps back past where you started.

[CLAIM, panda postmortem] Puns alone, such as a nightclub "bouncer" story, tend to score lower on theme than a mechanical link. Use a pun only on top of a mechanic.

---

## 3. Rater-experience checklist

Context: Ian Campbell (Defold) estimates players give each jam game about 3–10 minutes [CLAIM]. Your brief assumes under 5. Plan for **the first 30 seconds deciding the scores**, and for many raters never reaching your best level.

**First 10 seconds**
- [ ] The game loads into the title screen or straight into play quickly. Godot 4.3+ shows a boot splash while it loads [CLAIM, Godot]. Keep the build small; Godot's article mentions a roughly 40 MB uncompressed engine file. https://godotengine.org/article/progress-report-web-export-in-4-3/
- [ ] One click or key starts play. Browsers block audio until the player clicks or presses a key, so use that first click to start the sound and resume the audio context [CLAIM, MDN: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay]. Otherwise your music is silent and your Audio score drops.
- [ ] The theme mechanic happens in the first room. No logos, no long intro, and skippable story. Kenney advises showing gameplay from the very first second [CLAIM].
- [ ] Teach by doing in a safe space. Write labels into the level background, and let the player try the move with no danger [CLAIM, Defold].

**Controls**
- [ ] Show the controls on screen, in the game *and* on the page. Kenney says to put instructions in the game too [CLAIM].
- [ ] Use few keys, with no awkward chords. The Trijam #262 winner's top complaint was a hold-plus-press combo [CLAIM].
- [ ] Use standard layouts: WASD or arrows, Space, and mouse. Test on a laptop trackpad.
- [ ] Don't use keys the browser steals, such as Ctrl+W, Tab or F-keys, and make sure the canvas gets keyboard focus after one click [INFERRED; I did not find a source on this].

**Length and difficulty**
- [ ] Make a full run or the core content take about 2–5 minutes, with optional depth after that. The panda game aimed at about 2-minute runs [CLAIM], and a jammer comment says ratings favour short games [CLAIM, search snippet].
- [ ] Make the difficulty easier than you think it should be. Playtest with someone who has never seen the game, and watch without helping. *Goop Snake* and Defold both warn about this [CLAIM].
- [ ] If the game has levels, unlock them all or allow skipping, so stuck raters still see your best content [CLAIM, Defold].
- [ ] The game can be beaten, and you can show that it ends.

**Restart speed**
- [ ] Restart in one key press and under a second, with no menu trip. *Rulehouse* gives restart its own key (R) [DATA from its page].
- [ ] Don't block the restart with name entry or long death animations. The panda developer regrets doing this [CLAIM].

**Page presentation** (Kenney: https://kenney.nl/learn/improving-the-presentation-of-jam-games, plus the pixelook guide: https://pixelook.itch.io/death-is-only-the-beginning/devlog/390820/how-to-better-itchio-page-for-your-game-jam-submission)
- [ ] The cover image shows real gameplay, is bright, and uses a font that suits the game. An animated GIF cover is allowed under 3 MB [CLAIM]. Never use the jam's name as the title.
- [ ] Add 3–5 varied gameplay screenshots, with no menus and no repeats.
- [ ] Add a short GIF of the core bounce mechanic near the top of the description.
- [ ] The description, written by you (Harvest requires it), covers: one line saying what you do, the controls, the theme link in one sentence, known bugs, and credits with licences for every asset pack and sound. Say if you made it solo, which the panda postmortem says earns goodwill [CLAIM].
- [ ] Set the itch embed size to the game canvas plus a small margin. For example, a 900×600 canvas gets a 916×616 viewport [CLAIM, pixelook]. Turn on the fullscreen button, and colour the page to match the game.
- [ ] If the game needs patience, say so up front [CLAIM, panda postmortem].

**Fullscreen and browser pitfalls that kill scores**
- [ ] **Godot 4:** export single-threaded (4.3+) so the build doesn't need the SharedArrayBuffer setting. itch.io's SharedArrayBuffer option fails in Safari and Firefox for Android, and threaded audio can crackle on low-end laptops [CLAIM, Godot article]. Forum users also report that itch's random-submission viewer breaks SharedArrayBuffer builds [CLAIM].
- [ ] **Safari and macOS:** test there. *Draftula* players reported crashes and load failures in Safari [DATA from comments].
- [ ] **Heavy WebGL:** *RHYTHMETRIC* dropped its web build over performance [CLAIM], and *Rulehouse*'s browser version lagged for some players [CLAIM]. Keep effects light, and test on a weak laptop.
- [ ] **Fullscreen:** the game must scale to any aspect ratio without cropping the UI. Test both inside the embed and in fullscreen. *Ritual* tells players to press F11 [DATA from its page]. A fullscreen toggle inside the game is safer [INFERRED].
- [ ] **Tab switching:** pause and keep music in sync when the tab loses focus. *Cataclysmic Construction*'s web build lost music sync after tab switches [CLAIM].
- [ ] **Debug leftovers:** remove debug keys. *Bricker Breaks Free* shipped one that skipped its intro [CLAIM].
- [ ] **Final play-through:** play the uploaded build all the way through, in a private window, after the last change [CLAIM, Kenney].

---

## 4. Why strong games still rank low

1. **Too few ratings.** Scores below the jam median are scaled down [CLAIM, itch admins].
   - One GMTK 2021 team blamed a slow first day (about 17 ratings) on not promoting the game in the jam Discord. https://itch.io/devlog/267669/one-step-forward-gmtk-jam-2021-postmortem.amp [CLAIM]
   - Fix: submit early, and rate and comment on many other games during voting, because raters return the favour. Defold warns that rate-for-rate deals bring rushed plays, and that begging for ratings can lower them [CLAIM].
2. **Too hard, or unclear why you lost.**
   - Commenters tie low enjoyment scores to frustration and confusion [CLAIM, search snippets].
   - *RHYTHMETRIC*'s main criticism was difficulty and too little time to decide [DATA from comments].
3. **Unintuitive at first contact.**
   - A GMTK 2023 entrant said the most common feedback was that the game felt unintuitive. https://itch.io/devlog/562328/gmtk-2023-post-mortem.amp [CLAIM]
   - *I overscoped.* was also called confusing at first by some players, even though it won [DATA from comments].
4. **The web build doesn't run, runs slowly, or plays no sound.** See the Part 3 pitfalls. A rater who can't play either skips the game or gives it a low score.
5. **Too much scope, too little polish.** This was the most repeated lesson in every postmortem I read: the panda game, *Goop Snake*, *Samurai Shaver*, *Knocking Over It* and Defold.
6. **No ending or payoff.** *Knocking Over It* lacked a victory screen, and *Ritual* players were unsure the game had ended [CLAIM / DATA from comments].
7. **The game doesn't match its audience.** The panda postmortem says mismatched raters drag scores down [CLAIM]. Example: a hard-core skill game rated by casual players.
8. **A one-sided game.** Great art with dull play, or great play with silent audio. Category winners overlap (Part 0, point 2), so a weak category tends to pull the others down [INFERRED].
9. **Luck and noise.** A few low or bad-faith votes can cost many places in a close field [CLAIM, panda postmortem]. You can't control this, so don't chase it.

---

## Uncertainty and where I looked

- **Harvest's own page and ranking method:** I did not find it. Searching for "Hack Club Harvest game jam Bounce Back" returned other Hack Club jams (Ember, Pixel Forge, Heart Lake) but not Harvest. I don't know whether first place is the average of the five scores or something else.
- **Rulehouse team's "how we won" blog:** I could not read it. Medium returned 403, the longform.social mirror failed DNS, and scribe.rip returned 404. Only the search summary was used: scope limited before the theme, a mid-jam playable deadline, and regular tester feedback.
- **GMTK 2022 results page:** returned 404. **GMTK 2020, 2021, 2023, 2024 and 2025** results pages were read directly.
- **Ludum Dare:** I used only the *Samurai Shaver* LD40 postmortem for per-category data. I did not open ldjam.com results pages, and I found no published analysis of how LD categories correlate with each other.
- **Mini Jam:** I found no results with a bounce-type theme and did not study Mini Jam winners.
- **GMTK 2025 Audio list:** five of its top-10 titles were judged as music-mechanic games from their titles only, without opening their pages.
- **itch.io rating adjustment:** the formula comes from search snippets quoting itch admins in forum threads, not from an official docs page.
- **Mark Brown's views:** they come from his GMTK 2023 Substack roundup only. I found no general "what I look for" piece by him.
- **Game pages:** ratings shown on itch game pages (for example 3.6 from 5 ratings) are post-jam visitor ratings, not jam scores. Where I give jam placements, they come from the jam results pages.
- **Excluded:** *Slashboy* (Trijam #262, #4 overall) lists AI-generated graphics, which Harvest bans, so I used nothing from it.

## Sources (all opened unless marked)

- GMTK results: https://itch.io/jam/gmtk-2020/results, https://itch.io/jam/gmtk-2021/results, https://itch.io/jam/gmtk-2023/results, https://itch.io/jam/gmtk-2024/results, https://itch.io/jam/gmtk-2025/results (plus its /creativity, /enjoyment, /artwork and /audio pages)
- Brackeys 2026.1 results: https://itch.io/jam/brackeys-15/results
- GDTV 2025 results: https://itch.io/jam/gamedevtv-jam-2025/results
- Trijam #262 results: https://itch.io/jam/trijam-262/results
- Panda postmortem (GMTK 2024 #1): https://itch.io/devlog/789531/that-time-i-got-accidentally-first-in-a-gamejam-and-had-to-write-a-postmortem-about-game-quality-getting-rated-and-marketing.amp
- Samurai Shaver postmortem (LD40 #1): https://ddrkirby.com/articles/post-mortems/samurai-shaver/post-mortem.html
- Goop Snake postmortem: https://itch.io/devlog/1012779/goop-snake-postmortem.amp
- Knocking Over It postmortem: https://itch.io/devlog/789621/a-very-successful-experiment-gmtk-jam-2024-postmortem.amp
- Mark Brown, best of GMTK 2023: https://gmtk.substack.com/p/the-best-games-from-gmtk-game-jam
- Defold, Big list of game jam advice: https://defold.com/2022/07/22/Big-list-of-game-jam-advice/
- Kenney, presentation of jam games: https://kenney.nl/learn/improving-the-presentation-of-jam-games
- Pixelook, itch page for jam games: https://pixelook.itch.io/death-is-only-the-beginning/devlog/390820/how-to-better-itchio-page-for-your-game-jam-submission
- Godot web export report: https://godotengine.org/article/progress-report-web-export-in-4-3/
- MDN autoplay guide: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- GDC Vault talk pages: https://gdcvault.com/play/1016789/Juice-It-or-Lose and https://gdcvault.com/play/1020861/Don-t-Juice-It-or (session descriptions only; the videos were not watched)
- Game pages: Mycelium Mayhem, Draftula, Bricker Breaks Free, I overscoped., Pinball Pioneer, Ritual, RHYTHMETRIC, Rulehouse, Mushy, Cataclysmic Construction, Like a brick (URLs above)
- Seen in search snippets only (not opened): itch.io forum threads on the score adjustment and on short games being favoured; the GMTK 2021 and GMTK 2023 entrant postmortems cited in Part 4.
