import {loadThumbnails} from "./thumbnails.js";

const app = document.getElementById("app");
const progress = document.getElementById("progress");
const releases = new Map([
  ["1.0.0", {label: "الألعاب الجديدة", saveSlot: "action"}],
  ["0.0.0", {label: "الأرشيف", saveSlot: "next"}],
  ["-1.0.0", {label: "التجارب المستبعدة", saveSlot: "solo"}],
]);
const requestedRelease = new URLSearchParams(location.search).get("version");
const release = releases.has(requestedRelease) ? requestedRelease : "1.0.0";
const storageKey = "qashan.playtest." + releases.get(release).saveSlot + ":" + location.pathname.replace(/index\.html$/, "");
const gameMs = 180_000;
const arabicNumber = new Intl.NumberFormat("ar", {numberingSystem: "arab", useGrouping: false});
const number = value => arabicNumber.format(value);
const ltr = value => "\u2066" + value + "\u2069";
const isolate = value => "\u2068" + value + "\u2069";
const fraction = (value, max) => ltr(number(value) + "/" + number(max));
const criteria = [
  ["hook", "جاذبية البداية", "أردت أن أعرف ما الذي سيحدث بعد ذلك."],
  ["feel", "إحساس اللعب", "كان التحكم واستجابة اللعبة مُرضيين."],
  ["fun", "المتعة", "استمتعت بوقت اللعب."],
  ["replay", "الرغبة في إعادة اللعب", "عندما انتهى الوقت، أردت أن ألعب مرة أخرى."],
  ["share", "قابلية مشاركة المقاطع", "قد أشارك مقطعًا قصيرًا من هذه اللعبة."],
];

let catalog = [];
let catalogError = "";
let session = restore();
let play = null;
let stopThumbnails;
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
  stopThumbnails?.();
  stopThumbnails = undefined;
  if (play) {
    cancelAnimationFrame(play.request);
    clearTimeout(play.timeout);
    play = null;
  }
  progress.hidden = !session || session.index >= session.order.length;
  if (!progress.hidden) progress.textContent = "اللعبة " + number(session.index + 1) + " من " + number(session.order.length);
  app.classList.toggle("is-playing", playing);
  app.replaceChildren();
}

function timeText(ms) {
  const seconds = Math.ceil(ms / 1000);
  return ltr(number(Math.floor(seconds / 60)) + ":" + number(seconds % 60).padStart(2, "٠"));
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
    catalog = items.filter(game => game.release === release && typeof game.id === "string" &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(game.id) && typeof game.title === "string" &&
      game.path === "./" + release + "/" + game.id + "/index.html");
    catalogError = "";
  } catch {
    catalog = [];
    catalogError = "تعذّر تحميل قائمة الألعاب. افتح رابط التجربة المنشور أو شغّل المعاينة المحلية.";
  }
}

