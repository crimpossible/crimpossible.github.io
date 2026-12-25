# Crimpossible: instructions for Claude

A free daily climbing game, the sister of Giffen. Noah owns it and can't code: the way of working in Giffen's `CLAUDE.md` (branch, tests, screenshots at 390 and 1280 px, preview file, wait for "merge", plain English, never handle keys, draft-only marketing) applies here too.

It's a game, not a lesson: no Class mode, no study material. Look: a bright climbing gym drawn like a printed comic. Noah chose this "Print" style: use it for all new art. That means ink outlines, flat colour, printed dots for shadow, a white starburst on each hit, and people with real proportions, drawn faces and textured clothes (folds, seams, stitching), never blobs and never photo-real. No pixel art (that's Giffen and Krillion). Scores are hold types: Jug 10, Pinch 25, Sloper 45, Crimp 70, Mono 100. No daily twists: Noah had them removed, so every Daily scores the same way.

## The look: setter's tape

- Words on the wall go on **tape**: `tape(words, tier)` in `art.js`, `.tape` in `styles.css`. Flat colour, straight top and bottom, torn ends picked from the words, no outline, shadow or tilt. Small, or `big` for the headline and the answer just caught. Tape goes inside a button or link, never on it, because its torn ends would cut the focus ring off.
- Everything else goes on **one plain white sheet** (`.sheet`): square corners, a 3 px ink edge, sections split by space and one ink rule. No cards, pills, rounded corners, offset shadows, tilts or dashed lines (a test looks). The one way on from a screen is a solid ink strip, `.go`. Everything else to press is a plain link.
- **A colour means a hold.** Yellow, orange, green, pink and purple are for the five holds, their tape and bars about them, never for a button, a timer or a ring. The interface is ink `#1b1440` and white. The gym is sky `#a9dcf0`, coral `#f58d6c`, cream `#ffe9c9` and ink, with navy `#2c4a7c` mats. Grey tape is a miss.
- Londrina Solid (`fonts/`) for tape, headings, buttons and big numbers, three sizes on a screen at most. Figtree for sentences.
- Nothing that matters sits behind words: `place()` in `game.js` tells the gym where they are, and holds, bolt holes and volumes there aren't drawn. On a wide screen words are on the left and the climber is on the right.
- **The climb is kept clear.** No background hold or volume comes within a starburst's reach of any place a route can go, in the 3D gym or the flat wall, on any day of the schedule (tests measure both). At least half of every caught hold shows past the climber.
- Every outline is a solid ink line, small things like the clipboard and the nut included. The wall and the starburst count as a little further away than they are (`sunk()` in `scene.js`), so they never cut into a hold's outline.
- Skin and fair or red hair are shaded with a warmer brown, everything else with violet. The printing knows skin by its half alpha (`SKIN` in `figure.js`), which is never see-through.
- The catch goes: the hold and its starburst, the hand, the tape, then the score (`reach()` in `game.js`). The score never changes early.
- **Stills.** A phone too slow to move the gym gets a softer picture first, then still pictures of the same gym (`S.set.still`): the reach, then the catch, with the hair hanging at rest. Never swap to other art, and never say anything about it.
- Quotes and apostrophes are curled as they're drawn (`curl()`), never in the bank: changing a prompt's wording wipes its AI verdicts.

## Files

