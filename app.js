/* My Flash Cards: home, decks, browse, stats, settings, station, navigation */
"use strict";
const sv = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICO = {
  home: sv('<path d="M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5"/>'), list: sv('<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>'), plus: sv('<path d="M12 5v14M5 12h14"/>'),
  play2: sv('<path d="M8 7h8a5 5 0 0 1 5 5 5 5 0 0 1-9 3 5 5 0 0 1-9-3 5 5 0 0 1 5-5zM7 10v4M5 12h4M16 11h.01M18 13h.01"/>'), stats: sv('<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>'),
  note: sv('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'), noteOff: sv('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/>'),
  help: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9M12 17.2h.01"/>'), opts: sv('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>'), back: sv('<path d="M15 5l-7 7 7 7"/>'), more: sv('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'), undo: sv('<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  tick: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), play: sv('<path d="M7 5l12 7-12 7z"/>'), mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'), pic: sv('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="M4 18l5-5 4 4 3-3 4 4"/>'),
  edit: sv('<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>'), flag: sv('<path d="M5 21V4h12l-2.5 4L17 12H5"/>'), pause: sv('<path d="M8 5v14M16 5v14"/>'), moon: sv('<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>'), reset: sv('<path d="M4 12a8 8 0 1 0 2.5-5.8L4 8.5M4 4v4.5h4.5"/>'), bin: sv('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>'),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'), share: sv('<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>'), down: sv('<path d="M12 3v12M8 11l4 4 4-4M5 20h14"/>'), paste: sv('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M9 10h6M9 14h6"/>'), link: sv('<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>'),
  cards: sv('<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>'), gapI: sv('<path d="M3 12h4M17 12h4M9 8h6v8H9z"/>'), both: sv('<path d="M4 8h15l-4-4M20 16H5l4 4"/>'), type: sv('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>'), quiz: sv('<path d="M4 6h1M4 12h1M4 18h1M9 6h11M9 12h11M9 18h11"/>'),
  ecg: sv('<path d="M3 12h4l2-5 4 10 2-5h6"/>'), clock: sv('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'), people: sv('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.6 1.4-4.6 3.5-4.6S21 17.4 21 20"/>'), match: sv('<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="13" width="7" height="7" rx="1.5"/><path d="M10 7.5h4a3 3 0 0 1 3 3V13"/>'),
  gym: sv('<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>'), speak: sv('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>'), folder: sv('<path d="M3 6h6l2 2h10v11H3z"/>'), sheet: sv('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/>')
};
const TYPE_ICO = { basic: ICO.cards, reversed: ICO.both, typed: ICO.type, cloze: ICO.gapI, image: ICO.pic };
const COIN = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#f6c90e" stroke="#b8860b" stroke-width="1.5"/><path d="M6.3 12.6h3l1.4-3.2 2.4 6.2 1.5-3h3.1" fill="none" stroke="#7a5806" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FLAME = '<svg class="flame" viewBox="0 0 24 28" aria-hidden="true"><path fill="currentColor" d="M12 1c1 4.5 6.5 7.5 6.5 14.2A6.5 6.5 0 0 1 12 22a6.5 6.5 0 0 1-6.5-6.8c0-3 1.5-4.9 3-6.3.3 2 1.2 3.3 2.4 3.9C10.4 9 10.6 4.6 12 1z"/></svg>';

/* ---------- small pieces ---------- */
let toastT = null;
function toast(msg, ms) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms || Math.max(2200, msg.length * 60)); }
const seg = (key, val, opts) => `<div class="seg" role="group">${opts.map(([v, t]) => `<button type="button" data-seg="${key}" data-v="${esc(v)}" aria-pressed="${String(v) === String(val)}">${t}</button>`).join("")}</div>`;
const tog = (key, on, t, sub) => `<label class="tog"><span>${t}${sub ? `<small>${sub}</small>` : ""}</span><input type="checkbox" role="switch" data-tog="${key}" ${on ? "checked" : ""}></label>`;
const deckOptions = (sel, all) => (all ? `<option value="all">${all}</option>` : "") + deckList().map(d => `<option value="${d.id}" ${d.id === sel ? "selected" : ""}>${esc("\u2003".repeat(d.name.split("::").length - 1) + leaf(d))}</option>`).join("");
const meter = (a, b) => `<span class="meter"><i style="width:${b ? clamp(Math.round(a / b * 100), 0, 100) : 0}%"></i></span>`;

/* ---------- sheets ---------- */
let sheetBack = null, sheetClose = null;
function openSheet(title, html, onClose) {
  const s = $("#sheet");
  if (s.hidden) sheetBack = document.activeElement;
  sheetClose = onClose || null;
  s.innerHTML = `<div class="hd"><h2 id="sheetTitle" tabindex="-1">${title}</h2><button type="button" class="icon-btn plain" data-act="close-sheet" aria-label="Close">${ICO.x}</button></div>${html}`;
  s.hidden = $("#shade").hidden = false; s.scrollTop = 0; document.body.style.overflow = "hidden";
  $("#sheetTitle").focus({ preventScroll: true }); $("#sheetTitle").style.outline = "none"; hydrate(s);
}
function closeSheet() {
  const s = $("#sheet"); if (s.hidden) return;
  s.hidden = $("#shade").hidden = true; s.innerHTML = ""; document.body.style.overflow = "";
  const f = sheetClose; sheetClose = null; if (f) f();
  if (sheetBack && sheetBack.isConnected) sheetBack.focus({ preventScroll: true });
}
let confirmFn = null;
function ask(title, body, yes, fn, danger) {
  confirmFn = fn;
  openSheet(esc(title), `<p>${body}</p><div class="btns eq"><button type="button" class="btn" data-act="close-sheet">Cancel</button><button type="button" class="btn main" ${danger ? 'style="background:var(--bad);border-color:var(--bad)"' : ""} data-act="confirm-yes">${esc(yes)}</button></div>`);
}

/* ---------- navigation ---------- */
const TABS = [["home", "Home", ICO.home], ["browse", "Cards", ICO.list], ["add", "Add", ICO.plus], ["practise", "Practise", ICO.play2], ["stats", "Stats", ICO.stats]];
let view = "home", viewArg = null;
function go(v) { if (location.hash === "#" + v || (v === "home" && !location.hash)) route(); else location.hash = v; }
function goBack() { if (view === "home") return; if (navDepth > 0) history.back(); else go("home"); }
let navDepth = 0;
async function route() {
  const h = location.hash.slice(1) || "home";
  if (h.startsWith("d=")) { const raw = location.hash; history.replaceState(null, "", location.pathname + location.search); view = "home"; paint(); return openSharedLink(raw); }
  const m = /^(deck|edit)-([a-z0-9]+)$/.exec(h);
  const prev = view;
  view = m ? m[1] : ["home", "browse", "add", "practise", "stats"].includes(h) ? h : "home"; viewArg = m ? m[2] : null;
  if (prev === "add" && view !== "add" || prev === "edit" && view !== "edit") leaveEditor();
  closeSheet(); stopGame(); if (!$("#study").hidden) closeStudy(true);
  if (stale) await loadAll();
  if (view === "deck" && !D.has(viewArg)) view = "home";
  if (view === "edit" && !N.has(viewArg)) view = "browse";
  paint(); window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => { navDepth++; route(); });
function paint() {
  const home = view === "home"; $("#home").hidden = !home; $("#view").hidden = home;
  const tab = { deck: "home", edit: "browse" }[view] || view;
  $("#tabs").innerHTML = TABS.map(([id, t, i]) => `<button type="button" class="${id === "add" ? "plus" : ""}" data-go="${id}" ${id === tab ? 'aria-current="page"' : ""} ${id === "add" ? 'aria-label="Add cards"' : ""}>${id === "add" ? `<span>${i}</span>` : i + t}</button>`).join("");
  ({ home: paintHome, browse: paintBrowse, add: () => paintEditor(null), edit: () => paintEditor(viewArg), practise: paintPractise, stats: paintStats, deck: paintDeck })[view]();
  syncMusic();
}
const viewHead = (t, extra, back) => `<header class="top">${back ? `<button type="button" class="icon-btn plain" data-act="back" aria-label="Back">${ICO.back}</button>` : ""}<h1>${t}</h1>${extra || ""}</header>`;

