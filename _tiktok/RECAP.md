# The weekly recap

One file holds the week. Swap it and nothing else changes: `node recap.cjs recap/<file>.json`, then `bash finish2.sh recap-<file>`.

```json
{
  "source": "crimpossible export",
  "exported": "2027-01-11T09:00:00Z",
  "from": "2027-01-04",
  "to": "2027-01-10",
  "climbers": 14,
  "names": [["Fabled Yak", 525, "8b"], ["Crimpy Caracal", 505, "8a+"]],
  "said": { "108": { "Door frame": 5, "Shelf": 2, "Piano": 1, "Toilet cistern": 1 } },
  "picks": { "prompt": 108, "hook": "Toilet cistern", "no": "Wi-Fi" }
}
```

From the export:
- `source`: always `crimpossible export`. Made-up weeks say `made up`.
- `exported`: when it was made, after the week has ended.
- `from`, `to`: the seven days.
- `climbers`: how many different people finished a Daily that week. That many are drawn on the wall.
- `names`: only people who can be shown, as `[name, score, grade]`. The score is each person's best Daily of the week, out of 700. Any order; ties are shown as joint. Players level on points beyond third place are left out in the order given, so put whoever got there first at the top.
- `said`: for each prompt number, how many gave each listed answer, by the answer's first name in the bank. Totals only.

Filled in by hand, under `picks`:
- `prompt`: the prompt number the video is about.
- `hook`: the funniest answer somebody gave to it.
- `no`: something that doesn't count. It has to be on the bank's own `x:` list for that prompt, so it can't be a player's typed words.

The film works out the most common answer and the rarest one itself.

It stops if anything else is in the file, an answer isn't in the bank, a grade is wrong, a name fails the board's filter, or an answer and a name would be on screen together. The `Sample` mark is on unless `source` is the real export, and a file with any of the made-up players in it can't be passed off as real. Climbers' outfits are picked by the script: they're nobody's own. Real weeks hold players' names, so git ignores them.

`node recap.test.cjs` checks those rules. `node recap-sample.cjs` makes the made-up weeks again.
