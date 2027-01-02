# Changelog

## 1.15.1

The Worker doesn't need pasting in.

- The home page's title is now “Crimpossible | Daily Rock Climbing Game & Quiz”, and its description for search engines and shared links says it's a daily rock climbing game.
- New players see a few sentences at the foot of the home screen on what the game is and how it works.
- The home screen, How to play and the README each say it's like Krillion, but for climbing, and that it's a separate game with no connection to it.
- The home page has a tag that proves to the Alldle game directory who owns the site.

## 1.15.0

Worker (pasted in on 2 January 2027, before the site went live): it makes its two new tables by itself.

- Leaderboard names, scores, grades and places can be used in videos. Players are told beside “Climb today’s route”, and anyone who has played before gets a note once.
- Only climbs started after those words were on the screen can ever be used with a name. Nothing from before this version can.
- “Show me in videos” in Settings, on at first, and kept by the server. Turning it off covers every past route, and turning it back on only counts for later ones. Leaving the leaderboard, “Don’t count this device” and “Delete everything” take a player out too.
- The name can be changed beside the box on the home screen, and a new player can pick one before their first climb. The checks on names are the same.
- `stats.html` has a Videos tab: one route or seven days, with the names that can be used, and answer totals. There are no totals under 10 finishers, and no answer that fewer than 3 people caught. It also gives up to 3 crimps or monos that nobody caught on each prompt, unless the prompt is in a Daily within 14 days.
- The privacy page says all of this.

## 1.14.0

The Worker doesn't need pasting in.

- Six new prompts, 269 in all: parts of a climbing shoe, what can go wrong when you're lead climbing, why a gym might take a route down, looking after an outdoor crag, safety checks before a boulder outdoors, and why someone might prefer bouldering to ropes. They have 423 answers between them.
- On the crag prompt, harmful opposites are turned down: "don't chip holds" counts and "chip holds" doesn't.
- No existing prompt or answer has changed. Dailies up to 5 January stay as they were, and later ones are drawn again to fit the new prompts in.
- `sitemap.xml` is back in step with the pages.

## 1.13.3

The Worker doesn't need pasting in.

- The links at the foot of the home screen (the four guides, How to play, Privacy and the contact address) are now in `index.html` itself, so search engines that don't run the game can follow them. Nothing looks different.
- When a changed `sitemap.xml` goes live, a small GitHub workflow gives Bing the list of pages.

## 1.13.2

The Worker doesn't need pasting in.

- Every answer waiting in the AI checker's list on 27 December was read: 506 of them, then a second look at the doubtful ones. 116 new answers and more than 100 new wordings came out of it, such as "Dry fire" for a reason to fall off, the 2026 films Tenzing and Apex, "Trad" and "Grit" as abbreviations, and "Pandemic" for climbing outdoors.
- Answers the checker had put under the wrong name now have their own: Pine needles were Leaves, oatmeal was Muesli, and Fall 2 was Fall. Energy drinks on a rest day were Go to the pub, "wall angle" was Overhang, "no texture" was Dual texture holds, and gauze was Plaster.
- Everything typed that now counts is in `tests/answers/checker.txt`.

## 1.13.1

The Worker doesn't need pasting in.

- Shapes 2 and 4 have a flat chest, and shape 2 a straighter waist. All four shapes used to have a bust, because they were all made from one woman's body. Shapes 1 and 3 haven't changed.
- The pictures of the four shapes in the locker are turned to the side, so it's easier to tell them apart.

## 1.13.0

The wardrobe. The Worker doesn't need pasting in.

- 20 tops (there were 4) and 17 kinds of legs (there were 4), each its own shape: raglan, racerback, quarter-zip fleece, flannel over a tee, down jacket, big-wall suit, cargos, rolled jeans, breeches and socks, dungarees and more. The hoodie and joggers are redrawn.
- 33 patterns for tops (there were 4), and 23 for legs, which had none. They're drawn on the cloth, so they bend with it and keep its folds and shade.
- 13 kinds of headwear (there were 5), 6 kinds of climbing shoe and 7 chalk bags (there was one of each). Hats have their own colour, and shoes and chalk bags have two. The hats and shoes from before cost the same chalk, or less.
- Cloth is painted with proper folds, light on one side and shade on the other, so loud patterns no longer look flat. Seams, stitching and pocket flaps show, and hoodies and joggers have real drawstrings.
- 46 colours (there were 16). The second colour and the accent can each be picked. Left alone, they match the main colour.
- The locker is new: a picture of everything, colours in families, a turn-round button, Random outfit, Undo changes, and up to five saved outfits. Locked kit can still be tried on.
- Six tops, five kinds of legs, 7 top patterns, 3 leg patterns and 12 colours are open from the first day. The last thing unlocks at 25,000 chalk.
- Everything unlocked before is still unlocked, at the same chalk or less, and everyone keeps the outfit they had on. Stripes and tape on a pale top are navy unless another second colour is picked.