function showLobby() {
  replaceView();
  const ready = catalog.filter(game => game.ready === true);
  const lobby = panel("panel library-setup", "مكتبة الألعاب",
    "افتح أي لعبة للعب مباشرة، أو ابدأ تجربة عشوائية لألعاب الإصدار وقيّم كل لعبة بعد اللعب.");
  const versions = element("nav", "", "version-nav");
  versions.setAttribute("aria-label", "إصدارات الألعاب");
  for (const [version, {label}] of releases) {
    const link = element("a");
    link.href = "?version=" + version;
    if (version === release) link.setAttribute("aria-current", "page");
    const code = element("bdi", version, "release-number");
    code.dir = "ltr";
    link.append(element("span", label), code);
    versions.append(link);
  }
  lobby.append(versions);
  const inventory = element("div", "", "inventory");
  for (const [label, value] of [
    ["الألعاب الجاهزة", number(ready.length) + " من " + number(catalog.length)],
    ["إجمالي وقت اللعب", timeText(ready.length * gameMs)],
    ["مدة كل لعبة", timeText(gameMs)],
  ]) {
    const metric = element("dl");
    metric.append(element("dt", label), element("dd", value));
    inventory.append(metric);
  }
  lobby.append(inventory);
  if (catalogError) lobby.append(element("p", catalogError, "error"));
  else if (!ready.length) lobby.append(element("p", "ستظهر الألعاب هنا بعد تجهيزها وتحديث القائمة."));
  else if (ready.length < catalog.length) lobby.append(element("p", "عدد الألعاب الجاهزة في هذه التجربة " + number(ready.length) + "."));
  if (ready.some(game => game.players === 2)) {
    lobby.append(element("p", "تبدأ ألعاب اللاعبين بمساعد تلقائي. اضغط على مفتاح P داخل اللعبة للعب مع شخص آخر.", "muted"));
  }

  const actions = element("div", "", "actions");
  if (session) {
    const finished = session.index >= session.order.length;
    actions.append(button(finished ? "عرض النتائج المحفوظة" : "متابعة التجربة المحفوظة", showSession, true));
  }
  const start = button(session ? "ابدأ تجربة عشوائية جديدة" : "ابدأ تجربة عشوائية", () => {
    if (session && !confirm("هل تريد استبدال التجربة المحفوظة وتقييماتها؟")) return;
    session = {
      version: 2, order: shuffle(ready), index: 0, phase: "play",
      durations: ready.map(() => gameMs), remainingMs: gameMs, ratings: {}, winner: "",
    };
    save();
    showSession();
  }, !session);
  start.disabled = ready.length === 0;
  actions.append(start);
  actions.append(button("تحديث قائمة الألعاب", async () => {
    await readCatalog();
    showLobby();
  }));
  lobby.append(actions, element("p", "يمكنك فتح أي لعبة جاهزة في تبويب جديد. يُحفظ التقييم ضمن التجربة العشوائية.", "muted library-hint"));
  const grid = element("ul", "", "library-grid");
  grid.setAttribute("aria-label", "ألعاب الإصدار");
  const previews = [];
  for (const game of catalog) {
    const item = element("li");
    const card = element(game.ready ? "a" : "div", "", "library-card");
    const image = element("img", "", "library-thumb");
    image.src = "./base/launcher/qashan-mark.png";
    image.alt = "";
    image.width = 320;
    image.height = 180;
    card.append(image, element("bdi", game.title));
    if (game.ready) {
      card.href = game.path;
      card.target = "_blank";
      card.rel = "noopener";
      previews.push({image, path: game.path});
    } else {
      card.append(element("span", "قيد التجهيز", "muted"));
    }
    item.append(card);
    grid.append(item);
  }
  if (catalog.length) lobby.append(grid);
  if (previews.length) stopThumbnails = loadThumbnails(previews);
  if (storageError) lobby.append(element("p", "يتعذّر حفظ التجربة في هذا المتصفح. يمكنك نسخ النتائج أو تنزيلها.", "error"));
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
  const selectedGame = catalog.find(entry => entry.id === game.id && entry.ready === true);
  const hasMenu = selectedGame?.menu === true;
  label.append(element("h1", "جرّب اللعبة"), element("p", hasMenu
    ? "ابدأ من قائمة اللعبة. يُحتسب الوقت أثناء اللعب فقط."
    : "اضغط على مفتاح R لإعادة تشغيل اللعبة. انقر على منطقة اللعب إذا توقفت مفاتيح التحكم عن الاستجابة.", "muted"));
  const controls = element("div", "", "play-controls");
  const timer = element("div", "", "clock");
  timer.setAttribute("aria-label", "الوقت المتبقي");
  timer.setAttribute("role", "timer");
  const pause = element("button", "إيقاف مؤقت");
  pause.type = "button";
  pause.disabled = true;
  const skip = button("تخطّي إلى التقييم", () => {
    if (view !== play || (view.active && !updateTime(view))) return;
    finishPlay(view);
  });
  const exit = button("حفظ وخروج", () => {
    save();
    showLobby();
  });
  controls.append(timer, pause, skip, exit);
  heading.append(label, controls);

  const track = element("div", "", "timer-track");
  track.setAttribute("aria-hidden", "true");
  const fill = element("div", "", "timer-fill");
  track.append(fill);
  const shell = element("div", "", "frame-shell");
  const frame = element("iframe");
  frame.title = "منطقة اللعب";
  const overlay = element("div", "", "game-message");
  const status = element("h2", "جارٍ تحميل اللعبة…");
  overlay.append(status);
  shell.append(frame, overlay);
  app.append(heading, track, shell);

  const view = {frame, timer, fill, pause, overlay, status, ready: false, manual: false, error: false,
    active: false, gamePlaying: !hasMenu, lastTick: 0, lastSave: 0, request: 0, timeout: 0};
  play = view;
  paintTime(view);
  pause.addEventListener("click", () => {
    view.manual = !view.manual;
    if (!view.manual) view.frame.focus();
    syncPlay();
  });

  if (!selectedGame) {
    showGameError(view, "هذه اللعبة غير متاحة في النسخة الحالية.");
    return;
  }
  view.timeout = setTimeout(() => showGameError(view, "لم تجهز اللعبة في الوقت المحدد."), 12_000);
  frame.src = selectedGame.path;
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
  actions.append(button("إعادة محاولة التحميل", async () => {
    await readCatalog();
    if (view === play) showPlay();
  }, true));
  view.overlay.replaceChildren(element("h2", "اللعبة متوقفة مؤقتًا"), element("p", message), actions);
  view.overlay.hidden = false;
}

