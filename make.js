/* My Flash Cards: making and editing cards, pasting lists */
"use strict";
let ED = null, edAdded = [], edLast = { type: "basic", deck: "", tags: [] };
const DRAFT = "flashcards.draft";
function editorDeck(id) { if (ED && !ED.id) ED.deck = id; edLast.deck = id; const d = draftGet(); if (d) { d.deck = id; localSet(DRAFT, JSON.stringify(d)); } }
function draftGet() { try { const d = JSON.parse(localGet(DRAFT) || "null"); return d && TYPES[d.type] ? d : null; } catch (e) { return null; } }
const edBlank = () => ({ id: null, type: edLast.type, deck: D.has(edLast.deck) ? edLast.deck : (deckList()[0] || {}).id || "", tags: edLast.tags.slice(), f: { front: "", back: "", extra: "" } });
const edEmpty = e => !["front", "back", "extra"].some(k => textOf(e.f[k]) || mediaIds(e.f[k]).length) && !e.f.img;

function paintEditor(id) {
  if (id) { const n = N.get(id); ED = JSON.parse(JSON.stringify({ id, type: n.type, deck: n.deck, tags: n.tags, f: n.f })); }
  else { const d = draftGet(); ED = d ? Object.assign(edBlank(), d, { id: null }) : edBlank(); if (!D.has(ED.deck)) ED.deck = edBlank().deck; edAdded = []; }
  drawEditor();
}
function drawEditor() {
  const e = ED, img = e.type === "image", cz = e.type === "cloze";
  const bar = `<div class="bar" role="toolbar" aria-label="Formatting">${cz ? `<button type="button" data-fmt="gap" style="background:var(--haem);color:var(--on-haem)">${ICO.gapI}Gap</button><button type="button" data-fmt="gap2">Same gap</button>` : ""}<button type="button" data-fmt="pic" aria-label="Add a picture">${ICO.pic}</button><button type="button" data-fmt="mic" aria-label="Record sound">${ICO.mic}</button><button type="button" data-fmt="bold" aria-label="Bold"><b>B</b></button><button type="button" data-fmt="italic" aria-label="Italic"><i style="font-family:Georgia,serif">I</i></button><button type="button" data-fmt="underline" aria-label="Underline"><u>U</u></button><button type="button" data-fmt="mark" aria-label="Highlight"><mark style="background:#ffe37a;color:#1d1a2e;padding:0 4px">ab</mark></button><button type="button" data-fmt="subscript" aria-label="Subscript"><span>x<sub>2</sub></span></button><button type="button" data-fmt="superscript" aria-label="Superscript"><span>x<sup>2</sup></span></button><button type="button" data-fmt="insertUnorderedList" aria-label="Bullet list">${ICO.quiz}</button></div>`;
  const fld = (k, t, ph, small) => `<div class="lab"><span id="l-${k}" style="font-weight:700">${t}</span><div class="ed ${small ? "small" : ""}" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="l-${k}" data-f="${k}" data-ph="${ph}">${e.f[k] || ""}</div></div>`;
  $("#view").innerHTML = viewHead(e.id ? "Edit card" : "Add cards", "", !!e.id) +
    `<section class="card">${e.id && img ? "" : `<div class="types" role="group" aria-label="Card type">${Object.entries(TYPES).filter(([k]) => !e.id || k !== "image").map(([k, t]) => `<button type="button" data-type="${k}" aria-pressed="${k === e.type}">${TYPE_ICO[k]}<span>${t.name}</span></button>`).join("")}</div>`}<p class="fine" style="margin-top:-4px">${TYPES[e.type].hint}</p>
    <div id="edDeck"></div>${bar}
    ${img ? `<div id="occBox"></div>` + fld("front", "Question <span class='fine'>(optional)</span>", "e.g. Name this structure", true) : fld("front", cz ? "Sentence" : "Front", cz ? "Type the whole sentence, then choose the words to hide and tap Gap" : "Question, term or picture")}
    <p class="fine" id="edDup" hidden></p>
    ${cz ? `<div class="pv" id="czPv"></div>` + fld("back", "Back note <span class='fine'>(optional)</span>", "Shows with the answer", true) : img ? "" : fld("back", e.type === "typed" ? "Answer to type" : "Back", e.type === "typed" ? "Keep it short. Use / between answers that are both right" : "The answer")}
    ${fld("extra", "Extra <span class='fine'>(optional)</span>", "A memory aid, source or explanation", true)}
    <label class="lab"><span style="font-weight:700">Tags <span class="fine">(optional)</span></span><input class="field" id="edTags" value="${esc(e.tags.join(" "))}" placeholder="e.g. week3 cardiac" autocapitalize="off" autocomplete="off" list="tagL"><datalist id="tagL">${allTags().slice(0, 80).map(t => `<option value="${esc(t[0])}">`).join("")}</datalist></label>
    <button type="button" class="btn main big" data-act="ed-save">${e.id ? "Save changes" : "Add card"}</button></section>
    ${e.id ? "" : `<section class="card ls" id="edDone" ${edAdded.length ? "" : "hidden"}></section><section class="card"><h2>Add lots at once</h2><div class="start"><button type="button" data-act="paste-text" style="--c:var(--rb-green)"><span class="ic">${ICO.paste}</span><span><b>Paste a list</b><small>From your notes, Excel, Word or Quizlet</small></span></button><button type="button" data-act="import" style="--c:var(--rb-violet)"><span class="ic">${ICO.down}</span><span><b>Open a file or link</b><small>A classmate's deck, a spreadsheet or a deck from another flashcard app</small></span></button></div></section>`}`;
  hydrate($("#view")); paintEdDeck(); if (img) drawOcc(); if (cz) paintCz(); paintAdded();
}
function paintEdDeck() { $("#edDeck").innerHTML = D.size ? `<div class="row"><select class="field grow" id="edDeckSel" aria-label="Deck">${deckOptions(ED.deck)}</select><button type="button" class="btn" data-act="new-deck" aria-label="New deck">${ICO.plus}Deck</button></div>` : `<label class="lab"><span style="font-weight:700">Deck</span><input class="field" id="edDeckNew" placeholder="Name your first deck, e.g. Cardiology" maxlength="60" autocomplete="off"></label>`; }
function paintAdded() { const b = $("#edDone"); if (!b) return; const l = edAdded.map(i => N.get(i)).filter(Boolean); b.hidden = !l.length; b.innerHTML = `<div style="padding:14px 16px 4px"><h2>Just added</h2></div>` + l.slice(-5).reverse().map(n => `<button type="button" class="li" data-act="edit" data-id="${n.id}"><span class="tx"><b>${esc(snippet(n))}</b><small>${plural(cardsOf(n.id).length, "card")}</small></span><span class="st">Edit</span></button>`).join(""); }
function edKey(k, v) { if (k === "deck" && ED) { if (view === "add" || view === "edit") pull(); ED.deck = v; saveDraft(); } else if (k === "hide") { ED.f.hide = v; saveDraft(); } }
function pull() { if (!ED || !$(".ed")) return; $$(".ed").forEach(x => ED.f[x.dataset.f] = sanitize(x.innerHTML)); if ($("#edTags")) ED.tags = tagList($("#edTags").value); if ($("#edDeckSel")) ED.deck = $("#edDeckSel").value; }
let draftT = null;
function saveDraft() { if (!ED || ED.id) return; clearTimeout(draftT); draftT = setTimeout(() => { if (ED && !ED.id && view === "add") { pull(); localSet(DRAFT, edEmpty(ED) ? null : JSON.stringify({ type: ED.type, deck: ED.deck, tags: ED.tags, f: ED.f })); } }, 300); }
function leaveEditor() { stopRec(true); clearTimeout(draftT); if (ED && !ED.id) { pull(); localSet(DRAFT, edEmpty(ED) ? null : JSON.stringify({ type: ED.type, deck: ED.deck, tags: ED.tags, f: ED.f })); edLast = { type: ED.type, deck: ED.deck, tags: ED.tags }; } ED = null; }
function paintCz() {
  const b = $("#czPv"); if (!b) return; const n = { type: "cloze", f: { front: sanitize($('.ed[data-f="front"]').innerHTML), back: "" }, tags: [] }, os = ordsOf(n);
  b.innerHTML = os.length ? `<span class="fine">${os.length === 1 ? "Makes 1 card:" : "Makes " + os.length + " cards:"}</span>` + os.slice(0, 6).map(o => `<div>${sides({ ord: o }, n).q}</div>`).join("") : `<span class="fine">No gaps yet. Choose some words above, then tap Gap.</span>`; hydrate(b);
}

