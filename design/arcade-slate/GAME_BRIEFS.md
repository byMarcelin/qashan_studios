# Ten game ideas and five build briefs

The brief is a solo indie game that feels good on the first move and gives the player a reason to make that move better ten minutes later. Each concept has one main action. Course layout, tempo, or timing supplies the progression. Three agents generated concepts in separate lanes, then challenged each other’s strongest pitches with beginner and skilled runs on the same layout.

## What carried over from the references

- **R.E.P.O.** makes a physical action consequential. How you carry the thing matters as much as reaching the exit. For this slate I looked for similarly readable physics with stakes that work for one player. [R.E.P.O. on Steam](https://store.steampowered.com/app/3241660/R.E.P.O./)
- **MECCHA CHAMELEON** turns its action into the clip. Painting your body changes what a spectator can see. Every shortlisted game needs a visible cause and result you can understand with the sound off. [MECCHA CHAMELEON on Steam](https://store.steampowered.com/app/4704690/MECCHA_CHAMELEON/)
- **PEAK** makes the line you take matter. **Super Meat Boy** gets mileage out of demanding different execution from familiar controls. I used those ideas to judge whether the same verb could carry several different levels. [PEAK developer page](https://landfall.se/peak) · [Super Meat Boy on Steam](https://store.steampowered.com/app/40800/SuperMeatBoy/)
- **Five Nights at Freddy’s** gets tension from limited power and obvious danger. **Angry Birds** and **Cut the Rope** make the main action visible at a glance. I took the clarity and consequence as design tests. [Five Nights at Freddy’s on Steam](https://store.steampowered.com/app/319510/Five_Nights_at_Freddys/) · [Rovio games](https://www.rovio.com/games/) · [Cut the Rope developer page](https://www.zeptolab.com/games/cut-the-rope)
- **The Binding of Isaac** puts its central action through changing rooms. **Cult of the Lamb** gives a run a satisfying return. The useful small-scale version is a payoff that visibly follows from the run, such as the junkyard sign lighting up when you finish a route. [The Binding of Isaac on Steam](https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/) · [Cult of the Lamb publisher overview](https://www.devolverdigital.com/propaganda/become-the-mighty-lamb-of-god-in-cult-of-the-lamb-ascending-in-2022)

## Screen of all ten ideas

Each factor is scored from 1 to 5. **Read** means the first meaningful input and its purpose are visible. **Loop** measures how much room the same input has for satisfying improvement. **Clip** measures whether a three-second silent shot tells a story. **New** considers the closest known games and how much the design differs. **Fit** measures how easily a small team can build and tune the full interaction. Loop counts twice. Ties break by loop, then first-move clarity. The scores come from design walkthroughs and comparisons. Enjoyment and shareability still need live tests.

| # | Concept, genre, and setting | Read | Loop | Clip | New | Fit | /30 | Verdict |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 01 | **Scrap Spit** · 2D action · junkyard. Scoop metal with a plow and spit the whole load through breakable drums. | 4 | 4 | 5 | 2 | 5 | 24 | **Build #5.** The shot is clear. The carry has to change how you drive or collecting is busywork. |
| 02 | **Jetline** · 3D traversal · rooftop ventilation ducts. Steer a falling courier into columns of rising air. | 4 | 3 | 5 | 3 | 3 | 21 | Cut. A centered boost looks excellent. Course tests need a low skim and a full boost to feel meaningfully different. Otherwise you just aim at the center of every column. |
| 03 | **Petal Push** · 2D cozy action · floating gardens. Fly a beetle whose forward gust herds petals into bare flowerbeds. | 5 | 3 | 4 | 3 | 5 | 23 | Cut. A fast, concentrated sweep is prettier than tracing the walls. Both still clear the bed, and the slow sweep can become the reliable answer. |
| 04 | **Whipwake** · 2D precision sport · neon harbor. Turn a speedboat to swing a tethered buoy through glass rings beyond the boat lane. | 5 | 5 | 4 | 3 | 4 | 26 | **Build #2.** The tail gives every turn a consequence. The course must reward reading and leading the swing. |
| 05 | **Polish After Dark** · 3D horror chase · closed cinema. Drive a floor buffer and leave a shiny route the creature can use to chase you. | 4 | 5 | 5 | 4 | 4 | 27 | **Build #1.** The player creates the danger in real time. The escape has to be visible and earned. |
| 06 | **Rivet Drop** · 2D precision action · foundry shaft. Fall, tuck, and ricochet off angled anvils to reach the bottom. | 4 | 5 | 4 | 3 | 5 | 26 | **Build #3.** One missed angle can teach you exactly what to try again. The bounce has to feel consistent. |
| 07 | **Running Soup** · 2D physical delivery · night market. Carry hot soup fast enough to serve it while keeping the bowl full. | 5 | 4 | 4 | 1 | 5 | 23 | Cut. Braking early versus spilling on a corner creates a real skill gap. The slosh and cooling race already exist together. |
| 08 | **Tailcoat Trouble** · 2D dexterity comedy · ballroom. Swing a waiter’s weighted coat to slap runaway carts into a freight elevator. | 4 | 4 | 4 | 3 | 4 | 23 | Cut. A well-aimed side swing is funny. Spinning in place sweeps the same area, and Whipwake gives this kind of timing a clearer course. |
| 09 | **Breakfast Downhill** · 3D physics action · oversized kitchen ramps. Flip an egg over a rail and steer the rolling skillet underneath to catch it. | 5 | 4 | 5 | 4 | 4 | 26 | **Build #4.** The joke is visible before the catch. Catching has to be predictable enough to practice. |
| 10 | **Mop Your Tracks** · 2D survival chase · haunted supermarket. Erase the muddy trail the ghost uses to follow you. | 4 | 3 | 4 | 4 | 4 | 22 | Cut. Wiping at a fork can create a chase reversal. Holding the mop through ordinary aisles risks becoming a permanent safety switch. |

The closest comparison for Running Soup is direct. The designer’s *Hot Soup, Cold Peak* uses slosh and cooling together. *Soup Drive* also uses spillable soup delivery. The original pitch falls out of the five on originality. [Hot Soup, Cold Peak developer page](https://velegames.itch.io/hot-soup-cold-peak) · [Soup Drive developer page](https://andreavioli.itch.io/soup-drive)

## Instructions for the five build agents

Build only your assigned game. Use a standalone HTML entry point in the specified folder. Match the assigned 2D or 3D format. Use keyboard-first controls and original visuals. The arrow keys handle movement in every game. Only the two briefs that specify Space use it as a gameplay action.

Import `mountGame` from `../../base/arcade-kit.js`. The shell provides menus, pause, retry, game settings, input and level progression for both batches. Read [the shell API](../../base/ARCADE_KIT.md) before wiring the first level.

Import `mountGame` from `../../base/arcade-kit.js`. The shell provides menus, pause, retry, game settings, input and level progression for both batches. Read [the shell API](../../base/ARCADE_KIT.md) before wiring the first level.

- **Menus.** Boot to a title screen with a focused **Play** button, **Level Select** after the first clear, and **Settings** for sound and reduced screen shake. Use arrows to move focus and Enter to confirm. Esc pauses with Continue, Restart Level, and Main Menu. On success, offer Next Level and Play Again. On failure, offer instant retry. Store cleared levels and best results under a game-specific key.
- **Tutorial.** Level 1 teaches through play. Put the objective and the first action in the starting view. Use one short prompt placed near the thing to act on. Let a new player repeat it safely, clear it in roughly 20 seconds, and revisit it from Level Select. Every failure farther in should show what caused it. A player should be able to start the next attempt in about a second.
- **Levels.** Build six compact levels per game, including the tutorial. Make the first three playable before polishing the full six. New layouts should change timing, approach angle, or recovery using the same controls and rule. Give every level a clear finish. Make the first three useful inside a three-minute playtest.
- **Graphics and feel.** Follow the art direction in your brief. Set the camera so the player, target, and action stay in view together. Distinguish the safe path, objective, and danger by shape and light as well as color. Make contact, acceleration, and failure legible. Use a small palette, authored lighting and purposeful effects for a finished look. Give the decisive action its own synthesized sound.
- **Acceptance.** Verify title through play, one keyboard-only tutorial clear, a later clear, a failure and fast retry, pause and resume, and a saved level unlock after reload. Record a three-second silent gameplay shot from the specified beat. Log which checks you actually ran.

### Build 1 · Polish After Dark

**Folder** `next-prototypes/polish-after-dark/index.html`

**Genre and look.** 3D survival horror in a closed cinema. Use a fixed overhead three-quarter camera, sodium lobby lights, dark burgundy carpet edges, dull dust, reflective terrazzo, and a creature with a long silhouette you can identify at a glance. The clean stripe gets the strongest highlight in the scene.

**Loop.** Arrows steer a floor buffer with a short, controllable glide. Sweep the visible scuffs and head for the exit. The creature runs only on polished floor. The second you connect its strip to yours, you have handed it a route. Mark the connection with a brief visible reaction before it accelerates. Leave enough space for a deliberate escape.

**Opening and clip.** A practice scuff is directly ahead. Cleaning it reveals a glossy stroke. The creature waits visibly across a narrow dirty seam. In the later clip, your buffer bridges the seam, a black shape hits the new stripe, and you steer off into dust at the far end. Keep the stripe and both characters in frame.

**Level order.** A safe sweep, a seam-crossing drill, an open lobby, a seating aisle, a two-door corridor, and a final long pass with two exit angles. The required scuffs must eventually touch the creature’s path. At least one escape should be visible before the connection.

**Paper test and cut line.** A beginner joins the seam from the near side and keeps going straight into a chase. A practiced player approaches the same last scuff from the far side, connects it, and peels onto the dusty exit lane as the creature takes the shine. If circling the perimeter can finish every quota, or connection means instant death, the level fails. Use a small occupancy grid for the buffer strip and the creature’s route. Cleaning horror has existing games such as *Paranormal Cleanup*. The visible path you create is the piece that has to carry this one. [Paranormal Cleanup on Steam](https://store.steampowered.com/app/2197890/)

### Build 2 · Whipwake

**Folder** `next-prototypes/whipwake/index.html`

**Genre and look.** 2D precision sport in a neon marina at night. Top-down framing, dark navy water, a white wake, a bright taut rope, chunky glowing rings and sharp glass spray. The boat and the buoy should read as two separate bodies when the video is cropped to a phone screen.

**Loop.** Up accelerates, Down brakes, Left and Right steer. Drive forward through the canal and whip the boat’s trailing buoy through outboard targets. Only the buoy can hit a ring. Keep the tether length consistent and show tension. A good early turn loads the rope and a clean straighten or reversal releases a wide swing.

**Opening and clip.** Give the player a single wide bend and one oversized ring on the outside of it. The three-second clip shows a hard turn, the rope pulling taut, and the same swing smashing two rings. Keep the boat and the weight in that shot.

**Level order.** One wide target, two on one side, alternating banks, a jetty that crowds the inside of the turn, a long S-bend, and a tight final course. Each course has a visible finish and each ring gets one pass. Use mild forward drift and one chance per ring so the player cannot park and oscillate to farm hits.

**Paper test and cut line.** A beginner steers directly at the off-lane ring and scrapes the bank. A practiced driver enters from the other side, leads the turn, and hits both offsets without stopping. Test whether the same inputs produce the same swing on repeated attempts. The close comparison is the basic pleasure of swinging a vehicle’s heavy tether in *Heavy Swing*. This design earns its place through course lines and learning to lead the weight. [Heavy Swing on Google Play](https://play.google.com/store/apps/details?id=com.sprungerstudios.heavyswing)

### Build 3 · Rivet Drop

**Folder** `next-prototypes/rivet-drop/index.html`

**Genre and look.** 2D precision descent through a blazing foundry. Give the dark shaft hard silhouettes, pale angled anvils, amber brittle slag, and one bright iron rivet. Use a short camera lead down the shaft so the next landing is visible before the player commits.

**Loop.** Left and Right steer while falling. Tap Down to tuck for one committed plunge until the next impact, with much less air steering. Angled anvils turn incoming speed into a lateral rebound. Hit brittle slag at speed to cut through to the preferred line. Reach the bottom. A missed angle can put you on a slower recovery ledge.

**Opening and clip.** Start above one broad slanted anvil with a glowing row of slag beside it. The first Down press shows a compact silhouette, a hard landing, a fast sideways ping, and sparks through the slag. Show the whole rebound in one shot.

**Level order.** One broad slope, two slopes, a shallow recovery, opposed slopes, a longer drop into a short ramp, and a final chain with two valid lines. Progress through angle and timing. Reuse the same three surfaces throughout.

**Paper test and cut line.** On the same two-ramp layout, the beginner steers late and lands shallow, then can take the recovery chute. The practiced player lines up early, tucks into the first slope, regains steering afterward, and lines up the next plunge. Holding Down must never produce the best line on its own. Use stable collision normals so players can learn a bounce. *Downwell* is the nearest clean point of comparison for vertical descent. Here the reason to replay is the angle of impact and a visibly continuous chain. [Downwell on Steam](https://store.steampowered.com/app/360740/Downwell/)

### Build 4 · Breakfast Downhill

**Folder** `next-prototypes/breakfast-downhill/index.html`

**Genre and look.** 3D arcade physics on oversized kitchen service ramps. Use sunny enamel tiles, stainless rails, a dark skillet, and one bright yolk. A steady elevated chase camera keeps the pan, egg and landing shadow visible.

**Loop.** The skillet rolls downhill. Left and Right steer across the ramp. Up adds speed and Down brakes. Space flips the egg. The egg inherits the pan’s heading and some of its speed. Send it over the railing while steering the skillet along the lower route to catch it. Deliver the egg onto the plate at the end.

**Opening and clip.** Start with a wide practice catch and one low rail in view. Show the landing shadow and give the first catch a generous rim. The three-second shot follows the egg clearing the rail as the pan banks around, then catches it right at the rim.

**Level order.** A straight low rail, a shifted catch, a bend under the rail, a faster approach, two rails in quick succession, and a final run with alternating sides. Change the path and the catch angle while keeping flip strength and controls consistent.

**Paper test and cut line.** In the same section, the beginner flicks too soon or brakes after launch and watches the egg land ahead. The practiced player sets a lateral heading before launching and meets the landing shadow. If a single marked launch position solves every rail, or players consistently blame the camera for a miss, cut it. Use deterministic ballistics and a simple circular catch volume. *Pan Drivers Burger* is a nearby driving-and-cooking comparison. Here the level is decided by whether you can reunite two visible trajectories. [Pan Drivers Burger on Steam](https://store.steampowered.com/app/3331710/)

### Build 5 · Scrap Spit

**Folder** `next-prototypes/scrap-spit/index.html`

**Genre and look.** 2D tactile action in a scrapyard under orange work lights. Top-down or slightly tilted framing, a chunky plow, colored scrap, hollow painted drums and a brief metal burst. A full scoop should visibly squash toward the ground when you skid.

**Loop.** Arrows drive a small plow. The front blade scoops loose metal as you drive over it. Weight builds up and makes the plow turn wider. Space ejects the entire load in one shot along your heading. Use a light burst on one drum or build heavier momentum and line up a shot through two. The goal is to clear the marked drums in each course. Keep the hopper small and the material visible.

**Opening and clip.** Present one silver scrap ribbon, a wide path, and two drums already lined up. After the first scoop, show a single Space hint. The clip is one fluid plow turn, a squeezed clump of metal, and two drums crumpling.

**Level order.** Straight scoop and fire, a broad loaded turn, offset drums, moving drums, a narrow firing window, and a final run rewarding an on-the-move chain. Give a quick return shot once the round clears, such as the yard sculpture lighting up from the recovered metal.

**Paper test and cut line.** A beginner fills up in a straight line, turns too late and wastes the whole pile. A practiced player starts turning while half loaded, takes the rest of the scrap on the approach, and fires through both drums without stopping. If stationary gathering and point-blank firing consistently wins, the driving has become an errand. Simulate one mass plus cosmetic clumps. *Blinx* already collected junk and fired it out. The advantage to prove here is that scooping, steering under load and aiming feel like one continuous action. [Blinx instruction manual scan](https://db.hfsplay.fr/files/2020/12/02/Blinx_The_Time_Sweeper_2002_Microsoft_XBOX.pdf)

## How to choose a winner once they run

Give each of five fresh players the same three-minute window per game, with the order shuffled. Show each silent clip before its game and ask what happened in one sentence. During play, record time to the first successful use of the mechanic, an unprompted retry, and whether the player can tell you what they would change after a miss. Use the same checkpoints for all five.

Aim for four of five players to understand the first action within 20 seconds and at least three of five to choose another attempt. Then look at whether they can explain an improved second attempt. A clip can earn an initial click. The game earns the next run when players know what they can do better.