/* ---------- home ---------- */
function countsHTML(p) { return `<p class="mix"><span><b>${p.rev.length}</b> to review</span><span><b>${p.fresh.length}</b> new</span>${p.learn.length ? `<span><b>${p.learn.length}</b> still learning</span>` : ""}</p>`; }
function nextDueText(scope) {
  const t = dayNum(); let best = Infinity, ids = scope === "all" ? null : new Set(under(D.get(scope)).map(d => d.id));
  C.forEach(c => { if (c.susp || (ids && !ids.has(c.deck))) return; if (c.st === 2) best = Math.min(best, Math.max(c.dd, t + 1)); else if (c.st === 0 || c.bur === t) best = Math.min(best, t + 1); });
  return best === Infinity ? "" : best === t + 1 ? "More tomorrow." : "Next review " + dayDate(best).toLocaleDateString("en-NZ", { weekday: "long", day: "numeric", month: "long" }) + ".";
}
function paintHome() {
  $("#optBtn").innerHTML = ICO.opts; $("#helpBtn").innerHTML = ICO.help; paintMusicBtn();
  const p = pile("all"), t = dayNum(), rec = dayRec(t), st = streak(), nm = esc(SET.name.trim()), has = C.size > 0;
  const bubble = `<div class="hero-top"><button type="button" class="face" data-act="station" aria-label="Open ${stName().toLowerCase()}">${ST ? ST.avatar() : ""}</button><div class="bubble"><b>Kia ora${nm ? ", " + nm : ""}!</b><span>${has ? "Welcome back. Happy studying." : "Nau mai, haere mai."}</span></div></div>`;
  $("#hHero").innerHTML = !has ? `<div class="card stripe">${bubble}<p class="due">Make your first flash cards</p>
    <div class="start"><button type="button" data-go="add" style="--c:var(--rb-blue)"><span class="ic">${ICO.plus}</span><span><b>Make a card</b><small>Text, pictures, your own voice, gaps or labels</small></span></button>
    <button type="button" data-act="paste-text" style="--c:var(--rb-green)"><span class="ic">${ICO.paste}</span><span><b>Paste a list</b><small>From your notes, Excel or Quizlet</small></span></button>
    <button type="button" data-act="import" style="--c:var(--rb-violet)"><span class="ic">${ICO.down}</span><span><b>Add a deck</b><small>From a classmate, or a file</small></span></button></div>
    <button type="button" class="link" data-act="help">See how it works</button></div>`
    : `<div class="card stripe">${bubble}<div><p class="due">${p.total ? plural(p.total, "card") + " ready today" : rec.n ? "All done for today. Ka pai!" : "Nothing due today"}</p>${p.total ? countsHTML(p) : `<p class="mute">${nextDueText("all")}</p>`}</div>
    ${p.total ? `<button type="button" class="btn main big" data-act="study" data-scope="all">Start review</button>` : `<div class="btns eq">${p.leftNew ? `<button type="button" class="btn main" data-act="more-new" data-scope="all">Learn 5 more new cards</button>` : ""}<button type="button" class="btn" data-go="practise">Practise or play</button></div>`}
    <div class="today ${st ? "lit" : ""}"><span>${FLAME}<b>${st ? st + "-day streak" : "No streak yet"}</b></span><span><b>${Math.min(rec.n, 9999)} of ${SET.goal}</b> today</span>${meter(rec.n, SET.goal)}</div></div>`;
  $("#hDecks").innerHTML = D.size ? `<section class="card decks"><div class="row sp"><h2>Decks</h2><button type="button" class="btn sm" data-act="new-deck">${ICO.plus}New deck</button></div>${deckRows()}</section>` : "";
  const notes = [];
  if (DB.mem) notes.push(["Your browser is blocking storage, so cards won't be kept once you close this page. Private browsing often causes this.", ""]);
  if (freezeNote) notes.push([esc(freezeNote), `<button type="button" class="icon-btn plain" data-act="note-x" aria-label="Dismiss">${ICO.x}</button>`]);
  if (C.size >= 30 && Date.now() - Math.max(MISC.lastBackup, MISC.backupSnooze || 0, MISC.firstUse - 14 * DAY) > 21 * DAY) notes.push([`<b>Your ${C.size.toLocaleString("en-NZ")} cards are only on this ${IS_IOS ? "device" : "phone or computer"}.</b> Save a backup so you can't lose them.`, `<button type="button" class="btn sm" data-act="backup">Back up</button><button type="button" class="icon-btn plain" data-act="backup-later" aria-label="Later">${ICO.x}</button>`]);
  $("#hNote").innerHTML = notes.map(([a, b]) => `<div class="note"><p>${a}</p>${b}</div>`).join("");
  $("#stationSlot").hidden = !has; if (ST) ST.refresh();
  const lv = levelNow();
  $("#hRest").innerHTML = (has ? levelCard(lv) : "") + `<a class="note" style="text-decoration:none;color:inherit;padding-right:14px" ${IN_FIT ? "hidden" : ""} href="${FIT_URL}" ${IN_PREVIEW ? 'target="_blank" rel="noopener"' : ""}><span class="ic" style="--c:var(--rb-orange)">${ICO.gym}</span><p><b>First Responder Fit</b><br>Do your cards on the rest timer between sets.</p></a>`;
  postSummary();
}
function levelCard(lv) {
  return `<button type="button" class="card" data-act="levels"><span class="lv"><span class="art">${LEVEL_ART[lv.lv]}</span><span class="mid"><b>${LEVELS[lv.lv].name}</b>${meter(lv.have, lv.need)}<span class="fine">${lv.txt}</span></span>${lv.next ? `<span class="art sil" style="width:38px;height:38px" aria-hidden="true">${LEVEL_ART[lv.lv + 1]}</span>` : ""}</span></button>`;
}
function deckRows() {
  return deckList().map(d => {
    const p = pileFor(d), n = p.learn.length + p.rev.length + p.fresh.length, ids = new Set(under(d).map(x => x.id)); let tot = 0; C.forEach(c => { if (ids.has(c.deck)) tot++; });
    return `<button type="button" class="dk" data-go="deck-${d.id}" style="--in:${d.name.split("::").length - 1};--c:${deckCol(d)}"><span class="dotc"></span><span class="nm">${esc(leaf(d))}<small>${plural(tot, "card")}</small></span>${n ? `<span class="cnt" aria-label="${n} ready">${n}</span>` : tot ? `<span class="cnt zero" aria-label="Done for today">${ICO.tick}</span>` : ""}</button>`;
  }).join("");
}