function sendPause(view, paused) {
  view.frame.contentWindow?.postMessage({type: "qashan:pause", paused}, location.origin);
}

function finishPlay(view) {
  sendPause(view, true);
  session.durations[session.index] -= session.remainingMs;
  session.remainingMs = 0;
  session.phase = "rating";
  save();
  showRating();
}

function updateTime(view, now = performance.now()) {
  if (view.gamePlaying) session.remainingMs = Math.max(0, session.remainingMs - Math.max(0, now - view.lastTick));
  view.lastTick = now;
  paintTime(view);
  if (session.remainingMs <= 0) {
    finishPlay(view);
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
  view.pause.textContent = view.manual ? "متابعة اللعب" : "إيقاف مؤقت";
  view.status.textContent = view.manual ? "اللعب متوقف مؤقتًا" : "عُد إلى هذه النافذة لمتابعة اللعب";
  view.overlay.hidden = active;
}

window.addEventListener("message", event => {
  const view = play;
  if (!view || event.origin !== location.origin || event.source !== view.frame.contentWindow) return;
  if (event.data?.type === "qashan:activity" && typeof event.data.playing === "boolean") {
    if (view.active && !updateTime(view)) return;
    view.gamePlaying = event.data.playing;
  }
  if (event.data?.type === "qashan:error") {
    console.warn("Game error", event.data.message);
    showGameError(view, "توقفت اللعبة بشكل غير متوقع.");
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
  const section = panel("panel rating-panel", game.title, "قيّم كل بند من ٠ (الأدنى) إلى ٥ (الأعلى).");
  section.querySelector("h1").replaceChildren(element("bdi", game.title));
  const form = element("form", "", "score-form");
  form.noValidate = true;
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
        if (criteria.every(([criterion]) => Number.isInteger(rating.scores[criterion]))) validation.textContent = "";
        save();
      });
      option.append(input, element("span", number(n)));
      scale.append(option);
    }
    row.append(words, scale);
    form.append(row);
  }

  const label = element("label", "ملاحظات (اختيارية)", "notes-label");
  label.htmlFor = "game-notes";
  const notes = element("textarea");
  notes.id = label.htmlFor;
  notes.dir = "auto";
  notes.placeholder = "ما الذي لفت انتباهك أو واجهت صعوبة فيه؟";
  notes.maxLength = 1500;
  notes.value = rating.notes;
  notes.addEventListener("input", () => {
    rating.notes = notes.value;
    save();
  });
  form.append(label, notes);
  const validation = element("p", "", "error");
  validation.setAttribute("role", "alert");
  form.append(validation);
  const actions = element("div", "", "actions");
  const finalGame = session.index === session.order.length - 1;
  const next = element("button", finalGame ? "عرض النتائج" : "حفظ والانتقال إلى اللعبة التالية", "primary");
  next.type = "submit";
  actions.append(next, button("حفظ وخروج", () => {
    save();
    showLobby();
  }));
  form.append(actions);
  section.append(form);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const missing = criteria.find(([key]) => !Number.isInteger(rating.scores[key]));
    if (missing) {
      validation.textContent = "يرجى اختيار درجة لكل بند قبل المتابعة.";
      form.querySelector('input[name="' + missing[0] + '"]').focus();
      return;
    }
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
  const header = "نتائج تجربة استوديوهات قعشان · الإصدار " + ltr(release) + " · عدد الألعاب " + number(games.length) + " · وقت اللعب " + timeText(playedMs());
  const listing = games.map((game, i) => {
    const scores = criteria.map(([key, title]) => title + " " + fraction(game.scores[key], 5)).join(" · ");
    return [number(i + 1) + ". " + isolate(game.title) + " — " + fraction(game.total, 25), scores,
      game.notes ? "الملاحظات — " + game.notes : ""].filter(Boolean).join("\n");
  });
  return [header, winner ? "لعبتي المفضلة — " + isolate(winner.title) : "", ...listing].filter(Boolean).join("\n\n");
}

