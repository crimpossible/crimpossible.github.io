# Art drafts: what's here and where it came from

Three drafts of new art for Noah to choose from. Nothing in the live game uses this folder.

- `index.html`, `page.css`, `page.js`, `text.js`: the comparison page. It also needs the game's own `fonts/`, plus `gym.js` and `art.js` as `files/today.js` and `files/today-art.js`. They are added when the page is published, not copied here.
- `src/`: the drawing code. `scene.js` is shared, and `look-a.js`, `look-b.js` and `look-c.js` are the three styles. It is bundled with the game's own `gym/sim.mjs` and `gym/grip.mjs` into `files/stage.js`.
- `files/`: the models (`.bin`) and pictures (`.webp`), made in Blender and Python.
- `tools/`: the scripts that made the models, light and pictures, and took the screenshots. They still point at the temporary folder they ran in, so the paths need changing before the full version uses them.
- `pics/`: screenshots of the real game with each draft in place, beside today's.

## Outside material

| What | From | Licence |
| --- | --- | --- |
| Body shapes, skin, eyes, eyebrows, hair, casual clothes and trainers of the climber and the people watching | MakeHuman data (makehumancommunity.org), read from the npm package `ara3d-data` 1.4.0. Released September 2020 by Data Collection AB, Joel Palmius and Jonas Hauquier, with some clothes and hair from the community's CC0 packs | CC0 1.0 |
| Drawing library | three.js 0.188 (threejs.org) | MIT |

The MakeHuman logos are painted out, and the unclothed parts of the skin pictures are blanked. The movement data in that package was not used.

Made for Crimpossible: the hall and its light, the wall, the holds, the climbing shoes, the chalk bag, all movement, and all three styles.

Nothing was copied from Skedaddle. The site couldn't be opened from the build machine, so the brief's description was the only reference.
