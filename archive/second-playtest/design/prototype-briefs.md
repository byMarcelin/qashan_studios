# Ten single-player browser prototypes

Each assignment owns its standalone page under `solo-prototypes/<game-id>/index.html`. The 2D games use Canvas 2D. The 3D games use primitive meshes and Three.js via a pinned CDN import. Use code-generated visuals and Web Audio. Boot into the playable scene and restart with R. Put the core rule in view immediately and demonstrate a second decision that depends on what the player did first. The common target is one focused coding session and enough play for a three-minute first impression.

## 1 · Waxfall

**2D physics adventure in a city made of wax.** Wax melted out of a structure settles into permanent terrain below. Start in two linked rooms and model wax as exact grid units. Move and jump with WASD, aim with the mouse, and hold click to melt. Preview the receiving well where the wax would settle.

**Five-second capture.** At 0–1.5s a chunk drops out of the overhead bridge and splashes into the missing stair step. At 1.5–3s the step hardens while the hole above stays open. At 3–5s the player takes the new path.

**Proof.** The same six-unit starting bridge supports two routes. Moving two units fills a narrow upper landing and keeps the high shortcut. Moving four into the lower mold creates safe stairs and loses the shortcut. Make the next room inherit the route choice. Count all wax before and after both solutions and verify recovery with a room restart. A finished game can build several connected blocks out of the same vents, channels, and molds.

## 2 · Vacancy Shift

**3D systemic horror in a condemned apartment tower.** Powered apartments are pinned in a shaft. Cut a circuit and the furnished room drops into a lower socket. Use WASD, mouse look, and E for breakers. Build two room shells, three landing levels, and one readable threat moving on a short route.

**Five-second capture.** At 0–1.5s a breaker sparks, a furnished kitchen goes black and drops a floor. At 1.5–3s it settles under a different landing. At 3–5s the player steps through the relocated door as a silhouette appears on the other side.

**Proof.** The player can ride one room to reach the exit quickly in the threat’s sightline, or drop its vacant neighbor to make a longer, safer bypass. Both approaches require changing position to reach a breaker. Confirm an exit or recovery control at each landing and preserve player placement when they ride a room. A commercial chapter can reuse the same shaft, apartment kits, and differently placed circuit panels.

## 3 · Light Theft

**2D turn-based heist in a museum whose lights are the valuables.** A socketed lamp supports the tiles it illuminates. Once bagged it goes dark and counts as loot. Use arrows or WASD to move, E to take an adjacent lamp, and Space to wait. Each action advances a visible patrol.

**Five-second capture.** At 0–1.5s the thief lifts a gold lamp and a luminous catwalk falls away. At 1.5–3s a guard reaches the dark gap and stops. At 3–5s the thief slips across the blue-lit shortcut.

