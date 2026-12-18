/* My Flash Cards: reviews, practice and games */
"use strict";
/* A phone's back button closes a review or a game, rather than leaving the app */
const overOn = () => { try { if (!history.state || !history.state.over) history.pushState({ over: 1 }, ""); } catch (e) { } };
const overOff = () => { try { if (history.state && history.state.over) history.back(); } catch (e) { } };
window.addEventListener("popstate", () => { if (history.state && history.state.over) return; if (!$("#sheet").hidden) closeSheet(); if (!$("#study").hidden) closeStudy(); else if (!$("#game").hidden) { stopGame(); paint(); } });
/* ---------- daily review ---------- */
let sess = null, editing = false;
function startStudy(scope) {
  closeSheet(); const p = pile(scope); if (!p.total) { toast("Nothing is due there right now."); return paint(); }
  sess = { scope, q: queueFrom(p), learn: new Set(p.learn.map(c => c.id)), done: 0, right: 0, run: 0, hist: [], cur: null, shown: false, start: Date.now(), lv: levelNow().lv, credits: 0, seen: new Set() };
  if (ST) ST.startRound(); $("#study").hidden = false; document.body.style.overflow = "hidden"; syncMusic(); overOn(); nextCard();
}
function closeStudy(quiet) { hush(); $("#study").hidden = true; $("#study").innerHTML = ""; document.body.style.overflow = ""; sess = null; if (!quiet) { overOff(); paint(); } }
function liveLearn() { const t = dayNum(); return [...sess.learn].map(i => C.get(i)).filter(c => c && !c.susp && c.bur !== t && (c.st === 1 || c.st === 3)); }
function nextCard() {
  const now = Date.now(), t = dayNum(), L = liveLearn().sort((a, b) => a.due - b.due); let c = null;
  if (L.length && L[0].due <= now) c = L[0];
  while (!c && sess.q.length) { const x = C.get(sess.q.shift()); if (x && isFree(x, t) && (x.st === 0 || x.st === 2)) c = x; }
  if (!c && L.length && L[0].due <= now + 20 * 6e4) c = L.length > 1 && L[0].id === sess.lastId && L[1].due <= now + 20 * 6e4 ? L[1] : L[0];
  if (!c) return finishStudy(L[0]);
  showCard(c);
}
function showCard(c) { hush(); Object.assign(sess, { cur: c, shown: false, t0: Date.now(), typed: "", sch: null, kind: c.st === 0 ? "new" : c.st === 2 ? "rev" : "learn" }); drawCard(); }
function studyRecheck() { if (!sess) return; const c = sess.cur; if (!c || !C.has(c.id) || !isFree(c, dayNum())) return nextCard(); if (c.st === 0 && sess.kind !== "new") sess.kind = "new"; sess.sch = null; if (sess.shown) sess.sch = schedule(c); drawCard(); }
const longText = t => t.length > 170 ? "long" : "";
function drawCard() {
  const c = sess.cur, n = N.get(c.note), s = sides(c, n), typ = wantsTyping(c, n), box = $("#study"), d = D.get(c.deck);
  const nL = liveLearn().filter(x => x !== c).length, left = { n: 0, r: 0 }; sess.q.forEach(i => { const x = C.get(i); if (x) x.st === 0 ? left.n++ : left.r++; });
  const tot = sess.done + sess.q.length + nL + 1, at = k => sess.kind === k ? "at" : "";
  const play = [...new Set([...mediaAudio(s.q), ...(sess.shown ? mediaAudio(s.a) : [])])];
  box.innerHTML = `<div class="st-top"><button type="button" class="icon-btn plain" data-act="end-study" aria-label="Finish">${ICO.x}</button><span class="meter" aria-hidden="true"><i style="width:${Math.round(sess.done / tot * 100)}%"></i></span><button type="button" class="icon-btn plain" data-act="undo" aria-label="Undo last answer" ${sess.hist.length ? "" : "disabled"}>${ICO.undo}</button><button type="button" class="icon-btn plain" data-act="study-menu" aria-label="Card options">${ICO.more}</button></div>
   <div class="counts"><span class="${at("new")}"><b>${left.n + (sess.kind === "new" ? 1 : 0)}</b> new</span><span class="${at("learn")}"><b>${nL + (sess.kind === "learn" ? 1 : 0)}</b> learning</span><span class="${at("rev")}"><b>${left.r + (sess.kind === "rev" ? 1 : 0)}</b> to review</span></div>
   <div class="st-body" id="stBody"><div class="face-c" id="faceC">${s.label && !sess.shown ? `<p class="lbl">${s.label}</p>` : ""}${c.flag ? `<span class="flag" style="position:absolute;right:14px;top:12px">${ICO.flag}</span>` : ""}
   ${s.whole && sess.shown ? "" : `<div class="q ${longText(s.qt)}">${s.q}</div>`}
   ${typ && !sess.shown ? `<input class="field typein" id="typeIn" placeholder="Type the answer" aria-label="Type the answer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done">` : ""}
   ${sess.shown ? (typ && sess.typed.trim() ? typedHTML(sess.typed, s.at) : "") + `<div class="a ${s.whole ? "whole" : ""} ${longText(s.at)}">${s.a}</div>` : ""}</div></div>
   <div class="st-foot">${sess.shown ? rateHTML(c) : `<div class="btns"><button type="button" class="btn main big grow" data-act="flip" style="width:auto">Show answer</button>${SET.voice && s.qt ? `<button type="button" class="btn" data-act="listen" aria-label="Listen">${ICO.speak}</button>` : ""}</div>`}</div>`;
  if (sess.shown && SET.voice && s.at) $(".rate", box).insertAdjacentHTML("beforebegin", `<button type="button" class="btn sm" data-act="listen" style="margin-bottom:8px">${ICO.speak}Listen</button>`);
  hydrate(box).then(() => { if (sess && sess.shown && !s.whole) { const a = $("#faceC .a"), b = $("#stBody"); if (a && a.getBoundingClientRect().top > b.getBoundingClientRect().bottom - 60) a.scrollIntoView({ block: "center" }); } });
  if (SET.autoPlay && play.length) { const q = sess.shown ? mediaAudio(s.a).filter(x => !mediaAudio(s.q).includes(x) || s.whole) : play; if (q.length) playMedia(q[0]); }
  if (typ && !sess.shown) setTimeout(() => { const i = $("#typeIn"); if (i && matchMedia("(hover:hover)").matches) i.focus(); }, 30);
}
const mediaAudio = h => [...String(h).matchAll(/data-a="([a-z0-9]+)"/g)].map(m => m[1]);
function typedHTML(t, ans) { const m = markTyped(t, ans); return `<div class="mark"><span class="verdict ${m}">${m === "yes" ? "Correct" : m === "near" ? "Nearly. Check the spelling" : "Not this time"}</span>${m === "yes" ? `<span>${esc(t)}</span>` : `<span>${lev(norm(t), norm(ans)) <= Math.max(2, norm(ans).length * 0.5) ? diffHTML(t, ans) : `<span class="no">${esc(t)}</span>`}</span>`}</div>`; }
function rateHTML(c) {
  const y = sess.sch, now = Date.now(), b = (g, t, col, mi) => `<button type="button" data-act="rate" data-g="${g}" style="--c:var(--rb-${col})">${mi ? `<span lang="mi">${mi}</span><span class="en">${t}</span>` : t}<small>${gapText(y[g], now)}</small></button>`;
  return SET.two ? `<div class="rate n2">${b(1, "Still learning", "red")}${b(3, "Got it", "green")}</div>` : `<div class="rate">${b(1, "Again", "red", "Anō")}${b(2, "Hard", "orange", "Uaua")}${b(3, "Good", "green", "Pai")}${b(4, "Easy", "blue", "Ngāwari")}</div>`;
}
function flip() { if (!sess || !sess.cur || sess.shown) return; const i = $("#typeIn"); sess.typed = i ? i.value : ""; if (i) i.blur(); sess.ms = Date.now() - sess.t0; sess.shown = true; sess.sch = schedule(sess.cur); drawCard(); }
function rate(g) {
  if (!sess || !sess.shown || !sess.sch) return;
  const c = sess.cur, t = dayNum(), now = Date.now(), y = sess.sch[g], old = Object.assign({}, c), ops = [], rec = Object.assign({ n: 0, met: false, right: 0 }, DAILY.days[t]), o = D.get(c.deck).opts;
  const h = { card: old, sib: [], day: JSON.stringify(DAILY), done: sess.done, right: sess.right, run: sess.run, learn: new Set(sess.learn), q: sess.q.slice(), kind: sess.kind };
  Object.assign(c, y, { last: now }); if (y.dd) c.due = 0; if (old.st === 0) c.intro = t; if (old.st === 2) c.rd = t;
  const right = g > 1, log = { id: logId(now), card: c.id, deck: c.deck, r: g, ps: old.st, st: c.st, ivl: c.ivl, ms: Math.min(sess.ms || 0, 180000) };
  ops.push(["cards", c], ["revlog", log]); h.log = log.id;
  if (c.st === 1 || c.st === 3) sess.learn.add(c.id); else sess.learn.delete(c.id);
  if (o.bury) cardsOf(c.note).forEach(x => { if (x !== c && x.bur !== t && (x.st === 0 || (x.st === 2 && x.dd <= t))) { h.sib.push([x, x.bur]); x.bur = t; ops.push(["cards", x]); } });
  let pay = 0; if (right && old.paid !== t) { pay = g === 2 ? PAY.hard : PAY.good; if (old.st === 2 && old.dd <= t) pay += PAY.due; c.paid = t; }
  rec.n++; if (right) rec.right = (rec.right || 0) + 1; DAILY.days[t] = rec;
  let big = "", why = [];
  if (!rec.met && rec.n >= SET.goal) { rec.met = true; const s = streak(); DAILY.best = Math.max(DAILY.best || 0, s); if (DAILY.paid !== t) { DAILY.paid = t; let k = PAY.goal; why.push("daily goal"); const sp = STREAK_PAY.find(p => p[0] === s); if (sp) { k += sp[1]; why.push(s + "-day streak"); } earn(k, "for your " + why.join(" and ")); } big = "whetu"; }
  ops.push(dailyOp()); sess.hist.push(h); if (sess.hist.length > 30) sess.hist.shift();
  sess.done++; sess.right += right ? 1 : 0; sess.run = right ? sess.run + 1 : 0; sess.lastId = c.id; if (pay) earn(pay);
  if (right && old.lapses > 0 && old.st === 2 && ST) ST.unlock("badge_weak");
  const lv = levelNow(); if (lv.lv > (MISC.level || 0)) { MISC.level = lv.lv; saveMisc(); earn(PAY.level, "for your level up"); toast("Level up! You're now a " + LEVELS[lv.lv].name + ".", 3600); big = "whetu"; }
  if (big) cheer(big, why.length ? "Daily goal done" : ""); else if (sess.run && sess.run % 10 === 0) cheer("tino", sess.run + " in a row"); else if (right && old.lapses > 1 && g > 2 && old.st === 2) cheer("ka"); else if (g === 1 && old.st === 2) { if (c.lapses === LEECH) toast("This one keeps slipping. Try rewriting it, or split it into two cards.", 4200); }
  write(ops); postSummary(); nextCard();
}
let lastLog = 0; const logId = t => lastLog = Math.max(lastLog + 1, t);
function undo() {
  const h = sess && sess.hist.pop(); if (!h) return; const c = C.get(h.card.id), paid = c.paid, dp = DAILY.paid; Object.keys(c).forEach(k => delete c[k]); Object.assign(c, h.card, { paid });
  const ops = [["cards", c], ["revlog", null, h.log]]; h.sib.forEach(([x, b]) => { x.bur = b; ops.push(["cards", x]); });
  DAILY = JSON.parse(h.day); DAILY.paid = dp; ops.push(dailyOp()); write(ops);
  Object.assign(sess, { done: h.done, right: h.right, run: h.run, learn: h.learn, q: h.q }); postSummary(); showCard(c); sess.kind = h.kind; drawCard(); toast("Undone");
}
function finishStudy(later) {
  hush(); const s = sess, lv = levelNow(), t = dayNum(), p = pile(s.scope); s.cur = null;
  if (s.done) { MISC.rounds = (MISC.rounds || 0) + 1; saveMisc(); if (ST) { ST.unlock("badge_first"); if (MISC.rounds >= 10) ST.unlock("badge_ten"); } }
  const cr = ST ? ST.roundCredits() : 0, wait = later ? Math.max(1, Math.ceil((later.due - Date.now()) / 6e4)) : 0;
  $("#study").innerHTML = `<div class="st-body"><div class="card stripe done-c"><div class="hero-top"><span class="face">${ST ? ST.avatar() : ""}</span><div><h2 style="font-size:27px">${s.done ? "Ka pai!" : "All caught up"}</h2><p class="mute">${s.done ? plural(s.done, "answer") + " in " + (Date.now() - s.start < 6e4 ? "under a minute" : plural(Math.round((Date.now() - s.start) / 6e4), "minute")) + "." : "Nothing left to do here today."}</p></div></div>
   ${s.done ? `<div class="tiles"><div><b>${Math.round(s.right / s.done * 100)}%</b><span>right</span></div><div><b>${dayRec(t).n}</b><span>of ${SET.goal} today</span></div><div><b>${streak()}</b><span>day streak</span></div></div>` : ""}
   ${cr ? `<div class="cred">${COIN}<span>+${cr} credits</span><button type="button" class="btn sm" data-act="station">${stName()}</button></div>` : ""}
   ${later ? `<p>Cards you're still learning come back in about ${plural(wait, "minute")}.</p>` : `<p class="mute">${nextDueText(s.scope)}</p>`}
   <div class="lv"><span class="art">${LEVEL_ART[lv.lv]}</span><span class="mid"><b>${LEVELS[lv.lv].name}</b>${meter(lv.have, lv.need)}<span class="fine">${lv.txt}</span></span></div>
   <button type="button" class="btn main big" data-act="end-study">Done</button>${p.leftNew ? `<button type="button" class="btn wide" data-act="more-new" data-scope="${s.scope}">Learn 5 more new cards</button>` : ""}<button type="button" class="btn wide" data-act="to-practise">Practise or play</button></div></div>`;
  const b = $("#study .btn.main"); if (b) b.focus({ preventScroll: true });
}
function editInStudy(id) { closeSheet(); editing = true; $("#study").hidden = true; document.body.style.overflow = ""; location.hash = "edit-" + id; }
window.addEventListener("hashchange", () => setTimeout(() => { if (editing && view !== "edit") { editing = false; if (sess) { $("#study").hidden = false; document.body.style.overflow = "hidden"; studyRecheck(); } } }, 30));
Object.assign(ACT, {
  "end-study": () => closeStudy(), "to-practise": () => { closeStudy(true); go("practise"); }, flip, undo, rate: b => rate(+b.dataset.g),
  listen: () => { const s = sides(sess.cur); say(sess.shown ? s.at : s.qt); },
  "study-menu": () => { if (sess.cur) openSheet("This card", `<p class="mute">${esc(D.get(sess.cur.deck).name.replace(/::/g, " › "))}</p><div class="menu">${cardMenu(sess.cur)}</div>`); }
});
document.addEventListener("keydown", e => {
  if (!$("#sheet").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!$("#study").hidden && sess && sess.cur) {
    if (e.target.id === "typeIn") { if (e.key === "Enter") { e.preventDefault(); flip(); } return; }
    if (!sess.shown) { if (e.key === " " || e.key === "Enter") { if (e.target.closest("button") && e.target.dataset.act !== "flip") return; e.preventDefault(); flip(); } }
    else if (/^[1-4]$/.test(e.key)) rate(SET.two ? (e.key === "1" ? 1 : 3) : +e.key); else if (e.key === " ") { e.preventDefault(); rate(3); }
    if (e.key === "z" || e.key === "u") undo();
  }
});
$("#study").addEventListener("click", e => { if (sess && sess.cur && !sess.shown && e.target.closest(".face-c") && !e.target.closest("input,button,a")) flip(); });

/* ---------- practice and games ---------- */
const PR = { deck: "all", pick: "all", n: "20", dir: "qa", secs: "0", len: "60" };
const MODES = {
  flash: { n: "Flashcards", ic: ICO.cards, c: "red", d: "Flip through and repeat the ones you miss", opts: ["pick", "n", "dir"], min: 1 },
  quiz: { n: "Multiple choice", ic: ICO.quiz, c: "orange", d: "Pick the answer from four", opts: ["pick", "n", "dir", "secs"], min: 4, text: 1 },
  typed: { n: "Type the answer", ic: ICO.type, c: "yellow", d: "Spell it out, marked letter by letter", opts: ["pick", "n", "dir", "secs"], min: 1, text: 1, short: 80 },
  match: { n: "Match up", ic: ICO.match, c: "green", d: "Pair six fronts and backs, fast", opts: ["pick"], min: 4, text: 1, game: 1 },
  stable: { n: "Keep them stable", ic: ICO.ecg, c: "blue", d: "Guess the letters. 3 chances to keep SpO₂ up", opts: ["pick"], min: 1, text: 1, word: 1, game: 1 },
  clock: { n: "Beat the clock", ic: ICO.clock, c: "violet", d: "Most right before time runs out", opts: ["pick", "dir", "len"], min: 4, text: 1, game: 1 },
  hot: { n: "Hot seat", ic: ICO.people, c: "pink", d: "With a friend: they give clues, you guess", opts: ["pick", "len"], min: 4, text: 1, short: 90, game: 1 }
};
function paintPractise() {
  if (PR.deck !== "all" && !D.has(PR.deck)) PR.deck = "all";
  const tile = k => { const m = MODES[k]; return `<button type="button" class="tile" data-act="mode" data-k="${k}" style="--c:var(--rb-${m.c})${k === "flash" ? ";grid-column:1/-1" : ""}"><span class="ic">${m.ic}</span><b>${m.n}</b><small>${m.d}</small></button>`; };
  $("#view").innerHTML = viewHead("Practise") + (C.size ? `<label class="lab">Cards from<select class="field" data-pr="deck">${deckOptions(PR.deck, "All decks")}</select></label><h2>Practice</h2><div class="two">${["flash", "quiz", "typed"].map(tile).join("")}</div><h2>Games</h2><div class="two">${["match", "stable", "clock", "hot"].map(tile).join("")}</div><p class="fine">Practice and games never change when your cards are due.</p>` : `<div class="card"><p class="empty">Quizzes and games use your own cards. Make a few first.</p><button type="button" class="btn main big" data-go="add">Make a card</button></div>`);
}
const PICKS = [["all", "All cards"], ["seen", "Cards I've started"], ["weak", "Tricky cards"], ["flag", "Flagged cards"], ["new", "New cards"]];
function pool(k) {
  const m = MODES[k], ids = PR.deck === "all" ? null : new Set(under(D.get(PR.deck)).map(d => d.id)), seen = new Set(), out = [];
  C.forEach(c => {
    if (c.susp || (ids && !ids.has(c.deck))) return; if (PR.pick === "seen" && c.st === 0 || PR.pick === "weak" && !isWeak(c) || PR.pick === "flag" && !c.flag || PR.pick === "new" && c.st !== 0) return;
    const n = N.get(c.note), s = sides(c, n), it = { id: c.id, q: s.q, a: s.a, qt: s.qt, at: s.at, whole: s.whole, pic: s.pic };
    if (n.type === "reversed" && c.ord === 1 && k !== "flash") return;
    if (m.opts.includes("dir") && PR.dir === "aq" && !s.whole) { const f = n.f; Object.assign(it, n.type === "reversed" && c.ord === 1 ? { q: f.front, a: f.back } : { q: f.back, a: f.front }); it.qt = textOf(it.q); it.at = textOf(it.a); }
    if (m.text && !it.whole && !it.at && it.qt && picOf(it.a)) { const f = n.f, bk = textOf(f.back) === "" && picOf(f.back) ? f.back : it.a; Object.assign(it, { q: bk, a: it.q, qt: textOf(bk), at: it.qt }); }
    if (m.word) { if (!it.whole && !wordOk(it.at) && wordOk(it.qt)) Object.assign(it, { q: it.a, qt: it.at, at: it.qt }); if (!wordOk(it.at)) return; }
    if (k === "match" && (!it.qt && !picOf(it.q) || it.whole && it.pic)) return;
    if (m.text && !it.at) return; if (m.short && it.at.length > m.short) return;
    const key = norm(it.qt) + picOf(it.q) + "|" + norm(it.at) + (it.pic ? it.id : ""); if (seen.has(key)) return; seen.add(key); out.push(it);
  });
  return out;
}
const picOf = h => (/<img data-m="[a-z0-9]+"[^>]*>/.exec(h || "") || [""])[0];
const wordOk = t => t.length <= 34 && (t.match(/[a-zāēīōū]/gi) || []).length >= 3 && t.split(/\s+/).every(w => w.length <= 18) && !/[^\p{L}\p{N}\s'’()\-–,.\/₀-₉%+°]/u.test(t);
let prK = "";
function modeSheet(k) {
  prK = k; const m = MODES[k], has = o => m.opts.includes(o), b = MISC.bests[bestKey(k)];
  openSheet(m.n, `<p class="mute">${{ flash: "Flip each card and mark it. The ones you miss come back until you know them.", quiz: "Wrong answers come from the same deck.", typed: "Macrons, capitals and punctuation don't matter. Small slips are pointed out.", match: "Tap a front, then its back.", stable: "Each wrong letter drops the SpO₂. Works with answers up to about 30 letters.", clock: "Wrong answers cost you 3 seconds.", hot: "Your friend holds the phone and describes the word without saying it. Tap Got it or Pass." }[k]}</p>
   <label class="lab">Cards from<select class="field" data-pr="deck">${deckOptions(PR.deck, "All decks")}</select></label><label class="lab">Which ones<select class="field" data-pr="pick">${PICKS.map(([v, t]) => `<option value="${v}" ${PR.pick === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>
   ${has("n") ? `<fieldset><legend>How many</legend>${seg("pr.n", PR.n, [["10", "10"], ["20", "20"], ["50", "50"], ["all", "All"]])}</fieldset>` : ""}${has("dir") ? `<fieldset><legend>Show first</legend>${seg("pr.dir", PR.dir, [["qa", "Front"], ["aq", "Back"]])}</fieldset>` : ""}${has("secs") ? `<fieldset><legend>Time for each</legend>${seg("pr.secs", PR.secs, [["0", "No limit"], ["30", "30 s"], ["60", "60 s"]])}</fieldset>` : ""}${has("len") ? `<fieldset><legend>Length</legend>${seg("pr.len", PR.len, [["60", "1 min"], ["120", "2 min"], ["180", "3 min"]])}</fieldset>` : ""}
   <p id="prNote" class="fine"></p><button type="button" class="btn main big" id="prGo" data-act="mode-go">Start</button>`);
  paintPrNote();
}
const bestKey = k => k + "." + PR.deck + (MODES[k].opts.includes("len") ? "." + PR.len : "");
function paintPrNote() { const p = $("#prNote"); if (!p) return; const n = pool(prK).length, m = MODES[prK], b = MISC.bests[bestKey(prK)]; $("#prGo").disabled = n < m.min; p.textContent = n < m.min ? (n ? `Only ${plural(n, "card")} ${n === 1 ? "works" : "work"} for this one, and it needs ${m.min}.` : prK === "stable" ? "None of these have a short enough answer." : "No cards match. Try another choice above.") : plural(n, "card") + " to draw from." + (b ? " Your best: " + (prK === "match" ? b.toFixed(1) + " s" : b) + "." : ""); }
ACT.mode = b => modeSheet(b.dataset.k);
ACT["mode-go"] = () => { const k = prK; closeSheet(); startGame(k); };

let G = null;
function startGame(k) {
  let items = shuffle(pool(k)); const m = MODES[k]; if (items.length < m.min) return toast("Not enough cards for that.");
  G = { k, all: items, items: m.opts.includes("n") && PR.n !== "all" ? items.slice(0, +PR.n) : items, i: 0, ok: 0, miss: [], first: 0, t0: Date.now(), run: 0, tot: 0 };
  G.total = G.items.length; G.q = G.items.slice(); if (ST) ST.startRound();
  $("#game").hidden = false; document.body.style.overflow = "hidden"; syncMusic(); overOn();
  ({ flash: gFlash, quiz: gQuiz, typed: gTyped, match: gMatch, stable: gStable, clock: gClockStart, hot: gHotStart })[k]();
}
function stopGame() { if (!G) return; clearInterval(G.tm); cancelAnimationFrame(G.raf); clearTimeout(G.to); G = null; hush(); $("#game").hidden = true; $("#game").innerHTML = ""; document.body.style.overflow = ""; }
ACT["game-end"] = () => { if (G && G.k === "clock" && !G.over) return gClockEnd(); if (G && G.k === "hot" && !G.over) return gHotEnd(); ACT["game-x"](); };
ACT["game-x"] = () => { stopGame(); overOff(); paint(); };
const gTop = (mid, part) => `<div class="st-top"><button type="button" class="icon-btn plain" data-act="game-end" aria-label="Finish">${ICO.x}</button>${mid}</div>`;
const gSet = (top, body, foot) => { $("#game").innerHTML = top + `<div class="st-body">${body}</div>` + (foot ? `<div class="st-foot">${foot}</div>` : ""); hydrate($("#game")); };
const gBar = () => meter(G.i, G.total) + `<b style="min-width:58px;text-align:right">${Math.min(G.i + 1, G.total)} of ${G.total}</b>`;
function gTimer(fn) { clearInterval(G.tm); if (PR.secs === "0") return; G.left = +PR.secs; const el = () => $("#gT"); if (el()) el().textContent = G.left + " s"; G.tm = setInterval(() => { G.left--; if (el()) el().textContent = Math.max(0, G.left) + " s"; if (G.left <= 0) { clearInterval(G.tm); fn(); } }, 1000); }
const tSlot = () => PR.secs === "0" ? "" : `<b id="gT" role="timer" style="min-width:44px;text-align:right"></b>`;

function gFlash(show) {
  if (!G.q.length) return gDone(G.first, G.total, "known first time");
  const it = G.q[0]; G.i = G.total - new Set(G.q.map(x => x.id)).size;
  gSet(gTop(gBar()), `<div class="face-c" data-act="${show ? "" : "g-flip"}">${it.whole && show ? "" : `<div class="q ${longText(it.qt)}">${it.q}</div>`}${show ? `<div class="a ${it.whole ? "whole" : ""} ${longText(it.at)}">${it.a}</div>` : ""}</div>`,
    show ? `<div class="rate n2"><button type="button" data-act="g-mark" data-g="0" style="--c:var(--rb-red)">Still learning</button><button type="button" data-act="g-mark" data-g="1" style="--c:var(--rb-green)">Got it</button></div>` : `<button type="button" class="btn main big" data-act="g-flip">Show answer</button>`);
}
ACT["g-flip"] = () => gFlash(true);
ACT["g-mark"] = b => { const it = G.q.shift(); if (b.dataset.g === "1") { if (!it.missed) { G.first++; earn(PAY.game); } } else { if (!it.missed) G.miss.push(it); it.missed = true; G.q.splice(Math.min(4, G.q.length), 0, it); } gFlash(); };

const choices = (it, n) => { const seen = new Set([norm(it.at)]), o = [], L = it.at.length; const far = x => (!!x.pic !== !!it.pic ? 4 : 0) + (x.whole !== it.whole ? 2 : 0) + (Math.abs(x.at.length - L) > 60 ? 1 : 0); for (const x of shuffle(G.all).sort((a, b) => far(a) - far(b))) { const k = norm(x.at); if (seen.has(k) || !x.at) continue; seen.add(k); o.push(x.at); if (o.length >= n - 1) break; } return shuffle([it.at, ...o]); };
function gQuiz() {
  if (G.i >= G.total) return gDone(G.ok, G.total, "right"); const it = G.items[G.i]; G.ch = choices(it, 4); G.ans = false;
  gSet(gTop(gBar() + tSlot()), `<div class="clue">${it.q}</div><div class="g-col"><div class="opts">${G.ch.map((t, k) => `<button type="button" data-act="g-pick" data-k="${k}"><span class="clip">${esc(t)}</span></button>`).join("")}</div></div>`, `<button type="button" class="btn main big" data-act="g-next" hidden>Next</button>`); gTimer(() => gPick(-1));
}
function gPick(k) {
  if (G.ans) return; G.ans = true; clearInterval(G.tm); const it = G.items[G.i], right = G.ch[k] === it.at;
  $$("#game .opts button").forEach((b, j) => { b.disabled = true; if (G.ch[j] === it.at) { b.classList.add("good"); b.insertAdjacentHTML("afterbegin", ICO.tick); } else if (j === k) { b.classList.add("wrong"); b.insertAdjacentHTML("afterbegin", ICO.x); } });
  if (right) { G.ok++; G.run++; earn(PAY.game); if (G.run % 5 === 0) cheer("ka", G.run + " in a row"); G.to = setTimeout(gNext, 800); } else { G.run = 0; G.miss.push(it); }
  const n = $('#game [data-act="g-next"]'); n.hidden = false; if (!right) n.focus({ preventScroll: true });
}
function gNext() { clearTimeout(G.to); if (!G.ans) return; G.i++; G.ans = false; G.k === "quiz" ? gQuiz() : gTyped(); }
ACT["g-pick"] = b => G.k === "clock" ? gClockPick(+b.dataset.k) : gPick(+b.dataset.k); ACT["g-next"] = gNext;
function gTyped() {
  if (G.i >= G.total) return gDone(G.ok, G.total, "right"); const it = G.items[G.i]; G.ans = false;
  gSet(gTop(gBar() + tSlot()), `<div class="clue">${it.q}</div><form class="g-col" id="gForm"><input class="field typein" id="gIn" placeholder="Type the answer" aria-label="Type the answer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"><div id="gOut" class="g-col"></div></form>`, `<div class="btns eq"><button type="button" class="btn" data-act="g-dunno">I don't know</button><button type="button" class="btn main" data-act="g-check">Check</button></div>`);
  $("#gIn").focus({ preventScroll: true }); gTimer(() => gCheck(true));
}
function gCheck(force) {
  if (G.ans) return gNext(); const it = G.items[G.i], t = $("#gIn").value; if (!t.trim() && force !== true) return; G.ans = true; clearInterval(G.tm); const m = markTyped(t, it.at);
  $("#gIn").readOnly = true; if (m === "yes") { G.ok++; G.run++; earn(PAY.game + 1); } else { G.run = 0; G.miss.push(it); }
  $("#gOut").innerHTML = (t.trim() ? typedHTML(t, it.at) : "") + `<div class="clue" style="margin:0">${it.a}</div>`; hydrate($("#gOut"));
  $("#game .st-foot").innerHTML = `<div class="btns eq">${m !== "yes" && t.trim() ? `<button type="button" class="btn" data-act="g-count">Count it as right</button>` : ""}<button type="button" class="btn main" data-act="g-next">Next</button></div>`; $('#game [data-act="g-next"]').focus({ preventScroll: true });
}
ACT["g-check"] = () => gCheck(); ACT["g-dunno"] = () => { $("#gIn").value = ""; gCheck(true); }; ACT["g-count"] = () => { G.ok++; G.miss.pop(); gNext(); };
document.addEventListener("submit", e => { if (e.target.id === "gForm") gCheck(); });
function best(k, v, low) { const b = MISC.bests[bestKey(k)], is = b == null || (low ? v < b : v > b); if (is && v > 0) { MISC.bests[bestKey(k)] = v; saveMisc(); } return { is: is && v > 0, b: is ? v : b }; }
const missHTML = () => G.miss.length ? `<h3>To look at again</h3><div class="ls card" style="border-radius:12px">${G.miss.slice(0, 12).map(it => `<div class="li"><span class="tx"><b>${esc(it.qt || "Picture card")}</b><small style="-webkit-line-clamp:3">${esc(it.at)}</small></span></div>`).join("")}</div>${G.miss.length > 12 ? `<p class="fine">and ${G.miss.length - 12} more</p>` : ""}` : "";
function gDone(ok, tot, w, extra) {
  G.over = true; clearInterval(G.tm); const cr = ST ? ST.roundCredits() : 0, pc = tot ? ok / tot : 0, tier = pc >= 0.9 ? "whetu" : pc >= 0.7 ? "tino" : pc >= 0.5 ? "ka" : "kaha"; cheer(tier);
  gSet("", `<div class="card stripe done-c"><h2 style="font-size:27px">${PRAISE[tier]}</h2><p><span class="big-n">${ok} of ${tot}</span> ${w}</p>${extra || ""}${cr ? `<div class="cred">${COIN}<span>+${cr} credits</span></div>` : ""}${missHTML()}<div class="btns eq">${G.miss.length ? `<button type="button" class="btn" data-act="g-missed">Practise those ${G.miss.length}</button>` : ""}<button type="button" class="btn" data-act="g-again">Go again</button><button type="button" class="btn main" data-act="game-x">Done</button></div></div>`);
}
ACT["g-again"] = () => { const k = G.k; stopGame(); startGame(k); };
ACT["g-missed"] = () => { const k = G.k === "clock" || G.k === "hot" ? "flash" : G.k, m = G.miss.map(x => Object.assign({}, x, { missed: false })), all = G.all; stopGame(); G = { k, all, items: m, q: m.slice(), total: m.length, i: 0, ok: 0, first: 0, miss: [], run: 0, t0: Date.now() }; if (ST) ST.startRound(); $("#game").hidden = false; document.body.style.overflow = "hidden"; ({ flash: gFlash, quiz: gQuiz, typed: gTyped })[k](); };

/* Match up */
function gMatch() {
  const its = [], used = new Set(); for (const x of shuffle(G.all)) { const a = norm(x.at), q = norm(x.qt) + picOf(x.q); if (used.has(a) || used.has(q)) continue; used.add(a); used.add(q); its.push(x); if (its.length === 6) break; }
  if (its.length < 3) { stopGame(); return toast("Those cards are too alike to match up."); }
  G.pairs = its; G.L = shuffle(its.map((_, i) => i)); G.R = shuffle(its.map((_, i) => i)); G.got = new Set(); G.sel = null; G.slips = 0; G.t0 = Date.now(); G.over = false;
  gSet(gTop(`<span class="grow"></span><b class="big-n" id="mT" role="timer">0.0</b>`), `<div class="g-col"><div class="mt">${its.map((_, r) => `<button type="button" data-act="m-tap" data-s="L" data-i="${G.L[r]}">${picOf(its[G.L[r]].q)}${its[G.L[r]].qt ? `<span class="clip">${esc(its[G.L[r]].qt)}</span>` : ""}</button><button type="button" data-act="m-tap" data-s="R" data-i="${G.R[r]}"><span class="clip">${esc(its[G.R[r]].at)}</span></button>`).join("")}</div></div>`);
  clearInterval(G.tm); G.tm = setInterval(() => { const e = $("#mT"); if (e) e.textContent = ((Date.now() - G.t0) / 1000).toFixed(1); }, 100);
}
ACT["m-tap"] = b => {
  const s = b.dataset.s, i = +b.dataset.i; if (G.got.has(i) || G.lock) return; $$(".mt .bad").forEach(x => x.classList.remove("bad"));
  if (!G.sel || G.sel.dataset.s === s) { if (G.sel) G.sel.classList.remove("sel"); G.sel = G.sel === b ? null : b; if (G.sel) b.classList.add("sel"); return; }
  const a = G.sel; G.sel = null; a.classList.remove("sel");
  if (+a.dataset.i === i) { G.got.add(i); [a, b].forEach(x => { x.classList.add("gone2"); x.disabled = true; }); if (G.got.size === G.pairs.length) mEnd(); } else { G.slips++; [a, b].forEach(x => x.classList.add("bad")); }
};
function mEnd() {
  clearInterval(G.tm); G.over = true; const t = Math.round((Date.now() - G.t0) / 100) / 10, full = G.pairs.length === 6, r = full ? best("match", t, true) : { is: false, b: 0 }; earn(PAY.match); cheer(r.is ? "whetu" : G.slips ? "ka" : "tino");
  gSet("", `<div class="card stripe done-c"><h2 style="font-size:27px">${r.is ? "New best!" : "All matched"}</h2><p><span class="big-n">${t.toFixed(1)} s</span>${G.slips ? " with " + plural(G.slips, "slip") : " with no slips"}</p>${full && !r.is ? `<p class="mute">Your best is ${r.b.toFixed(1)} s.</p>` : ""}<div class="cred">${COIN}<span>+${PAY.match} credits</span></div><div class="btns eq"><button type="button" class="btn" data-act="game-x">Done</button><button type="button" class="btn main" data-act="m-again">Next board</button></div></div>`);
}
ACT["m-again"] = () => { if (ST) ST.startRound(); gMatch(); };

/* Beat the clock */
function gClockStart() { G.left = +PR.len; G.bag = shuffle(G.all); G.done = []; gClockQ(); G.end = Date.now() + G.left * 1000; G.tm = setInterval(() => { const l = (G.end - Date.now()) / 1000, e = $("#cT"); if (e) e.textContent = Math.floor(Math.max(0, l) / 60) + ":" + String(Math.floor(Math.max(0, l)) % 60).padStart(2, "0"); if (l <= 0) gClockEnd(); }, 200); }
function gClockQ() { if (!G.bag.length) G.bag = shuffle(G.all); const it = G.cur = G.bag.pop(); G.ch = choices(it, 3); G.ans = false; const t = $("#cT") ? $("#cT").textContent : Math.floor(G.left / 60) + ":00"; gSet(gTop(`<span class="grow"><b class="big-n" id="cT" role="timer">${t}</b></span><b>${G.ok} right</b>`), `<div class="clue">${it.q}</div><div class="g-col"><div class="opts">${G.ch.map((x, k) => `<button type="button" data-act="g-pick" data-k="${k}"><span class="clip">${esc(x)}</span></button>`).join("")}</div></div>`); }
function gClockPick(k) { if (G.ans || G.over) return; G.ans = true; const ok = G.ch[k] === G.cur.at; G.tot++; $$("#game .opts button").forEach((b, j) => { b.disabled = true; if (G.ch[j] === G.cur.at) b.classList.add("good"); else if (j === k) b.classList.add("wrong"); }); if (ok) { G.ok++; earn(PAY.game); } else { G.end -= 3000; if (!G.miss.some(x => x.id === G.cur.id)) G.miss.push(G.cur); } G.to = setTimeout(() => { if (G && !G.over) gClockQ(); }, ok ? 260 : 1100); }
function gClockEnd() { clearInterval(G.tm); clearTimeout(G.to); if (!G.tot) return ACT["game-x"](); const r = best("clock", G.ok); gDone(G.ok, G.tot, "right", `<p class="${r.is ? "" : "mute"}">${r.is ? "<b>That's a new best.</b>" : "Your best is " + (r.b || 0) + "."}</p>`); }

/* Hot seat */
function gHotStart() { gSet(gTop(""), `<div class="card stripe done-c"><h2>Ready?</h2><p>Hand the phone to your friend, or hold it facing them. They describe the answer without saying it.</p><button type="button" class="btn main big" data-act="hot-go">Start</button></div>`); }
ACT["hot-go"] = () => { G.bag = shuffle(G.all); G.got = []; G.pass = []; G.end = Date.now() + PR.len * 1000; gHotQ(); G.tm = setInterval(() => { const l = Math.max(0, Math.ceil((G.end - Date.now()) / 1000)), e = $("#hT"); if (e) e.textContent = l; if (l <= 0) gHotEnd(); }, 200); };
function gHotQ() { if (!G.bag.length) return gHotEnd(); const it = G.cur = G.bag.pop(); $("#game").innerHTML = gTop(`<span class="grow"><b class="big-n" id="hT" role="timer">${Math.max(0, Math.ceil((G.end - Date.now()) / 1000))}</b></span><b>${G.got.length} got</b>`) + `<div class="hot"><div class="w"><b>${esc(it.at)}</b>${it.pic ? it.a : picOf(it.q) ? `<div class="pic">${it.q}</div>` : `<p>${esc(it.qt.slice(0, 260))}</p>`}</div><div class="btns eq"><button type="button" class="btn" data-act="hot-n" data-g="0">Pass</button><button type="button" class="btn main" data-act="hot-n" data-g="1">Got it</button></div></div>`; hydrate($("#game")); }
ACT["hot-n"] = b => { if (b.dataset.g === "1") { G.got.push(G.cur); earn(PAY.game); } else { G.pass.push(G.cur); G.miss.push(G.cur); } gHotQ(); };
function gHotEnd() { clearInterval(G.tm); if (!G.got || !(G.got.length + G.pass.length)) return ACT["game-x"](); const r = best("hot", G.got.length); gDone(G.got.length, G.got.length + G.pass.length, "guessed", `<p class="${r.is ? "" : "mute"}">${r.is ? "<b>That's a new best.</b>" : "Your best is " + (r.b || 0) + "."}</p>`); }

/* Keep them stable */
const SPO2 = [98, 90, 82];
function gStable() {
  if (!G.q.length) G.q = shuffle(G.all); const it = G.cur = G.q.shift(); G.word = [...it.at]; G.hit = new Set(); G.bad = new Set(); G.over2 = false; G.won = false;
  gSet(gTop(`<span class="grow"></span><b>${G.ok} stabilised · ${G.run} in a row</b>`), `<div class="mon"><canvas id="ecg" aria-hidden="true"></canvas><div class="v"><span class="hr">HR</span><b class="hr" id="mH"></b><span class="sp">SpO₂</span><b class="sp" id="mS"></b></div><p><span id="mP" role="status"></span><span id="mC"></span></p></div><div class="clue">${it.q}</div><div class="g-col"><div class="word" id="kW"></div><div class="keys" id="kK">${[..."abcdefghijklmnopqrstuvwxyz"].map(c => `<button type="button" data-act="k" data-c="${c}">${c}</button>`).join("")}</div></div>`, `<button type="button" class="btn main big" data-act="k-next" hidden>Next patient</button>`);
  kPaint(); cancelAnimationFrame(G.raf); const still = matchMedia("(prefers-reduced-motion:reduce)").matches; const loop = n => { if (!G || G.k !== "stable") return; drawEcg(still ? 5000 : n); if (!still) G.raf = requestAnimationFrame(loop); }; G.raf = requestAnimationFrame(loop);
}
const base = c => norm(c), isL = c => /^[a-z]$/.test(base(c));
function kPaint() {
  const b = G.bad.size, dead = b >= 3, w = []; let cur = []; G.word.forEach(c => { if (/\s/.test(c)) { w.push(cur); cur = []; } else cur.push(c); }); w.push(cur);
  $("#kW").innerHTML = w.map(x => `<span>${x.map(c => !isL(c) ? `<i class="fx">${esc(c)}</i>` : G.hit.has(base(c)) ? `<i>${esc(c)}</i>` : dead ? `<i class="lost">${esc(c)}</i>` : "<i>&nbsp;</i>").join("")}</span>`).join(""); $("#kW").setAttribute("aria-label", G.word.map(c => !isL(c) || G.hit.has(base(c)) || dead ? c : "blank").join(" ")); $("#kW").setAttribute("role", "img");
  $("#mH").textContent = dead ? 0 : G.won ? 76 : 78 + b * 28; $("#mS").textContent = dead ? "--" : G.won ? 98 : SPO2[b]; $("#mP").textContent = dead ? "Asystole · Handover" : G.won ? (b === 2 ? "ROSC! Patient stabilised" : "Patient stabilised") : ["Patient stable", "SpO₂ dropping", "VF"][b]; $("#mC").textContent = dead || G.won ? "" : plural(3 - b, "chance") + " left";
  $$("#kK button").forEach(x => { const c = x.dataset.c; x.classList.toggle("y", G.hit.has(c)); x.classList.toggle("n", G.bad.has(c)); x.disabled = G.over2 || G.hit.has(c) || G.bad.has(c); });
}
function kTap(c) {
  if (!G || G.over2 || G.hit.has(c) || G.bad.has(c)) return; if (G.word.some(x => base(x) === c)) G.hit.add(c); else G.bad.add(c);
  if (G.word.every(x => !isL(x) || G.hit.has(base(x)))) { G.won = G.over2 = true; G.ok++; G.run++; earn(PAY.stable + (G.bad.size ? 0 : PAY.clean)); best("stable", G.run); cheer(G.bad.size === 0 ? "whetu" : G.bad.size === 1 ? "tino" : "ka"); }
  else if (G.bad.size >= 3) { G.over2 = true; G.run = 0; cheer("kaha"); }
  kPaint(); if (G.over2) { const b = $('#game [data-act="k-next"]'); b.hidden = false; b.focus({ preventScroll: true }); }
}
ACT.k = b => kTap(b.dataset.c); ACT["k-next"] = gStable;
document.addEventListener("keydown", e => { if (!G || !$("#sheet").hidden || e.ctrlKey || e.metaKey || e.altKey) return; if (G.k === "stable" && /^[a-z]$/i.test(e.key)) kTap(e.key.toLowerCase()); if ((G.k === "quiz" || G.k === "clock") && /^[1-4]$/.test(e.key) && !G.over && G.ch && +e.key <= G.ch.length) ACT["g-pick"]({ dataset: { k: +e.key - 1 } }); });
function drawEcg(now) {
  const cv = $("#ecg"); if (!cv) return; const dp = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * dp)) { cv.width = Math.round(w * dp); cv.height = Math.round(h * dp); }
  const g = cv.getContext("2d"), b = G.bad.size, rh = b >= 3 ? "asys" : b === 2 && !G.won ? "vf" : "sinus", per = 60 / (G.won ? 76 : 78 + b * 28), T = Math.PI * 2, bump = (p, c, wd, a) => a * Math.exp(-Math.pow((p - c) / wd, 2));
  g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, w, h); g.strokeStyle = "#3ddc84"; g.lineWidth = 2.2; g.lineJoin = "round"; g.beginPath();
  for (let x = 0; x <= w; x += 1.5) { const t = now / 1000 - (w - x) / w * 3.2; let v; if (rh === "vf") v = 0.5 * (0.55 + 0.35 * Math.sin(T * 0.37 * t) * Math.sin(T * 0.11 * t + 1.3)) * (0.62 * Math.sin(T * 4.6 * t + 0.9 * Math.sin(T * 0.8 * t)) + 0.28 * Math.sin(T * 7.1 * t + 1.7)); else if (rh === "asys") v = 0.015 * Math.sin(T * 0.27 * t); else { const p = ((t % per) + per) % per / per; v = bump(p, 0.12, 0.025, 0.12) - bump(p, 0.245, 0.008, 0.12) + bump(p, 0.26, 0.009, 1) - bump(p, 0.278, 0.01, 0.28) + bump(p, 0.47, 0.05, 0.25); } const y = h * (rh === "sinus" ? 0.7 : 0.52) - v * h * 0.58; x ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
}
