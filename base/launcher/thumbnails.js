const cached = new Map();

export function loadThumbnails(cards) {
  const pending = [];
  const candidates = new Map(cards.map(card => [card.image, card]));
  let active;
  let closed = false;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      pending.push(candidates.get(entry.target));
    }
    next();
  }, {rootMargin: '220px'});

  function next() {
    if (active || closed) return;
    const card = pending.shift();
    if (!card) return;
    const frame = document.createElement('iframe');
    frame.className = 'thumbnail-capture';
    frame.title = 'معاينة الصورة';
    frame.tabIndex = -1;
    frame.inert = true;
    frame.setAttribute('aria-hidden', 'true');

    function done(event) {
      if (event && (event.source !== frame.contentWindow || event.origin !== location.origin ||
          !['qashan:thumbnail', 'qashan:error'].includes(event.data?.type))) return;
      const image = event?.data?.image;
      if (typeof image === 'string' && /^data:image\/(?:webp|png);base64,/.test(image)) {
        cached.set(card.path, image);
        card.image.src = image;
      }
      window.removeEventListener('message', done);
      clearTimeout(timeout);
      frame.remove();
      active = null;
      next();
    }

    const timeout = setTimeout(done, 8_000);
    active = done;
    window.addEventListener('message', done);
    frame.src = card.path + '#library-preview';
    document.body.append(frame);
  }

  for (const card of cards) {
    if (cached.has(card.path)) card.image.src = cached.get(card.path);
    else observer.observe(card.image);
  }

  return () => {
    closed = true;
    observer.disconnect();
    active?.();
  };
}