/* ---------- one deck ---------- */
function paintDeck() {
  const d = D.get(viewArg), p = pile(d.id), ids = new Set(under(d).map(x => x.id)), cs = [...C.values()].filter(c => ids.has(c.deck)), kids = under(d).filter(x => x !== d);
  const learned = cs.filter(isLearned).length, exam = isoToDay(d.opts.exam), left = exam - dayNum();
  $("#view").innerHTML = viewHead(esc(leaf(d)), `<button type="button" class="icon-btn" data-act="deck-menu" data-id="${d.id}" aria-label="Deck options">${ICO.more}</button>`, true) +
    `<div class="card stripe"><div>${d.name.includes("::") ? `<p class="fine">In ${esc(d.name.split("::").slice(0, -1).join(" › "))}</p>` : ""}<p class="due">${!cs.length ? "No cards yet" : p.total ? plural(p.total, "card") + " ready" : "Done for today"}</p>${cs.length ? p.total ? countsHTML(p) : `<p class="mute">${nextDueText(d.id)}</p>` : `<p class="mute">Add some and they'll turn up here.</p>`}</div>
    ${p.total ? `<button type="button" class="btn main big" data-act="study" data-scope="${d.id}">Study now</button>` : ""}
    <div class="btns eq"><button type="button" class="btn ${cs.length ? "" : "main"}" data-act="add-to" data-id="${d.id}">${ICO.plus}Add cards</button>${cs.length ? `<button type="button" class="btn" data-act="practise-deck" data-id="${d.id}">${ICO.play2}Practise</button><button type="button" class="btn" data-act="share" data-id="${d.id}">${ICO.share}Share</button>` : ""}</div>
    ${cs.length ? `<div>${meter(learned, cs.length)}<p class="fine" style="margin-top:6px">${learned} of ${cs.length} learned${left > 0 ? ` · test in ${plural(left, "day")}` : ""}</p></div>` : ""}
    ${!p.total && (p.leftNew || p.leftRev) ? `<div class="btns eq">${p.leftNew ? `<button type="button" class="btn" data-act="more-new" data-scope="${d.id}">5 more new cards</button>` : ""}${p.leftRev ? `<button type="button" class="btn" data-act="more-rev" data-scope="${d.id}">50 more reviews</button>` : ""}</div>` : ""}</div>` +
    (kids.length ? `<section class="card decks"><div class="row sp"><h2>Inside this deck</h2></div>${kids.map(k => { const q = pileFor(k), n = q.learn.length + q.rev.length + q.fresh.length; return `<button type="button" class="dk" data-go="deck-${k.id}" style="--c:${deckCol(k)}"><span class="dotc"></span><span class="nm">${esc(k.name.slice(d.name.length + 2).replace(/::/g, " › "))}</span>${n ? `<span class="cnt">${n}</span>` : ""}</button>`; }).join("")}</section>` : "") +
    (cs.length ? `<section class="card ls">${[...new Set(cs.map(c => c.note))].slice(0, 8).map(id => noteRow(N.get(id))).join("")}<button type="button" class="li" data-act="browse-deck" data-id="${d.id}" style="color:var(--haem);font-weight:700;justify-content:center">See all ${plural(cs.length, "card")}</button></section>` : "");
}
const noteRow = n => `<button type="button" class="li" data-act="card-info" data-id="${cardsOf(n.id)[0] ? cardsOf(n.id)[0].id : ""}"><span class="tx"><b>${esc(snippet(n))}</b><small>${esc(n.type === "basic" || n.type === "typed" || n.type === "reversed" ? textOf(n.f.back) : TYPES[n.type].name)}</small></span></button>`;
function deckMenu(id) {
  const d = D.get(id);
  openSheet(esc(leaf(d)), `<div class="menu">
   <button type="button" data-act="deck-opts" data-id="${id}">${ICO.opts}<span>Study settings<small>New cards a day, test date, typing, learning steps</small></span></button>
   <button type="button" data-act="rename-deck" data-id="${id}">${ICO.edit}Rename or move</button>
   <button type="button" data-act="new-deck" data-in="${id}">${ICO.folder}New deck inside this one</button>
   <button type="button" data-act="share" data-id="${id}">${ICO.share}<span>Share or export<small>Link, QR code, deck file or spreadsheet</small></span></button>
   <button type="button" data-act="reset-deck" data-id="${id}">${ICO.reset}Start this deck again</button>
   <button type="button" class="danger" data-act="del-deck" data-id="${id}">${ICO.bin}Delete deck</button></div>`);
}
function deckOpts(id) {
  const d = D.get(id), o = d.opts;
  openSheet("Study settings", `<p class="mute">For ${esc(leaf(d))} and any decks inside it.</p>
   <div class="two"><label class="lab">New cards a day<input class="field" type="number" inputmode="numeric" min="0" max="999" data-opt="newPerDay" value="${o.newPerDay}"></label><label class="lab">Most reviews a day<input class="field" type="number" inputmode="numeric" min="0" max="9999" data-opt="revPerDay" value="${o.revPerDay}"></label></div>
   <label class="lab">Test date<input class="field" type="date" data-opt="exam" value="${esc(o.exam)}"><span class="fine">Optional. Every card you've learned comes back at least once in the days before the test.</span></label>
   <fieldset><legend>New cards come up</legend>${seg("opt.order", o.order, [["added", "In the order added"], ["random", "Shuffled"]])}</fieldset>
   ${tog("opt.typed", o.typed, "Type every answer", "For spelling practice. Long answers still flip.")}
   ${tog("opt.bury", o.bury, "Keep matching cards apart", "If one note makes two cards, the second waits until tomorrow.")}
   <label class="lab"><b>How much to remember: <span id="retV">${Math.round(o.retention * 100)}%</span></b><input type="range" min="75" max="97" data-opt="retention" value="${Math.round(o.retention * 100)}" style="width:100%;accent-color:var(--haem);height:36px"><span class="fine">Higher means more reviews. 90% suits most people.</span></label>
   <div class="two"><label class="lab">Learning steps<input class="field" data-opt="steps" value="${esc(o.steps)}" autocapitalize="off"></label><label class="lab">After a slip<input class="field" data-opt="relearn" value="${esc(o.relearn)}" autocapitalize="off"></label></div><p class="fine">Steps are the waits before a new card moves to days, e.g. 1m 10m.</p>
   <button type="button" class="btn main big" data-act="save-opts" data-id="${id}">Save</button>`);
  $("#sheet").dataset.opts = JSON.stringify({ order: o.order, typed: o.typed, bury: o.bury });
}
function deckForm(d, parent) {
  const pr = d ? d.name.split("::").slice(0, -1).join("::") : parent ? D.get(parent).name : "", self = d ? new Set(under(d).map(x => x.id)) : new Set();
  openSheet(d ? "Rename or move" : "New deck", `<form data-form="deck" data-id="${d ? d.id : ""}" style="display:grid;gap:14px"><label class="lab">Name<input class="field" id="dkName" maxlength="60" value="${d ? esc(leaf(d)) : ""}" placeholder="e.g. Cardiology" autocomplete="off"></label>
   ${D.size ? `<label class="lab">Inside<select class="field" id="dkIn"><option value="">No other deck</option>${deckList().filter(x => !self.has(x.id)).map(x => `<option value="${esc(x.name)}" ${x.name === pr ? "selected" : ""}>${esc(x.name.replace(/::/g, " › "))}</option>`).join("")}</select></label>` : ""}
   ${d ? `<fieldset><legend>Colour</legend><div class="chips">${COLS.map((c, k) => `<button type="button" class="chip" data-col="${k}" aria-pressed="${k === (d.col || 0) % 7}" aria-label="${c}" style="width:44px;padding:0;justify-content:center"><span class="dotc" style="--c:var(--rb-${c});width:20px;height:20px"></span></button>`).join("")}</div></fieldset>` : ""}
   <button class="btn main big">${d ? "Save" : "Make deck"}</button></form>`);
  $("#dkName").focus();
}

/* ---------- browse ---------- */
const BR = { q: "", deck: "all", state: "all", tag: "", sort: "new", sel: null, show: 60 };
const STATES = [["all", "All"], ["due", "Due"], ["new", "New"], ["learning", "Learning"], ["learned", "Learned"], ["weak", "Tricky"], ["flag", "Flagged"], ["susp", "Paused"]];
const stateName = c => c.susp ? "Paused" : c.st === 0 ? "New" : c.st === 2 ? (isLearned(c) ? "Learned" : "Learning") : "Learning";
function inState(c, s) {
  const t = dayNum();
  return s === "all" ? true : s === "due" ? !c.susp && c.bur !== t && (c.st === 2 ? c.dd <= t : c.st !== 0) : s === "new" ? c.st === 0 && !c.susp : s === "learning" ? c.st !== 0 && !isLearned(c) && !c.susp : s === "learned" ? isLearned(c) && !c.susp : s === "weak" ? isWeak(c) : s === "flag" ? c.flag > 0 : s === "susp" ? c.susp : true;
}
function dueText(c) { const t = dayNum(); return c.susp ? "Paused" : c.st === 0 ? "New" : c.st !== 2 ? "Learning" : c.dd <= t ? "Due now" : c.dd === t + 1 ? "Tomorrow" : c.dd < t + 300 ? fmtDay(c.dd) : dayDate(c.dd).toLocaleDateString("en-NZ", { month: "short", year: "numeric" }); }
const allTags = () => { const s = new Map(); N.forEach(n => n.tags.forEach(t => s.set(t, (s.get(t) || 0) + 1))); return [...s].sort((a, b) => a[0].localeCompare(b[0])); };
const hay = new WeakMap();
const hayOf = n => { let h = hay.get(n); if (!h || h.m !== n.mod) { h = { m: n.mod, t: norm([n.f.front, n.f.back, n.f.extra].map(textOf).join(" ") + " " + n.tags.join(" ") + " " + (n.f.masks || []).map(k => k.label).join(" ")) }; hay.set(n, h); } return h.t; };
function browseList() {
  const words = norm(BR.q).split(" ").filter(Boolean), ids = BR.deck === "all" || !D.has(BR.deck) ? null : new Set(under(D.get(BR.deck)).map(d => d.id));
  const out = [...C.values()].filter(c => { const n = N.get(c.note); return (!ids || ids.has(c.deck)) && inState(c, BR.state) && (!BR.tag || n.tags.includes(BR.tag)) && (!words.length || words.every(w => hayOf(n).includes(w))); });
  return out.sort(BR.sort === "due" ? (a, b) => (a.st === 2 ? a.dd : 1e9) - (b.st === 2 ? b.dd : 1e9) : BR.sort === "hard" ? (a, b) => b.lapses - a.lapses || b.d - a.d : BR.sort === "az" ? (a, b) => snippet(N.get(a.note), a).localeCompare(snippet(N.get(b.note), b)) : (a, b) => b.pos - a.pos);
}
function paintBrowse() {
  if (BR.deck !== "all" && !D.has(BR.deck)) BR.deck = "all";
  const tags = allTags(); if (BR.tag && !tags.some(t => t[0] === BR.tag)) BR.tag = "";
  $("#view").innerHTML = viewHead("Cards", C.size ? `<button type="button" class="btn sm" data-act="select">${BR.sel ? "Done" : "Select"}</button>` : "") + (!C.size ? `<div class="card"><p class="empty">Your cards will be listed here once you've made some.</p><button type="button" class="btn main big" data-go="add">Make a card</button></div>` :
    `<input class="field" type="search" id="brQ" placeholder="Search your cards" aria-label="Search your cards" value="${esc(BR.q)}" autocomplete="off">
    <div class="two"><select class="field" data-br="deck" aria-label="Deck">${deckOptions(BR.deck, "All decks")}</select><select class="field" data-br="sort" aria-label="Sort">${[["new", "Newest first"], ["due", "Due first"], ["hard", "Hardest first"], ["az", "A to Z"]].map(([v, t]) => `<option value="${v}" ${v === BR.sort ? "selected" : ""}>${t}</option>`).join("")}</select></div>
    <div class="chips scroll">${STATES.map(([v, t]) => `<button type="button" class="chip" data-state="${v}" aria-pressed="${BR.state === v}">${t}</button>`).join("")}</div>
    ${tags.length ? `<div class="chips scroll">${tags.slice(0, 60).map(([t, n]) => `<button type="button" class="chip" data-tag="${esc(t)}" aria-pressed="${BR.tag === t}">#${esc(t)}</button>`).join("")}</div>` : ""}
    <div id="brList" style="display:grid;gap:14px"></div>`);
  if (C.size) paintBrList();
}
function paintBrList() {
  const l = browseList(), sel = BR.sel;
  $("#brList").innerHTML = `<p class="fine">${plural(l.length, "card")}${sel ? " · " + sel.size + " selected" : ""}</p>` + (l.length ? `<section class="card ls">${l.slice(0, BR.show).map(c => { const n = N.get(c.note); return `<button type="button" class="li" data-act="${sel ? "pick" : "card-info"}" data-id="${c.id}" ${sel ? `aria-pressed="${sel.has(c.id)}"` : ""}>${sel ? `<span class="ck">${ICO.tick}</span>` : `<span class="dotc" style="--c:${D.get(c.deck) ? deckCol(D.get(c.deck)) : "var(--line)"}"></span>`}<span class="tx"><b>${esc(snippet(n, c))}</b><small>${esc(D.get(c.deck) ? leaf(D.get(c.deck)) : "")}${n.tags.length ? " · " + esc(n.tags.map(t => "#" + t).join(" ")) : ""}</small></span>${c.flag ? `<span class="flag">${ICO.flag}</span>` : ""}<span class="st">${dueText(c)}</span></button>`; }).join("")}${l.length > BR.show ? `<button type="button" class="li" data-act="br-more" style="justify-content:center;font-weight:700;color:var(--haem)">Show more</button>` : ""}</section>` : `<p class="empty">No cards match that.</p>`) +
    (sel ? `<div class="bulk"><div class="btns"><button type="button" class="btn sm" data-act="pick-all">${sel.size && sel.size === l.length ? "Select none" : "Select all " + l.length}</button>${sel.size ? `<button type="button" class="btn sm" data-bulk="move">Move</button><button type="button" class="btn sm" data-bulk="tag">Tag</button><button type="button" class="btn sm" data-bulk="flag">Flag</button><button type="button" class="btn sm" data-bulk="susp">Pause or resume</button><button type="button" class="btn sm" data-bulk="reset">Start again</button><button type="button" class="btn sm danger" data-bulk="del">Delete</button>` : ""}</div></div>` : "");
}
function cardInfo(id) {
  const c = C.get(id); if (!c) return; const n = N.get(c.note), s = sides(c, n), R = c.reps ? engine(D.get(c.deck).opts).get_retrievability({ due: new Date(), stability: c.s, difficulty: c.d, elapsed_days: 0, scheduled_days: c.ivl, learning_steps: 0, reps: c.reps, lapses: c.lapses, state: c.st, last_review: new Date(fshift(c.last)) }, new Date(fshift(Date.now())), false) : null;
  openSheet(esc(leaf(D.get(c.deck))), `<div class="face-c" style="min-height:0;font-size:18px;box-shadow:none">${s.whole ? `<div class="a whole">${s.a}</div>` : `<div class="q">${s.q}</div><div class="a">${s.a}</div>`}</div>
   ${n.tags.length ? `<div class="chips">${n.tags.map(t => `<span class="tag">#${esc(t)}</span>`).join("")}</div>` : ""}
   <table class="t"><tr><td>Next review</td><td class="r">${dueText(c)}</td></tr><tr><td>Reviews, and times forgotten</td><td class="r">${c.reps}, ${c.lapses}</td></tr>${R != null && c.st === 2 ? `<tr><td>Chance you'd remember it now</td><td class="r">${Math.round(R * 100)}%</td></tr><tr><td>Last gap</td><td class="r">${gapText({ st: 2, ivl: c.ivl })}</td></tr>` : ""}</table>
   <div class="menu">${cardMenu(c)}</div>`);
}
const cardMenu = c => `<button type="button" data-act="edit" data-id="${c.note}">${ICO.edit}Edit</button><button type="button" data-act="c-flag" data-id="${c.id}">${ICO.flag}${c.flag ? "Remove flag" : "Flag it"}</button>${c.st !== 0 ? "" : ""}<button type="button" data-act="c-bury" data-id="${c.id}">${ICO.moon}Skip until tomorrow</button><button type="button" data-act="c-susp" data-id="${c.id}">${ICO.pause}${c.susp ? "Resume this card" : "Pause this card"}</button>${c.reps ? `<button type="button" data-act="c-reset" data-id="${c.id}">${ICO.reset}Start this card again</button>` : ""}<button type="button" class="danger" data-act="c-del" data-id="${c.id}">${ICO.bin}Delete${cardsOf(c.note).length > 1 ? ` (all ${cardsOf(c.note).length} cards from this note)` : ""}</button>`;
const resetCard = c => Object.assign(c, { st: 0, due: 0, dd: 0, s: 0, d: 0, ivl: 0, reps: 0, lapses: 0, ls: 0, last: 0, intro: 0, rd: 0, susp: false, bur: 0 });
function afterCardChange() { closeSheet(); if (!$("#study").hidden) return studyRecheck(); if (view === "browse") paintBrList(); else paint(); }

/* ---------- stats ---------- */
let LOG = null;
async function paintStats() {
  if (!C.size) { $("#view").innerHTML = viewHead("Stats") + `<div class="card"><p class="empty">Your progress shows here after your first review.</p></div>`; return; }
  LOG = await DB.all("revlog"); if (view !== "stats") return;
  const t = dayNum(), rec = dayRec(t), lv = levelNow(), st = streak();
  const week = [...Array(7)].map((_, i) => { const d = t - 6 + i, r = dayRec(d); return `<span class="${r.met ? "on" : r.frozen ? "fz" : ""} ${d === t ? "now" : ""}" style="--c:var(--rb-${COLS[i]})"><i>${r.met || r.frozen ? ICO.tick : ""}</i>${dayDate(d).toLocaleDateString("en-NZ", { weekday: "short" })}</span>`; }).join("");
  const fc = Array(30).fill(0); let fresh = 0, learning = 0, learned = 0, strong = 0, paused = 0;
  C.forEach(c => { if (c.susp) return paused++; if (c.st === 2) { const k = Math.max(0, c.dd - t); if (k < 30) fc[k]++; } if (c.st === 0) fresh++; else if (isStrong(c)) strong++; else if (isLearned(c)) learned++; else learning++; });
  const since = dayStart(t - 29), L30 = LOG.filter(r => r.id >= since), rv = L30.filter(r => r.ps === 2), ok = rv.filter(r => r.r > 1).length;
  const ivs = LOG.length, secs = L30.reduce((a, r) => a + Math.min(60000, r.ms || 0), 0) / 1000;
  const parts = [["Remembered 3 weeks or more", strong, "var(--rb-violet)"], ["Learned", learned, "var(--rb-blue)"], ["Learning", learning, "var(--rb-orange)"], ["New", fresh, "var(--muted)"]].concat(paused ? [["Paused", paused, "var(--line)"]] : []);
  const hard = [...C.values()].filter(c => c.lapses > 0).sort((a, b) => b.lapses - a.lapses).slice(0, 6);
  const mx = Math.max(...fc, 1), first = t - 7 * 17 - ((dayDate(t).getDay() + 6) % 7), hmx = Math.max(SET.goal, ...Object.values(DAILY.days).map(r => r.n || 0));
  $("#view").innerHTML = viewHead("Stats") +
    `<div class="card stripe"><div class="tiles"><div><b>${rec.n}</b><span>cards today</span></div><div><b>${st}</b><span>day streak</span></div><div><b>${rv.length ? Math.round(ok / rv.length * 100) + "%" : "–"}</b><span>remembered, last 30 days</span></div></div><div class="week">${week}</div><p class="fine">Best streak: ${plural(Math.max(DAILY.best || 0, st), "day")}. Days turn over at 4 am, so a late shift still counts.</p></div>` + levelCard(lv) +
    `<section class="card"><h2>Reviews coming up</h2><div class="bars" data-tip="fcTip">${fc.map((n, k) => `<button type="button" data-tip="${k === 0 ? "Today" : fmtDay(t + k)}: ${plural(n, "review")}" aria-label="${k === 0 ? "Today" : fmtDay(t + k)}: ${plural(n, "review")}">${n && n === mx ? n : ""}<i style="height:${n ? Math.max(3, n / mx * 100) : 0}%"></i></button>`).join("")}</div><div class="axis"><span>Today</span><span>${fmtDay(t + 15)}</span><span>${fmtDay(t + 29)}</span></div><p class="tipline mute">Tap a bar to see the day.</p></section>
    <section class="card"><h2>Study days</h2><div class="heat">${[...Array(t - first + 1)].map((_, i) => { const d = first + i, n = dayRec(d).n || 0; return `<button type="button" data-tip="${fmtDay(d)}: ${plural(n, "card")}" aria-label="${fmtDay(d)}: ${plural(n, "card")}" ${n ? `style="background:color-mix(in srgb,var(--haem) ${Math.round(25 + 75 * Math.min(1, n / hmx))}%,var(--surface))"` : ""}></button>`; }).join("")}</div><p class="tipline mute">Last 18 weeks. Darker means more cards.</p></section>
    <section class="card"><h2>Your ${plural(C.size, "card")}</h2><div class="stack">${parts.filter(p => p[1]).map(p => `<i style="flex:${p[1]};background:${p[2]}"></i>`).join("")}</div><div class="leg">${parts.map(p => `<span><span class="dotc" style="--c:${p[2]}"></span>${p[0]}<b>${p[1]}</b></span>`).join("")}</div></section>
    <section class="card"><h2>Last 30 days</h2><table class="t"><tr><td>Answers</td><td class="r">${L30.length.toLocaleString("en-NZ")}</td></tr><tr><td>Time on cards</td><td class="r">${secs < 60 ? "under a minute" : secs < 5400 ? Math.round(secs / 60) + " min" : (secs / 3600).toFixed(1) + " h"}</td></tr><tr><td>Seconds per card</td><td class="r">${L30.length ? Math.round(secs / L30.length) : "–"}</td></tr><tr><td>Answers since you started</td><td class="r">${ivs.toLocaleString("en-NZ")}</td></tr></table></section>
    <section class="card"><h2>By deck</h2><table class="t"><tr><th>Deck</th><th class="r">Learned</th><th class="r">Remembered</th></tr>${deckList().map(d => { const ids = new Set(under(d).map(x => x.id)), cs = [...C.values()].filter(c => ids.has(c.deck)), cid = new Set(cs.map(c => c.id)), r = rv.filter(x => cid.has(x.card)); return cs.length ? `<tr><td>${esc(d.name.replace(/::/g, " › "))}</td><td class="r">${cs.filter(isLearned).length} of ${cs.length}</td><td class="r">${r.length ? Math.round(r.filter(x => x.r > 1).length / r.length * 100) + "%" : "–"}</td></tr>` : ""; }).join("")}</table></section>` +
    (hard.length ? `<section class="card ls"><div style="padding:14px 16px 4px"><h2>Hardest cards</h2><p class="fine">Rewriting a card that won't stick often works better than more reviews.</p></div>${hard.map(c => `<button type="button" class="li" data-act="card-info" data-id="${c.id}"><span class="tx"><b>${esc(snippet(N.get(c.note), c))}</b></span><span class="st">Forgotten ${c.lapses}×</span></button>`).join("")}</section>` : "");
}
function levelsSheet() {
  const lv = levelNow();
  openSheet("Your level", LEVELS.map((L, i) => `<div class="lv"><span class="art ${i > lv.lv ? "sil" : ""}">${LEVEL_ART[i]}</span><span class="mid"><b>${L.name}${i === lv.lv ? " (you)" : ""}</b><span class="fine">${L.rule}</span></span></div>`).join("") + `<p class="fine">A card counts as learned once its gap reaches 3 days.</p>`);
}

/* ---------- settings and help ---------- */
function optionsSheet() {
  openSheet("Settings", `<label class="lab">Your first name<input class="field" data-set="name" maxlength="24" value="${esc(SET.name)}" autocomplete="given-name"></label>
   ${ST ? `<fieldset><legend>Your course</legend>${seg("role.x", ST.role(), [["para", "Paramedicine"], ["periop", "Perioperative"]])}<p class="fine" style="margin-top:5px">Sets your character, and gives you a station or a theatre.</p></fieldset>` : ""}
   <label class="lab">Daily goal<select class="field" data-set="goal">${[5, 10, 20, 30, 50, 100].map(n => `<option ${n === +SET.goal ? "selected" : ""} value="${n}">${n} cards</option>`).join("")}</select></label>
   <fieldset><legend>Answer buttons</legend>${seg("set.two", SET.two, [["false", "Again, Hard, Good, Easy"], ["true", "Still learning, Got it"]])}</fieldset>
   ${tog("set.cheer", SET.cheer, "Ka pai! call-outs")}${tog("set.autoPlay", SET.autoPlay, "Play recordings by themselves")}${tog("set.voice", SET.voice, "Listen button", "Reads cards out with the phone's voice. It gets some medical words wrong, so record your own for those.")}
   <h3>Reading</h3><div class="two"><label class="lab">Font<select class="field" data-set="font">${[["std", "Standard"], ["lexend", "Lexend"], ["od", "OpenDyslexic"], ["verdana", "Verdana"]].map(([v, t]) => `<option value="${v}" ${SET.font === v ? "selected" : ""}>${t}</option>`).join("")}</select></label><label class="lab">Background<select class="field" data-set="tint">${["rainbow", "cream", "blue", "green", "yellow"].map(v => `<option value="${v}" ${SET.tint === v ? "selected" : ""}>${v[0].toUpperCase() + v.slice(1)}</option>`).join("")}</select></label></div>
   <fieldset><legend>Card text size</legend>${seg("set.size", SET.size, [["m", "Standard"], ["l", "Large"], ["xl", "Largest"]])}</fieldset><fieldset><legend>Light or dark</legend>${seg("set.theme", SET.theme, [["auto", "Match phone"], ["light", "Light"], ["dark", "Dark"]])}</fieldset>
   <h3>Your cards</h3><p class="fine" style="margin-top:-8px">Cards and progress stay on this device and nobody else can see them. ${MISC.lastBackup ? "Last backup: " + new Date(MISC.lastBackup).toLocaleDateString("en-NZ", { day: "numeric", month: "long" }) + "." : "You haven't backed up yet."}</p>
   <div class="menu"><button type="button" data-act="backup">${ICO.share}<span>Save a backup<small>All decks, pictures and progress in one file</small></span></button><button type="button" data-act="import">${ICO.down}<span>Open a backup or a deck<small>Also how you move to a new phone</small></span></button><button type="button" class="danger" data-act="erase">${ICO.bin}Erase everything</button></div>
   <p class="fine">OpenDyslexic and Lexend are used under the SIL Open Font License. Scheduling uses FSRS (ts-fsrs).</p>`, () => paint());
}
function helpSheet() {
  MISC.seenHelp = true; saveMisc();
  const h = (c, i, t, b) => `<div class="row" style="align-items:flex-start"><span class="ic" style="--c:var(--rb-${c})">${i}</span><p><b>${t}</b><br>${b}</p></div>`;
  openSheet("How it works", h("blue", ICO.plus, "Make cards", "Keep each one to a single fact. You can add pictures, record your own voice, hide words in a sentence, or cover the labels on a picture.") +
    h("green", ICO.cards, "Review a little every day", "See the question, say the answer, flip, then be honest about how it went. Each card comes back just before you'd forget it.") +
    h("orange", ICO.quiz, "What the buttons mean", "<b>Anō (Again)</b>: you didn't get it. <b>Uaua (Hard)</b>: you got it, but it was a struggle. <b>Pai (Good)</b>: you got it. <b>Ngāwari (Easy)</b>: no effort at all. The time under each button is when you'll see the card next.") +
    h("violet", ICO.play2, "Practise any time", "Quizzes and games use your own cards. They don't change your review dates, so you can't mess anything up.") +
    h("pink", ICO.share, "Share with your class", "Open a deck and tap Share. Classmates get their own copy, with their own progress.") +
    h("red", ICO.gym, "Study between sets", "Your cards are on the rest timer in First Responder Fit.") +
    (IS_IOS ? `<p class="fine"><b>On an iPhone,</b> each app on your home screen keeps its own cards. If you want the same cards in First Responder Fit, make them there (tap My cards on its first screen), or save a backup here and open it there.</p>` : "") +
    (!STANDALONE && !FRAMED ? `<p class="fine"><b>Put it on your home screen:</b> ${IS_IOS ? "in Safari, tap Share, then Add to Home Screen. Do this before you make cards, because the home screen app keeps its own." : "in your browser menu, choose Install app or Add to Home screen."} It then works offline.</p>` : ""));
}
function applyLook() {
  const dark = SET.theme === "dark" || (SET.theme === "auto" && (document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && matchMedia("(prefers-color-scheme:dark)").matches)));
  document.documentElement.dataset.mode = dark ? "dark" : "light";
  Object.assign(document.body.dataset, { font: SET.font, size: SET.size, tint: SET.tint });
}
try { matchMedia("(prefers-color-scheme:dark)").addEventListener("change", applyLook); new MutationObserver(applyLook).observe(document.documentElement, { attributeFilter: ["data-theme"] }); } catch (e) { }