/* ---- formatting ---- */
let lastEd = null, lastRange = null;
document.addEventListener("selectionchange", () => { const s = getSelection(); if (!s.rangeCount) return; const n = s.anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement), ed = el && el.closest(".ed"); if (ed) { lastEd = ed; lastRange = s.getRangeAt(0).cloneRange(); } });
function refocus() { if (!lastEd || !lastEd.isConnected) { lastEd = $(".ed"); lastRange = null; } if (!lastEd) return; lastEd.focus(); const s = getSelection(); s.removeAllRanges(); if (lastRange && lastEd.contains(lastRange.startContainer)) s.addRange(lastRange); else { const r = document.createRange(); r.selectNodeContents(lastEd); r.collapse(false); s.addRange(r); } }
function insertHTML(h) { refocus(); document.execCommand("insertHTML", false, h); hydrate(lastEd); edChanged(lastEd); }
document.addEventListener("pointerdown", e => { if (e.target.closest("[data-fmt]")) e.preventDefault(); });
document.addEventListener("mousedown", e => { if (e.target.closest("[data-fmt]")) e.preventDefault(); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fmt],[data-type]"); if (!b || !ED) return;
  if (b.dataset.type) { pull(); ED.type = b.dataset.type; saveDraft(); const y = scrollY; drawEditor(); scrollTo(0, y); return; }
  const k = b.dataset.fmt;
  if (k === "pic") return pickFile("image/*", f => addPicture(f));
  if (k === "mic") return rec ? stopRec() : startRec(b);
  if (k === "gap" || k === "gap2") return makeGap(k === "gap2");
  refocus();
  if (k === "mark") { const s = getSelection(), on = s.anchorNode && s.anchorNode.parentElement.closest("mark"); if (on) { on.replaceWith(...on.childNodes); } else if (!s.isCollapsed) { const d = document.createElement("div"); d.append(s.getRangeAt(0).cloneContents()); document.execCommand("insertHTML", false, "<mark>" + sanitize(d.innerHTML) + "</mark>&#8203;"); } else toast("Choose the words to highlight first."); }
  else { try { document.execCommand("styleWithCSS", false, false); } catch (x) { } document.execCommand(k, false, null); }
  edChanged(lastEd);
});
function makeGap(same) {
  const fr = $('.ed[data-f="front"]'); if (lastEd !== fr) { lastEd = fr; lastRange = null; } refocus();
  const ks = [...fr.innerHTML.matchAll(CLOZE)].map(m => +m[1]), mx = Math.max(0, ...ks), k = same ? Math.max(1, mx) : mx + 1, s = getSelection();
  if (s.isCollapsed) return toast("Choose the words to hide first, then tap " + (same ? "Same gap." : "Gap."));
  const d = document.createElement("div"); d.append(s.getRangeAt(0).cloneContents());
  let h = sanitize(d.innerHTML); const tl = /\s*$/.exec(h)[0], hd = /^\s*/.exec(h)[0]; h = h.trim();
  if (/\{\{|\}\}/.test(h)) return toast("That's already a gap. Delete the {{c1:: and }} around it to undo one.");
  document.execCommand("insertHTML", false, `${hd && " "}{{c${k}::${h}}}${tl && " "}`); edChanged(fr);
}
let dupT = null;
function edChanged(x) {
  saveDraft(); if (!x || x.dataset.f !== "front") return; if (ED.type === "cloze") paintCz();
  clearTimeout(dupT); dupT = setTimeout(() => { const p = $("#edDup"); if (!p || !ED) return; const t = norm(textOf(x.innerHTML)); const n = t.length > 2 && [...N.values()].find(m => m.id !== ED.id && m.type !== "image" && norm(textOf(m.f.front)) === t); p.hidden = !n; if (n) p.textContent = `You already have this one in ${leaf(D.get(n.deck))}.`; }, 400);
}
document.addEventListener("input", e => { if (e.target.closest && e.target.closest(".ed")) edChanged(e.target.closest(".ed")); else if (e.target.id === "edTags" || e.target.id === "mkL") { if (e.target.id === "mkL" && occSel) { occSel.label = e.target.value.slice(0, 200); } saveDraft(); } });
document.addEventListener("change", e => { if (e.target.id === "edDeckSel") { ED.deck = e.target.value; saveDraft(); } });
document.addEventListener("paste", e => {
  if (!ED || !e.clipboardData) return; const x = e.target.closest && e.target.closest(".ed");
  const f = [...e.clipboardData.files].find(q => /^image\//.test(q.type));
  if (f && (x || ED.type === "image")) { e.preventDefault(); return ED.type === "image" && !ED.f.img ? setOcc(f) : addPicture(f); }
  if (!x) return; e.preventDefault();
  const h = e.clipboardData.getData("text/html"), t = e.clipboardData.getData("text/plain");
  let out = h ? sanitize(h.replace(/<!--[\s\S]*?-->/g, "")).replace(/<img[^>]*>/g, "").replace(/<\/?(h[1-6]|blockquote|pre|code)\b[^>]*>/g, "") : esc(t).replace(/\r?\n/g, "<br>");
  const only = /^<(div|p)>([\s\S]*)<\/\1>$/.exec(out); if (only && !only[2].includes("<" + only[1])) out = only[2];
  document.execCommand("insertHTML", false, out); hydrate(x); edChanged(x);
});
function pickFile(accept, fn, many) { const i = document.createElement("input"); i.type = "file"; if (accept) i.accept = accept; i.multiple = !!many; i.style.display = "none"; document.body.append(i); i.onchange = () => { const f = [...i.files]; i.remove(); if (f.length) fn(many ? f : f[0]); }; i.click(); }
async function addPicture(file) {
  try { const id = await addMedia(await shrinkImage(file)); if (id) { if (lastEd && !lastEd.isConnected) lastEd = null; insertHTML(`<img data-m="${id}" alt="">`); } } catch (e) { toast("That picture wouldn't open. Try a JPG or PNG."); }
}
let rec = null;
async function startRec(b) {
  if (!navigator.mediaDevices || !window.MediaRecorder) return toast("Recording isn't available here." + (IN_PREVIEW ? " It works once the app is on GitHub." : ""));
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }), r = new MediaRecorder(st), ch = []; rec = r; r.target = lastEd && lastEd.isConnected ? lastEd : $(".ed");
    r.ondataavailable = e => e.data.size && ch.push(e.data);
    r.onstop = async () => { st.getTracks().forEach(t => t.stop()); const bb = $('[data-fmt="mic"]'); if (bb) { bb.classList.remove("rec"); bb.innerHTML = ICO.mic; } clearTimeout(r.lim); rec = null; if (r.drop || !ch.length || !ED) return; const id = await addMedia(new Blob(ch, { type: r.mimeType || "audio/webm" })); if (id && r.target.isConnected) { if (lastEd !== r.target) { lastEd = r.target; lastRange = null; } insertHTML(`<span class="snd" data-a="${id}"></span>&nbsp;`); toast("Recording added"); } };
    r.start(); r.lim = setTimeout(() => stopRec(), 120000); b.classList.add("rec"); b.innerHTML = ICO.mic + "Stop";
  } catch (e) { rec = null; toast(e && e.name === "NotAllowedError" ? "The microphone is blocked. Allow it in your browser settings" + (IN_PREVIEW ? ". It's always blocked in this preview." : ".") : "Couldn't start recording."); }
}
function stopRec(drop) { if (rec && rec.state !== "inactive") { rec.drop = !!drop; rec.stop(); } }