## 1.12.1

The Worker doesn't need pasting in.

- The total at the top changes at the same moment as the points for a catch appear. It used to be a third of a second behind. Scoring hasn't changed.

## 1.12.0

The answer bank, after an outside audit of every prompt. The Worker works as it is, but paste in the new one (step 3, number 2 of `SETUP.md`) when convenient, so it reads grades and block lists the same way as the game.

- "Fasting" no longer counts as "fast". Beer, wine, eating less, skipping meals and body weight aren't answers on prompts about training, food or recovery. Wine gums are Wine gums.
- A box jump is Box jumps, for 45, one or many. About 60 more answers score the same in the singular and the plural.
- Every grade is its own answer: WI6 isn't "WI4", M8 isn't "M5", 5.10a isn't "5.10" and UIAA III isn't II. Hard Severe 4b is HS. "Grade 3" is a 3, not a Scottish winter grade worth 100.
- A phrase that ends in "up" has to have the "up". Typing the question back doesn't count.
- Surnames work for Wu, Deng, Ginés and climbers with double surnames. Bassa Mawem and Marc Le Menestrel are no longer credited as their brothers, nor Cossey as Coxsey.
- Blocked answers that still scored, like "huge ego" for No ego and "lots of chalk" for Lack of chalk, are turned down, and about 220 plainly wrong answers are turned down without asking the checker.
- About 700 new answers, and belay devices, rock types and Olympic events go by their own names.
- Thirteen answers that paid too much are worth less: Rope up is 25, Sit start is 45.
- The Wheel of Life and Punks in the Gym stay off prompt 705: closed climbs were left out on purpose.

## 1.11.0

Fixes from the retest of 1.10.0. The Worker doesn't need pasting in.

- Playing in two tabs can't lose a finished Daily, chalk or the choice to climb privately. Each tab takes in what the other has saved before it saves anything. If both are on the same move, the older one stops and offers to carry on.
- "More points would have been" only names a grade the holds can reach: a 670 says 30 more for 9c, not 5 for 9b. Grades themselves haven't changed.
- With no clock, time away from the prompt no longer counts towards "under 10 seconds".
- An unfinished climb in a damaged copy is mended when it's loaded, so a wrong answer can't break it.
- Starting another climb asks first if an answer has been typed on the first problem.
- "Larry Honnold" isn't Alex, and "forget my harness" isn't a harness.
- While the 3D gym loads there's a picture of the wall instead of plain blue.
- After an update, new game files are never mixed with an old saved answer list.
- Home has a link to today's targets, once you've started your first Daily.

## 1.10.0

Fixes from a full audit of the game. **The Worker needs pasting in** (step 3, number 2 of `SETUP.md`). The game works with the old one until then.

- A Daily is finished and saved the moment the seventh move is settled, not when the last button is pressed. One started before midnight has an hour after it to finish and be listed.
- Unfinished climbs are kept separately, so a boulder can't overwrite a half-done Daily. Two tabs, "Delete everything" and loading a saved copy no longer lose or bring back progress.
- Starting today's route from the Logbook shows the leaderboard box first, and nothing is listed without it.
- An answer that couldn't be checked is no longer counted as a fall in the stats, the averages or the trophies.
- The checker's verdict always goes to the move it was asked about, even if the player has moved on.
- "You beat 40% of climbers" goes by exact scores, and a tie doesn't count as beaten.
- If a name, a report or a leaderboard score doesn't go through, the game says so and lets the player try again.
- If the checker is busy, the game says how long to wait.
- If the answers are slow to load there is a message, with Try again and Cancel.
- Offline play is steadier: an update is saved whole or not at all, and a page never mixes two versions.
- Weekly targets change more from week to week, starting in January. "Quick" counts only the time the climb is on screen.
- On a phone, "Other answers" shows on the reveal. All five secrets can be found on the smallest phones.
- The first screen says it's a daily climbing quiz, and the how-to-play has an example.
- "Short rope" and "Give too much slack" are now two answers, and a first name has to match: "Tom Honnold" isn't Alex.
- The route schedule always reaches at least 400 days ahead.

## 1.9.0