/* ---------- call-outs, credits and the station (station-kit.js) ---------- */
const PRAISE = { ka: "Ka pai!", tino: "Tino pai!", whetu: "Whetū nui!", kaha: "Kia kaha!" };
function cheer(tier, sub) {
  if (!SET.cheer) return;
  const k = $("#kapai"), nm = SET.name.trim();
  $("#kpText").textContent = PRAISE[tier]; $("#kpSub").textContent = sub || (tier === "kaha" ? "Keep practising" + (nm ? ", " + nm : "") + ". You've got this." : ""); $("#kpSub").hidden = !$("#kpSub").textContent;
  $("#kpAv").innerHTML = ST ? ST.avatar() : ""; k.className = "kapai"; void k.offsetWidth; k.classList.add(tier, "show");
}
const ST = window.Station || null;
const PAY = { good: 2, hard: 1, due: 1, make: 1, makeCap: 20, goal: 20, level: 75, game: 1, stable: 2, clean: 1, match: 4 };
const STREAK_PAY = [[3, 30], [7, 60], [14, 100], [30, 150], [60, 200], [100, 300]];
const earn = (n, why) => { if (ST && n > 0) ST.earn(n, why); };
function earnMaking(n) { const t = dayNum(); if (MISC.made.day !== t) MISC.made = { day: t, n: 0 }; const k = Math.min(n, PAY.makeCap - MISC.made.n); if (k > 0) { MISC.made.n += k; earn(k * PAY.make); } saveMisc(); }
const stName = () => ST && ST.role() === "periop" ? "Your theatre" : "Your station";
let freezeNote = "";
function startStation() {
  if (!ST) return;
  ST.init({
    appId: "cards", title: "Your station", periopTitle: "Your theatre", roles: true, streakFreeze: true, name: () => SET.name.trim(), streak, backPay: () => 0,
    howText: "Paramedic and periop each keep their own outfit, and your credits and gear work in both. You earn credits as you study: 2 for each card you get right, 1 if it was hard, and 1 extra when a review was due. Making cards pays 1 each, up to 20 a day. There are bonuses for your daily goal (20), streaks (30 to 300 on day 3, 7, 14, 30, 60 and 100) and level ups (75). Quizzes and games pay too.",
    badgeHow: { badge_first: "Finish your first review.", badge_ten: "Finish 10 reviews.", badge_weak: "Get a card right on a later day, after forgetting it.", badge_all: "Make 100 cards of your own." }
  });
  ST.mountHome("#stationSlot");
  document.addEventListener("stationchange", () => { const f = $("#hHero .face"); if (f) f.innerHTML = ST.avatar(); });
  const t = dayNum(); const gap = []; let d = t - 1;     // streak freezes cover missed days if there are enough for the whole gap
  if (ST.streakFreezes()) { while (gap.length < 60 && !dayRec(d).met && !dayRec(d).frozen) { gap.push(d); d--; } if (gap.length && gap.length < 60 && ST.streakFreezes() >= gap.length) { gap.forEach(x => { if (ST.useStreakFreeze()) DAILY.days[x] = Object.assign({ n: 0, met: false }, DAILY.days[x], { frozen: true }); }); write([dailyOp()]); freezeNote = `${plural(gap.length, "streak freeze")} covered the ${gap.length === 1 ? "day" : "days"} you missed, so your streak is safe.`; } }
}

