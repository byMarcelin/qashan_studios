const app = document.getElementById("app");
const progress = document.getElementById("progress");
const storageKey = "qashan.playtest.v1:" + location.pathname.replace(/index\.html$/, "");
const gameMs = 180_000;
const criteria = [
  ["hook", "Instant hook", "I wanted to find out what would happen."],
  ["feel", "Game feel", "The controls and feedback felt satisfying."],
  ["fun", "Fun", "I enjoyed the time I spent playing."],
  ["replay", "Replay urge", "I wanted another run when time ended."],
  ["share", "Clip potential", "I'd share a short clip of this game."],
];

let catalog = [];
let catalogError = "";
let session = restore();
let play = null;
let storageError = false;

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved?.order.length || !saved.ratings || !Number.isInteger(saved.index) ||
        saved.index < 0 || saved.index > saved.order.length) return null;
    if (saved.version === 2) return saved;
    if (saved.version === 1) return upgradeSavedRun(saved);
  } catch {
    return null;
  }
  return null;
}

function upgradeSavedRun(saved) {
  const oldRunMs = 600_000;
  const count = saved.order.length;
  const oldGameMs = index => Math.floor((index + 1) * oldRunMs / count) - Math.floor(index * oldRunMs / count);
  const awaitingRating = saved.phase === "rating" || saved.remainingMs <= 0;
  const durations = saved.order.map((_, index) =>
    index < saved.index || (index === saved.index && awaitingRating) ? oldGameMs(index) : gameMs);
  let remainingMs = 0;
  if (saved.index < count && !awaitingRating) {
    const oldDuration = oldGameMs(saved.index);
    const elapsed = Math.min(oldDuration, Math.max(0, oldDuration - saved.remainingMs));
    durations[saved.index] = Math.max(gameMs, elapsed);
    remainingMs = Math.max(0, gameMs - elapsed);
  }
  return { ...saved, version: 2, durations, remainingMs };
}

function save() {
  try {
    if (session) localStorage.setItem(storageKey, JSON.stringify(session));
    else localStorage.removeItem(storageKey);
  } catch {
    storageError = true;
  }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, action, primary = false) {
  const node = element("button", text, primary ? "primary" : "");
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function panel(className, title, subtitle) {
  const node = element("section", "", className);
  node.append(element("h1", title));
  if (subtitle) node.append(element("p", subtitle, "muted"));
  app.append(node);
  return node;
}

function replaceView(playing = false) {
  if (play) {
    cancelAnimationFrame(play.request);
    clearTimeout(play.timeout);
    play = null;
  }
  progress.hidden = !session || session.index >= session.order.length;
  if (!progress.hidden) progress.textContent = "Game " + (session.index + 1) + " of " + session.order.length;
  app.classList.toggle("is-playing", playing);
  app.replaceChildren();
}

function timeText(ms) {
  const seconds = Math.ceil(ms / 1000);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function playedMs() {
  return session.durations.slice(0, session.index).reduce((total, duration) => total + duration, 0);
}

function shuffle(games) {
  const shuffled = [...games];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const pick = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[pick]] = [shuffled[pick], shuffled[i]];
  }
  return shuffled;
}

async function readCatalog() {
  try {
    const response = await fetch("./games/catalog.json", {cache: "no-store"});
    if (!response.ok) throw new Error("Catalog unavailable");
    const data = await response.json();
    const items = Array.isArray(data) ? data : data.games;
    catalog = items.filter(({id, title}) => typeof id === "string" &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) && typeof title === "string");
    catalogError = "";
  } catch {
    catalog = [];
    catalogError = "The game catalog could not load. Open the hosted playtest or start the local preview.";
  }
}