The new look: a gym painted like a graphic novel, and a climber who climbs like a real one. Nothing about the questions, answers, scoring or leaderboard changed, and the Worker doesn't need pasting in.

- A new climber with a real body. For every catch they pick the easiest way up: flags, drop knees, heel hooks, high steps, lock-offs, crosses, deadpoints and jumps, with footholds set for the route. The same day and the same catches always give the same moves.
- Hands close round each hold and stay on it. Misses slip, swing or pop off in four different ways.
- A new gym: painted light and shade, people watching, and a camera that leans over to show the hold just caught.
- Everything in the locker is redrawn on the new climber: four shapes, seven kinds of hair, all the clothes, colours and hats. Saved climbers keep the same choices.
- The climber breathes, shifts and shakes out while the clock runs. Reduced motion and Less movement stop it as before.
- Slow devices step down a little at a time, and every visit tries a better picture again. Anyone stuck on still pictures gets a fresh try.
- The first screen and the first question come up before the art. Bigger pictures arrive between moves.
- Climbs started before the update carry on where they were.
- On a patchy signal, a file the gym needs is asked for up to four times before the simple pictures take over.
- The share picture, icons, climbing holds page and simple pictures match the new look.

## 1.8.2 (25 December 2026)

Crimpossible opens on older iPhones, back to iOS 15 (an iPhone 7). **The Worker needs pasting in** (step 3, number 2 of `SETUP.md`): this one has everything from 1.8.1 too.

- One pattern in the answer matcher couldn't be read before iOS 16.4, so the game never opened. The new one does exactly the same job: answers are judged as before.
- Before iOS 16 the 3D gym gave up and the flat drawings showed instead. Before iOS 15.4 buttons and pop-ups didn't work.
- Opening the Worker's address shows which version is running.

## 1.8.1 (25 December 2026)

A fairer, faster answer checker, and answers from the first two days of players, checked one by one. **The Worker needs pasting in** (step 3, number 2 of `SETUP.md`).

- Five AI checks on each move. After that the game says so, and answers on the list still count.
- The checker has clearer instructions: typing slips, words spelled by ear, British and American slang and jokey wording all get a fair look, and a word that only sounds like a real name doesn't count.
- A verdict given under old instructions is asked again the next time somebody types that answer. One marked Done on the stats page is kept.
- The Worker looks at the list before it asks the AI, and "sock" and "socks" share one verdict.
- A check that fails is counted and shown on the stats page, and the player can try the same answer again.
- Quicker checks. The Worker wakes up when a climb starts, makes one trip to the database in place of three, and shows the verdict before it saves anything. The AI gives a one-word reply, and Anthropic keeps the instructions and each prompt's list ready for an hour.
- A check gives up after two seconds. The game says so, keeps what was typed, and trying again is free. The checker carries on in the background, so the second try is usually instant. When the clock has run out, the game tries again by itself.
- The stats page shows how long the AI and the database really take, and how many checks were too slow.
- 1,425 everyday words are no longer read as a typo of something listed: "thrice" was Thrive, "eternity" was Eternit and "slash" was snow.
- "Did you mean The Andes?" no longer comes up for any answer with "and" in it, and one loose word like "needle", "peak" or "nose" no longer brings up a mountain.
- Typing "constructor" no longer stops the game from answering.
- On the leaderboard, a rude answer shows as "Answer hidden". The score stays.
- The stats page shows what was really asked, and matches that are numbers show too.
- New on the lists: Spots of Time, Silly Goat, Boot Bananas, Creatine, Massage gun, Granola, Eyes, Bad holds, Coordination moves, Elvis leg, Twitch, Brain Rot, Belay gloves, Trust your feet, and about 230 real crags, climbers, climbs and films, most of them British, each checked against a source.
- More wordings count at once: Tenzing, "guns", "tri", "coordo", "no tex", "sewing machine leg", "5,5" and others. Nature Valley maple syrup is an Energy bar now, not Honey, and a belay loop is part of a Harness.
- "Worse holds" and "manky holds" are Bad holds now, not Smaller holds. Both are Jugs. Uniqueness is a Sloper now, not a Mono.
- Turned down at once: "sky cliff", "ronos" and "onos" as climbs, "clock" as something that clips, "climbon" as an app, "camera" as an app, "falling" as something that makes a climb harder, North Korea as a climbing country, and "skipping meals to be lighter".
- Every Daily has exactly the same prompts as it did.

## 1.8.0 (25 December 2026)

A new look, called Setter's tape. In a real gym the setters mark climbs with strips of coloured tape and write on them, so now the game does too.

