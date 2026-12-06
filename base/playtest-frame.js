(() => {
  if (window.parent === window) return;

  const origin = window.location.origin;
  const preview = window.location.hash === '#library-preview';
  const nativeFrame = window.requestAnimationFrame.bind(window);
  const queued = new Map();
  let nextId = 0;
  let pendingFrame = false;
  let paused = true;
  let failed = false;

  function scheduleFrame() {
    if (paused || pendingFrame || !queued.size) return;
    pendingFrame = true;
    nativeFrame(timestamp => {
      if (paused) {
        pendingFrame = false;
        return;
      }
      for (const id of [...queued.keys()]) {
        const callback = queued.get(id);
        queued.delete(id);
        callback?.(timestamp);
      }
      pendingFrame = false;
      if (preview) {
        captureThumbnail();
        return;
      }
      scheduleFrame();
    });
  }

  window.requestAnimationFrame = callback => {
    const id = ++nextId;
    queued.set(id, callback);
    scheduleFrame();
    return id;
  };
  window.cancelAnimationFrame = id => queued.delete(id);

  window.addEventListener('message', event => {
    if (preview) return;
    if (event.source !== window.parent || event.origin !== origin ||
        event.data?.type !== 'qashan:pause' || typeof event.data.paused !== 'boolean') return;
    paused = event.data.paused;
    if (paused && document.pointerLockElement) document.exitPointerLock();
    scheduleFrame();
  });

  for (const type of ['keydown', 'pointerdown', 'mousedown', 'click', 'wheel']) {
    window.addEventListener(type, event => {
      if (!paused) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, { capture: true, passive: false });
  }

  function reportError(message) {
    failed = true;
    window.parent.postMessage({ type: 'qashan:error', message }, origin);
  }
  window.addEventListener('error', event => {
    reportError(event.message || 'A game resource could not load.');
  }, true);
  window.addEventListener('unhandledrejection', event => {
    reportError(event.reason?.message || 'A game task failed.');
  });
  function captureThumbnail() {
    paused = true;
    let image = null;
    try {
      const source = Array.from(document.querySelectorAll('canvas'))
        .sort((a, b) => b.width * b.height - a.width * a.height)[0];
      if (source?.width && source.height) {
        const thumbnail = document.createElement('canvas');
        thumbnail.width = 320;
        thumbnail.height = 180;
        const ctx = thumbnail.getContext('2d');
        const scale = Math.max(320 / source.width, 180 / source.height);
        const width = source.width * scale;
        const height = source.height * scale;
        ctx.drawImage(source, (320 - width) / 2, (180 - height) / 2, width, height);
        image = thumbnail.toDataURL('image/webp', .78);
      }
    } catch {}
    window.parent.postMessage({ type: 'qashan:thumbnail', image }, origin);
  }

  window.addEventListener('load', () => {
    if (preview) {
      if (failed || !queued.size) captureThumbnail();
      else {
        paused = false;
        scheduleFrame();
      }
    } else if (!failed) {
      window.parent.postMessage({ type: 'qashan:ready' }, origin);
    }
  }, { once: true });
})();