function showLobby() {
  replaceView();
  const ready = catalog.filter(game => game.ready === true);
  const lobby = panel("panel setup", "Prototype playtest",
    "Play each game for three minutes in a shuffled lineup. The clock pauses for scorecards. Rate each game, then choose your winner.");
  const inventory = element("div", "", "inventory");
  for (const [label, value] of [
    ["Ready to play", ready.length + " / " + catalog.length],
    ["Gameplay budget", timeText(ready.length * gameMs)],
    ["Per game", timeText(gameMs)],
  ]) {
    const metric = element("dl");
    metric.append(element("dt", label), element("dd", value));
    inventory.append(metric);
  }
  lobby.append(inventory);
  if (catalogError) lobby.append(element("p", catalogError, "error"));
  else if (!ready.length) lobby.append(element("p", "Games appear here after they are built and the catalog is regenerated."));
  else if (ready.length < catalog.length) lobby.append(element("p", "This run includes the " + ready.length + " ready games."));
  lobby.append(element("p", "Two-seat builds start with solo assist. Press P in a game to play with a second person.", "muted"));

  const actions = element("div", "", "actions");
  if (session) {
    const finished = session.index >= session.order.length;
    actions.append(button(finished ? "View saved results" : "Resume saved run", showSession, true));
  }
  const start = button(session ? "Start a new run" : "Shuffle and play", () => {
    if (session && !confirm("Replace the saved run and its ratings?")) return;
    session = {
      version: 2, order: shuffle(ready), index: 0, phase: "play",
      durations: ready.map(() => gameMs), remainingMs: gameMs, ratings: {}, winner: "",
    };
    save();
    showSession();
  }, !session);
  start.disabled = ready.length === 0;
  actions.append(start);
  actions.append(button("Refresh games", async () => {
    await readCatalog();
    showLobby();
  }));
  lobby.append(actions);
  if (storageError) lobby.append(element("p", "Saved runs are unavailable in this browser. Results can still be copied or downloaded.", "error"));
}

function showSession() {
  if (session.index >= session.order.length) showResults();
  else if (session.phase === "rating" || session.remainingMs <= 0) showRating();
  else showPlay();
}

function showPlay() {
  replaceView(true);
  const game = session.order[session.index];
  const heading = element("section", "", "play-head");
  const label = element("div");
  label.append(element("h1", "Play the prototype"), element("p", "R restarts the game. Click the play area if you lose keyboard focus.", "muted"));
  const controls = element("div", "", "play-controls");
  const timer = element("div", "", "clock");
  timer.setAttribute("aria-label", "Time remaining");
  timer.setAttribute("role", "timer");
  const pause = element("button", "Pause");
  pause.type = "button";
  pause.disabled = true;
  const exit = button("Save & exit", () => {
    save();
    showLobby();
  });
  controls.append(timer, pause, exit);
  heading.append(label, controls);

  const track = element("div", "", "timer-track");
  track.setAttribute("aria-hidden", "true");
  const fill = element("div", "", "timer-fill");
  track.append(fill);
  const shell = element("div", "", "frame-shell");
  const frame = element("iframe");
  frame.title = "Prototype play area";
  const overlay = element("div", "", "game-message");
  const status = element("h2", "Loading game…");
  overlay.append(status);
  shell.append(frame, overlay);
  app.append(heading, track, shell);

  const view = {frame, timer, fill, pause, overlay, status, ready: false, manual: false, error: false,
    active: false, lastTick: 0, lastSave: 0, request: 0, timeout: 0};
  play = view;
  paintTime(view);
  pause.addEventListener("click", () => {
    view.manual = !view.manual;
    if (!view.manual) view.frame.focus();
    syncPlay();
  });

  if (!catalog.some(entry => entry.id === game.id && entry.ready === true)) {
    showGameError(view, "This game is unavailable in the current build.");
    return;
  }
  view.timeout = setTimeout(() => showGameError(view, "The game did not report that it was ready."), 12_000);
  frame.src = "./games/" + game.id + "/index.html";
}

function paintTime(view) {
  view.timer.textContent = timeText(session.remainingMs);
  view.fill.style.transform = "scaleX(" + session.remainingMs / session.durations[session.index] + ")";
}

function showGameError(view, message) {
  if (view !== play) return;
  clearTimeout(view.timeout);
  view.error = true;
  syncPlay();
  view.pause.disabled = true;
  const actions = element("div", "", "actions");
  actions.append(button("Retry game", async () => {
    await readCatalog();
    if (view === play) showPlay();
  }, true));
  view.overlay.replaceChildren(element("h2", "Game paused"), element("p", message), actions);
  view.overlay.hidden = false;
}