function downloadResults(games) {
  const data = {
    release,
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
  const results = panel("panel", "نتائج تجربة الألعاب", "تحدّد تقييماتك ترتيب الألعاب. اختر لعبتك المفضلة أدناه.");
  const tableShell = element("div", "", "table-shell");
  const table = element("table");
  table.append(element("caption", "الترتيب حسب مجموع النقاط. عند التعادل، تُرتّب الألعاب أبجديًا."));
  const head = element("thead");
  const heads = element("tr");
  for (const title of ["اللعبة", ...criteria.map(([, name]) => name), "المجموع", "لعبتي المفضلة"]) {
    const cell = element("th", title);
    cell.scope = "col";
    heads.append(cell);
  }
  head.append(heads);
  table.append(head);
  const body = element("tbody");
  for (const game of games) {
    const row = element("tr");
    const cell = element("th");
    cell.append(element("bdi", game.title));
    cell.scope = "row";
    row.append(cell);
    for (const [key] of criteria) row.append(element("td", fraction(game.scores[key], 5)));
    row.append(element("td", fraction(game.total, 25), "total"));
    const winnerCell = element("td");
    const winner = element("input", "", "winner-input");
    winner.type = "radio";
    winner.name = "winner";
    winner.value = game.id;
    winner.checked = session.winner === game.id;
    winner.setAttribute("aria-label", "اختيار " + isolate(game.title) + " كلعبتي المفضلة");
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
      note.dir = "auto";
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
  fallback.setAttribute("aria-label", "النتائج الجاهزة للنسخ");
  const status = element("p", "", "muted");
  status.setAttribute("role", "status");
  const actions = element("div", "", "actions");
  actions.append(button("نسخ النتائج", async () => {
    const report = reportText(games);
    try {
      await navigator.clipboard.writeText(report);
      status.textContent = "تم نسخ النتائج.";
      fallback.hidden = true;
    } catch {
      fallback.value = report;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = "اضغط على Ctrl+C أو Command+C لنسخ النتائج المحددة.";
    }
  }, true), button("تنزيل النتائج بصيغة JSON", () => downloadResults(games)), button("العودة إلى البداية", showLobby));
  results.append(actions, status, fallback);
}

await readCatalog();
showLobby();
