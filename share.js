/* My Flash Cards: sharing, backups, opening files. Reading and writing .apkg decks is in deckfiles.js, loaded when needed. */
"use strict";
const b64u = u => { let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function squash(u) { if (!window.CompressionStream) return null; try { return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()); } catch (e) { return null; } }
async function unsquash(u) { const r = new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(), out = []; let n = 0; for (; ;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > 8e6) throw new Error("too big"); out.push(value); } return new Uint8Array(await new Blob(out).arrayBuffer()); }
const loadScript = src => new Promise((res, rej) => { if ($(`script[data-l="${src}"]`)) return res(); const s = document.createElement("script"); s.src = src; s.dataset.l = src; s.onload = res; s.onerror = () => { s.remove(); rej(new Error("offline")); }; document.body.append(s); });
const heavy = async () => { await loadScript("deckfiles-libs.js"); await loadScript("deckfiles.js"); };
const fileName = s => (s.replace(/::/g, " ").normalize("NFC").replace(/[^\p{L}\p{N} ._-]+/gu, " ").replace(/\s+/g, " ").trim() || "Flash cards").slice(0, 70);
async function saveFile(blob, name) {
  if (IN_PREVIEW) { toast("Files can't be saved from this preview. It works once the app is on GitHub."); return false; }
  const f = new File([blob], name, { type: blob.type });
  if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: name }); return true; } catch (e) { if (e.name === "AbortError") return false; } }
  const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return true;
}
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = document.createElement("textarea"); x.value = t; x.style.cssText = "position:fixed;opacity:0"; ($("#sheet").hidden ? document.body : $("#sheet")).append(x); x.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (q) { } x.remove(); return ok; } }

