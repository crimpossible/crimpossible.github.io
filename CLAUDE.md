# Crimpossible: instructions for Claude

A free daily climbing game, the sister of Giffen. Noah owns it and can't code: the way of working in Giffen's `CLAUDE.md` (branch, tests, screenshots at 390 and 1280 px, preview file, wait for "merge", plain English, never handle keys, draft-only marketing) applies here too.

It's a game, not a lesson: no Class mode, no study material. Look: a climbing gym painted like a graphic novel. Noah chose this ("draft B"): use it for all new art. That means brushed light and shade that meet along a painted edge, warm gold light and blue shade, broken ink lines round people and holds, visible brush marks, a white starburst on each hit, and people with real proportions, real faces and clothes with folds. No printed dots (that was the old look), nothing photo-real, no pixel art (that's Giffen and Krillion). Scores are hold types: Jug 10, Pinch 25, Sloper 45, Crimp 70, Mono 100. No daily twists: Noah had them removed, so every Daily scores the same way.

## The look: setter's tape

- Words on the wall go on **tape**: `tape(words, tier)` in `art.js`, `.tape` in `styles.css`. Flat colour, straight top and bottom, torn ends picked from the words, no outline, shadow or tilt. Small, or `big` for the headline and the answer just caught. Tape goes inside a button or link, never on it, because its torn ends would cut the focus ring off.
- Everything else goes on **one plain white sheet** (`.sheet`): square corners, a 3 px ink edge, sections split by space and one ink rule. No cards, pills, rounded corners, offset shadows, tilts or dashed lines (a test looks). The one way on from a screen is a solid ink strip, `.go`. Everything else to press is a plain link.
- **A colour means a hold.** Yellow, orange, green, pink and purple are for the five holds, their tape and bars about them, never for a button, a timer or a ring. The interface is ink `#1b1440` and white. Behind the screens it's sky `#a9dcf0`. The gym is pale plaster and coral walls, gold light and strong blue shade and mats (`--mat` on the page). Grey tape is a miss.
- Londrina Solid (`fonts/`) for tape, headings, buttons and big numbers, three sizes on a screen at most. Figtree for sentences.
- Nothing that matters sits behind words: `place()` in `game.js` tells the gym where they are, and holds, bolt holes and volumes there aren't drawn. On a wide screen words are on the left and the climber is on the right.
- **The climb is kept clear.** No background hold or volume comes within a starburst's reach of any place a route can go, in the 3D gym or the flat wall, on any day of the schedule (tests measure both). At least half of every caught hold shows past the climber.
- The camera leans to one side (`peek()` in `scene.js`) when that's what it takes to show half of the hold just caught.
- Flat drawings in `art.js` are painted the same way: `wash()` for shade, ink outlines, the pale wall with blue shade across it.
- The catch goes: the hold and its starburst, the hand, the tape, then the score (`reach()` in `game.js`). The score never changes early.
- **Slow devices** step down one gear at a time, only between moves (`slower()` in `game.js`, `softer()` in `scene.js`): a slower crowd, a smaller picture, a smaller one again, and last of all still pictures of the same gym (the reach, then the catch). `S.gear` remembers it, and every visit starts one gear better, so stills are never for good. That's separate from the Settings switch, `S.set.still`, which only the player touches. Never swap to other art, and never say anything about it.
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
- `gym/`: the 3D gym. No drawing in these: `route.mjs` sets the route (footholds too), `choose.mjs` picks the easiest way of making each catch, `plan.mjs` works that out with the climber's real body, `climb.mjs` plays it in time (catch, miss, rest, chalk), `body.mjs` has the bones and how far joints go, `hands.mjs` and `grips.mjs` how each hand takes each hold. The drawing: `scene.js` (wall, camera, shadows, loading a piece at a time), `look.js` (the paint), `rig.js` (bends the skin), `dress.js` (builds the climber from `LOOK`), `shapes.js` (holds), `hall.js`, `folk.js` (people watching). `think.js` runs the planning on a thread of its own. `tools/build-gym.cjs` packs it with three.js into `gym.js`, which the game loads after the page has appeared.
- `gym/files/`: the models and pictures, made by `tools/art/`. `gym/SOURCES.md` says how, and lists everything from outside with its licence (MakeHuman, CC0). A new file there goes in `ART` in `sw.js` too.
- The climber's four shapes share one skeleton, so hands, shoes and every move are the same on all of them. New kit is a new piece in `tools/art/build_kit.py` and a name in `pieces()` in `dress.js`. Run the skin test on it.
- Nothing big is loaded, sent to the graphics chip or resized during a move: it waits in `more()` until the climber is resting and nobody is typing. The climb starts with small pictures and swaps the big ones in. Never edit `gym.js` or `gym/files/think.js`.
- The gym is one canvas behind the page. Each screen that shows it leaves a `#gap`, and `place()` in `game.js` points the camera there. The flat wall in `art.js` is only for a browser with no 3D, or "Simple pictures" in Settings. Nobody is drawn on it. Every screen must work three ways: moving, stills and flat.
- For search engines: `index.html` holds the first-visit home screen word for word until `game.js` replaces it, so change both together (a test compares them). `tools/sitemap.cjs` keeps `sitemap.xml` in step with every page that has a canonical link. `googlecaa01b733645d7c7.html` and `fea1e5bdd7f6dc8c745d5dee978e8311.txt` prove who owns the site: never delete them.
- `tools/guides.cjs`: the words and pictures for `/climbing-holds/`, `/climbing-terms/` (built from `glossary.js`), `/climbing-grades/` and `/climbing-quiz/`. `node tools/build-pages.cjs` makes the pages, so never edit the `index.html` files in those folders. Check every fact against a source, and never show points, rarity or a prompt from the bank there (a test looks).
- `preview/`: git-ignored single-file previews.

