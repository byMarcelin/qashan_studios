# Single-player concept review

Three design agents generated the 20 concepts from assigned genre, setting, and 2D or 3D constraints. All 20 are designed for one player. The browser slices assume code-drawn geometry and synthesized audio. Each slice should be small enough for one coding session. The commercial target is a short, finished game built around decisions that can change an entire route, operation, or run.

I evaluated the designs by stepping through candidate layouts and looking for a repeatable strategy that would trivialize each rule. The examples are paper tests. They establish what a playable build would need to prove.

## Scores

V measures the silent opening shot. S measures reactions, reversals, and replay appeal. B measures browser prototype buildability. O measures originality. D measures how well decisions develop after ten minutes. Each score is out of 10. D counts twice, for a maximum of 60. An agent assignment requires at least 8 in V and D and 7 in B. The ten highest eligible totals get briefs. Ties break by D, V, B, then slate number.

| # | Concept | V | S | B | O | D | Total | Decision |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 01 | House Below the Waterline | 9 | 8 | 8 | 8 | 8 | 49 | Wave 2 · 9 |
| 02 | The White Channel | 8 | 9 | 9 | 8 | 8 | 50 | Wave 2 · 8 |
| 03 | Heart for Hire | 9 | 8 | 8 | 9 | 9 | 52 | Advance 5 |
| 04 | Property of No One | 8 | 7 | 7 | 8 | 7 | 44 | Cut |
| 05 | Black Ice Freight | 9 | 8 | 9 | 8 | 9 | 52 | Advance 4 |
| 06 | Keel Turn | 9 | 8 | 7 | 8 | 8 | 48 | Cut |
| 07 | Light Theft | 10 | 9 | 9 | 6 | 9 | 52 | Advance 3 |
| 08 | Index of Roads | 9 | 8 | 8 | 8 | 8 | 49 | Wave 2 · 10 |
| 09 | Down the Nave | 9 | 8 | 7 | 7 | 7 | 45 | Cut |
| 10 | Secondhand Mine | 7 | 7 | 8 | 9 | 8 | 47 | Cut |
| 11 | Vacancy Shift | 10 | 9 | 8 | 9 | 9 | 54 | Advance 2 |
| 12 | Survey of Lies | 6 | 7 | 9 | 9 | 9 | 49 | Cut |
| 13 | The Glass Below | 8 | 9 | 8 | 8 | 8 | 49 | Cut |
| 14 | Dawn Takes Stone | 9 | 8 | 8 | 9 | 8 | 50 | Wave 2 · 7 |
| 15 | The Last Warm Car | 8 | 8 | 8 | 9 | 8 | 49 | Cut |
| 16 | Anchor Exposure | 9 | 7 | 7 | 8 | 7 | 45 | Cut |
| 17 | Pressure Debt | 8 | 8 | 8 | 8 | 9 | 50 | Wave 2 · 6 |
| 18 | One Breath Orchard | 8 | 8 | 8 | 9 | 8 | 49 | Cut |
| 19 | Waxfall | 10 | 8 | 9 | 9 | 9 | 54 | Advance 1 |
| 20 | Closed Track | 8 | 8 | 8 | 9 | 8 | 49 | Cut |

## Design tests

### 01 · House Below the Waterline

**3D systemic exploration** in the floodworks under a hillside town. The town has a fixed amount of water. A sluice can expose a route by flooding another.

**Opening.** A wheel turns in the foreground, a red light sinks below a rising waterline, and a staircase emerges in the connected basin.

**Test.** Send two units west to lift a ferry and flood the archive entrance, or send them east to lower a counterweighted footbridge and flood your shortcut home. A split leaves both mechanisms below threshold. A dry maintenance corridor always leads back to the controls. Three rectangular tanks and two thresholds can represent the whole state.

**Ten minutes and verdict.** A second transfer can reclaim a previous route at a traversal cost. Wave two. The first layout can feel like two elaborate door switches. Build a third state where prior routing changes which solution remains useful.

### 02 · The White Channel

**2D survival horror** at a polar radio outpost in a whiteout. Every turn you listen, a presence moves one relay closer on the same antenna cable.

**Opening.** A signal pulse races toward the receiver and a black jointed shape advances along the lit wire behind it.

**Test.** Listen twice on the fast cable, then switch to the slow feed. The threat stays two relays closer on the fast cable, so alternating routes cannot restore safety. One relay graph and a rescue packet are enough for the browser slice. Add a damaged relay at minute ten so the cheap route can also be the exposed one.