- `bank/*.txt`: the prompts and answers, by topic. The format is explained at the top of `tools/build.cjs`: a wording that starts with `~` is key words, matched anywhere in what was typed. **Edit these, never `bank.js`, `prompts.js` or `bank.json`.** The page starts with `prompts.js`, which has no answers. `bank.js` is the whole bank and loads after the first screen, so nothing may start a climb before `getAnswers()` is done.
- `tests/answers/*.txt`: thousands of things players might type, and the answer each should land on (`!` lines must be turned down). Add to them when you add answers. `tools/real-words.txt` is ordinary words the matcher must never read as a typo: add any that turn up as "Did you mean" something else.
- Bank style: different things never share one answer, because the player sees the first name. Slang goes in as another wording of what it means. An `x:` answer is turned down, and `=slim` there turns down that spelling only, so "slime" still counts. A lone everyday word as key words lets almost anything through, so keep those off factual prompts (brands, names, places, games, songs).
- `schedule.json`: the exact list of Dailies. Made by `tools/build.cjs`. Commit it. Days up to tomorrow never change. In `build.cjs`, `REST` is how many days a prompt stays away (28), `FIXED` the last day that was settled before the prompts of January 2027 came in, and `LATER` holds prompts back until a date. The flag `s` on a prompt means it needs a climber's knowledge: a Daily has one of those at most.
- `engine.js`: tiers, grades, London dates and the answer matcher. Shared by the game, the tests and the Worker.
- `art.js` (tape, flat holds and the flat wall, what the climber can wear), `glossary.js`, `game.js` (screens, rounds, saves), `styles.css`, `config.js` (the Worker's address).
- `worker/src.mjs` + `worker/names.js` → `worker/worker.js` (the file Noah pastes into Cloudflare). One Worker, one D1 database.
- `stats.html`: Noah's page. `stats.html#demo` shows it with made-up numbers.
- `gym/`: the 3D gym in the Print look. `grip.mjs` is how each hand takes each kind of hold and how a foot stands or smears, `sim.mjs` is how the climber moves (no drawing in either), `figure.js` builds a person from `LOOK`, `scene.js` is the wall, room, camera and printing. `tools/build-gym.cjs` packs it with three.js into `gym.js`, which the game loads after the page has appeared. Never edit `gym.js`. In `figure.js`, everything made for one figure goes through `keep()`, so `dispose()` frees it: anything missed stays in memory for every outfit tried on.
- The gym is one canvas behind the page. Each screen that shows it leaves a `#gap`, and `place()` in `game.js` points the camera there. The flat wall in `art.js` is only for a browser with no 3D, or "Simple pictures" in Settings. Nobody is drawn on it. Every screen must work three ways: moving, stills and flat.
- For search engines: `index.html` holds the first-visit home screen word for word until `game.js` replaces it, so change both together (a test compares them). `tools/sitemap.cjs` keeps `sitemap.xml` in step with every page that has a canonical link. `googlecaa01b733645d7c7.html` and `fea1e5bdd7f6dc8c745d5dee978e8311.txt` prove who owns the site: never delete them.
- `tools/guides.cjs`: the words and pictures for `/climbing-holds/`, `/climbing-terms/` (built from `glossary.js`), `/climbing-grades/` and `/climbing-quiz/`. `node tools/build-pages.cjs` makes the pages, so never edit the `index.html` files in those folders. Check every fact against a source, and never show points, rarity or a prompt from the bank there (a test looks).
- `preview/`: git-ignored single-file previews.

## After a change

1. `node tools/build-gym.cjs` if `gym/` changed; `node tools/build.cjs` if the bank changed; `node tools/build-worker.cjs` if `engine.js` or `worker/` changed; always `node tools/build-pages.cjs` (pages, icons, sitemap, previews).
2. `node tests/engine.test.cjs`, `node tests/answers.test.cjs`, `node --no-warnings tests/worker.test.mjs`, `node tests/game.test.cjs` (flat drawings) and `node tests/gym.test.cjs` (3D gym) (both need the previews built).
3. For a release: the same new version in `VERSION` (`game.js`) and `CACHE` (`sw.js`), and a `CHANGELOG.md` entry.

## Rules that must hold

- The game opens and plays on iOS 15 (an iPhone 7). Nothing the site loads may use lookbehind in a pattern (`(?<!x)`), `roundRect`, `.at(-1)`, `Object.hasOwn` or anything newer without a way round it: one pattern it can't read stops the whole game. A test looks.
- A served Daily never changes, and saved results stand on their own (name, tier and points are stored), so bank edits are safe any day. Don't delete a prompt the schedule has used.
- Saves are only ever extended (`blank()` in `game.js` fills in new parts). Never reset them.
- A check that couldn't happen (limit reached, no connection) is never shown as a wrong answer.
- AI verdicts are kept by prompt and answer, not by list, so changing answers doesn't wipe them. Changing a prompt's wording does. Changing `RULES` or `MODEL` in `worker/src.mjs` has each one asked again the next time it's typed, except those marked Done.
- A move has five AI checks (`ASKS` in `game.js`). Only a real verdict uses one up, and listed answers count after that. The AI never picks the points: an answer that isn't listed is always 45 until Noah reviews it.
- A check has two seconds (`call('/check')` in `game.js`, and `SYNC_MS` in the Worker, a little less). The order in `look()` is what makes it quick: one trip to the database, then the AI, then the verdict goes back, and only then is anything saved or counted (`ctx.waitUntil`). Never put a wait in front of the verdict. `call('/', {})` wakes the Worker as a climb starts and sends nothing.
- What the AI is sent goes from what never changes to what always does: `RULES`, the prompt and its list, then the player's answer. The first two are kept ready by Anthropic for an hour, so a longer list costs almost no time and nothing that changes may go above them. The reply is one field. `counts` (kind `ms`) has the real times, shown on `stats.html`.
- Shorter `RULES` were tried and made more mistakes for almost no time saved. Test a change to them on answers with the right verdicts settled first, and never copy a test answer into them.
- The checker is a small model and doesn't know obscure names, so real ones go in the bank. Never tell it to guess: made-up names get in.
- An answer credited under a different name is asked about first ("Did you mean Pocket?"): `isName()` in `engine.js` decides, `suggest()` in `game.js` asks. The question looks the same whatever the answer is worth and the clock keeps running. Time running out counts it without asking. Noah asked for this.
- Animation stops with reduced motion, in hidden tabs and while a move's clock is running.
- The climber's head never turns further than a real neck can, about 70 degrees from the chest. Noah asked for this.
- The climber moves like a real one. Noah asked for this. A move goes: sag, push with the legs, high foot, hips in, reach, catch, settle, then the other foot. Each hold has its own grip. A hand or foot that's on something never slides off it or floats: the body gives way instead. Feet stand on real holds where there's one in reach, and smear on bare wall where there isn't. `tests/gym.test.cjs` measures all of this, so a new hold shape or pose has to pass it.
- The locker is one screen with no scrolling: the climber in the middle, arrows level with each part. Noah asked for this too.
- No answer rewards being thin or light, or losing weight, and the AI checker is told the same. Many players are under 18.
- The leaderboard is on by default, and Noah chose that. The box beside "Climb today's route" is the only thing that turns it on: never list a Daily that was started without it on screen, and an untick or a leave lasts until the player ticks it again. Archive and Bouldering never go on it.
- The Worker keeps a tally of each day's scores in `counts` (kind `board`), so the board never reads every score. Anything that adds or removes a score must change the tally in the same batch.
- `counts` also holds which listed answers were caught (kind `said` + the prompt's number), names on that prompt's list only and nothing about who. It's for Noah to read on the Rarity tab of `stats.html`: never change a tier from it automatically.
- Kit and trophies come from playing only. Nothing is for sale.
- Launch day: `node tools/build.cjs --start YYYY-MM-DD` sets Daily #1. Never use `--start` after launch.
