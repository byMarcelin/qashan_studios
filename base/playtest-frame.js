(() => {
  if (window.parent === window) return;

  const origin = window.location.origin;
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
      pendingFrame = false;
      if (paused) return;
      for (const id of [...queued.keys()]) {
        const callback = queued.get(id);
        queued.delete(id);
        callback?.(timestamp);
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
  window.addEventListener('load', () => {
    if (!failed) window.parent.postMessage({ type: 'qashan:ready' }, origin);
  }, { once: true });
})();
