# Shared arcade shell

Each game owns `next-prototypes/<id>/index.html` and imports `mountGame` from `../../base/arcade-kit.js`. The launcher catalog already lists both batches. After adding a game, run `node build.mjs` and `node serve.mjs` from the workspace to preview.

Pass `id`, `title`, `tagline`, `controls`, `accent`, `mode` and a `levels` array with `name` and `hint` fields. The shell calls `setup({canvas, ctx, stage, input, win, lose, hint, sfx, settings})` once. Return `start(levelIndex)`, `update(dt)`, and `render()`. The 3D mode also supports `resize(width, height)` so the game can set its camera aspect and renderer size.

- `start` takes a zero-based level. Reset the entire level here. The shell runs this for Play and Retry.
- `update` receives elapsed seconds while the level is playing. Call `win(message)` or `lose(message)` once to show the result screen.
- `ctx` is a 960 by 540 logical Canvas 2D context. For 3D, create your renderer on the supplied canvas and import your library using a pinned module URL.
- Read `input.down('ArrowLeft')` and `input.pressed('Space')` for keyboard play. The pointer exposes logical `x`, `y`, `down`, `pressed`, and `released` in either mode. For 3D, divide the logical pointer values by 960 and 540 before converting to normalized screen coordinates.
- Use `hint(text)` to update the in-game instruction. Built-in sounds are `hit`, `score`, `fail`, and `click`. Follow `settings.muted` and `settings.reducedMotion` when adding game-specific effects.
- The shell handles keyboard and mouse menus, Pause, Retry, Settings, and level unlocks. The playtest launcher records the time spent playing and excludes time spent in game menus.
