# The gym and the climber: how they're made and where everything came from

`CLAUDE.md` says what each file in this folder does. `files/` holds the models (`.bin`) and pictures (`.webp`). The ones ending in `_s` are small, for a climb to start with.

## Making the art again

The models and pictures are made in Blender and Python by `tools/art/`, never by hand. They work in `/tmp/crimpossible-art`, and need the MakeHuman data there as `data/`: `npm pack ara3d-data@1.4.0`, unpack it, and copy its `assets` folder. Run everything from `/tmp/crimpossible-art`.

1. The climber: `blender -b -P build_fig.py`, then `build_kit.py` (the locker: clothes, hair, hats and the four shapes), then `export_fig.py`. `pack.py out/climber.bin gym/files/climber.bin`, and the same for `kit.bin`.
2. Their colours: `tex_fig.py`, `tex_paint.py`, then `tex_kit.py`.
3. The people watching, the hall and the wall: `build_folk.py`, `build_gym.py`, `tex_folk.py`, `tex_hall.py`, `tex_wall.py`, then `packtex.py`.
4. If a hold, a hand or a finger changed: `node tools/art/fit_grips.mjs`, which closes the real skin on the real holds and writes `grips.mjs`.

## Outside material

| What | From | Licence |
| --- | --- | --- |
| The climber: body shapes, skeleton, skin, eyes (`eyes_low-poly`), eyebrows (`eyebrow003`), hair (`ponytail01`, `short02`, `rehmanpolanski_hair_bun_brown`, `culturalibre_hair_01`), T-shirt and jeans (`casualsuit01`). The people watching: bodies, hair, clothes and trainers | MakeHuman data (makehumancommunity.org), read from the npm package `ara3d-data` 1.4.0. Released in September 2020 by Data Collection AB, Joel Palmius and Jonas Hauquier. Some hair and clothes are from the MakeHuman community's CC0 packs, by Margaret Toigo, Elvaerwyn, rehmanpolanski, culturalibre and others | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): free for any use, no credit needed |
| Drawing library, and fflate inside it for unpacking | three.js 0.188 (threejs.org), fflate | MIT |

The MakeHuman logos are painted out, and the unclothed parts of the skin pictures are blanked. The movement data in that package was not used.

Made for Crimpossible: the hall and its light, the wall, the holds, the climbing shoes, the chalk bag, the hoodie, shorts, leggings, joggers, hats, glasses, headscarf, curls and beard, all movement and the style. Nothing was copied from another game.

## How far joints go (`RANGE` in `body.mjs`)

- Hip, knee, ankle, shoulder, elbow: [CDC Normal Joint Range of Motion Study](https://archive.cdc.gov/www_cdc_gov/ncbddd/jointrom/index.html) (Soucie and others, 2011), read through reference tables that quote it: [PT3AZ](https://www.pt3az.com/learn/normal-range-of-motion-by-joint-reference-chart), [MotionArc](https://motionarc.ai/resources/normal-range-of-motion/), [Zdrovia](https://www.zdrovia.ca/resources/range-of-motion-norms/), [Holsman](https://holsmanwellness.com/tools/range-of-motion-norms/).
- Forearm, wrist side to side, ankle roll: the US Department of Veterans Affairs table, quoted in the same places.
- Ankle with weight on it bends further than off the ground: [PubMed 41723909](https://pubmed.ncbi.nlm.nih.gov/41723909/), [PubMed 30321953](https://pubmed.ncbi.nlm.nih.gov/30321953/).
- The shin only turns with the knee bent: [PMC3264542](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3264542/), [Wikipedia, Knee](https://en.wikipedia.org/wiki/Knee).
- The shoulder blade gives one degree for every two of the arm: [Physiopedia](https://www.physio-pedia.com/Scapulohumeral_Rhythm).
- How heavy each part of the body is: Winter, *Biomechanics and Motor Control of Human Movement*.
- A few go a little past the average person: hip out with the knee bent (68 degrees) and hip bend (134), as climbers train both. The neck stops at 66 degrees, inside Noah's 70.

## Climbing technique

Read in full: Wikipedia's [Glossary of climbing terms](https://en.wikipedia.org/wiki/Glossary_of_climbing_terms) and [Climbing technique](https://en.wikipedia.org/wiki/Climbing_technique).

The sites below couldn't be opened from the build machine, so only the parts a search shows were read. Worth a look by someone who climbs:

- Flags: [Climbing House](https://climbinghouse.com/flagging-technique-guide/), [Climbing](https://www.climbing.com/skills/flagging/), [The Climbing Primer](https://theclimbingprimer.com/posts/what-is-flagging-in-climbing), [Send Edition](https://sendedition.com/when-to-flag-in-climbing-and-how-to-do-it-with-videos/), [Philadelphia Rock Gyms](https://philarockgym.com/climbing-techniques-what-is-flagging/)
- Heel and toe hooks: [EMS](https://EMS.com/rock-climbing-technique-heel-and-toe-hooks), [Climbing](https://www.climbing.com/skills/rock-climbing-how-to-heel-hook/), [Training for Climbing](https://trainingforclimbing.com/?p=11989), [Sportrock](https://www.sportrock.com/amp/basics-of-footwork), [Gripped](https://gripped.com/?p=48289), [Advnture](https://advnture.com/features/heel-hook)
- Dynos and deadpoints: [FrictionLabs](https://frictionlabs.com/blog/connors-world-dynoing-basics), [Movement](https://blog.movementgyms.com/what-is-a-dyno-and-how-to-do-one-successfully), [TrainingBeta](https://trainingbeta.com/?p=14037)
- Sidepulls, gastons, underclings, rock-overs: [UKClimbing, Neil Gresham](https://www.ukclimbing.com/articles/page.php?id=12172), [VDiff](https://www.vdiffclimbing.com/sport-technique-movement/), [REI](https://www.rei.com/learn/expert-advice/climbing-techniques.html)
- The five kinds of hold: [REI](https://www.rei.com/learn/expert-advice/climbing-holds.html), [La Fabrique Verticale, slopers](https://lafabriqueverticale.com/en/how-to-climb-slopers/), [Climbing, grips](https://www.climbing.com/skills/master-these-4-grip-techniques-for-safe-efficient-and-successful-sending/)