/* ---- label a picture ---- */
let occSel = null;
async function setOcc(file) { try { const id = await addMedia(await shrinkImage(file, 1600)); if (!id) return; ED.f.img = id; ED.f.masks = []; occSel = null; drawOcc(); saveDraft(); } catch (e) { toast("That picture wouldn't open. Try a JPG or PNG."); } }
async function drawOcc() {
  const b = $("#occBox"); if (!b) return; const f = ED.f; f.masks = f.masks || [];
  if (!f.img) { b.innerHTML = `<button type="button" class="btn big" data-act="occ-pick" style="min-height:130px">${ICO.pic}Choose a picture</button><p class="fine" style="margin-top:6px">A diagram or photo you're allowed to use. No patient photos.</p>`; return; }
  if (!f.masks.includes(occSel)) occSel = null;
  b.innerHTML = `<p class="fine" style="margin-bottom:6px">Drag on the picture to cover a label. Tap a cover to move it, resize it or type what's under it.</p><div class="occ-ed" id="occ"><img data-m="${f.img}" alt="Your picture"></div>
   <div class="row" style="margin-top:8px"><input class="field grow" id="mkL" maxlength="200" placeholder="${occSel ? "What's under this cover? (optional)" : "Tap a cover to name it"}" ${occSel ? "" : "disabled"} value="${occSel ? esc(occSel.label || "") : ""}" aria-label="What's under this cover" autocomplete="off"><button type="button" class="btn danger" data-act="occ-del" ${occSel ? "" : "disabled"} aria-label="Remove this cover">${ICO.bin}</button></div>
   <fieldset style="margin-top:12px"><legend>When asking about one label</legend>${seg("ed.hide", f.hide || "all", [["all", "Cover them all"], ["one", "Cover just that one"]])}</fieldset><button type="button" class="link" data-act="occ-pick">Use a different picture</button>`;
  await hydrate(b); paintMasks();
}
function paintMasks() {
  const o = $("#occ"); if (!o) return; $$(".mk", o).forEach(x => x.remove());
  ED.f.masks.forEach((m, i) => { const d = document.createElement("div"); d.className = "mk" + (m === occSel ? " sel" : ""); d.dataset.n = m.n; d.style.cssText = `left:${m.x * 100}%;top:${m.y * 100}%;width:${m.w * 100}%;height:${m.h * 100}%`; d.innerHTML = (i + 1) + (m === occSel ? "<u></u>" : ""); o.append(d); });
}
let drag = null;
document.addEventListener("pointerdown", e => {
  const o = e.target.closest("#occ"); if (!o || e.button) return; e.preventDefault();
  const r = o.getBoundingClientRect(), p = { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) }, k = e.target.closest(".mk"), m = k && ED.f.masks.find(q => q.n === +k.dataset.n);
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if (m) drag = { kind: e.target.tagName === "U" ? "size" : "move", m, p, at: Object.assign({}, m), r, was: occSel === m };
  else { const n = { n: Math.max(0, ED.f.top || 0, ...ED.f.masks.map(q => q.n)) + 1, x: p.x, y: p.y, w: 0, h: 0, label: "" }; drag = { kind: "new", m: n, p, r }; }
  try { o.setPointerCapture(e.pointerId); } catch (x) { }
});
document.addEventListener("pointermove", e => {
  if (!drag) return; const { r, m, p, at, kind } = drag, x = clamp((e.clientX - r.left) / r.width, 0, 1), y = clamp((e.clientY - r.top) / r.height, 0, 1);
  if (Math.hypot((x - p.x) * r.width, (y - p.y) * r.height) > 5) drag.moved = true; if (!drag.moved) return;
  if (kind === "new") { m.x = Math.min(x, p.x); m.y = Math.min(y, p.y); m.w = Math.abs(x - p.x); m.h = Math.abs(y - p.y); if (!ED.f.masks.includes(m)) ED.f.masks.push(m); occSel = m; }
  else if (kind === "move") { m.x = clamp(at.x + x - p.x, 0, 1 - m.w); m.y = clamp(at.y + y - p.y, 0, 1 - m.h); occSel = m; }
  else { m.w = clamp(at.w + x - p.x, 0.02, 1 - m.x); m.h = clamp(at.h + y - p.y, 0.02, 1 - m.y); }
  paintMasks();
});
const endDrag = () => { if (!drag) return; const { m, kind, moved } = drag; drag = null; if (kind === "new" && (!moved || m.w < 0.015 || m.h < 0.012)) { ED.f.masks = ED.f.masks.filter(q => q !== m); occSel = null; } else { occSel = m; ED.f.top = Math.max(ED.f.top || 0, m.n); } drawOcc(); saveDraft(); };
document.addEventListener("pointerup", endDrag); document.addEventListener("pointercancel", endDrag);
Object.assign(ACT, {
  "occ-pick": () => pickFile("image/*", f => ED.f.img && ED.f.masks.length ? ask("Swap the picture?", "The covers you've drawn will be removed.", "Swap it", () => setOcc(f)) : setOcc(f)),
  "occ-del": () => { ED.f.masks = ED.f.masks.filter(m => m !== occSel); occSel = null; drawOcc(); saveDraft(); },
  "ed-save": saveEditor
});
async function saveEditor() {
  pull(); const e = ED, f = e.f, has = k => textOf(f[k]) || mediaIds(f[k]).length;
  if (e.type === "image") { if (!f.img) return toast("Choose a picture first."); if (!f.masks.length) return toast("Cover at least one label by dragging on the picture."); }
  else if (!has("front")) return toast(e.type === "cloze" ? "Type the sentence first." : "The front is empty.");
  else if (e.type === "cloze") { if (!ordsOf(e).length) return toast("Choose the words to hide, then tap Gap."); }
  else if (!has("back")) return toast(e.type === "typed" ? "Add the answer." : "The back is empty.");
  const ops = []; if (!D.has(e.deck)) e.deck = makeDeck($("#edDeckNew") ? $("#edDeckNew").value.replace(/::/g, " ") : "", ops).id;
  const keep = e.type === "image" ? { front: f.front, extra: f.extra, back: "", img: f.img, masks: f.masks, hide: f.hide || "all", top: f.top } : { front: f.front, back: f.back, extra: f.extra };
  const n = e.id ? N.get(e.id) : blankNote(e.type, e.deck), before = n ? cardsOf(n.id).length : 0;
  n.type = e.type; n.deck = e.deck; n.tags = e.tags; n.f = keep; putNote(n, ops);
  if (!await write(ops)) return;
  if (e.id) { ED = null; toast("Saved"); return goBack(); }
  localSet(DRAFT, null); edLast = { type: e.type, deck: e.deck, tags: e.tags }; edAdded.push(n.id); const k = cardsOf(n.id).length; earnMaking(k); postSummary(); if (N.size >= 100 && ST) ST.unlock("badge_all");
  if (C.size === k && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  occSel = null; ED = edBlank(); drawEditor(); toast(k === 1 ? "Card added" : k + " cards added"); window.scrollTo(0, 0); const fr = $('.ed[data-f="front"]'); if (fr && e.type !== "image") { fr.focus({ preventScroll: true }); lastEd = fr; lastRange = null; }
}

/* ---- paste a list ---- */
function parseTable(text, sep) {     // spreadsheet rules: "quoted, fields" and doubled quotes
  const rows = []; let row = [], cur = "", q = false; text = text.replace(/^\ufeff/, "");
  for (let i = 0; i < text.length; i++) { const ch = text[i]; if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; } else if (ch === '"' && !cur.trim()) { q = true; cur = ""; } else if (text.startsWith(sep, i)) { row.push(cur); cur = ""; i += sep.length - 1; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); } return rows.map(r => r.map(c => c.trim())).filter(r => r.some(Boolean));
}
const SEPS = [["\t", "Tab"], [" | ", "|"], [";", "Semicolon ;"], [" – ", "Dash –"], [" - ", "Dash -"], [" = ", "Equals ="], [": ", "Colon :"], [",", "Comma ,"]];
function guessSep(text) { const ls = text.split(/\r?\n/).filter(l => l.trim()).slice(0, 60); let best = ",", bs = 0; SEPS.forEach(([s], i) => { const hit = ls.filter(l => l.includes(s)).length / (ls.length || 1) - i * 0.02; if (hit > bs + 1e-9) { bs = hit; best = s; } }); return best; }
function rowsToNotes(rows, type) { return rows.map(r => { const cz = /\{\{c\d+::/.test(r[0] || ""); if (!r[0] || (!cz && !r[1])) return null; const h = t => esc(t || "").replace(/\n/g, "<br>"); return { type: cz ? "cloze" : type, f: { front: h(r[0]), back: h(r[1]), extra: h(r[2]) }, tags: tagList(r[3]) }; }).filter(Boolean); }
let pst = null;
function pasteSheet(text, name) {
  pst = { text: text || "", sep: text ? guessSep(text) : "\t", type: "basic", auto: !text };
  openSheet("Paste a list", `<p class="mute">One card per line: the front, then the back. Copying two columns from Excel or Word works, and so does Quizlet's export. A third column becomes the extra note and a fourth the tags.</p>
   <textarea class="field" id="pstT" placeholder="Tachycardia – a fast heart rate&#10;Bradycardia – a slow heart rate" aria-label="Your list">${esc(text || "")}</textarea>
   <div class="two"><label class="lab">Between front and back<select class="field" id="pstS">${SEPS.map(([v, t]) => `<option value="${esc(v)}">${t}</option>`).join("")}</select></label><label class="lab">Card type<select class="field" id="pstK">${["basic", "reversed", "typed"].map(k => `<option value="${k}">${TYPES[k].name}</option>`).join("")}</select></label></div>
   ${deckPick("pst", name)}<div class="pv" id="pstP"></div><button type="button" class="btn main big" data-act="paste-save">Add cards</button>`);
  $("#pstS").value = pst.sep; paintPst(); $("#pstT").focus();
}
const deckPick = (id, name) => `<div class="two"><label class="lab">Deck<select class="field" id="${id}D"><option value="">New deck</option>${deckOptions(name ? null : edLast.deck)}</select></label><label class="lab">New deck's name<input class="field" id="${id}N" value="${esc(name || "")}" maxlength="80" placeholder="e.g. Week 3" autocomplete="off"></label></div>`;
const pickedDeck = (id, ops) => D.has($(`#${id}D`).value) ? D.get($(`#${id}D`).value) : makeDeck($(`#${id}N`).value, ops);
const pstNotes = () => rowsToNotes(parseTable($("#pstT").value, $("#pstS").value), $("#pstK").value);
function paintPst() { const l = pstNotes(), raw = $("#pstT").value.split(/\r?\n/).filter(x => x.trim()).length; $("#pstP").innerHTML = l.length ? `<b>${plural(l.length, "card")} found${raw > l.length && !$("#pstT").value.includes('"') ? `, ${raw - l.length} ${raw - l.length === 1 ? "line" : "lines"} without a back skipped` : ""}</b>` + l.slice(0, 3).map(n => `<div><b>${n.f.front}</b> → ${n.f.back || "<span class='fine'>gap card</span>"}</div>`).join("") : `<span class="fine">${raw ? "Can't find a front and back on each line yet. Try a different separator." : "Your cards will show here."}</span>`; }
document.addEventListener("input", e => { if (e.target.id === "pstT") { if (pst.auto) { $("#pstS").value = guessSep(e.target.value); } paintPst(); } });
document.addEventListener("change", e => { if (e.target.id === "pstS" || e.target.id === "pstK") { pst.auto = false; paintPst(); } if (/^(pst|imp)D$/.test(e.target.id)) { const n = $("#" + e.target.id.slice(0, 3) + "N"); n.disabled = !!e.target.value; } });
ACT["paste-save"] = async () => {
  const l = pstNotes(); if (!l.length) return toast("There aren't any cards to add yet.");
  const ops = [], d = pickedDeck("pst", ops); let k = 0;
  l.forEach(x => { const n = blankNote(x.type, d.id); n.f = x.f; n.tags = x.tags; putNote(n, ops); k += cardsOf(n.id).length; });
  if (!await write(ops)) return; earnMaking(k); edLast.deck = d.id; closeSheet(); toast(plural(k, "card") + " added to " + leaf(d)); go("deck-" + d.id);
};