- Catch a hold and your answer goes up on the wall on tape in that hold's colour. A finished route is seven strips: tap one for its prompt and the rest of the list.
- The tape waits for the climber's hand, and the score waits for the tape, so the top of the screen no longer gives the catch away.
- One plain sheet for words in place of stacks of tilted cards, a new typeface (Londrina Solid), and colours that only ever mean a kind of hold.
- The home screen is the headline, today's route and plain links. Today's targets come after the climb. Projects are in Bouldering.
- The gym: a white starburst that shows off the hold, bolt holes in place of grey rings, background holds in six shapes, fewer wooden volumes, a proper chalk bag, tape printed on the shirt, a ponytail that stays on, a crowd that reacts in its own ways, and the clipboard and the nut hung on the wall. On a wide screen the words and the climber each have their own side.
- A phone too slow to move the gym gets still pictures of it, like comic panels, in place of a different set of drawings. There's a "Still pictures" switch in Settings.
- Every hold you catch can be seen: the whole route sits a little higher on the wall, so the first hold is above the climber's head. Background holds stay clear of every route, starbursts always show whole, and every outline is solid.
- Skin is shaded with a warmer, darker version of its own colour. Hair hangs down in still pictures, and lies on the shoulder in the locker.
- On a wide screen, a long list of answers says "More below" and never cuts a row in half.
- With no 3D at all, or "Simple pictures" on, there's a drawn wall with panels, holds and dotted shadows, and nobody on it.
- The Archive ticks the routes you've climbed. The Logbook says it in a sentence or two, draws the last 14 grades as a line up a wall once you've climbed three, and shows holds caught as strips of tape.
- The guide pages, the saved picture, the icons and the leaderboard match. The guide to holds has photos of sidepulls, underclings and gastons.
- Scores, answers, saves, the leaderboard and every Daily are exactly as they were. No Worker change.

## 1.7.2 (25 December 2026)

- Devils Tower counts again on "Name a world-famous climb", as a Sloper. The National Park Service allows climbing there, and its June closure is voluntary. The other climbs taken off in 1.7.1 stay off.
- No Worker change, and every Daily is exactly as it was.

## 1.7.1 (25 December 2026)

- One prompt now reads "Name a world-famous climb (a route, a boulder problem, a big wall or a mountain)." Its list gains about 100 mountains, towers and sea stacks, from Mount Fuji to Table Mountain, and the holds are sized for the new wording: Kilimanjaro, Ben Nevis and Snowdon are now Jugs. Places like Yosemite and the Alps are turned down at once.
- Climbs that are closed, or that local people ask visitors not to climb, don't count there: Uluru, Devils Tower, Shiprock and others.
- "Biner" is never shown any more. It still counts when you type it, and shows as "Krab".
- No Worker change, and every Daily is exactly as it was.

## 1.7.0 (25 December 2026)

- 106 new prompts, 263 in all, written so that someone who has never climbed can answer: "Name something climbers forget to pack", "Name something a climber's mum might say". The answer list goes from 16,455 answers to 44,444.
- From 6 January no prompt comes back within 28 days (it could be 9), and a Daily has one prompt at most that needs a climber's knowledge, like naming routes or climbers. Every Daily up to 5 January is exactly as it was.
- Three prompts whose answers were shown on Reddit wait until 14 January or later.
- The answer list is packed smaller and gets ready in less time on a slow phone.
- Just after an update, a phone still holding some older files keeps working.
- Worker (pasted in on 25 December 2026, one file for this and every version before it): the same rules for reading an answer as the game.

## 1.6.0 (25 December 2026)

- "Did you mean Pocket?" When what you type matches an answer with a different name, the game asks before it counts. Press Enter again or "Yes, use it" for yes, or say no and try something else. It never asks for the same words, a plural, a UK or US spelling or a small typing slip, and it never hints at the size of the hold. The clock keeps running.
- 316 more specific answers now stand on their own instead of counting as a common one: Full crimp, Mini jug, Abseil ring, Snow leopard, Scotch egg and so on.
- On a small phone the game shrinks its top while the keyboard is open, so the answer box and messages stay in view.
- Fixed: if the 3D picture was redrawn in the middle of a climb, a leftover timer could end a later climb that had its clock off.

## 1.5.0 (25 December 2026)

