# Ten single-player action games

Build only the assigned page under `action-prototypes/<id>/index.html`. Reuse [the shared arcade shell](../../base/ARCADE_KIT.md) by importing `../../base/arcade-kit.js`. It provides keyboard and mouse menus, pause, retry, settings, and level unlocks. Keep each game self-contained. Use Canvas 2D for builds 1–5 and actual 3D geometry, space, and movement for builds 6–10. Use original art and sound. Start with a short playable tutorial, then deliver five compact stages, fights, or rematches that deepen the same move. Verify a first clear, a later clear, a readable failure, and restart. Every opening should show the goal and the first consequence within one move.

For builds 1–5, Left and Right move, Up jumps, and Space handles the main action.

## Build 1 · Paper Crown

Write `action-prototypes/paper-crown/index.html`. Duel an ivory paper king on a black stage. Dodge a telegraphed sweep and slash the exposed red elbow seam. The falling arm stays in the arena as a platform. In the same fight, let cutting the leg first lower the crown while leaving the sweep active. Cutting the arm first provides a safer step while both feet still stomp. Use authored falling pieces and simple colliders. Teach one obvious cut, then vary reach, timing, and cut order through the rematches. Prove that both orders can win and change the fight after the cut.

## Build 2 · Bump the Bouncers

Write `action-prototypes/bump-the-bouncers/index.html`. Punch round nightclub bouncers into each other like pinballs. Ground punches travel level and air punches angle down. Start with one easy wall bank into two opponents. Later rooms use tilted approaches, raised targets, and moving guards. The strong clip is one intentional chain followed by a second punch on the rebound. Use deterministic collision, readable speed trails, and quick impact feedback. Test that punching from a corner repeatedly is weaker than aiming banks.

## Build 3 · Teeth on the Floor

Write `action-prototypes/teeth-on-the-floor/index.html`. Fight a cartoon carnival crocodile by batting the teeth it drops back into its jaw. Start with a slow bite that drops a tooth within reach, then clearly show the strike connecting with the boss. Later bites let the player bait different landing spots and reward intercepting at a better angle. Use a few clearly telegraphed bite patterns and a small arena. Verify one successful return from each side and that camping one spot misses useful openings.

## Build 4 · Borrowed Boots

Write `action-prototypes/borrowed-boots/index.html`. A landed Space lunge puts the player into the target’s body and throws the old shell backward. Teach with a large kettle knight and a small spring guard. Keep the inputs identical while weight, momentum, and jump arc change. Give each body a distinct silhouette and make the active one obvious immediately after a swap. Later rooms mix lower lanes and elevated threats so both bodies have value. Verify two consecutive swaps and a room where keeping either body has a meaningful cost.

## Build 5 · Return Address

Write `action-prototypes/return-address/index.html`. Space throws a blade into a wall and the next press recalls it straight to the player. Teach on one frontal guard by throwing past it, jumping behind it, and recalling through its exposed back. Recall responds instantly. Later rooms let the player line up two enemies on the return path while repositioning under pressure. Draw the blade’s location and make its cutting path visible. Verify a deliberate two-target return and an immediate recovery after missing.

## Build 6 · Mannequin Drill

Write `action-prototypes/mannequin-drill/index.html`. Build a fully 3D museum escape with a readable overhead camera. Arrows steer while upright. Hold Space to flop and coast without steering. A caretaker reacts to upright figures and can swipe above a well-timed slide. Start with a single forgiving crossing, then vary approach angle, friction, and guard timing. Keep the exit in view. Prove that flopping too early loses useful momentum and that a faster approach lets a player stand safely behind the guard.

## Build 7 · Stamp the Stampede

Write `action-prototypes/stamp-the-stampede/index.html`. Build a fully 3D mouse-only arena with a fixed high camera. Click to drop a giant press on a wind-up toy. The hit offset controls its launch direction and it can knock over other toys. Teach with one obvious angled hit, then add overlapping incoming rows. Keep the press, struck toy, and chain together in frame. Give the press a readable recovery so panicked center clicking cannot beat aimed strikes. Verify left and right launch angles and a deliberate multi-toy chain.

## Build 8 · Hammer Hitch

Write `action-prototypes/hammer-hitch/index.html`. Build a fully 3D forge-golem duel. Arrows move on the arena floor. Hold Space near the telegraphed hammer sweep to catch its head and release to launch along the swing toward the shoulder bell. Use a fixed wide camera, two clear swing directions and a safe ledge for an early miss. Launch physics should make early, on-time, and late releases visibly different. Teach one forgiving sweep before adding angled follow-ups. Verify that hanging on cannot win and that the full launch stays readable.

## Build 9 · Shelf Strike

Write `action-prototypes/shelf-strike/index.html`. Build a fully 3D supermarket brawler. Arrows move and Space shoves a shelf so it falls along the player’s push direction and can knock into another shelf or pests. Start beside one clearly top-heavy rack with two moving pests. Later aisles change shelf angles and creature paths. Use predictable falling proxies and clear impact feedback. Verify a timed chain and a miss caused by enemies leaving its path.

## Build 10 · Recoil Run

Write `action-prototypes/recoil-run/index.html`. Build a fully 3D service-shaft chase with a rising compactor. Arrows steer and Space kicks off the highlighted nearby wall. Teach one forgiving kick into a broad landing. Later sections use perpendicular walls and offset ledges to reward choosing the kick direction. Provide a safe route with more landings and a fast route that skips one. Keep the next surface visible, and verify the wall-selection assist consistently uses the highlighted surface.