**Verdict.** Wave two. The irreversible approach has tension, but the sample decision can land as a progress bar and its visible countdown. Put a second receiver across an exposed room to make the player move.

### 03 · Heart for Hire

**2D exploration metroidvania** inside a submerged mechanical whale. Borrowing an organ gives you its movement ability and deprives its home chamber of the same function.

**Opening.** Pull a gill out of its socket. The water jet lifting a grate sputters out and erupts from your suit.

**Test.** With one organ slot, take the gill to cross an east current and disable the return conveyor, or take the buoyancy bladder to go up the west shaft and lose access to its salvage lift. Both routes reach the same chamber. A dry maintenance crawlway leads back to both docks. Two abilities and three small rooms are enough to test the loop.

**Ten minutes and verdict.** An organ you borrow later should change a shortcut you already use. Advance. The body ability creates consequences in the map. *Sheepo* is a useful comparison for acquired traversal forms. The differentiator to prove is that the source room matters again after the pickup. [Sheepo developer press kit](https://sheepogame.com/press-kit/)

### 04 · Property of No One

**3D detective exploration** in the lost-property compartment of a night train. Objects cast a shadow of the last carriage they passed through.

**Opening.** A pocket watch tilts under a lamp and a shadow the size of a sleeper compartment climbs the wall.

**Test.** Give two compartments the same outline. The watch narrows the set to two. A broken latch and incompatible claim time must establish which carriage to check. A train shell and fixed silhouette geometry are cheap. Each case still needs clues, an alternative hypothesis, and a consistent answer.

**Ten minutes and verdict.** Intersecting claims could turn the train into one continuous investigation. Cut because the shadow initially plays like a reveal button and the quality of the second clue dominates production cost.

### 05 · Black Ice Freight

**2D logistics strategy** across a frozen salvage harbor. Every crossing permanently wears the tiles the sled used.

**Opening.** A loaded sled clears a fissure. The crack widens behind it and the last ice tile shears off.

**Test.** The fast crossing takes two turns and supports three total load units before breaking behind the sled. The long crossing takes five turns. Medicine weighs one and is due on turn three. Parts weigh two and are due on turn eight. A combined fast haul meets both deadlines and spends the entire short crossing. Sending medicine fast and the parts long also meets both deadlines and leaves two units of short-crossing capacity. Charge each route for the time it actually takes.

**Ten minutes and verdict.** New orders inherit the ice network you created. Advance. The best-looking road can become a liability because of your previous deliveries. *Mini Motorways* is the routing comparison. Ice capacity gives this game a different reason to redesign a network. [Mini Motorways](https://dinopoloclub.com/games/mini-motorways/)

### 06 · Keel Turn

**3D traversal adventure** across wrecks in a dry seabed. Hang from a salvage pin to roll an entire ship a quarter turn.

**Opening.** A wreck thunders onto its side and a ladder swings down across a fissure.

**Test.** Shape one wreck so the roll that extends the bridge protects the next pin behind an interior deck. Let the player either walk the longer deck to reach it or reverse the roll from a permanent ledge. Check the route graph for a valid exit from both poses. Two wrecks with fixed collision poses are enough.

**Ten minutes and verdict.** Each wreck can expose or block the approach to another. Cut because keeping collision, camera, and navigation legible as structures rotate risks consuming the entire first build.

### 07 · Light Theft

**2D turn-based heist** in a museum whose light is the loot. Removing a lamp destroys the floor it supports. Bagged lamps are dark and count as loot.

**Opening.** A gold lamp lifts off its plinth and a luminous catwalk falls into the void between the thief and a guard.

**Test.** Leave a blue lamp lit to keep a three-turn shortcut after taking gold, or steal both and escape by a seven-turn stone hall with a timed patrol. Both plans can succeed. One trades payout for exposure. Require a fixed socket for light and show the tiles that will disappear before pickup. A free handheld light would solve both plans.

**Ten minutes and verdict.** A later gallery should make cutting a patrol route tempting even when the same light is your escape plan. Advance on the heist economics and fast scope. *Closure* already uses light to make terrain solid, which reduces the originality score to six. The next build must prove that taking light as loot creates a strong extraction decision. [Closure lead designer on illuminated terrain](https://blog.playstation.com/2011/08/25/closures-mind-bending-puzzles-hit-psn-next-spring/)

### 08 · Index of Roads

**2D turn-based tactics** with walking libraries crossing a desert. A library unfolds a stored map into a bridge. Folding it removes the bridge from under anyone on it.

**Opening.** A giant book snaps shut and a pursuing dune creature drops through the road that was just there.

**Test.** Pull a map back now to drop the pursuer and leave your outrider behind, or spend your second map to rescue the outrider and let the pursuer draw closer. Two road shapes and one moving threat are sufficient. By minute ten, the maps can relay each other over gaps when adjacency matters.

**Verdict.** Wave two. An enemy with only one route can fall for the same trap repeatedly. Test a second approach that stays open when you fold the obvious bridge.

### 09 · Down the Nave

**3D precision traversal** through low-gravity cathedral towers. The last bell you ring becomes down while your existing momentum continues.

**Opening.** Boots leave an arch and the player falls sideways through the mouth of a bell, with the hall giving a fixed visual horizon.

**Test.** A nearby bell pulls you to a safe balcony. A wider approach preserves enough sideways momentum to reach a side gallery. If the closest bell always routes to the next safe platform, the system has one answer. Five bells and one blockout tower are enough for a trial.

**Ten minutes and verdict.** Larger chains add execution difficulty. Cut because they have yet to add a lasting decision, and flipping gravity across architecture is a strong existing visual comparison. [Manifold Garden developer page](https://williamchyr.itch.io/manifoldgarden)

### 10 · Secondhand Mine

**2D restoration** of clockwork salvaged from a flooded mining town. Missing gear teeth create programmable pauses in restored machinery.

**Opening.** A gap in a gear rotates through the contact point and a floodgate stops halfway open.

**Test.** Use the only intact gear in the lift for continuous motion, or save it for the lower hoist and use a chipped gear to pulse the drainage gate. Rotating circles and snap points can represent the interval. If each mechanism has a unique pictured gear socket, placement becomes obvious.

**Ten minutes and verdict.** A restored pump exposes parts the hoist needs. Cut because the asset-free clip struggles to communicate why the missing tooth was a useful choice.

### 11 · Vacancy Shift

**3D systemic horror** during a maintenance shift in a condemned apartment tower. Live circuits pin furnished rooms in place. Cut one and the room drops into a lower socket, taking its contents with it.

**Opening.** Cut a wall breaker. The kitchen across the stairwell blacks out and drops away with the sink, table, and lit doorway.

**Test.** Ride the dropped room for a fast route through the creature's sightline, or drop a vacant adjacent room to bridge a longer bypass. Both reach the exit. Every landing has a walk-out or reachable recovery switch. A safe circuit panel that can solve every route from a single spot erases the horror.

**Ten minutes and verdict.** A later transfer should make the room you left upstairs matter to your escape. Advance with two snapped room shells, a handful of landing sockets, and one readable threat pattern. An ever-shifting building has a market comparison in *Hotel Infinity*. Here the test is whether committing a falling room creates dread and route ownership. [Hotel Infinity developer site](https://hotelinfinityvr.com/)

### 12 · Survey of Lies

**2D deduction** at a frontier atlas office. Verified journey traces stay rigid when the suspect map is edited, so two truthful routes can expose one forged tile.

**Opening.** A travel ribbon stops at an impossible river crossing while a second trace runs through a drawn bridge.

**Test.** Let a moved bridge and a rotated map tile each explain the first witness. Add an independent downstream trace that leaves only the rotation consistent. Change one generated map while keeping its clues logically solvable.

**Ten minutes and verdict.** The minimal contradiction across three witnesses offers real deduction. Cut because the decisive evidence is in the relationships, and the silent opening resembles a map interface malfunction.

### 13 · The Glass Below

**2D action roguelite** in a stained-glass tomb. A rotating pane sweeps a solid wall of light across the arena.

**Opening.** Swing a red beam into place, stop a pack behind it, and expose a side passage at your feet.

**Test.** Hold the wall to maintain a safe retreat or sweep it across a threat while opening the route behind you. Use two orientations, a segment collision test and one enemy. At minute ten, paired panes can make a safe angle for one threat a bad angle for another.

**Verdict.** Cut. With one threat pattern the safe choke is hard to beat. Adding weapons and enemy types just to defeat that strategy would bloat the first proof.

### 14 · Dawn Takes Stone

**3D first-person puzzle** at a mountaintop observatory excavating old ruins. A solar pulse vaporizes unshadowed stone, so objects placed in the beam determine what survives.

**Opening.** A wall crumbles in white light, leaving the silhouette of a stone fossil standing.

**Test.** A narrow blocker preserves a walkable rib but exposes the clue. A wide blocker keeps a safe platform and preserves the obstruction over the clue. An oversized blocker cannot claim both objectives. Use a coarse voxel grid, two light angles and box shadow tests.

**Ten minutes and verdict.** Stone kept during the first exposure serves as the blocker for the second. Wave two. The two shots should change a route and a clue. Repeatedly asking for a new silhouette risks a long series of hand-authored target shapes.

### 15 · The Last Warm Car

**2D narrative survival** on the last overnight freight route serving isolated winter markets. Only cars still connected to the furnace stay warm.

**Opening.** A coupler breaks, amber light retracts, and frost races over the car as the locomotive pulls away.

**Test.** The fuel car for town A sits in front of medicine for town C. Uncoupling it at A saves the town and strands the medicine. Carrying both keeps C's delivery viable and forfeits A's fuel deadline. A siding at B is available only if you supplied B earlier. Fixed couplings between sidings prevent a simple front-to-back sort.

**Ten minutes and verdict.** Which towns you served changes where you can rearrange cargo later. Cut for this sprint. It has consequence, but route geography and written orders are carrying too much of the tension compared with the shortlisted games.

### 16 · Anchor Exposure

**3D exploration photography** inside a migrating iceberg. A survey camera can hold one photographed slab at its current angle while the cave rolls around it.

**Opening.** Flash a slab and watch the cave rotate around it until the slab becomes a bridge.

**Test.** Keeping slab A fixed preserves the return gap while B rolls upright. Releasing A from a stable landing lets you freeze B into an advance route and give up the return. One chamber and two hinge states are enough for the geometry test.

**Ten minutes and verdict.** Recorded orientations could help time deeper crossings. Cut because a raycast at a highlighted slab can do all the useful work. As designed, camera framing adds little beyond a switch.

### 17 · Pressure Debt

**2D economic engineering sim** for a city's steam network during a heat wave. Close a valve and pressurized packets divert down the remaining branches, even if that overloads them.

**Opening.** A valve snaps shut and a pressure slug visibly swells the pipe under a clinic.

**Test.** Six packets approach a branch rated for four. Keep an annex open to take two packets or vent two at a cost. Closing the annex with no vent damages the clinic line. Four nodes and one relief vent let the consequences be checked without a fluid simulation.

**Ten minutes and verdict.** Repair spending and earlier surges leave persistent weak pipes. Wave two. The spectator needs to see which switch caused the swelling. Give the packet enough visual weight that they can follow it through the junction.

### 18 · One Breath Orchard

**3D ecological survival** inside a broken lunar orchard. One anchored bubble supplies air to both the trees and the player.

**Opening.** The bubble sweeps across two trees. One lifts its leaves while the other pales outside the rim.

**Test.** A tree has a 12-second reserve, a graft has seven, and moving the bubble takes five. Reach the graft now and return before the tree fails, or spend three seconds unlocking a farther anchor and lose the graft while making a better long-term route. Both recovery paths should lead to a viable orchard. Two anchors, three trees, and binary survival states are enough.

**Ten minutes and verdict.** Mature trees can sustain a larger envelope that changes coverage. Cut because the sample can still settle into a reliable lap between anchors. The next design would need plant needs that actually compete.

### 19 · Waxfall

**2D physics adventure** through a city made of wax. Material melts downhill, cools into walkable terrain, and permanently leaves the structure it came from.

**Opening.** A strip drops out of an overhead walkway and hardens into the last step of a staircase below.

**Test.** An overhead bridge has six units. Send two into a risky landing and preserve the high shortcut. Send four into a lower mold to build wide stairs and lose the high shortcut. Both routes reach the same checkpoint with different return paths. Preview the landing and let a trapped player restart the room immediately.

**Ten minutes and verdict.** The route you create should change how you approach the adjacent block. Advance. Six units, two receiving wells, and fixed grid settling can prove the decision before anyone builds a general-purpose liquid simulation.

### 20 · Closed Track

**3D first-person construction puzzle** in abandoned metro tunnels. Rails are solid only when they belong to a closed loop through a substation.

**Opening.** A switch throws, one rail bridge goes dark, and the sleepers across the next gap snap into place.

**Test.** Reach B on the powered A–B–C–A loop, then replace B–C with B–D and close D–A to reach the exit. This erases C. A second room puts useful equipment at C, so the player must choose what to visit while each loop is live. Limit the prototype to authored snap sockets and permanent landings.

**Ten minutes and verdict.** Visiting switches in different orders can preserve different bridges. Cut because the raw clip reads as a powered bridge and omits the closed-loop rule that makes the game distinct.

[Prototype briefs for the ten highest-scoring eligible concepts](prototype-briefs.md)