- Finishing a Daily now also counts which listed answer was caught on each move, as a daily total with nothing about who. "Don't count this device" turns it off, and the privacy page says so.
- The owner's page has a new Rarity tab: every prompt that has been in a Daily, and how often each answer on its list was caught. Nothing changes a hold's size by itself.
- Worker (pasted in on 25 December 2026): keeps those totals, and accepts only names on that prompt's own list. The game works the same with the Worker from before.

## 1.4.0 (25 December 2026)

- The answer list recognises far more of what people type: 16,139 answers instead of 11,091, on the same 157 prompts, with everyday words, brand names, UK, US and Australian wordings, misspellings and climbing slang.
- Whole phrases work: "their arms are always bent" finds the same answer as "bent arms".
- Common wrong guesses are turned down at once, without using up an AI check.
- Everyday answers score like everyday answers. Many that weren't listed used to get a Sloper from the AI checker.
- Being thin or light is no longer an answer anywhere, and the AI checker is told never to accept it.
- The game opens faster on a slow phone: the first screen no longer waits for the answers, which load straight after it.
- "Every answer on our list" says Pinches, not Pinchs.
- Worker (pasted in on 25 December 2026): the AI checker knows climbing slang, and the Worker reads only the part of the answer list it needs.

## 1.3.0 (24 December 2026)

- Finishing the Daily puts your score on the leaderboard by itself, under a random name. A box beside "Climb today's route", ticked at first, turns that off, and the game remembers it.
- The results page shows your place and name, with buttons to change the name or leave. Leaving, or unticking, lasts until you tick the box again.
- Anyone already on the board keeps their name. Nobody is added for a route they finished, or had started, before this.
- If the leaderboard can't be reached, the results page says so and offers "Try again".
- Privacy, Settings and the leaderboard page say plainly that it's on by default, what others can see and how to delete it.
- Worker (pasted in on 25 December 2026): about 35,000 random names instead of 900, and opening the board reads about 200 rows however many people play, instead of 8 for every score.

## 1.2.1 (24 December 2026)

- The locker no longer uses more and more memory as you try outfits on (about 10 MB a tap before, now nothing), which very likely caused the climber to vanish and the page to freeze.
- Tapping quickly in the locker changes the words at once and only draws the latest outfit.
- If a phone takes the 3D picture away while the locker is open, it comes back in the outfit being tried on. Before, it could come back broken. If it can't come back, the flat climber steps in.
- The results page only says a move "beat you" if it did. Jugs get their own button, "Find something rarer".
- An email address for bugs, missing answers and feedback, on the home screen, How to play, Privacy and Settings.

## 1.2.0 (24 December 2026)

- Four new pages: types of climbing holds (with pictures from the game's own wall), an A to Z of climbing terms, climbing grades explained with conversion tables, and a 20-question climbing quiz. Each links to the others and to today's route.
- Links to them at the bottom of the home screen and on How to play.
- Two small corrections to word meanings in the game: Friends made cams popular but weren't the first ever sold, and a figure four is used in mixed climbing as well as ice climbing.
- The "off route" page now looks right at any address.
- Nothing about playing, scoring or saves has changed.

## 1.1.1 (24 December 2026)

- Google can read the game. The first screen's words are in the page itself, so they also show sooner on a slow phone, and the game takes over without anything moving.
- A clearer title and description, link-preview details for every page, and facts for Google about the game (free, plays in a web browser).
- `sitemap.xml`, which keeps itself in step with the real pages, `robots.txt`, `favicon.ico`, and the files that prove to Google and Bing who owns the site.
- Nothing about playing, scoring or saves has changed.

## 1.1.0 (24 December 2026)

- The AI answer checker, leaderboard and player counts are on. The game now talks to the Crimpossible Worker.
- An answer the checker couldn't test is never shown as wrong: it says "Not checked", and the results page says it couldn't be checked.
- The "Put it on the board" form only shows for today's route.
- The privacy page says exactly what's sent, what's kept and where it runs.
- The tests never use the real Worker.

## 1.0.0 (launched 24 December 2026)

- First version: the Daily (seven prompts), Bouldering, Projects, Archive, Logbook with trophies and weekly summary, Locker, leaderboard, owner's stats page, AI answer checker, offline play.
- The Print look: a 3D gym drawn like a printed comic, with a climber who reaches, slips and celebrates. Flat drawings step in where 3D can't run.
- The climber climbs like a real one: legs push before arms reach, a proper grip for each kind of hold, toes on holds, smears on bare wall, a swing when the feet cut loose, chalk-ups and shake-outs.
- A climber you can make your own (body, face, hair, headwear, clothes, patterns, colours), on one screen with arrows beside each part.
- 157 prompts and about 11,100 answers.
