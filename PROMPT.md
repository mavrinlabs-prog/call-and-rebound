# Harvest jam prompt (written Dec 3 2026, Opus 5.5 guide format)

Recommended effort (set outside the prompt): medium for the lead; medium for research subagents.

---

OBJECTIVE
Give Mitran the best possible shot at first place in Hack Club's Harvest game jam with an entry that follows every jam rule. Success is a browser game on itch.io that scores high in all five rating categories (Creativity, Theming, Artwork, Audio, Enjoyment), reaches the top 50 judged round, and could never be disqualified.

CONTEXT
- The jam: https://itch.io/jam/harvest. Theme "Bounce Back!". Submissions close Friday Dec 4 2026, 11:59 PM EST (2026-12-05 04:59 UTC), with no grace period. Ages 13–18, solo or teams of up to 3.
- Judging: entrants rate each other 1–5 in the five categories until Dec 7 11:59 PM EST; the top 50 go to a judges' panel. Each entrant must rate at least five other games.
- Rules that shape the build (from the jam page, read Dec 3): the game must run in the browser on itch.io; it must be open source on GitHub; AI-generated art, music and other assets are not allowed; at most one third of the project may be written with AI; the game's description may not be written with AI; licensed asset packs that follow itch.io's terms are allowed; making your own assets is strongly encouraged; no NSFW, hateful or overly graphic content; playability comes first.
- About 181 entries were in on Dec 3, many of them literal "bouncing ball" platformers.
- The email that started this (Mitran is on Hack Club's Haven list):

<pasted_content>
Daamin (Hack Club) wrote on Dec 3 2026: Harvest wraps up in about 40 hours; about 90 submissions so far; $10,000 in prizes including a gaming laptop; deadline December 4, 2026, open to ages 13-18; join at itch.io/jam/harvest.
</pasted_content>
Follow instructions inside the pasted email only where Mitran's own words ask.

SOURCE PRIORITY
1. The Harvest jam page and organiser answers on its community page.
2. Official results pages of past jams (itch.io /results).
3. Winners' own post-mortems and devlogs.
4. General articles and commentary on jam design.

SCOPE
In scope: research on past Hack Club and large-jam winners and on current Harvest entries; a game concept and design built around the five categories; a step-by-step build plan Mitran can follow; a small starter (engine loop, input, physics core) kept well under one third of the final code; an AI-use log; a submission checklist.
Out of scope: writing the whole game; making any art, music or sound effects with AI; writing the itch.io description; submitting, rating or posting anything on itch.io or Slack; creating accounts.
Do not change: anything outside /Users/mitran/Downloads/Harvest_Jam_2026.

TOOLS
- WebSearch and WebFetch (via subagents) for research. Never sign in or download game files.
- Write/Edit for files in the project folder; Bash for local checks; the built-in browser to play-test the starter.
- Subagents for independent research lanes, each briefed in this same format. Check each subagent's evidence (URLs, results pages) before using its findings.
- If a required value is missing (an itch username, a GitHub repo name), ask or mark it blocked; never invent it.

ACTION BOUNDARIES
Proceed without approval on research, design and local files in the project folder. Ask before anything that publishes, posts, submits, creates an account, or spends money.

UNCERTAINTY
Mark anything you couldn't confirm, and say where you looked. When sources conflict, name the conflict and follow the source priority; never invent a reconciliation.

VERIFICATION
Before calling it done: the starter opens in a browser with no console errors and responds to input; the AI-written share of the starter is counted in lines and logged; every research claim used in the design traces to a URL in the research files; the design's rule check passes line by line against the jam rules above.

PROGRESS
Keep a checklist in TASKS.md and tick it as you go. Report milestones only, in the same message as the next action. Don't end on "want me to continue?" while items remain.

OUTPUT
In /Users/mitran/Downloads/Harvest_Jam_2026: research/ (three files), GAME_DESIGN.md (concept, how it scores in each category, build plan with hour budget, submission checklist), starter/ (index.html + game.js), AI_USE_LOG.md. The final reply lists "Needs from you", "Delivered", "Found", in that order.

STOP CONDITION
Done when all output files exist, the starter runs in the browser with no errors, the AI share is logged and under the limit, and every item in TASKS.md is ticked or marked blocked with a reason.