/* ---------- share one deck ---------- */
const deckNotes = d => { const ids = new Set(under(d).map(x => x.id)); return [...N.values()].filter(n => ids.has(n.deck)).sort((a, b) => a.created - b.created); };
const noMedia = h => String(h || "").replace(/<img[^>]*>/g, "").replace(/<span class="snd"[^>]*><\/span>/g, "");
async function deckLink(d) {
  const T = Object.keys(TYPES), sub = n => D.get(n.deck).name.slice(d.name.length + 2), l = deckNotes(d).filter(n => n.type !== "image").map(n => [T.indexOf(n.type), noMedia(n.f.front), noMedia(n.f.back), noMedia(n.f.extra), n.tags.join(" "), sub(n)]).filter(r => textOf(r[1])).map(r => { while (r.length > 2 && !r[r.length - 1]) r.pop(); return r; });
  const raw = new TextEncoder().encode(JSON.stringify({ v: 1, n: leaf(d), c: l })), z = await squash(raw);
  const at = /\.github\.io$/.test(location.hostname) ? location.origin + location.pathname : LIVE_URL;
  return { url: at + "#d=" + (z ? "1" + b64u(z) : "0" + b64u(raw)), n: l.length };
}
let shareUrl = "";
async function shareSheet(id) {
  const d = D.get(id), all = deckNotes(d), lk = await deckLink(d), big = lk.url.length > 12000, media = all.filter(n => n.type === "image" || noteMedia(n).length).length; shareUrl = lk.url;
  const qr = !big && lk.n && lk.url.length <= 1300;
  openSheet("Share " + esc(leaf(d)), `<p class="mute">Classmates get their own copy of the ${plural(all.reduce((a, n) => a + cardsOf(n.id).length, 0), "card")}. Your progress isn't included.</p>
   <div class="menu">${big || !lk.n ? "" : `<button type="button" data-act="share-link">${ICO.link}<span>Send a link<small>${media ? `Text only: ${media === 1 ? "one" : media} with pictures or sound ${media === 1 ? "needs" : "need"} the deck file` : "They tap it and the deck opens in their app"}</small></span></button>`}
   <button type="button" data-act="share-file" data-id="${id}">${ICO.share}<span>Deck file<small>${big ? "This deck is too long for a link. " : ""}Everything, with pictures and sound</small></span></button>
   <button type="button" data-act="share-apkg" data-id="${id}">${ICO.cards}<span>For other flashcard apps (.apkg)<small>With pictures and sound</small></span></button>
   <button type="button" data-act="share-csv" data-id="${id}">${ICO.sheet}<span>Spreadsheet (.csv)<small>Text only, opens in Excel or Google Sheets</small></span></button></div>
   ${qr ? `<h3>Or let them scan it</h3><div class="qr" id="qr"></div>` : ""}`);
  if (qr) try { const q = qrcode(0, "L"); q.addData(lk.url, "Byte"); q.make(); $("#qr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { $("#qr").hidden = true; }
}
Object.assign(ACT, {
  "share-link": async () => { if (navigator.share && matchMedia("(pointer:coarse)").matches && !IN_PREVIEW) { try { await navigator.share({ title: "Flash cards", url: shareUrl }); return; } catch (e) { if (e.name === "AbortError") return; } } toast(await copyText(shareUrl) ? "Link copied. Paste it into a message." : "Couldn't copy the link."); },
  "share-file": async b => { const d = D.get(b.dataset.id); try { toast("Making the file…"); await heavy(); const z = await makePack("deck", d); if (await saveFile(z, fileName(leaf(d)) + ".flashcards")) closeSheet(); } catch (e) { oops(e); } },
  "share-apkg": async b => { const d = D.get(b.dataset.id); try { toast("Making the file…"); await heavy(); const z = await apkgWrite(d); if (await saveFile(z, fileName(leaf(d)) + ".apkg")) closeSheet(); } catch (e) { oops(e); } },
  "share-csv": async b => { const d = D.get(b.dataset.id), q = t => `"${String(t).replace(/"/g, '""')}"`, line = h => textOf(String(h || "")), rows = deckNotes(d).filter(n => n.type !== "image").map(n => [line(n.f.front), line(n.f.back), line(n.f.extra), n.tags.join(" ")].map(safeCell)).filter(r => r[0]).map(r => r.map(q).join(",")); if (!rows.length) return toast("There's no text to export in this deck."); if (await saveFile(new Blob(["\ufeff" + rows.join("\r\n")], { type: "text/csv" }), fileName(leaf(d)) + ".csv")) closeSheet(); }
});
const safeCell = t => /^[=+@]/.test(t) ? "'" + t : t;      // so a spreadsheet never runs a card as a formula
const oops = e => { console.error(e); toast(e && e.message === "offline" ? "That needs the internet the first time you use it." : e && e.say ? e.say : "Something went wrong with that file."); };
const bad = say => Object.assign(new Error(say), { say });

/* ---------- deck files and backups: a zip holding deck.json and a media folder ---------- */
async function makePack(kind, d) {
  const zip = new JSZip(), notes = kind === "deck" ? deckNotes(d) : [...N.values()], used = new Set(notes.flatMap(noteMedia)), media = [];
  for (const id of used) { const m = await DB.get("media", id); if (m && m.blob) { media.push({ id, type: m.type || m.blob.type }); zip.file("media/" + id, m.blob, { compression: "STORE" }); } }
  const cut = d ? d.name.length - leaf(d).length : 0;
  const o = { app: "my-flash-cards", v: 1, kind, name: d ? leaf(d) : "Backup", made: Date.now(), media };
  if (kind === "deck") o.notes = notes.map(n => ({ gid: n.gid || n.id, mod: n.srcMod && n.mod === n.imp ? n.srcMod : n.mod, type: n.type, f: n.f, tags: n.tags, deck: D.get(n.deck).name.slice(cut) }));
  else Object.assign(o, { decks: [...D.values()], notes, cards: [...C.values()], revlog: await DB.all("revlog"), meta: { settings: SET, daily: DAILY, misc: MISC }, station: localGet("station.cards.v1") });
  zip.file("deck.json", JSON.stringify(o));
  return zip.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: "application/octet-stream" });
}
async function saveBackup() {
  if (!C.size) return toast("There's nothing to back up yet.");
  try { toast("Making your backup…"); await heavy(); const z = await makePack("backup"), n = new Date(); if (await saveFile(z, `My Flash Cards backup ${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}.flashcards`)) { MISC.lastBackup = Date.now(); saveMisc(); closeSheet(); if (view === "home") paintHome(); toast("Backup made. Keep it somewhere safe, like your email or cloud drive.", 4200); } } catch (e) { oops(e); }
}
const num = (x, d) => Number.isFinite(+x) ? +x : d || 0;
function cleanNote(r) {
  if (!r || !TYPES[r.type] || !r.f) return null; const f = { front: sanitize(String(r.f.front || "")), back: sanitize(String(r.f.back || "")), extra: sanitize(String(r.f.extra || "")) };
  if (r.type === "image") { if (!MID.test(r.f.img || "")) return null; f.img = r.f.img; f.hide = r.f.hide === "one" ? "one" : "all"; f.top = num(r.f.top); f.masks = (Array.isArray(r.f.masks) ? r.f.masks : []).slice(0, 300).map(m => ({ n: Math.max(1, Math.round(num(m.n, 1))), x: clamp(num(m.x), 0, 1), y: clamp(num(m.y), 0, 1), w: clamp(num(m.w), 0, 1), h: clamp(num(m.h), 0, 1), label: String(m.label || "").slice(0, 300) })); if (!f.masks.length) return null; }
  else if (r.type === "cloze" ? !ordsOf({ type: "cloze", f }).length : !f.front && !f.back) return null;
  return { type: r.type, f, tags: tagList((Array.isArray(r.tags) ? r.tags : []).join(" ")) };
}
async function openFile(file) {
  try {
    const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
    if (head[0] === 0x50 && head[1] === 0x4b) {
      openSheet("Opening…", `<p class="mute">Reading ${esc(file.name)}. Big decks take a moment.</p>`); await heavy(); let zip; try { zip = await JSZip.loadAsync(file); } catch (e) { throw bad("That file is damaged or didn't finish downloading."); }
      if (zip.file("deck.json")) { const o = JSON.parse(await zip.file("deck.json").async("string")); if (o.app !== "my-flash-cards") throw bad("That file isn't from My Flash Cards."); if (o.v > 1) throw bad("That file is from a newer version of the app. Refresh the app and try again."); return o.kind === "backup" ? restoreSheet(o, zip) : packSheet({ name: o.name, notes: o.notes, media: async id => { const m = (o.media || []).find(x => x.id === id), z = m && zip.file("media/" + id); return z ? new Blob([await z.async("uint8array")], { type: safeType(m.type) }) : null; } }); }
      return packSheet(await apkgRead(zip, file.name));
    }
    if (/^SQLi/.test(String.fromCharCode(...head))) throw bad("Export the deck from the other app as an .apkg file, then open that.");
    if (head[0] === 0x25 && head[1] === 0x50 || /\.(pdf|docx?|pptx?|xlsx?)$/i.test(file.name)) throw bad("That type of file won't open here. Copy the text and use Paste a list.");
    let t = await file.text(); if (t.includes("\ufffd")) t = new TextDecoder("windows-1252").decode(await file.arrayBuffer());
    if (/^#d=|#d=[01][\w-]+\s*$/.test(t.slice(0, 20000).trim())) return openSharedLink(t);
    t = t.replace(/^\ufeff/, "").replace(/^(#[a-z ]+:.*\r?\n)+/i, ""); if (/<[a-z][^>]*>/i.test(t)) t = t.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    if (!t.trim()) throw bad("That file is empty."); pasteSheet(t, file.name.replace(/\.[^.]+$/, "")); if (/\.csv$/i.test(file.name) && t.split("\n")[0].includes(",")) { $("#pstS").value = ","; paintPst(); }
  } catch (e) { closeSheet(); oops(e); }
}
const safeType = t => /^(image\/(png|jpeg|gif|webp|bmp|avif)|audio\/[\w.+-]+(;[\w=.,+-]+)?|video\/(webm|mp4|ogg))$/.test(t || "") ? t : "application/octet-stream";
function importSheet() {
  openSheet("Add a deck", `<div class="menu"><button type="button" data-act="imp-file">${ICO.down}<span>Open a file<small>A deck file or backup from this app, a spreadsheet (.csv, .txt) or a deck from another flashcard app (.apkg)</small></span></button><button type="button" data-act="paste-text">${ICO.paste}<span>Paste a list<small>From your notes, Excel, Word or Quizlet</small></span></button></div>
   <form data-form="link" style="display:grid;gap:8px"><label class="lab">Got a link from a classmate?<input class="field" id="lnk" placeholder="Paste it here" autocomplete="off" autocapitalize="off"></label><button class="btn">Open link</button></form>`);
}
ACT["imp-file"] = () => pickFile("", openFile);
document.addEventListener("submit", e => { if (e.target.dataset.form === "link") openSharedLink($("#lnk").value); });
async function openSharedLink(s) {
  try {
    const m = /#d=([01])([\w-]+)/.exec(s); if (!m) throw bad("That doesn't look like a flash card link. Copy the whole link and try again."); let o;
    try { const u = unb64u(m[2]); o = JSON.parse(new TextDecoder().decode(m[1] === "1" ? await unsquash(u) : u)); } catch (e) { throw bad("Part of that link is missing. Ask them to send the deck file."); }
    const T = Object.keys(TYPES), nm = cleanDeckName(String(o.n || "Shared cards").replace(/::/g, " ")) || "Shared cards";
    const notes = (o.c || []).slice(0, 5000).map(r => ({ type: T[r[0]], f: { front: r[1], back: r[2], extra: r[3] }, tags: String(r[4] || "").split(" "), deck: nm + (r[5] ? "::" + r[5] : "") }));
    packSheet({ name: nm, notes, media: async () => null, link: LIVE_URL + "#d=" + m[1] + m[2] });
  } catch (e) { oops(e); }
}
let PACK = null;
function packSheet(p) {
  p.clean = (p.notes || []).map(r => { const c = cleanNote(r); return c && Object.assign(c, { gid: r.gid ? String(r.gid).slice(0, 80) : "", mod: num(r.mod), deck: cleanDeckName(r.deck) || p.name, sched: r.sched }); }).filter(Boolean);
  if (!p.clean.length) { closeSheet(); return toast("There aren't any cards in there this app can use."); } PACK = p;
  const k = p.clean.reduce((a, n) => a + ordsOf(n).length, 0), tops = [...new Set(p.clean.map(n => n.deck.split("::")[0]))], one = tops.length === 1; p.top = one ? tops[0] : null; const sch = p.clean.some(n => n.sched);
  openSheet("Add this deck?", `<p class="due">${esc(one ? tops[0] : p.name)}</p><p class="mute">${plural(k, "card")}${one ? "" : " in " + plural(new Set(p.clean.map(n => n.deck)).size, "deck")}</p><div class="pv">${p.clean.slice(0, 4).map(n => `<div>${esc(snippet(n).slice(0, 110))}</div>`).join("")}${p.clean.length > 4 ? `<span class="fine">and ${(p.clean.length - 4).toLocaleString("en-NZ")} more</span>` : ""}</div>
   ${p.skipped ? `<p class="fine">${p.skipped}</p>` : ""}${one ? `<label class="lab">Save as<input class="field" id="pkN" maxlength="120" value="${esc(tops[0])}" autocomplete="off"></label>` : ""}${sch ? tog("pack", true, "Keep the progress that came with it", "Turn off to start every card as new") : ""}
   ${p.link && IS_IOS && !STANDALONE && !FRAMED ? `<p class="fine"><b>Using the home screen app?</b> It keeps its own cards. Copy the link, open the app, then go to Add, Open a file or link.</p><button type="button" class="btn" data-act="pk-copy">Copy the link</button>` : ""}
   <button type="button" class="btn main big" data-act="pk-add">Add deck</button>`);
}
ACT["pk-copy"] = async () => toast(await copyText(PACK.link) ? "Copied" : "Couldn't copy the link.");
ACT["pk-add"] = async () => {
  const p = PACK, nm = $("#pkN") ? cleanDeckName($("#pkN").value.replace(/::/g, " ")) || p.top : null, keep = $('[data-tog="pack"]') ? $('[data-tog="pack"]').checked : false;
  openSheet("Adding…", `<p class="mute" id="pkP">Getting started</p>`);
  try {
    const gids = new Map(), texts = new Map(); N.forEach(n => { gids.set(n.gid || n.id, n); texts.set(n.type + "|" + textOf(n.f.front) + "|" + textOf(n.f.back), n); });
    const ops = [], cache = new Map(), media = new Set(), todo = []; let added = 0, upd = 0, same = 0, first = null;
    for (const r of p.clean) {
      const name = nm && p.top ? nm + r.deck.slice(p.top.length) : r.deck, old = r.gid ? gids.get(r.gid) : texts.get(r.type + "|" + textOf(r.f.front) + "|" + textOf(r.f.back));
      if (old) { if (r.gid && r.mod > (old.srcMod || old.mod) && old.mod === old.imp && old.type === r.type) { old.f = r.f; old.tags = r.tags; putNote(old, ops); old.imp = old.mod; old.srcMod = r.mod; upd++; noteMedia(old).forEach(i => media.add(i)); } else same++; continue; }
      if (!cache.has(name)) cache.set(name, makeDeck(name, ops)); const n = blankNote(r.type, cache.get(name).id); n.f = r.f; n.tags = r.tags; if (r.gid) { n.gid = r.gid; gids.set(r.gid, n); } first = first || cache.get(name); n.srcMod = r.mod || 0; todo.push([n, r]); noteMedia(n).forEach(i => media.add(i));
    }
    let i = 0; for (const id of media) { if (++i % 20 === 0 && $("#pkP")) $("#pkP").textContent = `Pictures and sound: ${i} of ${media.size}`; if (await DB.get("media", id)) continue; const b = await p.media(id); if (b && !await write([["media", { id, blob: b, type: b.type, size: b.size, added: Date.now() }]])) throw bad("There isn't enough storage on this device for that deck."); }
    for (const [n, r] of todo) { putNote(n, ops); n.imp = n.mod; added += cardsOf(n.id).length; if (keep && r.sched) cardsOf(n.id).forEach(c => { const s = r.sched[c.ord]; if (s) Object.assign(c, s); }); if (ops.length > 3000) { if (!await write(ops.splice(0))) throw bad("There isn't enough storage on this device for that deck."); if ($("#pkP")) $("#pkP").textContent = `Cards: ${added.toLocaleString("en-NZ")}`; await new Promise(q => setTimeout(q)); } }
    if (!await write(ops)) throw bad("There isn't enough storage on this device for that deck.");
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
    closeSheet(); toast([added ? plural(added, "card") + " added" : "", upd ? plural(upd, "note") + " updated" : "", same ? same + " you already had" : ""].filter(Boolean).join(", "), 3600); PACK = null;
    const top = first && [...D.values()].find(d => d.name === first.name.split("::")[0]); go(top ? "deck-" + top.id : "home");
  } catch (e) { closeSheet(); await loadAll(); oops(e); paint(); }
};

/* ---------- restoring a backup ---------- */
let REST = null;
function restoreSheet(o, zip) {
  REST = { o, zip }; const when = new Date(num(o.made)).toLocaleDateString("en-NZ", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  openSheet("Open this backup?", `<p class="due">${plural((o.cards || []).length, "card")}</p><p class="mute">Saved ${when}</p>${C.size ? `<p>You already have ${plural(C.size, "card")} here. Combining keeps both, and where a card is in both it keeps whichever you studied last.</p><button type="button" class="btn main big" data-act="rest" data-k="merge">Combine them</button><button type="button" class="btn danger" data-act="rest" data-k="swap">Replace everything here</button>` : `<button type="button" class="btn main big" data-act="rest" data-k="swap">Open it</button>`}`);
}
ACT.rest = b => b.dataset.k === "swap" && C.size ? ask("Replace everything?", `The ${plural(C.size, "card")} on this device will be swapped for the ones in the backup.`, "Replace", () => restore("swap"), true) : restore(b.dataset.k);
async function restore(kind) {
  const { o, zip } = REST; openSheet("Opening your backup…", `<p class="mute">Keep this open.</p>`);
  try {
    const arr = k => Array.isArray(o[k]) ? o[k] : [], idOk = x => x && MID.test(x.id || ""), CK = Object.keys(Object.assign(newCard({ id: "", deck: "" }, 0), { rd: 0 }));
    const decks = arr("decks").filter(idOk).map(d => ({ id: d.id, name: cleanDeckName(d.name) || "My cards", col: num(d.col) % 7, opts: Object.assign({}, OPT_DEF, d.opts, { steps: okSteps(d.opts && d.opts.steps).join(" "), relearn: okSteps(d.opts && d.opts.relearn).join(" "), newPerDay: clamp(num(d.opts && d.opts.newPerDay, 10), 0, 999), revPerDay: clamp(num(d.opts && d.opts.revPerDay, 200), 0, 9999), retention: clamp(num(d.opts && d.opts.retention, 0.9), 0.75, 0.97), exam: isoToDay(d.opts && d.opts.exam) ? d.opts.exam : "" }), created: num(d.created), mod: num(d.mod), more: d.more }));
    const notes = arr("notes").filter(idOk).map(r => { const c = cleanNote(r); return c && Object.assign(c, { id: r.id, deck: String(r.deck), created: num(r.created), mod: num(r.mod) }, r.gid ? { gid: String(r.gid).slice(0, 80) } : {}, r.imp ? { imp: num(r.imp), srcMod: num(r.srcMod) } : {}); }).filter(Boolean);
    const cards = arr("cards").filter(idOk).map(r => { const c = {}; CK.forEach(k => c[k] = k === "id" || k === "note" || k === "deck" ? String(r[k]) : k === "susp" ? !!r[k] : num(r[k])); return c; });
    const ops = []; if (kind === "swap") { await DB.clear(); }
    const merge = kind === "merge", dMap = new Map();
    decks.forEach(d => { const same = merge && (D.get(d.id) || [...D.values()].find(x => x.name.toLowerCase() === d.name.toLowerCase())); if (same) dMap.set(d.id, same.id); else { dMap.set(d.id, d.id); ops.push(["decks", d]); } });
    const orphan = decks[0] && dMap.get(decks[0].id), nOk = new Set();
    notes.forEach(n => { n.deck = dMap.get(n.deck) || orphan; if (!n.deck) return; nOk.add(n.id); const h = merge && N.get(n.id); if (!h || n.mod > h.mod) ops.push(["notes", n]); });
    cards.forEach(c => { if (!nOk.has(c.note)) return; c.deck = dMap.get(c.deck) || orphan; const h = merge && C.get(c.id); if (!h || c.last > h.last) ops.push(["cards", c]); });
    arr("revlog").forEach(r => { if (Number.isFinite(r.id) && MID.test(r.card || "")) ops.push(["revlog", { id: r.id, card: r.card, deck: String(r.deck), r: num(r.r), ps: num(r.ps), st: num(r.st), ivl: num(r.ivl), ms: num(r.ms) }]); });
    const m = o.meta || {}, bd = m.daily || { days: {} }, days = {};
    Object.entries(bd.days || {}).forEach(([k, v]) => { if (/^\d+$/.test(k) && v) days[k] = { n: num(v.n), met: !!v.met, right: num(v.right), ...(v.frozen ? { frozen: true } : {}) }; }); if (merge) Object.entries(DAILY.days).forEach(([k, v]) => { if (!days[k] || v.n >= days[k].n) days[k] = v; });
    ops.push(["meta", { id: "daily", v: { days, best: Math.max(num(bd.best), merge ? DAILY.best : 0), paid: merge ? DAILY.paid : bd.paid } }]);
    const st = {}; Object.keys(SET_DEF).forEach(k => { const v = (m.settings || {})[k]; st[k] = typeof v === typeof SET_DEF[k] ? v : SET_DEF[k]; }); if (!merge) ops.push(["meta", { id: "settings", v: st }]);
    const bm = m.misc || {}, bests = {}; Object.entries(bm.bests || {}).forEach(([k, v]) => { if (Number.isFinite(v)) bests[k] = v; }); ops.push(["meta", { id: "misc", v: Object.assign({}, MISC, { bests: Object.assign(bests, merge ? MISC.bests : {}), level: clamp(Math.max(num(bm.level), merge ? MISC.level : 0), 0, 5), rounds: Math.max(num(bm.rounds), merge ? MISC.rounds : 0), lastBackup: num(o.made) }) }]);
    while (ops.length) if (!await write(ops.splice(0, 3000))) throw bad("There isn't enough storage on this device for that backup.");
    for (const x of arr("media")) { if (!MID.test(x.id || "")) continue; const z = zip.file("media/" + x.id); if (z && !await DB.get("media", x.id)) { const b = new Blob([await z.async("uint8array")], { type: safeType(x.type) }); await write([["media", { id: x.id, blob: b, type: b.type, size: b.size, added: Date.now() }]]); } }
    try { const a = JSON.parse(o.station || "null"), h = JSON.parse(localGet("station.cards.v1") || "null"); if (a && typeof a === "object" && (!merge || !h || num(a.e) > num(h.e))) localSet("station.cards.v1", JSON.stringify(a)); } catch (e) { }
    toast("Backup opened"); setTimeout(() => { history.replaceState(null, "", location.pathname + location.search); location.reload(); }, 700);
  } catch (e) { await loadAll(); closeSheet(); paint(); oops(e); }
}
