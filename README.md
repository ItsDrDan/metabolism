# Metabolic Marathon (CHEM 3B metabolism)

Study game for CHEM 3B Chapters 13–15 (carbohydrate metabolism, energy production, lipid and protein metabolism).
Live at https://itsdrdan.github.io/metabolism/

- `index.html`: the whole game (no build step). Loads the brand kit (`games/brand/itsdrdan.css`, `icons.js`, `embed.js`), `games/track.js`
  for anonymous stats (with named slips), and the Final Boss module from the textbook repo (`textbook/js/fbx.js`, `textbook/css/widget-base.css`,
  questions from `textbook/bank/metabolism.json`).
- Layout matches Sig Fig Sleuth: pick one or more of 5 groups (Pathways, ATP Accounting, Reactions & Coenzymes, Fuel Fates & Health, Rosa’s Case Files), then
  turn topic chips on or off. Exam Prep Check = 10 mixed questions and a study plan. Final Boss Questions = the shared exam bank.
- Art: see `ASSETS.md`. Until the WebP files exist, brand-kit badges and a drawn mitochondrion stand in.
- Read the structures (Reactions & Coenzymes): a structure close-up with the enzyme name removed, asking for the reaction type, the enzyme class, the coenzyme (its labels hidden as "?") or the enzyme. The hidden-label figures are built by `textbook/tools/struct_hide.js`.
- Rosa’s Case Files follow the textbook’s patient (Rosa’s Story, Parts 13–15 in Chapters 13–15) plus her medicines; topics `rosa13`, `rosa14`, `rosa15`, `rosarx`. This group appears only when the game is opened from the textbook: a LibreTexts referrer, a `?topic=rosa…` link or `?src=book` (remembered for the browser tab). On the study hub, Canvas or a direct visit it is hidden, and Every Mile asks for four groups.
- Links: `?topic=rxn,coenz` opens topics directly. Old links still work: `?mode=order|count|rxn|fates|enz|exam`. `?course=3B` is ignored (3B only).
- Conventions (Dr. Dan's Ch 22–24 slides): 2.5 ATP per NADH, 1.5 per FADH2, 10 per acetyl CoA, 32 per glucose, fatty acid activation costs 2 ATP,
  one less FADH2 per C=C. Students are not expected to memorize every intermediate, so pathway questions focus on start/end, location,
  reaction types and reading diagrams; full glycolysis and citric acid cycle orders are marked "Challenge".
- `tools/build_game.py` builds other CHEM 3B games from the **v1** engine, which is not in this repo (its first commit is already v2). The v1 engine is kept at `Study Games/metabolism/index.html`, which the script uses by default; pass `--engine <path>` to use another copy. It refuses this repo's v2 file with a clear message.

- Current version: **6.2** (2026-12-15).
- Changelog: 6.2 (2026-12-15) Desktop layout (1100 px and wider: laptops and desktops). The topic picker runs down the left and the play card sits beside it, so a question shows on the first screen (the card starts at about 300 px instead of 800 to 1,060). Skill Check Prep, "practice missed" and ?topic= links now scroll through the shared ddView helper, so they also move the page inside Canvas. Phones and tablets are unchanged. 6.1 (2026-12-08) OpenStax-style equations: worked answers and reasons put ATP sums and carbon counts on their own centered lines (80 + 17.5 + 9 − 2 = 104.5 ATP), “a ÷ b” becomes a stacked fraction, and the reference sheet’s fatty-acid rules use an italic *n* (shared `games/brand/mathfmt.v1.js`, display only).
- Tests: `node tools/check-whys.js` (reason for every wrong choice) and `node tools/check-mathfmt.js` (generates every topic and checks the equation layout never changes the wording; also run by `run-checks.js`).
- v6.3.0 (2026-12-30): 🎬 **Watch It Happen** button (shared `games/brand/watch.v1.js`): glycolysis, the citric acid cycle, electron transport and ATP synthase, beta-oxidation, and transamination. The animations live in the textbook repos; edit them there.
- v6.4.0 (2026-12-30): **Watch It Happen** adds hydrolysis, the reaction of digestion.

Game design and chemistry by ItsDrDan. Code written with AI assistance (Claude) and checked by the author. © ItsDrDan, all rights reserved; free to play, reuse by permission only (see LICENSE).
