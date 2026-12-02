# Shared game runtime

The Antigravity worker writes `draft.html` in its assigned `games/<id>/` folder. The workflow checks the draft and promotes it to `index.html`, which the static build includes. The relative import below works unchanged when GitHub Pages hosts the project under a repository path.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your game name</title>
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; }
  canvas { display: block; width: 100%; height: 100%; }
</style>
<canvas aria-label="Your game name"></canvas>
<script type="module">
  import { createGame } from '../../base/runtime.js';

  createGame({
    canvas: document.querySelector('canvas'),
    width: 960,
    height: 540,
    start(api) {
      return { x: api.width / 2 };
    },
    update(state, dt, api) {
      if (api.down('KeyD')) state.x = Math.min(api.width - 30, state.x + 230 * dt);
      if (api.down('KeyA')) state.x = Math.max(30, state.x - 230 * dt);
      if (api.pressed('Space')) {
        api.sound('hit');
        api.hitstop(0.05);
        api.shake(5, 0.14);
      }
    },
    draw(state, ctx, api) {
      ctx.fillStyle = '#172031';
      ctx.fillRect(0, 0, api.width, api.height);
      ctx.fillStyle = '#b9fbe3';
      ctx.beginPath();
      ctx.arc(state.x, 260, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '20px system-ui';
      ctx.fillText('A and D move · Space hits · R restarts', 24, 36);
    },
  });
</script>
</html>
```

- `start(api)` creates fresh round state on boot and every `R` press. Keep timers, scores, and entities on that state.
- `update(state, dt, api)` advances the simulation. `dt` is seconds and is capped at 0.05. Use elapsed simulation time for game timers.
- `draw(state, ctx, api)` paints the logical canvas. The runtime centers and scales it to the frame. Keep game logic and sound triggers in `update`.
- `api.down(code)` is held input. `api.pressed(code)` is a one-update tap. Use physical key codes such as `KeyW`, `ArrowLeft`, `Space`, and `Enter`.
- `api.pointer` has `x`, `y`, `inside`, `down`, `pressed`, and `released`. Coordinates are in logical canvas units and can go outside them while dragging.
- `api.hitstop(seconds)` suspends updates briefly while keeping the canvas visible. `api.shake(pixels, seconds)` offsets the camera. `api.sound(name)` accepts `click`, `hit`, `score`, and `fail` after the first keypress or pointer press.
- The runtime handles blur, `R`, and launcher messages. Games start immediately when opened directly. Inside the launcher they wait for its timer to start, then run until it asks them to pause.