**Proof.** In one compact gallery, leaving blue powered after stealing gold preserves a three-turn exit. Stealing both forces a seven-turn stone hall past the patrol, with a higher payout. Preview the exact disappearing tiles. Confirm both exits work and the two-lamp route needs something more than walking straight through. The commercial case rests on extraction decisions across connected galleries. Illuminated terrain has a direct precedent in *Closure*. [Closure](https://blog.playstation.com/2011/08/25/closures-mind-bending-puzzles-hit-psn-next-spring/)

## 4 · Black Ice Freight

**2D logistics strategy across a frozen salvage harbor.** Every loaded sled permanently subtracts its weight from the capacity of each ice tile it crossed. Select cargo and draw a route with the mouse. Offer one sled at a time, two crossings, visible travel cost, and three orders.

**Five-second capture.** At 0–1.5s a loaded sled clears a weak tile and it shears off behind the runners. At 1.5–3s the route visibly breaks in two. At 3–5s the player traces the longer route around the opening.

**Proof.** The fast route takes two turns and has three units of total capacity. The long route takes five turns. Medicine weighs one and is due on turn three, parts weigh two and are due on turn eight. Carrying both fast uses two turns and breaks the crossing after delivery. Taking medicine fast and parts long costs seven turns and preserves two units of fast-route capacity. Preview a third order so the tradeoff is visible before the first dispatch. Prove both plans meet the first two deadlines and offer different end states.

## 5 · Heart for Hire

**2D metroidvania inside a submerged mechanical whale.** An organ powers either its chamber or the player wearing it. Equip one at a time. Use WASD or arrows to move, E to borrow or return, and Space to activate. Prototype a hub with two docks and two ways into the same chamber.

**Five-second capture.** At 0–1.5s the player pulls a gill from its socket and the grate it was lifting falls. At 1.5–3s the same jet bursts out of the player’s suit. At 3–5s they dash through an eastward current.

**Proof.** The gill crosses the east current while disabling the return conveyor. The buoyancy bladder reaches the target via the west shaft while shutting off its salvage lift. Add one dry crawlway that returns to both docks. Show the difference in exit options after each trip. A short commercial map can reuse the two organs in several interconnected chambers with distinct return decisions.

## 6 · Pressure Debt

**2D engineering and economics in a city losing cooling during a heat wave.** Shut a steam valve and the next packets divert into the remaining open lines. Use mouse-controlled valves, a relief vent, four nodes and integer packets.

**Five-second capture.** At 0–1.5s a valve clicks closed and a bright packet veers into the clinic line. At 1.5–3s the pipe visibly swells. At 3–5s the player opens the relief and pressure visibly drops.

**Proof.** Send six packets to a junction with a clinic line rated for four. Keeping an annex open absorbs two and earns a small fee. Venting two costs fuel but protects the line. Closing both outlets damages the pipe. Follow with a demand change that gives the player a different incentive. Test service, spending, overload, and damage carrying into the second demand window.

## 7 · Dawn Takes Stone

**3D first-person puzzle in a mountaintop observatory.** Each solar pulse vaporizes all unshadowed stone voxels. Use WASD and mouse look, E to move or snap blockers, and a separate deliberate input to fire. Prototype one coarse voxel ruin, two pulse directions and three movable box blockers.

**Five-second capture.** At 0–1.5s a white pulse crumbles the face of a ruin. At 1.5–3s a protected rib emerges from the dust. At 3–5s the player walks onto it and looks down through the newly exposed chamber.

**Proof.** A narrow shadow preserves a traversal rib and exposes a clue. A wide shadow leaves a broad ledge and keeps the clue blocked. Use stone preserved on pulse one as an occluder on pulse two. Verify a wide blocker cannot reveal the clue and R restores the intact ruin after a bad commitment.

## 8 · The White Channel

**2D survival horror in a polar radio station.** Every listening beat retrieves a fragment and brings something one relay closer on the active wire. Use top-down movement and one interact button. Put the two receivers on opposite sides of a short exposed hall.

**Five-second capture.** At 0–1.5s a listening pulse lights a buried cable and a dark shape advances behind it. At 1.5–3s the player releases the receiver and the shape stays at the closer relay. At 3–5s the player crosses toward the other receiver.

**Proof.** Need five fragments. A fast feed gives two per listen and breaches on its third use. A slow feed gives one and breaches on its fifth. Check a fast-heavy route and a slower route that keeps the fast threat farther away. Switching retains each feed’s approach state. Give the player enough information to predict the trade without reading a long explanation.

## 9 · House Below the Waterline

**3D systemic exploration through a hillside town’s floodworks.** All basins share a fixed supply of two water units. One transfer opens access in one place and floods access in another. Use WASD, mouse look and E on valve wheels. Build two basins, one gallery, and permanent dry access to a pump.

**Five-second capture.** At 0–1.5s a wheel turns and a waterline swallows a lit doorway. At 1.5–3s a linked floating platform rises to a landing. At 3–5s the player boards it.

**Proof.** Send both units west to raise a ferry while losing the archive entrance, or east to lower a footbridge while flooding the shortcut home. One unit each leaves both mechanisms idle. Both routes reach the gallery. Reclaim water from a reached checkpoint so a second routing choice inherits what was opened first. Verify conservation and a traversable way back to the pumps.

## 10 · Index of Roads

**2D turn-based tactics with walking libraries in a desert.** Unfold an owned map to create a walkable bridge. Refold it and any unit still on it drops. Use mouse selection and visible legal destinations on a small square grid. One person controls the entire caravan.

**Five-second capture.** At 0–1.5s a giant atlas snaps shut and the dune creature falls through the vanished road. At 1.5–3s the next pursuer takes a different approach. At 3–5s the player opens the second map for the outrider.

**Proof.** Place the outrider and a pursuer on the same crossing. Fold now and save the caravan at the cost of the scout, or use the second map to save the scout and leave the pursuit closer. Give the enemy a predictable approach that avoids the first bridge after it vanishes. The onward board should change with the map or unit you still have. Prove both branches can finish.
