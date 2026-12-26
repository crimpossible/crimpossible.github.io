# Draft B, the graphic novel: what's here and where it came from

Noah chose this look out of three. This is the sample for Noah to check before the full version. Nothing in the live game uses this folder.

- `index.html`, `page.css`, `page.js`, `text.js`: the review page. It also needs the game's own `fonts/`, added when the page is published.
- `src/`: how the climber moves and is drawn, bundled into `files/stage.js`.
  - `body.mjs`: bones, joints and how far each goes, weight, and the sums that find a position a person could really be in.
  - `route.mjs`: the setter. Where the holds and footholds go, and what each gap asks for.
  - `choose.mjs`: the climber's head. Every sensible way of making each catch, what it costs her, and the easiest one, with the next hold in mind. The same day and the same catches always give the same moves.
  - `plan.mjs`: works the chosen move out with her real body. If her arms or legs turn out too short for it, she takes the next easiest.
  - `climb.mjs`: the moves in time, the catch, misses, rests, chalk and shaking out.
  - `think.js`: runs `plan.mjs` away from the picture, so working out the next move never holds a frame up. Bundled into `files/think.js`.
  - `places.mjs`: the routes and single moves the review page plays.
  - `hands.mjs`: how each hand takes each hold, looked up in `grips.mjs`, which `tools/fit_grips.mjs` makes by closing the real skin on the real holds (measured with `tests/skin.mjs`). `vec.mjs`: small sums, written to be quick. `shapes.js`: the holds. `rig.js`: from joints to the skin.
  - `scene.js`, `look-b.js`, `hall.js`, `folk.js`: the wall, the style, the gym and the people watching.
- `files/`: the models (`.bin`) and pictures (`.webp`), made in Blender and Python. `b_fig_n`, `s_fig` and `s_wall` are the light ones a climb can start with.
- `tools/`: the scripts that made them. They still point at the temporary folder they ran in, so the paths need changing before the full version uses them.
- Test: `node tests/gym.test.cjs climber` (add a number for how many whole routes to climb and measure).

## Outside material

| What | From | Licence |
| --- | --- | --- |
| Body shapes, skeleton, skin, eyes, eyebrows, hair, casual clothes and trainers of the climber and the people watching | MakeHuman data (makehumancommunity.org), read from the npm package `ara3d-data` 1.4.0. Released September 2020 by Data Collection AB, Joel Palmius and Jonas Hauquier, with some clothes and hair from the community's CC0 packs | CC0 1.0 |
| Drawing library, and fflate inside it for unpacking | three.js 0.188 (threejs.org), fflate | MIT |

The MakeHuman logos are painted out, and the unclothed parts of the skin pictures are blanked. The movement data in that package was not used.

Made for Crimpossible: the hall and its light, the wall, the holds, the climbing shoes, the chalk bag, all movement and the style. Nothing was copied from Skedaddle. The site couldn't be opened from the build machine, so the brief's description was the only reference.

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
