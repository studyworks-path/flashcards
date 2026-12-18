/* My Flash Cards: data, scheduling and card drawing.
   Everything lives on the device in IndexedDB ("myFlashCards"). Nothing is sent anywhere.
   Stores: decks, notes (what the student typed), cards (what gets reviewed), media (pictures and sound), revlog, meta. */
"use strict";
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plural = (n, w, ws) => n.toLocaleString("en-NZ") + " " + (n === 1 ? w : ws || w + "s");
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const LIVE_URL = "https://studyworks-path.github.io/flashcards/";
const FIT_URL = "https://studyworks-path.github.io/fit/";
const FRAMED = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
const IN_FIT = FRAMED && /[?&]fit\b/.test(location.search);          // opened on First Responder Fit's rest timer
const IN_PREVIEW = FRAMED && !IN_FIT && !/(^|\.)github\.io$|^localhost$/.test(location.hostname);   // the claude.ai preview
const STANDALONE = !!(navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches));
const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/* ---------- storage ---------- */
const STORES = ["decks", "notes", "cards", "media", "revlog", "meta"];
const DB = {
  db: null, mem: null,
  open() {
    return new Promise(res => {
      const fallback = () => { DB.mem = {}; STORES.forEach(s => DB.mem[s] = new Map()); res(false); };
      let rq;
      try { rq = indexedDB.open("myFlashCards", 1); } catch (e) { return fallback(); }
      rq.onupgradeneeded = () => STORES.forEach(s => { if (!rq.result.objectStoreNames.contains(s)) rq.result.createObjectStore(s, { keyPath: "id" }); });
      rq.onsuccess = () => { DB.db = rq.result; DB.db.onversionchange = () => DB.db.close(); res(true); };
      rq.onerror = fallback;
    });
  },
  all(store) {
    if (DB.mem) return Promise.resolve([...DB.mem[store].values()]);
    return new Promise((res, rej) => { const r = DB.db.transaction(store).objectStore(store).getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  },
  keys(store) {
    if (DB.mem) return Promise.resolve([...DB.mem[store].keys()]);
    return new Promise((res, rej) => { const r = DB.db.transaction(store).objectStore(store).getAllKeys(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  },
  get(store, id) {
    if (DB.mem) return Promise.resolve(DB.mem[store].get(id));
    return new Promise((res, rej) => { const r = DB.db.transaction(store).objectStore(store).get(id); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  },
  /* ops: [store, value] to save, [store, null, id] to delete. All or nothing. */
  write(ops) {
    if (!ops.length) return Promise.resolve();
    if (DB.mem) { ops.forEach(([s, v, id]) => v ? DB.mem[s].set(v.id, v) : DB.mem[s].delete(id)); return Promise.resolve(); }
    return new Promise((res, rej) => {
      const tx = DB.db.transaction([...new Set(ops.map(o => o[0]))], "readwrite");
      ops.forEach(([s, v, id]) => v ? tx.objectStore(s).put(v) : tx.objectStore(s).delete(id));
      tx.oncomplete = () => res(); tx.onabort = tx.onerror = () => rej(tx.error);
    });
  },
  clear() {
    if (DB.mem) { STORES.forEach(s => DB.mem[s].clear()); return Promise.resolve(); }
    return new Promise((res, rej) => { const tx = DB.db.transaction(STORES, "readwrite"); STORES.forEach(s => tx.objectStore(s).clear()); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); });
  }
};
let channel = null, stale = false;
try { channel = new BroadcastChannel("myFlashCards"); channel.onmessage = () => { stale = true; }; } catch (e) { }
function write(ops) {
  return DB.write(ops).then(() => { if (channel) channel.postMessage(1); return true; }, err => {
    console.error(err);
    toast(err && err.name === "QuotaExceededError" ? "This phone is out of storage, so that didn't save." : "That didn't save. Close the app, open it again and retry.");
    return false;
  });
}

/* ---------- state ---------- */
const D = new Map(), N = new Map(), C = new Map(), BY_NOTE = new Map();
const SET_DEF = { name: "", theme: "auto", font: "std", size: "m", tint: "rainbow", two: false, goal: 10, voice: false, rate: 1, music: true, cheer: true, autoPlay: true };
const OPT_DEF = { newPerDay: 10, revPerDay: 200, retention: 0.9, steps: "1m 10m", relearn: "10m", order: "added", typed: false, bury: true, exam: "" };
let SET = Object.assign({}, SET_DEF);
let DAILY = { days: {}, best: 0 };
let MISC = { bests: {}, level: 0, rounds: 0, made: {}, lastBackup: 0, seenHelp: false, firstUse: 0 };
const saveSet = () => write([["meta", { id: "settings", v: SET }]]);
const saveMisc = () => write([["meta", { id: "misc", v: MISC }]]);
const dailyOp = () => ["meta", { id: "daily", v: DAILY }];

async function loadAll() {
  stale = false;
  const [ds, ns, cs, ms] = await Promise.all(["decks", "notes", "cards", "meta"].map(s => DB.all(s)));
  D.clear(); N.clear(); C.clear(); BY_NOTE.clear();
  ds.forEach(d => { d.opts = Object.assign({}, OPT_DEF, d.opts); D.set(d.id, d); });
  ns.forEach(n => N.set(n.id, n));
  cs.forEach(c => { if (!N.has(c.note)) return; C.set(c.id, c); linkCard(c); });
  const m = {}; ms.forEach(x => m[x.id] = x.v);
  SET = Object.assign({}, SET_DEF, m.settings); DAILY = Object.assign({ days: {}, best: 0 }, m.daily);
  MISC = Object.assign({ bests: {}, level: 0, rounds: 0, made: {}, lastBackup: 0, seenHelp: false, firstUse: 0 }, m.misc);
}
function linkCard(c) { let a = BY_NOTE.get(c.note); if (!a) BY_NOTE.set(c.note, a = []); a.push(c); }
const cardsOf = noteId => BY_NOTE.get(noteId) || [];

/* ---------- study days roll over at 4 am, so a night shift counts as one day ---------- */
const ROLL = 4 * 36e5, DAY = 864e5;
function dayNum(ts) { const d = new Date((ts == null ? Date.now() : ts) - ROLL); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }
function dayStart(n) { const u = new Date(n * DAY); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), 4).getTime(); }
const dayDate = n => new Date(dayStart(n) + 8 * 36e5);
const fmtDay = n => dayDate(n).toLocaleDateString("en-NZ", { day: "numeric", month: "short" });
const isoToDay = s => { const p = String(s || "").split("-").map(Number); return p.length === 3 && p[0] ? Math.floor(Date.UTC(p[0], p[1] - 1, p[2]) / DAY) : 0; };

/* ---------- decks ---------- */
const leaf = d => d.name.split("::").pop();
const deckList = () => [...D.values()].sort((a, b) => a.name.localeCompare(b.name, "en-NZ", { numeric: true }));
const under = d => [...D.values()].filter(x => x.id === d.id || x.name.startsWith(d.name + "::"));
const roots = () => deckList().filter(d => { const p = d.name.split("::").slice(0, -1); while (p.length) { if ([...D.values()].some(x => x.name === p.join("::"))) return false; p.pop(); } return true; });
const COLS = ["red", "orange", "yellow", "green", "blue", "violet", "pink"];
const deckCol = d => `var(--rb-${COLS[(d.col || 0) % 7]})`;
const cleanDeckName = s => String(s || "").split("::").map(x => x.replace(/\s+/g, " ").trim()).filter(Boolean).join("::").slice(0, 160);
function makeDeck(name, ops) {
  name = cleanDeckName(name) || "My cards";
  const parts = name.split("::"); let d = null;
  for (let i = 1; i <= parts.length; i++) {
    const nm = parts.slice(0, i).join("::");
    d = [...D.values()].find(x => x.name.toLowerCase() === nm.toLowerCase());
    if (!d) { d = { id: uid(), name: nm, col: D.size % 7, opts: Object.assign({}, OPT_DEF), created: Date.now(), mod: Date.now() }; D.set(d.id, d); ops.push(["decks", d]); }
  }
  return d;
}

/* ---------- safe HTML: cards come from other people, so only a short list of tags gets through ---------- */
const OK_TAGS = new Set("B STRONG I EM U S SUB SUP BR DIV P SPAN UL OL LI IMG TABLE TBODY THEAD TR TD TH MARK HR CODE PRE H3 H4 BLOCKQUOTE RUBY RT RP".split(" "));
const DROP_TAGS = new Set("SCRIPT STYLE IFRAME OBJECT EMBED TEMPLATE NOSCRIPT SVG MATH LINK META TITLE HEAD FORM INPUT BUTTON SELECT TEXTAREA VIDEO AUDIO SOURCE CANVAS".split(" "));
const MID = /^[a-z0-9]{6,24}$/;
function sanitize(html) {
  if (!html) return "";
  if (!/[<&]/.test(html)) return html.trim();
  const doc = new DOMParser().parseFromString("<body>" + html + "</body>", "text/html");
  const walk = (from, to) => {
    from.childNodes.forEach(n => {
      if (n.nodeType === 3) return to.appendChild(document.createTextNode(n.data));
      if (n.nodeType !== 1) return;
      let tag = n.tagName.toUpperCase();
      if (DROP_TAGS.has(tag)) return;
      if (/^H[1-6]$/.test(tag)) tag = tag <= "H3" ? "H3" : "H4";
      const st = n.getAttribute("style") || "";
      if (tag === "IMG") { const m = n.getAttribute("data-m") || ""; if (!MID.test(m)) return; const im = document.createElement("img"); im.setAttribute("data-m", m); im.setAttribute("alt", (n.getAttribute("alt") || "").slice(0, 200)); return to.appendChild(im); }
      if (tag === "SPAN" && n.hasAttribute("data-a")) { const m = n.getAttribute("data-a"); if (!MID.test(m)) return; const s = document.createElement("span"); s.className = "snd"; s.setAttribute("data-a", m); return to.appendChild(s); }
      let el = to;
      const wrap = t => { const x = document.createElement(t); el.appendChild(x); el = x; };
      if (OK_TAGS.has(tag) && tag !== "SPAN") { wrap(tag.toLowerCase()); if (tag === "TD" || tag === "TH") ["colspan", "rowspan"].forEach(a => { const v = parseInt(n.getAttribute(a), 10); if (v > 1 && v < 20) el.setAttribute(a, v); }); }
      if (tag === "SPAN" || tag === "FONT") {
        if (/font-weight:\s*(bold|[6-9]00)/i.test(st)) wrap("b");
        if (/font-style:\s*italic/i.test(st)) wrap("i");
        if (/text-decoration[^;]*underline/i.test(st)) wrap("u");
        const bg = /background(?:-color)?:\s*([^;]+)/i.exec(st);
        if (bg && !/transparent|inherit|initial|none|white|#fff(?:fff)?\b|rgba?\(\s*255,\s*255,\s*255|rgba\([^)]*,\s*0\)/i.test(bg[1])) wrap("mark");
      }
      walk(n, el);
    });
  };
  const out = document.createElement("div"); walk(doc.body, out);
  return out.innerHTML.replace(/\u200b/g, "").replace(/^(?:<br>|<div><br><\/div>|\s|&nbsp;)+|(?:<br>|<div><br><\/div>|\s|&nbsp;)+$/g, "");
}
function textOf(html) {
  if (!html) return "";
  if (!/[<&]/.test(html)) return html.trim();
  const doc = new DOMParser().parseFromString(html.replace(/<(br|\/div|\/p|\/li|\/tr|\/h\d|hr)\b[^>]*>/gi, "$& ").replace(/<\/td>/gi, " · "), "text/html");
  return doc.body.textContent.replace(/\s+/g, " ").trim();
}
const mediaIds = html => [...String(html || "").matchAll(/data-[ma]="([a-z0-9]{6,24})"/g)].map(m => m[1]);
const noteMedia = n => [...new Set([...Object.values(n.f).filter(v => typeof v === "string").flatMap(mediaIds), ...(n.f.img ? [n.f.img] : [])])];

/* ---------- pictures and sound ---------- */
const urls = new Map();
async function mediaUrl(id) {
  if (urls.has(id)) return urls.get(id);
  const m = await DB.get("media", id).catch(() => null);
  const u = m && m.blob ? URL.createObjectURL(m.blob) : null;
  if (u) urls.set(id, u);
  return u;
}
async function hydrate(root) {
  await Promise.all($$("img[data-m]", root).map(async im => {
    const u = await mediaUrl(im.dataset.m);
    if (u) im.src = u; else im.replaceWith(Object.assign(document.createElement("span"), { className: "gone", textContent: "Picture missing" }));
  }));
  $$(".snd", root).forEach(s => {
    if (s.firstChild) return;
    s.innerHTML = `<button type="button" class="playbtn" contenteditable="false">${ICO.play}<span>Play</span></button>`;
  });
}
let playing = null;
async function playMedia(id) {
  if (playing) { playing.pause(); playing = null; }
  const u = await mediaUrl(id); if (!u) return toast("That recording is missing.");
  playing = new Audio(u);
  return playing.play().catch(() => toast("This phone couldn't play that recording."));
}
async function addMedia(blob, type) {
  const id = uid();
  const ok = await write([["media", { id, blob, type: type || blob.type, size: blob.size, added: Date.now() }]]);
  return ok ? id : null;
}
async function shrinkImage(file, max) {
  max = max || 1400;
  if (file.type === "image/gif" && file.size < 1.5e6) return file;
  const u = URL.createObjectURL(file);
  try {
    const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; });
    const w0 = im.naturalWidth || 800, h0 = im.naturalHeight || 600, k = Math.min(1, max / Math.max(w0, h0));
    const cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(w0 * k)); cv.height = Math.max(1, Math.round(h0 * k));
    const g = cv.getContext("2d"), png = /png|svg|webp/.test(file.type);
    if (!png) { g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); }
    g.drawImage(im, 0, 0, cv.width, cv.height);
    const to = (t, q) => new Promise(r => cv.toBlob(r, t, q));
    let b = await to("image/webp", 0.85);
    if (!b || b.type !== "image/webp") b = png ? await to("image/png") : await to("image/jpeg", 0.85);
    return b && (k < 1 || b.size < file.size || /svg/.test(file.type)) ? b : file;
  } finally { URL.revokeObjectURL(u); }
}
async function cleanMedia() {
  const keys = await DB.keys("media"); if (!keys.length) return;
  const used = new Set(); N.forEach(n => noteMedia(n).forEach(i => used.add(i)));
  const draft = localGet("flashcards.draft") || "";
  const cut = Date.now() - 2 * DAY, gone = [];
  for (const k of keys) if (!used.has(k) && !draft.includes(k)) { const m = await DB.get("media", k); if (m && (m.added || 0) < cut) gone.push(["media", null, k]); }
  if (gone.length) write(gone);
}
function localGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function localSet(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { } }

/* ---------- notes make cards ---------- */
const TYPES = {
  basic: { name: "Front and back", hint: "One card: see the front, recall the back." },
  reversed: { name: "Both ways", hint: "Two cards: front to back, and back to front." },
  typed: { name: "Type the answer", hint: "You type the answer and it's marked letter by letter." },
  cloze: { name: "Fill the gap", hint: "Hide words in a sentence. Each gap makes a card." },
  image: { name: "Label a picture", hint: "Cover the labels on a picture. Each cover makes a card." }
};
const CLOZE = /\{\{c(\d+)::([\s\S]*?)\}\}/g;
const clozeParts = body => { const i = body.lastIndexOf("::"); return i < 0 ? [body, ""] : [body.slice(0, i), body.slice(i + 2)]; };
function ordsOf(n) {
  if (n.type === "reversed") return [0, 1];
  if (n.type === "cloze") return [...new Set([...n.f.front.matchAll(CLOZE)].map(m => +m[1]))].sort((a, b) => a - b);
  if (n.type === "image") return [...new Set((n.f.masks || []).map(m => m.n))];
  return [0];
}
let posTick = 0;
function newCard(n, ord) {
  posTick = Math.max(posTick + 1, Date.now());
  return { id: uid(), note: n.id, deck: n.deck, ord, st: 0, due: 0, dd: 0, s: 0, d: 0, ivl: 0, reps: 0, lapses: 0, ls: 0, last: 0, susp: false, bur: 0, flag: 0, pos: posTick, intro: 0, paid: 0 };
}
/* Save a note and bring its cards into line. Cards that still exist keep their progress. */
function putNote(n, ops) {
  n.mod = Date.now(); N.set(n.id, n); ops.push(["notes", n]);
  const want = ordsOf(n), have = cardsOf(n.id).slice();
  have.forEach(c => {
    if (!want.includes(c.ord)) { C.delete(c.id); BY_NOTE.set(n.id, cardsOf(n.id).filter(x => x !== c)); ops.push(["cards", null, c.id]); }
    else if (c.deck !== n.deck) { c.deck = n.deck; ops.push(["cards", c]); }
  });
  want.forEach(o => { if (!have.some(c => c.ord === o)) { const c = newCard(n, o); C.set(c.id, c); linkCard(c); ops.push(["cards", c]); } });
  return n;
}
function dropNote(id, ops) {
  cardsOf(id).forEach(c => { C.delete(c.id); ops.push(["cards", null, c.id]); });
  BY_NOTE.delete(id); N.delete(id); ops.push(["notes", null, id]);
}
const blankNote = (type, deck) => ({ id: uid(), type, deck, f: { front: "", back: "", extra: "" }, tags: [], created: Date.now(), mod: Date.now() });

/* ---------- what each card shows ---------- */
function sides(c, n) {
  n = n || N.get(c.note); const f = n.f, x = f.extra ? `<div class="extra">${f.extra}</div>` : "";
  if (n.type === "cloze") {
    let ans = [];
    const q = f.front.replace(CLOZE, (m, k, b) => { const [t, h] = clozeParts(b); if (+k !== c.ord) return t; ans.push(textOf(t)); return `<span class="gap">${h ? esc(textOf(h)) : "&nbsp;…&nbsp;"}</span>`; });
    const a = f.front.replace(CLOZE, (m, k, b) => { const [t] = clozeParts(b); return +k === c.ord ? `<span class="gap on">${t}</span>` : t; });
    return { q, a: a + (f.back ? `<div class="sub-a">${f.back}</div>` : "") + x, whole: true, qt: textOf(q), at: ans.join(", "), label: "Fill the gap" };
  }
  if (n.type === "image") {
    const m = (f.masks || []).find(k => k.n === c.ord) || {}, all = f.hide !== "one";
    const box = (k, cls, t) => `<i class="mask ${cls}" style="left:${k.x * 100}%;top:${k.y * 100}%;width:${k.w * 100}%;height:${k.h * 100}%">${t || ""}</i>`;
    const pic = on => `<div class="occ"><img data-m="${esc(f.img)}" alt="Picture with labels covered">${(f.masks || []).map(k => k.n === c.ord ? box(k, on ? "open" : "ask", on ? "" : "?") : all && !on ? box(k, "") : "").join("")}</div>`;
    const head = f.front ? `<div class="occ-h">${f.front}</div>` : "";
    return { q: head + pic(false), a: head + pic(true) + (m.label ? `<div class="sub-a"><b>${esc(m.label)}</b></div>` : "") + x, whole: true, qt: "", at: m.label || "", pic: true, label: "What's under the cover?" };
  }
  const back = n.type === "reversed" && c.ord === 1;
  const q = back ? f.back : f.front, a = back ? f.front : f.back;
  return { q, a: a + x, whole: false, qt: textOf(q), at: textOf(a), label: "" };
}
const wantsTyping = (c, n) => (n.type === "typed" || (D.get(c.deck) && D.get(c.deck).opts.typed)) && !!sides(c, n).at && sides(c, n).at.length <= 120;
function snippet(n, c) {
  if (n.type === "image") { const m = c && (n.f.masks || []).find(k => k.n === c.ord); return (textOf(n.f.front) || "Picture") + (m && m.label ? ": " + m.label : ""); }
  if (n.type === "cloze") return textOf(n.f.front.replace(CLOZE, (m, k, b) => "[" + clozeParts(b)[0] + "]"));
  return textOf(c && n.type === "reversed" && c.ord === 1 ? n.f.back : n.f.front) || (mediaIds(n.f.front).length ? "Picture or sound" : "(blank)");
}

/* ---------- marking typed answers ---------- */
const norm = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[₀-₉]/g, d => "₀₁₂₃₄₅₆₇₈₉".indexOf(d)).replace(/&/g, " and ").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^(a|an|the) /, "");
function lev(a, b) { const m = a.length, n = b.length; let p = [...Array(n + 1).keys()]; for (let i = 1; i <= m; i++) { const r = [i]; for (let j = 1; j <= n; j++) r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = r; } return p[n]; }
/* "yes" if it matches (or matches one side of "MI / heart attack", or the answer without its brackets), "near" for a spelling slip */
function markTyped(typed, ans) {
  const t = norm(typed); if (!t) return "no";
  const opts = [ans, ...ans.split(/\s+\/\s+|\s*;\s*|\s+or\s+/i), ans.replace(/\([^)]*\)/g, " "), ...[...ans.matchAll(/\(([^)]+)\)/g)].map(m => m[1])].map(norm).filter(Boolean);
  if (opts.includes(t)) return "yes";
  const dg = x => x.replace(/\D+/g, " ").trim();      // a wrong number is a wrong answer, not a spelling slip
  return opts.some(o => dg(o) === dg(t) && lev(t, o) <= (o.length > 9 ? 2 : o.length > 4 ? 1 : 0)) ? "near" : "no";
}
function diffHTML(typed, ans) {
  const a = [...typed.trim()], b = [...ans], eq = (x, y) => norm(x) === norm(y) && (norm(x) !== "" || x === y);
  const m = a.length, n = b.length; if (m * n > 40000) return esc(typed);
  const L = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = eq(a[i], b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, out = "", cur = "", k = "";
  const put = (ch, kind) => { if (kind !== k) { if (cur) out += `<span class="${k}">${esc(cur)}</span>`; cur = ""; k = kind; } cur += ch; };
  while (i < m && j < n) { if (eq(a[i], b[j])) { put(a[i], "ok"); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { put(a[i], "no"); i++; } else { put("‐", "mi"); j++; } }
  while (i < m) put(a[i++], "no"); while (j < n) { put("‐", "mi"); j++; }
  put("", ""); return out;
}

/* ---------- spaced repetition: the FSRS scheduler ---------- */
const engines = new Map();
const okSteps = s => String(s || "").trim().split(/[\s,]+/).filter(x => /^\d+(m|h|d)$/.test(x));
function engine(o) {
  const key = o.retention + "|" + o.steps + "|" + o.relearn;
  if (!engines.has(key)) engines.set(key, FSRS.fsrs({ request_retention: clamp(+o.retention || 0.9, 0.7, 0.97), maximum_interval: 3650, enable_fuzz: true, enable_short_term: true, learning_steps: okSteps(o.steps), relearning_steps: okSteps(o.relearn) }));
  return engines.get(key);
}
/* FSRS counts whole UTC days. Shifting the clock makes its days match the student's 4 am day. */
const fshift = ts => ts - ROLL - new Date(ts).getTimezoneOffset() * 6e4;
function schedule(c, now) {
  now = now || Date.now();
  const o = (D.get(c.deck) || { opts: OPT_DEF }).opts, fnow = fshift(now), today = dayNum(now);
  const card = { due: new Date(fnow), stability: c.s, difficulty: c.d, elapsed_days: 0, scheduled_days: c.ivl, learning_steps: c.ls, reps: c.reps, lapses: c.lapses, state: c.st, last_review: c.last ? new Date(fshift(c.last)) : undefined };
  const r = engine(o).repeat(card, new Date(fnow)), out = {};
  const exam = isoToDay(o.exam);
  for (const g of [1, 2, 3, 4]) {
    const x = r[g].card, y = { st: x.state, s: x.stability, d: x.difficulty, reps: x.reps, lapses: x.lapses, ls: x.learning_steps, ivl: x.scheduled_days, last: now, due: 0, dd: 0 };
    if (x.state === 2) {
      let k = Math.max(1, x.scheduled_days);
      if (exam > today + 1 && today + k >= exam) k = Math.max(1, exam - today - 1 - (c.reps * 7 + c.pos) % Math.max(1, Math.min(5, Math.floor((exam - today) / 4))));   // see everything again in the days before the test
      y.ivl = k; y.dd = today + k;
    } else y.due = now + Math.max(0, x.due.getTime() - fnow);
    out[g] = y;
  }
  // later buttons never come back sooner than earlier ones
  if (out[3].dd && out[4].dd && out[4].dd <= out[3].dd && !(exam > today)) { out[4].dd = out[3].dd + 1; out[4].ivl = out[3].ivl + 1; }
  return out;
}
function gapText(y, now) {
  if (y.st === 2) { const k = y.ivl; return k < 31 ? k + " d" : k < 365 ? (k / 30.4).toFixed(1).replace(".0", "") + " mo" : (k / 365).toFixed(1).replace(".0", "") + " yr"; }
  const m = Math.round((y.due - (now || Date.now())) / 6e4); return m < 1 ? "<1 min" : m < 60 ? m + " min" : m < 1440 ? Math.round(m / 60) + " h" : Math.round(m / 1440) + " d";
}
const isLearned = c => c.st === 2 && c.ivl >= 3;
const isStrong = c => c.st === 2 && c.ivl >= 21;
const isWeak = c => c.lapses >= 3 || (c.lapses >= 1 && c.st !== 2) || (c.reps >= 3 && c.d >= 8);
const LEECH = 6;

/* ---------- today's pile ---------- */
const isFree = (c, t) => !c.susp && c.bur !== t;
function pileFor(deck) {     // deck: one deck with everything inside it
  const t = dayNum(), ids = new Set(under(deck).map(d => d.id)), o = deck.opts, now = Date.now();
  const learn = [], rev = [], fresh = []; let newDone = 0, revDone = 0;
  C.forEach(c => {
    if (!ids.has(c.deck)) return;
    if (c.intro === t) newDone++;
    if (c.rd === t) revDone++;
    if (!isFree(c, t)) return;
    if (c.st === 1 || c.st === 3) { if (c.due < dayStart(t + 1)) learn.push(c); }
    else if (c.st === 2) { if (c.dd <= t) rev.push(c); }
    else fresh.push(c);
  });
  const seen = new Set(learn.map(c => c.note)), bury = o.bury, pick = (list, cap) => { const out = []; for (const c of list) { if (out.length >= cap) break; if (bury && seen.has(c.note)) continue; seen.add(c.note); out.push(c); } return out; };
  rev.sort((a, b) => a.dd - b.dd || a.s - b.s);
  const x = deck.more && deck.more.day === t ? deck.more : { n: 0, r: 0 };
  const r = pick(rev, Math.max(0, o.revPerDay + (x.r || 0) - revDone));
  const f = pick(o.order === "random" ? shuffle(fresh) : fresh.sort((a, b) => a.pos - b.pos), Math.max(0, o.newPerDay + (x.n || 0) - newDone));
  return { learn, rev: r, fresh: f, leftNew: fresh.length - f.length, leftRev: rev.length - r.length, now };
}
function pile(scope) {
  const list = scope === "all" ? roots() : [D.get(scope)].filter(Boolean), p = { learn: [], rev: [], fresh: [], leftNew: 0, leftRev: 0 };
  list.forEach(d => { const q = pileFor(d); ["learn", "rev", "fresh"].forEach(k => p[k].push(...q[k])); p.leftNew += q.leftNew; p.leftRev += q.leftRev; });
  p.total = p.learn.length + p.rev.length + p.fresh.length;
  return p;
}
function queueFrom(p) {      // reviews shuffled, new cards spread evenly among them
  const r = shuffle(p.rev), f = p.fresh.slice(), out = [], step = f.length ? (r.length + f.length) / f.length : 0;
  let next = r.length ? Math.min(2, r.length) : 0;
  while (r.length || f.length) { if (f.length && (out.length >= next || !r.length)) { out.push(f.shift()); next += step; } else out.push(r.shift()); }
  return out.map(c => c.id);
}
/* A note for First Responder Fit, which shows how many cards are due on its rest timer */
function postSummary() {
  if (IN_PREVIEW) return;
  const p = pile("all");
  localSet("flashcards.summary", JSON.stringify({ day: dayNum(), due: p.learn.length + p.rev.length, fresh: p.fresh.length, total: C.size, at: Date.now() }));
}

/* ---------- daily goal, streak, levels ---------- */
const dayRec = n => DAILY.days[n] || { n: 0, met: false };
function streak() { let t = dayNum(), s = 0; if (!dayRec(t).met) t--; while (dayRec(t).met || dayRec(t).frozen) { if (dayRec(t).met) s++; t--; } return s; }
const LEVELS = [
  { name: "Cardbaby", rule: "Where everyone starts" }, { name: "Cardpro", need: 20 }, { name: "Cardchamp", need: 60 },
  { name: "Cardlegend", need: 120 }, { name: "Cardgoat", need: 250 }, { name: "Card shark", strong: 250 }
];
LEVELS.forEach(L => { if (L.need) L.rule = L.need + " cards learned"; if (L.strong) L.rule = L.strong + " cards you'll remember for 3 weeks or more"; });
function levelNow() {
  let learned = 0, strong = 0; C.forEach(c => { if (isLearned(c)) learned++; if (isStrong(c)) strong++; });
  let lv = 0; for (let k = 1; k <= 4; k++) if (learned >= LEVELS[k].need) lv = k;
  if (strong >= LEVELS[5].strong) lv = 5;
  lv = Math.max(lv, MISC.level || 0);
  const nx = LEVELS[lv + 1], have = nx ? (nx.strong ? strong : learned) : 1, need = nx ? nx.strong || nx.need : 1;
  return { lv, learned, strong, next: nx, have: Math.min(have, need), need, txt: !nx ? "Top level reached. Whetū nui!" : nx.strong ? plural(need - Math.min(have, need), "more card", "more cards") + " remembered for 3 weeks to reach " + nx.name : plural(Math.max(0, need - have), "more card", "more cards") + " learned to reach " + nx.name };
}