/* ---------- lobby music: home screen only, and never inside First Responder Fit ---------- */
function paintMusicBtn() { const b = $("#musicBtn"); b.innerHTML = SET.music ? ICO.note : ICO.noteOff; b.setAttribute("aria-pressed", SET.music); b.setAttribute("aria-label", SET.music ? "Music on" : "Music off"); b.hidden = IN_FIT; }
function syncMusic() {
  const a = $("#lobby"), on = SET.music && !IN_FIT && view === "home" && !document.hidden && $("#study").hidden && $("#game").hidden;
  if (on && a.paused) { a.volume = 0.25; const p = a.play(); if (p) p.catch(() => { }); } else if (!on && !a.paused) a.pause();
}
document.addEventListener("pointerdown", e => { if (!e.target.closest("#musicBtn")) setTimeout(syncMusic, 60); }, true);

/* ---------- read aloud ---------- */
function say(text) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.slice(0, 1200)), v = speechSynthesis.getVoices(); u.lang = "en-NZ"; const w = v.find(x => /en[-_]NZ/i.test(x.lang)) || v.find(x => /en[-_]AU/i.test(x.lang)) || v.find(x => /en[-_]GB/i.test(x.lang)); if (w) u.voice = w; speechSynthesis.speak(u); } catch (e) { } }
function hush() { try { speechSynthesis.cancel(); } catch (e) { } if (playing) { playing.pause(); playing = null; } }