function sendPause(view, paused) {
  view.frame.contentWindow?.postMessage({type: "qashan:pause", paused}, location.origin);
}

function updateTime(view, now = performance.now()) {
  session.remainingMs = Math.max(0, session.remainingMs - (now - view.lastTick));
  view.lastTick = now;
  paintTime(view);
  if (session.remainingMs <= 0) {
    sendPause(view, true);
    session.phase = "rating";
    save();
    showRating();
    return false;
  }
  return true;
}

function tick(view, now) {
  if (view !== play || !view.active) return;
  if (document.hidden) {
    syncPlay();
    return;
  }
  if (!updateTime(view, now)) return;
  if (now - view.lastSave >= 1_000) {
    view.lastSave = now;
    save();
  }
  view.request = requestAnimationFrame(next => tick(view, next));
}

function syncPlay() {
  const view = play;
  if (!view?.ready) return;
  const active = !view.manual && !view.error && !document.hidden && document.hasFocus();
  if (view.active !== active) {
    if (!active) {
      cancelAnimationFrame(view.request);
      if (!updateTime(view)) return;
      save();
    }
    view.active = active;
    sendPause(view, !active);
    if (active) {
      view.lastTick = performance.now();
      view.request = requestAnimationFrame(now => tick(view, now));
    }
  }
  if (view.error) return;
  view.pause.textContent = view.manual ? "Resume" : "Pause";
  view.status.textContent = view.manual ? "Paused" : "Return to this window to play";
  view.overlay.hidden = active;
}

window.addEventListener("message", event => {
  const view = play;
  if (!view || event.origin !== location.origin || event.source !== view.frame.contentWindow) return;
  if (event.data?.type === "qashan:error") {
    const message = typeof event.data.message === "string" ? event.data.message.slice(0, 300) : "The game stopped unexpectedly.";
    showGameError(view, message);
  }
  if (event.data?.type === "qashan:ready" && !view.ready && !view.error) {
    clearTimeout(view.timeout);
    view.ready = true;
    view.pause.disabled = false;
    if (document.hasFocus()) view.frame.focus();
    syncPlay();
  }
});
document.addEventListener("visibilitychange", syncPlay);
window.addEventListener("blur", () => setTimeout(syncPlay, 0));
window.addEventListener("focus", syncPlay);
window.addEventListener("pagehide", () => {
  if (play?.active) updateTime(play);
  save();
});

