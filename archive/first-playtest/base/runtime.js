const sounds = {
  click: ['triangle', 520, 420, 0.06, 0.10],
  hit: ['square', 130, 48, 0.13, 0.13],
  score: ['sine', 430, 860, 0.18, 0.17],
  fail: ['sawtooth', 200, 55, 0.24, 0.09],
};

const blockedKeys = new Set([
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Enter',
]);

export function createGame({ canvas, width = 960, height = 540, start, update, draw }) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const held = new Set();
  const presses = new Set();
  const voices = new Set();
  const pointer = {
    x: width / 2,
    y: height / 2,
    inside: false,
    down: false,
    pressed: false,
    released: false,
  };
  const embedded = window.parent !== window;
  const origin = window.location.origin;
  let paused = embedded;
  let ready = false;
  let failed = false;
  let state;
  let lastTime = performance.now();
  let freezeTime = 0;
  let shakeAmount = 0;
  let shakeTime = 0;
  let pointerId = null;
  let audio;

  const api = {
    width,
    height,
    down: (code) => held.has(code),
    pressed: (code) => presses.has(code),
    pointer,
    hitstop: (seconds = 0.06) => {
      freezeTime = Math.max(freezeTime, Math.min(seconds, 0.2));
    },
    shake: (pixels = 5, seconds = 0.16) => {
      shakeAmount = Math.min(12, Math.max(pixels, shakeAmount));
      shakeTime = Math.max(shakeTime, Math.min(seconds, 0.4));
    },
    sound: playSound,
  };

  function unlockAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    audio ??= new Context();
    if (audio.state !== 'running') audio.resume().catch(() => {});
  }

  function playSound(name) {
    const preset = sounds[name];
    if (audio?.state !== 'running' || !Array.isArray(preset) || voices.size >= 12) return;

    const [type, from, to, duration, volume] = preset;
    const time = audio.currentTime;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, time);
    oscillator.frequency.exponentialRampToValueAtTime(to, time + duration);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    oscillator.connect(gain).connect(audio.destination);
    voices.add(oscillator);
    oscillator.onended = () => {
      voices.delete(oscillator);
      oscillator.disconnect();
      gain.disconnect();
    };
    oscillator.start(time);
    oscillator.stop(time + duration);
  }

  function stopSounds() {
    for (const oscillator of voices) oscillator.stop();
    voices.clear();
  }

  function clearEdges() {
    presses.clear();
    pointer.pressed = false;
    pointer.released = false;
  }

  function clearInput() {
    held.clear();
    pointer.down = false;
    pointer.inside = false;
    if (pointerId !== null && canvas.hasPointerCapture(pointerId)) {
      canvas.releasePointerCapture(pointerId);
    }
    pointerId = null;
    clearEdges();
  }

  function reportError(error) {
    failed = true;
    console.error(error);
    clearInput();
    stopSounds();
    if (embedded) {
      const message = String(error?.message ?? error).slice(0, 200);
      window.parent.postMessage({ type: 'qashan:error', message }, origin);
    }
  }

  function restart() {
    clearInput();
    stopSounds();
    pointer.x = width / 2;
    pointer.y = height / 2;
    freezeTime = 0;
    shakeAmount = 0;
    shakeTime = 0;
    lastTime = performance.now();
    try {
      state = start(api);
    } catch (error) {
      reportError(error);
    }
  }

  function fit(viewWidth, viewHeight) {
    const scale = Math.min(viewWidth / width, viewHeight / height);
    return {
      scale,
      x: (viewWidth - width * scale) / 2,
      y: (viewHeight - height * scale) / 2,
    };
  }

  function mapPointer(event) {
    const bounds = canvas.getBoundingClientRect();
    const view = fit(bounds.width, bounds.height);
    if (view.scale <= 0) return;
    pointer.x = (event.clientX - bounds.left - view.x) / view.scale;
    pointer.y = (event.clientY - bounds.top - view.y) / view.scale;
    pointer.inside = pointer.x >= 0 && pointer.x <= width &&
      pointer.y >= 0 && pointer.y <= height;
  }

  function render() {
    const bounds = canvas.getBoundingClientRect();
    if (bounds.width <= 0 || bounds.height <= 0) return false;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.max(1, Math.round(bounds.width * ratio));
    const pixelHeight = Math.max(1, Math.round(bounds.height * ratio));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#090c12';
    ctx.fillRect(0, 0, pixelWidth, pixelHeight);
    const view = fit(bounds.width, bounds.height);
    ctx.save();
    ctx.setTransform(view.scale * ratio, 0, 0, view.scale * ratio, view.x * ratio, view.y * ratio);
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();
    if (shakeTime > 0) {
      ctx.translate((Math.random() - 0.5) * shakeAmount, (Math.random() - 0.5) * shakeAmount);
    }
    draw(state, ctx, api);
    ctx.restore();
    return true;
  }

  function frame(time) {
    if (failed) return;
    try {
      tick(time);
    } catch (error) {
      reportError(error);
      return;
    }
    requestAnimationFrame(frame);
  }

  function tick(time) {
    const dt = Math.min(Math.max((time - lastTime) / 1000, 0), 0.05);
    lastTime = time;
    if (!paused && !document.hidden) {
      shakeTime = Math.max(0, shakeTime - dt);
      if (shakeTime === 0) shakeAmount = 0;
      if (freezeTime > 0) {
        freezeTime = Math.max(0, freezeTime - dt);
      } else if (dt > 0) {
        update(state, dt, api);
        clearEdges();
      }
    }
    if (render() && !ready) {
      ready = true;
      if (embedded) window.parent.postMessage({ type: 'qashan:ready' }, origin);
    }
  }

  canvas.tabIndex = 0;
  canvas.style.touchAction = 'none';
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (blockedKeys.has(event.code)) event.preventDefault();
    unlockAudio();
    if (paused) return;
    if (event.code === 'KeyR') {
      if (!event.repeat) restart();
      return;
    }
    if (!held.has(event.code) && !event.repeat) presses.add(event.code);
    held.add(event.code);
  });
  window.addEventListener('keyup', (event) => held.delete(event.code));

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointerId !== null) return;
    canvas.focus({ preventScroll: true });
    unlockAudio();
    if (paused) return;
    mapPointer(event);
    if (!pointer.inside) return;
    pointerId = event.pointerId;
    canvas.setPointerCapture(pointerId);
    pointer.down = true;
    pointer.pressed = true;
  });
  canvas.addEventListener('pointermove', (event) => {
    if (pointerId === null || pointerId === event.pointerId) mapPointer(event);
  });
  canvas.addEventListener('pointerleave', () => {
    if (pointerId === null) pointer.inside = false;
  });
  function endPointer(event) {
    if (pointerId !== event.pointerId) return;
    mapPointer(event);
    pointerId = null;
    pointer.down = false;
    pointer.released = true;
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('lostpointercapture', endPointer);
  window.addEventListener('blur', clearInput);
  document.addEventListener('visibilitychange', () => {
    lastTime = performance.now();
    if (document.hidden) clearInput();
  });

  if (embedded) {
    window.addEventListener('message', (event) => {
      if (event.origin !== origin || event.source !== window.parent) return;
      if (event.data?.type !== 'qashan:pause' || typeof event.data.paused !== 'boolean') return;
      if (paused === event.data.paused) return;
      paused = event.data.paused;
      lastTime = performance.now();
      if (paused) {
        clearInput();
        stopSounds();
      }
    });
  }

  restart();
  requestAnimationFrame(frame);
}
