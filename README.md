# Call & Rebound

A rhythm game for Hack Club's [Harvest](https://itch.io/jam/harvest) jam (theme: "Bounce Back!"). A real object bounces a short rhythm, and you bounce it back on the same beats.

## Play

Open `starter/index.html` through any local web server, for example run `python3 -m http.server` in this folder and go to http://localhost:8000/starter/. Click once to start the sound, then press Space on the beats. `[` and `]` adjust the timing offset.

## What's here

- `starter/`: the timing core the game is built on.
- `GAME_DESIGN.md`: concept, levels and build plan.
- `research/`: notes on past jam winners and current entries.
- `AI_USE_LOG.md`: which parts were written with AI, with line counts.

## AI use

Harvest allows at most one third of a project to be written with AI and bans AI-generated art, music and sound. The research, the design notes and `starter/` (194 lines) were written with Claude. Every line is counted in `AI_USE_LOG.md`, and the rest of the game's code, art and sound is made by hand. The starter's beeps are placeholders that get replaced with recorded sounds.

## License

MIT, see `LICENSE`.