/* ---------- taps ---------- */
const ACT = {
  back: goBack, help: helpSheet, options: optionsSheet, levels: levelsSheet, "close-sheet": closeSheet,
  "confirm-yes": () => { const f = confirmFn; confirmFn = null; sheetClose = null; closeSheet(); if (f) f(); },
  music: () => { SET.music = !SET.music; saveSet(); paintMusicBtn(); syncMusic(); }, station: () => { if (ST) ST.open(); },
  "note-x": () => { freezeNote = ""; paintHome(); }, "backup-later": () => { MISC.backupSnooze = Date.now() - 14 * DAY; saveMisc(); paintHome(); },
  "new-deck": b => deckForm(null, b.dataset.in), "deck-menu": b => deckMenu(b.dataset.id), "deck-opts": b => deckOpts(b.dataset.id), "rename-deck": b => deckForm(D.get(b.dataset.id)),
  "save-opts": b => {
    const d = D.get(b.dataset.id), x = JSON.parse($("#sheet").dataset.opts), v = k => $(`#sheet [data-opt=${k}]`).value;
    const st = okSteps(v("steps")).join(" "), rl = okSteps(v("relearn")).join(" ");
    if (v("steps").trim() && !st || v("relearn").trim() && !rl) return toast("Write steps like 1m 10m, using m for minutes, h for hours or d for days.");
    Object.assign(d.opts, x, { newPerDay: clamp(parseInt(v("newPerDay"), 10) || 0, 0, 999), revPerDay: clamp(parseInt(v("revPerDay"), 10) || 0, 0, 9999), retention: clamp(+v("retention") / 100, 0.75, 0.97), exam: v("exam"), steps: st, relearn: rl });
    d.mod = Date.now(); write([["decks", d]]); closeSheet(); paint(); toast("Saved");
  },
  "reset-deck": b => { const d = D.get(b.dataset.id); ask("Start this deck again?", "Every card in it goes back to new. Your cards stay, but their review dates are cleared.", "Start again", () => { const ids = new Set(under(d).map(x => x.id)), ops = []; C.forEach(c => { if (ids.has(c.deck)) { resetCard(c); ops.push(["cards", c]); } }); write(ops); paint(); toast("All cards are new again"); }, true); },
  "del-deck": b => { const d = D.get(b.dataset.id), ds = under(d), ids = new Set(ds.map(x => x.id)), ns = [...N.values()].filter(n => ids.has(n.deck)); ask(`Delete ${leaf(d)}?`, `This removes ${ds.length > 1 ? plural(ds.length, "deck") + " and " : ""}${plural(ns.length, "note")} with ${ns.length === 1 ? "its" : "their"} progress. You can't undo it, so share or back up the deck first if you might want it.`, "Delete deck", () => { const ops = []; ns.forEach(n => dropNote(n.id, ops)); ds.forEach(x => { D.delete(x.id); ops.push(["decks", null, x.id]); }); write(ops); go("home"); toast("Deck deleted"); }, true); },
  "more-new": b => { more(b.dataset.scope, "n", 5); startStudy(b.dataset.scope); }, "more-rev": b => { more(b.dataset.scope, "r", 50); startStudy(b.dataset.scope); },
  "add-to": b => { editorDeck(b.dataset.id); go("add"); }, "practise-deck": b => { PR.deck = b.dataset.id; go("practise"); }, "browse-deck": b => { Object.assign(BR, { deck: b.dataset.id, q: "", state: "all", tag: "", sel: null, show: 60 }); go("browse"); },
  study: b => startStudy(b.dataset.scope),
  select: () => { BR.sel = BR.sel ? null : new Set(); paintBrowse(); }, "br-more": () => { BR.show += 100; paintBrList(); },
  pick: b => { const i = b.dataset.id; BR.sel.has(i) ? BR.sel.delete(i) : BR.sel.add(i); const y = window.scrollY; paintBrList(); window.scrollTo(0, y); },
  "pick-all": () => { const l = browseList(); BR.sel = BR.sel.size && BR.sel.size === l.length ? new Set() : new Set(l.map(c => c.id)); paintBrList(); },
  "card-info": b => b.dataset.id && cardInfo(b.dataset.id),
  edit: b => { const id = b.dataset.id; if (!$("#study").hidden) return editInStudy(id); closeSheet(); go("edit-" + id); },
  "c-flag": b => { const c = C.get(b.dataset.id); c.flag = c.flag ? 0 : 1; write([["cards", c]]); toast(c.flag ? "Flagged" : "Flag removed"); afterCardChange(); },
  "c-bury": b => { const c = C.get(b.dataset.id); c.bur = dayNum(); write([["cards", c]]); toast("Skipped until tomorrow"); afterCardChange(); },
  "c-susp": b => { const c = C.get(b.dataset.id); c.susp = !c.susp; write([["cards", c]]); toast(c.susp ? "Paused. Find it under Cards, Paused." : "Back in your reviews"); afterCardChange(); },
  "c-reset": b => { const c = C.get(b.dataset.id); resetCard(c); write([["cards", c]]); toast("This card is new again"); afterCardChange(); },
  "c-del": b => { const c = C.get(b.dataset.id); ask("Delete this card?", "You can't undo it.", "Delete", () => { const ops = []; dropNote(c.note, ops); write(ops); toast("Deleted"); afterCardChange(); }, true); },
  backup: () => saveBackup(), import: () => importSheet(), "paste-text": () => pasteSheet(), share: b => shareSheet(b.dataset.id),
  erase: () => ask("Erase everything?", "All your decks, cards, pictures, streaks and credits in this app will be gone from this device. Save a backup first if you might want them.", "Erase everything", async () => { await DB.clear(); localSet("station.cards.v1", null); localSet("flashcards.draft", null); localSet("flashcards.summary", null); location.hash = ""; location.reload(); }, true)
};
function more(scope, k, n) { const t = dayNum(), ops = []; (scope === "all" ? roots() : [D.get(scope)]).forEach(d => { const q = pileFor(d); if (scope === "all" && !(k === "n" ? q.leftNew : q.leftRev)) return; if (n <= 0) return; const take = Math.min(n, k === "n" ? q.leftNew : q.leftRev); if (!d.more || d.more.day !== t) d.more = { day: t, n: 0, r: 0 }; const cap = k === "n" ? d.opts.newPerDay : d.opts.revPerDay; let done = 0; const ids = new Set(under(d).map(x => x.id)); C.forEach(c => { if (ids.has(c.deck) && (k === "n" ? c.intro === t : c.rd === t)) done++; }); d.more[k] = Math.max(d.more[k], done - cap) + take; if (scope === "all") n -= take; ops.push(["decks", d]); }); write(ops); }
document.addEventListener("click", e => {
  const b = e.target.closest("button,a,[data-act]"); if (!b) { if (e.target.id === "shade") closeSheet(); return; }
  if (b.classList.contains("playbtn")) { const s = b.closest("[data-a]"); if (s) { e.preventDefault(); e.stopPropagation(); playMedia(s.dataset.a); } return; }
  const s = b.dataset;
  if (s.go) return go(s.go);
  if (s.act && ACT[s.act]) { if (b.tagName === "A" && !b.getAttribute("href")) e.preventDefault(); return ACT[s.act](b, e); }
  if (s.seg) { $$("button", b.parentNode).forEach(x => x.setAttribute("aria-pressed", x === b)); return setKey(s.seg, s.v === "true" ? true : s.v === "false" ? false : s.v); }
  if (s.state) { BR.state = s.state; BR.show = 60; if (BR.sel) BR.sel.clear(); $$("[data-state]").forEach(x => x.setAttribute("aria-pressed", x === b)); return paintBrList(); }
  if (s.tag) { BR.tag = BR.tag === s.tag ? "" : s.tag; BR.show = 60; $$(".chip[data-tag]").forEach(x => x.setAttribute("aria-pressed", x.dataset.tag === BR.tag)); return paintBrList(); }
  if (s.bulk) return bulk(s.bulk);
  if (s.col) return $$("[data-col]").forEach(x => x.setAttribute("aria-pressed", x === b));
  if (s.tip) { const sec = b.closest("section"); $$(".on", sec).forEach(x => x.classList.remove("on")); b.classList.add("on"); $(".tipline", sec).textContent = s.tip; }
});
function setKey(k, v) {
  const [a, b] = k.split(".");
  if (a === "set") { SET[b] = v; saveSet(); applyLook(); }
  else if (a === "role") { if (ST) ST.setRole(v); }
  else if (a === "opt") { const x = JSON.parse($("#sheet").dataset.opts); x[b] = v; $("#sheet").dataset.opts = JSON.stringify(x); }
  else if (a === "pr") { PR[b] = v; paintPrNote(); }
  else if (a === "ed") edKey(b, v);
}
document.addEventListener("change", e => {
  const t = e.target, s = t.dataset;
  if (s.tog) return setKey(s.tog, t.checked);
  if (s.set) { SET[s.set] = s.set === "goal" ? +t.value : t.value.slice(0, 24); saveSet(); applyLook(); return; }
  if (s.br) { BR[s.br] = t.value; BR.show = 60; if (BR.sel) BR.sel.clear(); return paintBrList(); }
  if (s.pr) { PR[s.pr] = t.value; return paintPrNote(); }
});
let qT = null;
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "brQ") { clearTimeout(qT); qT = setTimeout(() => { BR.q = t.value; BR.show = 60; if ($("#brList")) paintBrList(); }, 140); }
  if (t.dataset.opt === "retention") $("#retV").textContent = t.value + "%";
});
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target;
  if (f.dataset.form === "deck") {
    const nm = $("#dkName").value.replace(/::/g, " ").trim(); if (!nm) return toast("Give the deck a name first.");
    const par = $("#dkIn") ? $("#dkIn").value : "", full = cleanDeckName((par ? par + "::" : "") + nm), ops = [], d = D.get(f.dataset.id);
    if ([...D.values()].some(x => x !== d && x.name.toLowerCase() === full.toLowerCase())) return toast("You already have a deck with that name there.");
    if (d) { const old = d.name; under(d).forEach(x => { x.name = full + x.name.slice(old.length); x.mod = Date.now(); ops.push(["decks", x]); }); const c = $("[data-col][aria-pressed=true]"); if (c) d.col = +c.dataset.col; write(ops); closeSheet(); paint(); }
    else { const nd = makeDeck(full, ops); write(ops); closeSheet(); if (view === "add" || view === "edit") { edKey("deck", nd.id); paintEdDeck(); } else go("deck-" + nd.id); }
  }
  if (f.dataset.form === "bulk") bulkDo(f.dataset.k);
});
function bulk(k) {
  const n = BR.sel.size, w = plural(n, "card");
  if (k === "flag" || k === "susp") { const cs = [...BR.sel].map(i => C.get(i)).filter(Boolean), on = !cs.every(c => k === "flag" ? c.flag : c.susp); cs.forEach(c => { if (k === "flag") c.flag = on ? 1 : 0; else c.susp = on; }); write(cs.map(c => ["cards", c])); BR.sel.clear(); paintBrList(); return toast(k === "flag" ? (on ? "Flagged " : "Removed the flag from ") + w : (on ? "Paused " : "Resumed ") + w); }
  if (k === "reset") return ask(`Start ${w} again?`, "They go back to new and their review dates are cleared.", "Start again", () => { const cs = [...BR.sel].map(i => C.get(i)); cs.forEach(resetCard); write(cs.map(c => ["cards", c])); BR.sel.clear(); paintBrList(); }, true);
  if (k === "del") { const ns = new Set([...BR.sel].map(i => C.get(i).note)); let all = 0; ns.forEach(i => all += cardsOf(i).length); return ask(`Delete ${plural(all, "card")}?`, (all > n ? "Some of these share a note with other cards, which go too. " : "") + "You can't undo it.", "Delete", () => { const ops = []; ns.forEach(i => dropNote(i, ops)); write(ops); BR.sel = null; paintBrowse(); toast("Deleted"); }, true); }
  if (k === "move") return openSheet("Move " + w, `<form data-form="bulk" data-k="move" style="display:grid;gap:14px"><label class="lab">To<select class="field" id="bkV">${deckOptions()}</select></label><button class="btn main big">Move</button></form>`);
  openSheet("Tag " + w, `<form data-form="bulk" data-k="tag" style="display:grid;gap:14px"><label class="lab">Tags to add<input class="field" id="bkV" placeholder="e.g. week3 cardiac" autocapitalize="off" autocomplete="off"></label><label class="lab">Tags to remove<input class="field" id="bkR" autocapitalize="off" autocomplete="off"></label><button class="btn main big">Save</button></form>`);
}
const tagList = s => [...new Set(String(s || "").split(/[\s,]+/).map(t => t.replace(/^#/, "").slice(0, 60)).filter(Boolean))];
function bulkDo(k) {
  const ns = [...new Set([...BR.sel].map(i => C.get(i).note))].map(i => N.get(i)), ops = [];
  if (k === "move") ns.forEach(n => { n.deck = $("#bkV").value; putNote(n, ops); });
  else { const a = tagList($("#bkV").value), r = tagList($("#bkR").value); ns.forEach(n => { n.tags = [...new Set([...n.tags, ...a])].filter(t => !r.includes(t)); putNote(n, ops); }); }
  write(ops); closeSheet(); BR.sel = null; paintBrowse(); toast(k === "move" ? "Moved" : "Tags saved");
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { if (!$("#sheet").hidden) return closeSheet(); if (!$("#game").hidden) return ACT["game-end"](); if (!$("#study").hidden) return closeStudy(); }
  if (e.key === "Tab" && !$("#sheet").hidden) { const f = $$("button,input,select,textarea,a[href],[contenteditable=true]", $("#sheet")).filter(x => !x.disabled && x.offsetParent); if (!f.length) return; if (e.shiftKey && (document.activeElement === f[0] || !$("#sheet").contains(document.activeElement))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
});

/* ---------- start ---------- */
let bootDay = 0;
async function boot() {
  await DB.open();
  try { await loadAll(); } catch (e) { console.error(e); toast("Couldn't open your cards. Close the app and try again."); }
  applyLook(); startStation(); bootDay = dayNum();
  if (!MISC.firstUse) { MISC.firstUse = Date.now(); saveMisc(); }
  await route();
  if (IN_FIT && view === "home" && pile("all").total) startStudy("all");     // on the rest timer: straight to the cards
  if (C.size && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  setTimeout(() => cleanMedia().catch(() => { }), 4000);
  if ("serviceWorker" in navigator && window.isSecureContext && !IN_PREVIEW) navigator.serviceWorker.register("sw.js").catch(() => { });
}
async function wakeUp() { syncMusic(); if (document.hidden || !$("#study").hidden || !$("#game").hidden || !$("#sheet").hidden || !["home", "deck"].includes(view)) return; if (stale || dayNum() !== bootDay) { bootDay = dayNum(); await loadAll(); paint(); } }
/* First Responder Fit says when its study panel opens again, so waiting cards come straight up */
window.addEventListener("message", async e => { if (e.data !== "fit-open" || e.origin !== location.origin || !IN_FIT || view !== "home" || !$("#study").hidden || !$("#sheet").hidden || !$("#game").hidden) return; await loadAll(); paint(); if (pile("all").total) startStudy("all"); });
document.addEventListener("visibilitychange", wakeUp); window.addEventListener("focus", wakeUp); setInterval(wakeUp, 60000);
