const WIDTH = 960;
const HEIGHT = 540;
const tones = {
  click: [440, 560, .08, 'sine'],
  hit: [165, 58, .11, 'triangle'],
  score: [490, 900, .22, 'sine'],
  fail: [220, 66, .25, 'triangle'],
};

export function mountGame({ id, title, tagline, controls, accent, levels, mode = '2d', setup }) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('./arcade-kit.css', import.meta.url).href;
  document.head.append(stylesheet);
  document.title = title;
  document.documentElement.lang = 'en';
  document.body.classList.add('arcade-body');

  const root = make('main', 'arcade');
  if (accent) root.style.setProperty('--game-accent', accent);
  const stage = make('div', 'arcade-stage');
  const canvas = make('canvas');
  canvas.setAttribute('aria-label', title + ' play area');
  canvas.tabIndex = 0;
  const hud = make('header', 'arcade-hud');
  const message = make('p', 'arcade-hint');
  message.setAttribute('aria-live', 'polite');
  const pauseButton = make('button', '', 'Pause');
  pauseButton.type = 'button';
  pauseButton.addEventListener('click', () => show('pause'));
  hud.append(message, pauseButton);

  const overlay = make('section', 'arcade-overlay');
  const card = make('div', 'arcade-card');
  overlay.append(card);
  stage.append(canvas, hud, overlay);
  root.append(stage);
  document.body.append(root);

  const key = 'qashan.arcade:' + id;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const settings = { muted: saved.muted === true, reducedMotion: saved.reducedMotion === true };
  let unlocked = Math.max(0, Math.min(levels.length - 1, Number(saved.unlocked) || 0));
  let level = 0;
  let screen = 'title';
  let lastFrame = 0;
  let audio;
  let settingsReturn = 'title';
  let resultMessage = '';
  const held = new Set();
  const edges = new Set();
  const pointer = { x: WIDTH / 2, y: HEIGHT / 2, down: false, pressed: false, released: false };
  const input = { down: code => held.has(code), pressed: code => edges.has(code), pointer };
  const ctx = mode === '3d' ? null : canvas.getContext('2d');
  let viewport = { x: 0, y: 0, width: WIDTH, height: HEIGHT, dpr: 1 };
  const engine = setup({
    canvas, ctx, stage, input, settings, hint, sfx,
    win: text => finish('win', text),
    lose: text => finish('lose', text),
  });

  function save() {
    try { localStorage.setItem(key, JSON.stringify({ unlocked, ...settings })); } catch {}
  }

  function hint(text) {
    if (message.textContent !== text) message.textContent = text;
  }

  function unlockAudio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (settings.muted || !Audio) return;
    audio ??= new Audio();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  }

  function sfx(name) {
    if (settings.muted || audio?.state !== 'running' || !tones[name]) return;
    const [start, end, length, type] = tones[name];
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(start, now);
    oscillator.frequency.exponentialRampToValueAtTime(end, now + length);
    gain.gain.setValueAtTime(.09, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + length);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(now + length);
  }

  function button(text, action, primary = false) {
    const node = make('button', primary ? 'arcade-primary' : '', text);
    node.type = 'button';
    node.addEventListener('click', () => {
      unlockAudio();
      sfx('click');
      action();
    });
    card.append(node);
    return node;
  }

  function clearInput() {
    held.clear();
    edges.clear();
    pointer.down = pointer.pressed = pointer.released = false;
    if (activePointer !== null && canvas.hasPointerCapture(activePointer)) {
      canvas.releasePointerCapture(activePointer);
    }
    activePointer = null;
  }

  function show(next) {
    afterInput();
    screen = next;
    root.dataset.screen = screen;
    root.dataset.level = String(level + 1);
    hud.hidden = screen !== 'play';
    overlay.hidden = screen === 'play';
    if (window.parent !== window) {
      window.parent.postMessage({type:'qashan:activity', playing:screen === 'play'}, location.origin);
    }
    if (screen === 'play') {
      canvas.focus({ preventScroll: true });
      return;
    }
    card.replaceChildren();
    const headings = {
      title, levels: 'Level select', pause: 'Paused', settings: 'Settings',
      win: level === levels.length - 1 ? 'Game complete' : 'Level cleared',
      lose: 'Try again',
    };
    card.append(make('p', 'arcade-kicker', screen === 'title' ? 'Qashan Studios' : title),
      make('h1', '', headings[screen]));
    if (screen === 'title') {
      card.append(make('p', '', tagline), make('p', 'arcade-controls', controls));
      button('Play', () => begin(0), true);
      if (unlocked > 0) button('Level Select', () => show('levels'));
      button('Settings', () => openSettings('title'));
    } else if (screen === 'levels') {
      levels.forEach(({name}, index) => {
        button((index + 1) + '. ' + name, () => begin(index), index === unlocked).disabled = index > unlocked;
      });
      button('Main Menu', () => show('title'));
    } else if (screen === 'pause') {
      card.append(make('p', 'arcade-controls', controls));
      button('Continue', () => show('play'), true);
      button('Restart Level', () => begin(level));
      button('Settings', () => openSettings('pause'));
      button('Main Menu', () => show('title'));
    } else if (screen === 'settings') {
      button(settings.muted ? 'Sound: off' : 'Sound: on', () => {
        settings.muted = !settings.muted;
        save();
        show('settings');
      });
      button(settings.reducedMotion ? 'Reduced motion: on' : 'Reduced motion: off', () => {
        settings.reducedMotion = !settings.reducedMotion;
        save();
        show('settings');
      });
      button('Back', () => show(settingsReturn));
    } else {
      card.append(make('p', '', resultMessage));
      if (screen === 'win' && level + 1 < levels.length) {
        button('Next Level', () => begin(level + 1), true);
      }
      button(screen === 'lose' ? 'Retry' : 'Play Again', () => begin(level), screen === 'lose');
      button('Main Menu', () => show('title'));
    }
    if (hasEntered) card.querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
  }

  function openSettings(from) {
    settingsReturn = from;
    show('settings');
  }

  function finish(result, text) {
    if (screen !== 'play') return;
    if (result === 'win') {
      unlocked = Math.max(unlocked, Math.min(level + 1, levels.length - 1));
      save();
    }
    resultMessage = text || '';
    sfx(result === 'win' ? 'score' : 'fail');
    show(result);
  }

  function begin(index) {
    level = index;
    hint(levels[level].hint);
    engine.start(level);
    show('play');
  }

  let activePointer = null;
  let hasEntered = false;
  function afterInput() { clearInput(); }
  function mapPointer(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - bounds.left - viewport.x) * WIDTH / viewport.width;
    pointer.y = (event.clientY - bounds.top - viewport.y) * HEIGHT / viewport.height;
  }

  canvas.addEventListener('pointermove', mapPointer);
  canvas.addEventListener('pointerdown', event => {
    if (screen !== 'play' || event.button !== 0 || activePointer !== null) return;
    mapPointer(event);
    activePointer = event.pointerId;
    canvas.setPointerCapture(activePointer);
    pointer.down = pointer.pressed = true;
    unlockAudio();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => {
      if (event.pointerId !== activePointer) return;
      mapPointer(event);
      activePointer = null;
      pointer.down = false;
      pointer.released = true;
    });
  }

  window.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    hasEntered = true;
    const {code} = event;
    if (code === 'Escape' && !event.repeat) {
      if (screen === 'play') show('pause');
      else if (screen === 'pause') show('play');
      else if (screen === 'settings') show(settingsReturn);
      else if (screen !== 'title') show('title');
      return;
    }
    if (screen !== 'play') {
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Space'].includes(code)) return;
      if ((code === 'Enter' || code === 'Space') && document.activeElement?.tagName === 'BUTTON') return;
      event.preventDefault();
      const buttons = [...card.querySelectorAll('button:not(:disabled)')];
      const current = buttons.indexOf(document.activeElement);
      if (code === 'Enter' || code === 'Space') buttons[0]?.click();
      else if (current === -1) buttons[0]?.focus();
      else buttons[(current + (code === 'ArrowDown' || code === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length]?.focus();
      return;
    }
    if (code.startsWith('Arrow') || code === 'Space') event.preventDefault();
    if (code === 'KeyR' && !event.repeat) {
      begin(level);
      return;
    }
    if (!event.repeat && !held.has(code)) edges.add(code);
    held.add(code);
  });
  window.addEventListener('keyup', event => held.delete(event.code));
  window.addEventListener('blur', clearInput);
  window.addEventListener('message', event => {
    if (event.source === window.parent && event.origin === location.origin &&
        event.data?.type === 'qashan:pause' && event.data.paused === true) clearInput();
  });
  root.addEventListener('pointerdown', () => { hasEntered = true; }, { capture:true });

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    if (ctx) {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const scale = Math.min(width / WIDTH, height / HEIGHT);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      viewport = { x:(width - WIDTH * scale) / 2, y:(height - HEIGHT * scale) / 2,
        width:WIDTH * scale, height:HEIGHT * scale, dpr };
    } else {
      viewport = { x:0, y:0, width, height, dpr:1 };
    }
    engine.resize?.(width, height);
  }

  function frame(time) {
    const dt = lastFrame ? Math.min(.05, Math.max(0, (time - lastFrame) / 1000)) : 0;
    lastFrame = time;
    if (screen === 'play' && dt > 0) engine.update(dt);
    edges.clear();
    pointer.pressed = pointer.released = false;
    if (ctx) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const {x, y, width, height, dpr} = viewport;
      ctx.setTransform(width * dpr / WIDTH, 0, 0, height * dpr / HEIGHT, x * dpr, y * dpr);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, WIDTH, HEIGHT);
      ctx.clip();
      engine.render();
      ctx.restore();
    } else {
      engine.render();
    }
    requestAnimationFrame(frame);
  }

  new ResizeObserver(resize).observe(stage);
  resize();
  engine.start(0);
  show('title');
  requestAnimationFrame(frame);
}

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}