function showRating() {
  replaceView();
  const game = session.order[session.index];
  const rating = session.ratings[game.id] ??= {scores: {}, notes: ""};
  const section = panel("panel rating-panel", game.title, "Rate each item from 0 (lowest) to 5 (highest).");
  const form = element("form", "", "score-form");
  for (const [key, name, description] of criteria) {
    const row = element("div", "", "score-row");
    const words = element("div");
    const label = element("div", name, "score-name");
    label.id = "criteria-" + key;
    words.append(label, element("p", description, "muted"));
    const scale = element("div", "", "scale");
    scale.setAttribute("role", "radiogroup");
    scale.setAttribute("aria-labelledby", label.id);
    for (let n = 0; n <= 5; n++) {
      const option = element("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = key;
      input.value = String(n);
      input.checked = n === rating.scores[key];
      input.required = true;
      input.addEventListener("change", () => {
        rating.scores[key] = n;
        save();
      });
      option.append(input, element("span", String(n)));
      scale.append(option);
    }
    row.append(words, scale);
    form.append(row);
  }

  const label = element("label", "Notes (optional)", "notes-label");
  label.htmlFor = "game-notes";
  const notes = element("textarea");
  notes.id = label.htmlFor;
  notes.maxLength = 1500;
  notes.value = rating.notes;
  notes.addEventListener("input", () => {
    rating.notes = notes.value;
    save();
  });
  form.append(label, notes);
  const actions = element("div", "", "actions");
  const finalGame = session.index === session.order.length - 1;
  const next = element("button", finalGame ? "See results" : "Save & play next", "primary");
  next.type = "submit";
  actions.append(next, button("Save & exit", () => {
    save();
    showLobby();
  }));
  form.append(actions);
  section.append(form);
  form.addEventListener("submit", event => {
    event.preventDefault();
    session.index++;
    session.phase = "play";
    session.remainingMs = finalGame ? 0 : session.durations[session.index];
    save();
    showSession();
  });
}

function scoredGames() {
  return session.order.map((game, position) => {
    const {scores, notes} = session.ratings[game.id];
    const scoresInOrder = Object.fromEntries(criteria.map(([key]) => [key, scores[key]]));
    const total = Object.values(scoresInOrder).reduce((sum, value) => sum + value, 0);
    return {id: game.id, title: game.title, playedOrder: position + 1, total, scores: scoresInOrder, notes};
  }).sort((a, b) => b.total - a.total || a.title.localeCompare(b.title));
}

function reportText(games) {
  const winner = games.find(game => game.id === session.winner);
  const header = "Qashan Studios playtest — " + games.length + " games · " + timeText(playedMs()) + " gameplay";
  const listing = games.map((game, i) => {
    const scores = criteria.map(([key, title]) => title + " " + game.scores[key] + "/5").join(" · ");
    return [i + 1 + ". " + game.title + " — " + game.total + "/25", scores, game.notes].filter(Boolean).join("\n");
  });
  return [header, winner ? "My winner — " + winner.title : "", ...listing].filter(Boolean).join("\n\n");
}

function downloadResults(games) {
  const data = {
    playedMinutes: playedMs() / 60_000,
    ratingScale: [0, 5],
    winner: session.winner || null,
    games,
  };
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const link = element("a");
  link.href = url;
  link.download = "qashan-playtest-results.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function showResults() {
  replaceView();
  const games = scoredGames();
  const results = panel("panel", "Playtest results", "Your scores set the order. Pick your winner below.");
  const tableShell = element("div", "", "table-shell");
  const table = element("table");
  table.append(element("caption", "Sorted by total score. Ties are shown alphabetically."));
  const head = element("thead");
  const heads = element("tr");
  for (const title of ["Game", ...criteria.map(([, name]) => name), "Total", "My winner"]) {
    const cell = element("th", title);
    cell.scope = "col";
    heads.append(cell);
  }
  head.append(heads);
  table.append(head);
  const body = element("tbody");
  for (const game of games) {
    const row = element("tr");
    const cell = element("th", game.title);
    cell.scope = "row";
    row.append(cell);
    for (const [key] of criteria) row.append(element("td", game.scores[key] + "/5"));
    row.append(element("td", game.total + "/25", "total"));
    const winnerCell = element("td");
    const winner = element("input", "", "winner-input");
    winner.type = "radio";
    winner.name = "winner";
    winner.value = game.id;
    winner.checked = session.winner === game.id;
    winner.setAttribute("aria-label", "Choose " + game.title + " as my winner");
    winner.addEventListener("change", () => {
      session.winner = game.id;
      save();
    });
    winnerCell.append(winner);
    row.append(winnerCell);
    body.append(row);
    if (game.notes) {
      const noteRow = element("tr");
      const note = element("td", game.notes, "result-note muted");
      note.colSpan = 8;
      noteRow.append(note);
      body.append(noteRow);
    }
  }
  table.append(body);
  tableShell.append(table);
  results.append(tableShell);
  const fallback = element("textarea");
  fallback.readOnly = true;
  fallback.hidden = true;
  fallback.setAttribute("aria-label", "Results to copy");
  const status = element("p", "", "muted");
  status.setAttribute("role", "status");
  const actions = element("div", "", "actions");
  actions.append(button("Copy results", async () => {
    const report = reportText(games);
    try {
      await navigator.clipboard.writeText(report);
      status.textContent = "Results copied.";
      fallback.hidden = true;
    } catch {
      fallback.value = report;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = "Press Ctrl+C or Command+C to copy the selected results.";
    }
  }, true), button("Download JSON", () => downloadResults(games)), button("Back to setup", showLobby));
  results.append(actions, status, fallback);
}

await readCatalog();
showLobby();
