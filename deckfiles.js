/* My Flash Cards: reading and writing .apkg decks, the file other flashcard apps use (both the old format and the current one) */
"use strict";
let sqlP = null;
const sql = () => sqlP || (sqlP = initSqlJs({ wasmBinary: Uint8Array.from(atob(SQL_WASM_B64), c => c.charCodeAt(0)) }).catch(e => { sqlP = null; throw e; }));
/* a few fields out of a protobuf message, which is how newer files store templates and the media list */
function pb(u) {
  const o = {}; let i = 0; const vi = () => { let r = 0, m = 1, b; do { b = u[i++]; r += (b & 127) * m; m *= 128; } while (b & 128 && i < u.length); return r; };
  while (i < u.length) { const t = vi(), f = Math.floor(t / 8), w = t & 7; let v; if (w === 0) v = vi(); else if (w === 2) { const n = vi(); v = u.subarray(i, i + n); i += n; } else if (w === 5) { v = null; i += 4; } else if (w === 1) { v = null; i += 8; } else break; (o[f] = o[f] || []).push(v); } return o;
}
const utf = u => u ? new TextDecoder().decode(u) : "";
const isZ = u => u[0] === 0x28 && u[1] === 0xb5 && u[2] === 0x2f && u[3] === 0xfd;
const unz = u => isZ(u) ? fzstd.decompress(u) : u;
function rowsOf(db, q) { const st = db.prepare(q), out = []; while (st.step()) out.push(st.getAsObject()); st.free(); return out; }
function cardTemplate(t, F) {
  for (let k = 0; k < 8; k++) { const n = t.replace(/\{\{([#^])([^}]+)\}\}((?:(?!\{\{[#^])[\s\S])*?)\{\{\/\2\}\}/g, (m, s, f, b) => { const on = !!textOf(F[f.trim()]) || /<img|\[sound/.test(F[f.trim()] || ""); return (s === "#") === on ? b : ""; }); if (n === t) break; t = n; }
  return t.replace(/\{\{([^}]+)\}\}/g, (m, x) => { const p = x.split(":"), f = p.pop().trim(); return p.some(y => y.trim() === "type") || f === "FrontSide" ? "" : F[f] != null ? F[f] : ""; });
}
async function apkgRead(zip, name) {
  const f = zip.file("collection.anki21b") || zip.file("collection.anki21") || zip.file("collection.anki2"); if (!f) throw bad("That file isn't a flash card deck.");
  const S = await sql(), db = new S.Database(unz(await f.async("uint8array")));
  try {
    const tables = new Set(rowsOf(db, "select name from sqlite_master where type='table'").map(r => r.name)), models = new Map(), decks = new Map(), col = rowsOf(db, "select * from col limit 1")[0];
    if (tables.has("notetypes")) {
      // These files sort names with their own "unicase" rule, which plain SQLite doesn't have, so drop it from this copy before reading
      db.run("PRAGMA writable_schema=1"); db.run("update sqlite_master set sql=replace(replace(sql,'COLLATE unicase',''),'collate unicase','') where sql like '%unicase%'"); db.run("PRAGMA writable_schema=RESET");
      rowsOf(db, "select id,name,config from notetypes").forEach(r => models.set(String(r.id), { cloze: (pb(r.config)[1] || [0])[0] === 1, flds: [], tm: [] }));
      rowsOf(db, "select ntid,ord,name from fields").forEach(r => { const m = models.get(String(r.ntid)); if (m) m.flds[r.ord] = r.name; });
      rowsOf(db, "select ntid,ord,config from templates").forEach(r => { const m = models.get(String(r.ntid)), c = pb(r.config); if (m) m.tm[r.ord] = { q: utf((c[1] || [])[0]), a: utf((c[2] || [])[0]) }; });
      rowsOf(db, "select id,name from decks").forEach(r => decks.set(String(r.id), String(r.name).replace(/\x1f/g, "::")));
    } else {
      Object.entries(JSON.parse(col.models)).forEach(([id, m]) => models.set(id, { cloze: m.type === 1, flds: m.flds.slice().sort((a, b) => a.ord - b.ord).map(x => x.name), tm: m.tmpls.slice().sort((a, b) => a.ord - b.ord).map(t => ({ q: t.qfmt, a: t.afmt })) }));
      Object.entries(JSON.parse(col.decks)).forEach(([id, d]) => decks.set(id, d.name));
    }
    /* media list */
    const files = new Map(), mf = zip.file("media"); if (mf) { const u = await mf.async("uint8array"); if (isZ(u)) (pb(unz(u))[1] || []).forEach((e, i) => files.set(utf(pb(e)[1][0]).normalize("NFC"), String(i))); else try { Object.entries(JSON.parse(utf(u) || "{}")).forEach(([k, v]) => files.set(String(v).normalize("NFC"), k)); } catch (e) { } }
    const ids = new Map(), byId = new Map(), idFor = nm => { let k = nm; try { k = decodeURIComponent(nm); } catch (e) { } k = k.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').normalize("NFC"); if (!files.has(k)) k = nm.normalize("NFC"); if (!files.has(k)) return null; if (!ids.has(k)) { const i = uid(); ids.set(k, i); byId.set(i, k); } return ids.get(k); };
    const conv = h => String(h || "").replace(/<img\b[^>]*?\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/gi, (m, a, b, c) => { const i = idFor(a || b || c || ""); return i ? `<img data-m="${i}">` : ""; }).replace(/\[sound:([^\]]+)\]/g, (m, s) => { const i = idFor(s); return i ? `<span data-a="${i}"></span>` : ""; }).replace(/\[anki:[^\]]*\]/g, "");
    const day0 = dayNum(num(col.crt) * 1000 + 36e5), t = dayNum(), sched = c => {
      const o = {}; if (c.queue === -1) o.susp = true; if (c.flags & 7) o.flag = 1; if (c.type !== 2 && c.type !== 3) return o;
      let x = {}; try { x = JSON.parse(c.data || "{}"); } catch (e) { } const iv = Math.max(1, c.ivl), due = c.type === 2 ? day0 + (c.odid ? c.odue : c.due) : t;
      return Object.assign(o, { st: 2, dd: due, ivl: iv, s: num(x.s) || iv, d: clamp(num(x.d) || 5 + (2500 - (c.factor || 2500)) / 220, 1, 10), reps: c.reps, lapses: c.lapses, last: dayStart(Math.min(t - 1, due - iv)) + 8 * 36e5 });
    };
    const cs = new Map(); rowsOf(db, "select nid,did,ord,type,queue,due,ivl,factor,reps,lapses,odue,odid,flags,data from cards order by due").forEach(c => { const k = String(c.nid); cs.has(k) ? cs.get(k).push(c) : cs.set(k, [c]); });
    const notes = [], any = { v: false }; let odd = 0;
    const push = (gid, n, mod, type, f2, tags, list, map) => { const s = {}; list.forEach(c => { s[map(c)] = sched(c); if (c.type === 2 || c.type === 3) any.v = true; }); notes.push({ gid, mod, type, f: f2, tags, deck: decks.get(String(list[0].odid || list[0].did)) || name, sched: s }); };
    rowsOf(db, "select id,guid,mid,mod,tags,flds from notes order by id").forEach(n => {
      const m = models.get(String(n.mid)), list = cs.get(String(n.id)); if (!m || !list) return; const v = String(n.flds).split("\x1f"), F = { Tags: n.tags, Deck: "", Subdeck: "", Card: "", Type: "", CardFlag: "" }, gid = "a" + n.guid, mod = n.mod * 1000, tags = String(n.tags).trim().split(/\s+/).filter(x => x && !/^(leech|marked)$/i.test(x)); m.flds.forEach((k, i) => F[k] = v[i] || "");
      if (m.cloze) {
        if (/image-occlusion:/.test(v[0])) {
          const masks = [...v[0].matchAll(/\{\{c(\d+)::image-occlusion:(\w+)((?::[a-z]+=[^:}]*)+)(?:::[^}]*)?\}\}/g)].map(x => { const p = {}; x[3].split(":").forEach(z => { const [k, w] = z.split("="); p[k] = w; }); let b = { x: +p.left, y: +p.top, w: +p.width, h: +p.height }; if (x[2] === "ellipse") b = { x: +p.left, y: +p.top, w: 2 * p.rx, h: 2 * p.ry }; if (x[2] === "polygon") { const q = p.points.trim().split(/\s+/).map(s => s.split(",").map(Number)), X = q.map(s => s[0]), Y = q.map(s => s[1]); b = { x: Math.min(...X), y: Math.min(...Y), w: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y) }; } return Object.assign(b, { n: +x[1], label: "" }); }).filter(b => b.n > 0 && b.w > 0);
          const im = /data-m="(\w+)"/.exec(conv(v[1])); if (!im || !masks.length) { odd++; return; } return push(gid, n, mod, "image", { front: conv(v[2]), back: "", extra: conv([v[3], v[4]].filter(Boolean).join("<br>")), img: im[1], masks, hide: /oi=1/.test(v[0]) ? "all" : "one", top: Math.max(...masks.map(b => b.n)) }, tags, list, c => c.ord + 1);
        }
        const x = /\{\{(?:[^}]*:)?cloze:([^}]+)\}\}/.exec((m.tm[0] || {}).q || ""), k = x ? x[1].trim() : m.flds[0]; return push(gid, n, mod, "cloze", { front: conv(F[k]), back: "", extra: conv(m.flds.filter(q => q !== k && F[q]).map(q => F[q]).join("<br>")) }, tags, list, c => c.ord + 1);
      }
      const bare = z => { const x = /^\s*(?:<div[^>]*>)?\s*\{\{([^}:#^/]+)\}\}\s*(?:<\/div>)?\s*$/.exec(z || ""); return x && x[1].trim(); };
      if (m.tm.length === 2 && list.length === 2) { const a = bare(m.tm[0].q), b = bare(m.tm[1].q), simple = m.flds.filter(q => F[q]).length === 2; if (a && b && a !== b && simple && m.tm[0].a.includes(b) && m.tm[1].a.includes(a)) return push(gid, n, mod, "reversed", { front: conv(F[a]), back: conv(F[b]), extra: "" }, tags, list, c => c.ord); }
      list.forEach(c => { const T = m.tm[c.ord]; if (!T) { odd++; return; } const a = T.a.replace(/^[\s\S]*<hr[^>]*id=["']?answer["']?[^>]*>/i, ""); push(list.length > 1 ? gid + "." + c.ord : gid, n, mod, /\{\{type:/.test(T.q) ? "typed" : "basic", { front: conv(cardTemplate(T.q, F)), back: conv(cardTemplate(a.replace(/\{\{type:/g, "{{"), F)), extra: "" }, tags, [c], () => 0); });
    });
    if (!any.v) notes.forEach(n => { if (!Object.values(n.sched).some(s => s.susp || s.flag)) delete n.sched; });
    if (notes.length === 1 && /update.*(latest|newer)|please update/i.test(notes[0].f.front)) throw bad("This file only opens in newer versions of the app it came from. Export it again there, with support for older versions ticked.");
    const mime = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp", avif: "image/avif", svg: "image/svg+xml", mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", oga: "audio/ogg", opus: "audio/ogg", m4a: "audio/mp4", mp4: "video/mp4", webm: "video/webm", flac: "audio/flac", aac: "audio/aac" };
    return {
      name: name.replace(/\.[^.]+$/, ""), notes, skipped: odd ? plural(odd, "card") + " couldn't be converted." : "", media: async id => {
        const nm = byId.get(id), z = nm && zip.file(files.get(nm)); if (!z) return null; const u = unz(await z.async("uint8array")), ty = mime[(/\.(\w+)$/.exec(nm) || [])[1] ? /\.(\w+)$/.exec(nm)[1].toLowerCase() : ""] || "application/octet-stream";
        if (ty === "image/svg+xml") { try { return await shrinkImage(new File([u], nm, { type: ty })); } catch (e) { return null; } } return new Blob([u], { type: ty });
      }
    };
  } finally { db.close(); }
}

/* ---------- writing: the older format, which every version can open ---------- */
async function apkgWrite(d) {
  const S = await sql(), db = new S.Database(), zip = new JSZip(), now = Math.floor(Date.now() / 1000), media = {}; let mi = 0, id = Date.now() - 4e6;
  const ext = t => ({ "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif", "audio/mpeg": "mp3", "audio/mp4": "m4a", "audio/webm": "webm", "audio/ogg": "ogg", "audio/wav": "wav" }[(t || "").split(";")[0]] || ((t || "").startsWith("audio") ? "webm" : "png")), done = new Map();
  const put = (blob, nm) => { const k = String(mi++); media[k] = nm; zip.file(k, blob, { compression: "STORE" }); return nm; };
  const med = async i => { if (done.has(i)) return done.get(i); const m = await DB.get("media", i), nm = m && m.blob ? put(m.blob, "mfc-" + i + "." + ext(m.type)) : ""; done.set(i, nm); return nm; };
  const conv = async h => { h = String(h || ""); for (const i of new Set(mediaIds(h))) { const nm = await med(i); h = h.replace(new RegExp(`<img[^>]*data-m="${i}"[^>]*>`, "g"), nm ? `<img src="${nm}">` : "").replace(new RegExp(`<span class="snd" data-a="${i}"></span>`, "g"), nm ? `[sound:${nm}]` : ""); } return h; };
  const css = ".card{font-family:arial;font-size:20px;text-align:center;color:black;background:white}.cloze{font-weight:bold;color:blue}.extra{font-size:16px;color:#666;margin-top:14px}", ex = '{{#Extra}}<div class="extra">{{Extra}}</div>{{/Extra}}', hr = "{{FrontSide}}<hr id=answer>";
  const M = { basic: [1650000000101, "My Flash Cards: Basic", 0, [["Card 1", "{{Front}}", hr + "{{Back}}" + ex]]], reversed: [1650000000102, "My Flash Cards: Both ways", 0, [["Card 1", "{{Front}}", hr + "{{Back}}" + ex], ["Card 2", "{{Back}}", hr + "{{Front}}" + ex]]], typed: [1650000000103, "My Flash Cards: Type the answer", 0, [["Card 1", "{{Front}}<br>{{type:Back}}", "{{Front}}<hr id=answer>{{type:Back}}" + ex]]], cloze: [1650000000104, "My Flash Cards: Cloze", 1, [["Cloze", "{{cloze:Front}}", "{{cloze:Front}}<br>{{Back}}" + ex]]] };
  const models = {}; Object.values(M).forEach(([mid, name, type, tm]) => models[mid] = { id: mid, name, type, mod: now, usn: -1, sortf: 0, did: 1, tmpls: tm.map(([n, q, a], i) => ({ name: n, ord: i, qfmt: q, afmt: a, did: null, bqfmt: "", bafmt: "" })), flds: ["Front", "Back", "Extra"].map((n, i) => ({ name: n, ord: i, sticky: false, rtl: false, font: "Arial", size: 20, media: [] })), css, latexPre: "\\documentclass[12pt]{article}\n\\begin{document}\n", latexPost: "\\end{document}", latexsvg: false, req: tm.map((x, i) => [i, "any", [0, 1]]), tags: [], vers: [] });
  const decks = {}, did = new Map(), mk = (i, name) => ({ id: i, name, mod: now, usn: -1, lrnToday: [0, 0], revToday: [0, 0], newToday: [0, 0], timeToday: [0, 0], collapsed: false, browserCollapsed: false, desc: "", dyn: 0, conf: 1, extendNew: 0, extendRev: 0 }); decks[1] = mk(1, "Default");
  under(d).forEach((x, i) => { const k = 1700000000000 + parseInt(x.id.slice(-7), 36) % 1e11 + i; did.set(x.id, k); decks[k] = mk(k, x.name.slice(d.name.length - leaf(d).length)); });
  const dconf = { 1: { id: 1, name: "Default", mod: 0, usn: 0, maxTaken: 60, autoplay: true, timer: 0, replayq: true, new: { bury: true, delays: [1, 10], initialFactor: 2500, ints: [1, 4, 7], order: 1, perDay: 20 }, rev: { bury: true, ease4: 1.3, fuzz: 0.05, ivlFct: 1, maxIvl: 36500, perDay: 200, hardFactor: 1.2 }, lapse: { delays: [10], leechAction: 0, leechFails: 8, minInt: 1, mult: 0 }, dyn: false } };
  const conf = { activeDecks: [1], curDeck: 1, newSpread: 0, collapseTime: 1200, timeLim: 0, estTimes: true, dueCounts: true, curModel: M.basic[0], nextPos: 1, sortType: "noteFld", sortBackwards: false, addToCur: true };
  db.run(`create table col(id integer primary key,crt integer not null,mod integer not null,scm integer not null,ver integer not null,dty integer not null,usn integer not null,ls integer not null,conf text not null,models text not null,decks text not null,dconf text not null,tags text not null);
  create table notes(id integer primary key,guid text not null,mid integer not null,mod integer not null,usn integer not null,tags text not null,flds text not null,sfld integer not null,csum integer not null,flags integer not null,data text not null);
  create table cards(id integer primary key,nid integer not null,did integer not null,ord integer not null,mod integer not null,usn integer not null,type integer not null,queue integer not null,due integer not null,ivl integer not null,factor integer not null,reps integer not null,lapses integer not null,left integer not null,odue integer not null,odid integer not null,flags integer not null,data text not null);
  create table revlog(id integer primary key,cid integer not null,usn integer not null,ease integer not null,ivl integer not null,lastIvl integer not null,factor integer not null,time integer not null,type integer not null);create table graves(usn integer not null,oid integer not null,type integer not null);
  create index ix_notes_usn on notes(usn);create index ix_cards_usn on cards(usn);create index ix_revlog_usn on revlog(usn);create index ix_cards_nid on cards(nid);create index ix_cards_sched on cards(did,queue,due);create index ix_revlog_cid on revlog(cid);create index ix_notes_csum on notes(csum);`);
  db.run("insert into col values(1,?,?,?,11,0,0,0,?,?,?,?,'{}')", [Math.floor(dayStart(dayNum()) / 1000), now * 1000, now * 1000, JSON.stringify(conf), JSON.stringify(models), JSON.stringify(decks), JSON.stringify(dconf)]);
  const csum = async t => { const h = new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(t))); return (h[0] * 2 ** 24) + (h[1] << 16) + (h[2] << 8) + h[3]; };
  let pos = 1;
  const add = async (guid, type, f, tags, deck, ords) => { const nid = ++id, fl = [await conv(f[0]), await conv(f[1]), await conv(f[2])], s = textOf(fl[0]); db.run("insert into notes values(?,?,?,?,-1,?,?,?,?,0,'')", [nid, guid, M[type][0], now, tags.length ? " " + tags.join(" ") + " " : "", fl.join("\x1f"), s, await csum(s)]); for (const o of ords) db.run("insert into cards values(?,?,?,?,?,-1,0,0,?,0,0,0,0,0,0,0,0,'')", [++id, nid, deck, o, now, pos]); pos++; };
  for (const n of deckNotes(d)) {
    const g = (n.gid || n.id).replace(/^a(?=.{8,})/, ""), k = did.get(n.deck);
    if (n.type !== "image") { await add(g, n.type, [n.f.front, n.f.back, n.f.extra], n.tags, k, n.type === "cloze" ? ordsOf(n).map(o => o - 1) : ordsOf(n)); continue; }
    const m = await DB.get("media", n.f.img); if (!m) continue; const im = await createImageBitmap(m.blob);      // each cover becomes a before-and-after pair of pictures
    for (const o of ordsOf(n)) { const pic = async on => { const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0); n.f.masks.forEach(b => { const me = b.n === o, r = [b.x * c.width, b.y * c.height, b.w * c.width, b.h * c.height]; if (me && on) { x.strokeStyle = "#1f9d5b"; x.lineWidth = Math.max(3, c.width / 200); x.strokeRect(...r); } else if (me || (n.f.hide !== "one" && !on)) { x.fillStyle = me ? "#1b5bb5" : "#f5a623"; x.fillRect(...r); } }); return put(await new Promise(q => c.toBlob(q, "image/jpeg", 0.85)), `mfc-${n.id}-${o}-${on ? "a" : "q"}.jpg`); }; const l = n.f.masks.find(b => b.n === o).label; await add(g + "-" + o, "basic", [(n.f.front ? n.f.front + "<br>" : "") + `<img src="${await pic(false)}">`, `<img src="${await pic(true)}">` + (l ? "<br>" + esc(l) : ""), n.f.extra], n.tags, k, [0]); }
  }
  zip.file("collection.anki2", db.export()); db.close(); zip.file("media", JSON.stringify(media));
  return zip.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: "application/octet-stream" });
}