## After a change

1. `node tools/build-gym.cjs` if `gym/` changed; `node tools/build.cjs` if the bank changed; `node tools/build-worker.cjs` if `engine.js` or `worker/` changed; always `node tools/build-pages.cjs` (pages, icons, sitemap, previews).
2. `node tests/engine.test.cjs`, `node tests/answers.test.cjs`, `node --no-warnings tests/worker.test.mjs`, `node tests/game.test.cjs` (flat drawings) and `node tests/gym.test.cjs` (3D gym) (both need the previews built). The last one is long: `climber`, `skin 12` and `game 1/6` to `game 6/6` run its parts on their own.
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
- Animation stops with reduced motion, Less movement and in hidden tabs. While a move's clock is running the climber breathes, shifts and shakes out and the crowd stays alive, calmly and never in the way of typing or the answer check. `STILL_CLOCK = true` in `game.js` turns that off again.
- The same route and the same catches always give the same moves. Where the climber's feet were at each catch is saved with it (`f` in a saved move), so a half-done climb carries on exactly. A climb saved without it still works.
- The climber's head never turns further than a real neck can, about 70 degrees from the chest. Noah asked for this.
- The climber moves like a real one. Noah asked for this. A move goes: sag, push with the legs, high foot, hips in, reach, catch, settle, then the other foot. Each hold has its own grip. A hand or foot that's on something never slides off it or floats: the body gives way instead. Feet stand on real holds where there's one in reach, and smear on bare wall where there isn't. `tests/gym.test.cjs` measures all of this, so a new hold shape or pose has to pass it. `tests/skin.mjs` measures how deep the real skin goes into the real holds, on each body: only ever bring those limits down.
- The locker is one screen with no scrolling: the climber in the middle, arrows level with each part. Noah asked for this too.
- No answer rewards being thin or light, or losing weight, and the AI checker is told the same. Many players are under 18.
- The leaderboard is on by default, and Noah chose that. The box beside "Climb today's route" is the only thing that turns it on: never list a Daily that was started without it on screen, and an untick or a leave lasts until the player ticks it again. Archive and Bouldering never go on it.
- The Worker keeps a tally of each day's scores in `counts` (kind `board`), so the board never reads every score. Anything that adds or removes a score must change the tally in the same batch.
- `counts` also holds which listed answers were caught (kind `said` + the prompt's number), names on that prompt's list only and nothing about who. It's for Noah to read on the Rarity tab of `stats.html`: never change a tier from it automatically.
- `sw.js` has two lists. `CORE` is what the game can't open without: saved all together or not at all, and never one file at a time, so a page never mixes two versions. `ART` is saved file by file.
- A climb is finished and saved when the seventh move is settled (`complete()` in `game.js`), not when the button is pressed. A Daily started before midnight has an hour after it (`shut()`), and its targets go by the route's own day.
- Unfinished climbs are kept one per kind (`draftGet`, `draftSet`). Anything that wipes or loads a save has to clear them all.
- A move that couldn't be checked is marked `u` in the saved result. It scores nothing, but it's never counted as a fall, in the averages, the trophies or the Worker's counts.
- `targets()` changed how it picks on 1 January 2027. Weeks before that keep the old way, so finished targets stay finished.
- The Worker answers `{wait}` when it can't do something yet (a verdict not written down, too many checks). The game waits and tries again, or says so.
- Kit and trophies come from playing only. Nothing is for sale.
- Launch day: `node tools/build.cjs --start YYYY-MM-DD` sets Daily #1. Never use `--start` after launch.
