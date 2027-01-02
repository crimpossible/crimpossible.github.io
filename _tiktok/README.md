# TikTok films

Renders the @crimpossible videos from the real game. Folders that start with `_` are left out of the live site by GitHub Pages, and nothing in the game loads this one. Finished files go in `out/`, which git ignores.

```bash
export NODE_PATH=$(npm root -g)
node shoot.cjs a; node shoot.cjs b; node game.cjs
bash finish.sh
```

- `a.js`, `b.js`: films A and B, on a small stage (`stage.html`, `stage.js`) built from the game's own gym, tape and answer matcher.
- `c.js`, `game.cjs`, `game.css`: film C, which plays a past route in the real game on a clock that moves a frame at a time. It never talks to the Worker.
- `node shoot.cjs a 0,0.5,1` or `node game.cjs 0,0.5,1` saves just those moments as pictures.
- `4.js`, `5.js`, `6.js`: films 4 to 6, on the same stage. `for i in 4 5 6; do node shoot.cjs $i; done; bash finish2.sh` makes them, each under 9 MB for the upload tool.
- `sound.py` makes every sound. `finish.sh` adds it, then checks the files, and stops if any part is silent.
- A film stops with an error if a prompt, an answer or its points no longer match the bank, or if words leave the area TikTok's buttons don't cover (estimated positions).
- Before filming a prompt, check `schedule.json`: it shouldn't be due soon.
- `recap.cjs`, `recap.js`, `crowd.js`: the recap of a route or a week, with everyone on one wall. See `RECAP.md`.
