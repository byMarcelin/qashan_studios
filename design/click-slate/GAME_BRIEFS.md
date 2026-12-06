# Batch 2 game briefs

Five mouse-only games, four in 3D. Each gets six short levels, a playable tutorial, a clear win condition, and a fast retry. [Use the common build shell and requirements](../arcade-slate/GAME_BRIEFS.md#instructions-for-the-five-build-agents). The mouse controls specified here replace the first batch’s arrow controls.

## Research and selection

*Townscaper* shows how clearly one click can change a 3D scene. *World of Goo* shows how quickly a simple input can turn into a demanding construction puzzle. This batch aims for the first kind of feedback, with progression from timing, aim, or control of a moving object. [Townscaper](https://store.steampowered.com/app/1291340/Townscaper/) · [World of Goo](https://store.steampowered.com/app/22000/)

These are paper scores. Clarity, repeatable skill, visible payoff, originality and prototype fit are each scored out of five. Repeatable skill counts twice.

| Idea | Clarity | Replay | Payoff | Originality | Fit | Total /30 | Decision |
|---|---:|---:|---:|---:|---:|---:|---|
| Rain Catcher | 5 | 4 | 5 | 4 | 4 | 26 | Build. The tray and stream visibly connect the mouse to the result. |
| Bubblewright | 5 | 4 | 5 | 3 | 4 | 25 | Build. Charge size, launch position, and timing are visible. |
| Shutter Flock | 5 | 4 | 4 | 3 | 4 | 24 | Build. Composing a moving group gives one click a real skill ceiling. |
| Pocket Cranes | 5 | 4 | 4 | 3 | 4 | 24 | Build. A swinging load creates a clear near miss or a clean landing. |
| Inkline | 5 | 4 | 4 | 3 | 4 | 24 | Build. The moving ring makes a correctly timed release visible. |
| Turntable Station | 4 | 3 | 3 | 2 | 4 | 19 | Cut. Routing risks becoming repetitive color matching. |
| Turn the Roast | 4 | 2 | 4 | 3 | 4 | 19 | Cut. A steady spin can solve most of the challenge. |

### Build 1 · Rain Catcher

**File** `next-prototypes/rain-catcher/index.html` · **3D greenhouse sim** · **Mouse only**

Drag an umbrella under moving rain. Its rim pours into a pot when you move it over a target. Grow the glowing plants before the cloud passes. Teach with one slow cloud and a nearby pot. Vary the pot spacing and cloud direction, then use both in a later stage. Use dusky glasshouse colors, visible water flow and a quick plant bloom. A good clip shows a wide sheet of rain becoming one stream and waking a plant. Reject a layout if parking the umbrella fills all pots.

### Build 2 · Bubblewright

**File** `next-prototypes/bubblewright/index.html` · **3D timing action** · **Mouse only**

Hold to inflate a bubble, then release it below a glowing hoop. Size affects how it rises and whether it fits. Start with a wide still hoop, then vary the opening, draft, and motion. Make charge and drift visible on the bubble. A good clip shows the bubble narrowly clearing a ring in one continuous shot. Reject a layout if the maximum charge works everywhere. The 2D game *bubble* already uses rising bubbles for physics puzzles, so the action here should be quick, repeatable execution. [bubble on Steam](https://store.steampowered.com/app/3700890/bubble/)

### Build 3 · Shutter Flock

**File** `next-prototypes/shutter-flock/index.html` · **3D wildlife photography** · **Mouse only**

Aim a viewfinder and click to photograph enough birds in one frame with limited film. Light up the frame border when the shot qualifies. Start with slow birds that visibly bunch together. Later flights reward leading and framing groups that converge briefly. Use a fixed camera, amber daylight and easy-to-read bird silhouettes. Reject a layout if holding the camera at the center always works. *New Pokémon Snap* is the photography reference. The scope here is one moving group and one decisive frame. [New Pokémon Snap](https://www.pokemon.com/uk/pokemon-video-games/new-pokemon-snap)

### Build 4 · Pocket Cranes

**File** `next-prototypes/pocket-cranes/index.html` · **3D cargo handling sim** · **Mouse only**

Drag the crane’s load from a marked cradle and release it over a rising deck. Show a clear landing shadow. A quick pull gets across early and makes the load sway. A smooth pull takes longer and settles the cable. Start with a big slow deck, then change travel distance and platform cadence. Use a fixed camera and toy-scale industrial shapes. Reject a layout if waiting for the load to become completely still always beats a good release.

### Build 5 · Inkline

**File** `next-prototypes/inkline/index.html` · **2D print-shop dexterity** · **Mouse only**

Hold to grow a stamp and release it over a dotted seal on a moving parcel. Match size and position. The actual print should show success or a smeared miss. Teach with one slow parcel and an identical second try. Vary ring size, mix, and belt speed. Use bold ink marks and a warm print-shop palette. Reject a layout if spam clicks beat deliberately following the moving ring.
