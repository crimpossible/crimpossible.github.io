# The recap

One route, or a week of them. Two small files with the same name go in `recap/`, and nothing else changes: `node recap.cjs recap/<name>`, then `bash finish2.sh recap-<name>`.

**`<name>.txt`** is exactly what “Copy as text” gives on the Videos tab of `stats.html` (version 1.15.0). Never edit it. Names, scores, grades and places come only from there, and it only lists people who can be shown.

**`<name>.json`** is what's picked by hand:

```json
{ "real": true, "prompt": 108, "opens": "Toilet cistern", "nobody": "Piano", "no": "Wi-Fi" }
```

- `prompt`: the prompt's number in the bank.
- `opens`: the funny answer the film opens on. Either one the export says nobody caught, or one it gives a number for (at least 3 people). The label follows: “Nobody said” or “5 people said”.
- `nobody`: another answer nobody caught, worth 100.
- `no`: something that doesn't count, from the bank's own `x:` list for that prompt, so it can't be a player's typed words.
- `real`: leave it out and the sample mark stays on.

The film works out the rest: the most common answer, the top three who can be named (with their real places, gaps and all), and every name that can be shown, 36 to a screen.

It stops if a line isn't one the export writes, an answer isn't in the bank or has the wrong points, a place or grade doesn't add up, a name fails the board's filter, or an answer and a name would be on screen together. `real` is refused if the scores can still change, the copy is over a day old, or any made-up player is in it. Climbers' outfits are picked by the script: they're nobody's own. Git ignores real files, because they hold players' names.

## A week

“Get the 7 days up to it” gives seven separate routes. It doesn't say who did best over the week, so the film stops. It works as soon as the export adds this at the end of the copied text:

```
BEST OF THE 7 DAYS, 2027-01-04 to 2027-01-10
Climbers: 57
On the leaderboard: 49
Place, name, score, grade
1, Fabled Yak, 525, 8b
3, Tricky Flake, 480, 8a
```

- One line for each player, never two, joined by player in the Worker and not by name.
- The score is their highest among the routes they can be named for, and the grade is that route's.
- The place is 1 + how many players on the board have a higher best that week, whether or not they can be named.
- `On the leaderboard` counts different players. `Climbers` can be the same number, because finishes are counted without saying who, so one person finishing seven routes counts seven times.

`node recap.test.cjs` checks all of this. `node --no-warnings recap-sample.cjs <folder with version 1.15.0>` makes the samples again, by sending made-up climbers through the real Worker and export.
