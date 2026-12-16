// DEV Lottery v3 production server for Coolify (zero npm dependencies)
// Serves 3 focused pages (/, /escape, /ships), SQLite storage (builders, votes_log, radar_reports, counters),
// dynamic Open Graph previews, public /api/countries, live /badge/:iso.svg, and ADMIN_TOKEN moderation.
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const ASSETS_DIR = path.join(ROOT, "assets");
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, "data");
const SQLITE_FILE = process.env.SQLITE_FILE || path.join(DATA_DIR, "devlottery.sqlite");
const JSON_FILE = process.env.DATA_FILE || path.join(DATA_DIR, "db.json");
const ORIGIN = process.env.ALLOWED_ORIGIN || ""; // the site calls its own /api, so no cross-site access unless explicitly allowed
const PUBLIC_URL = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";
const VOTE_SALT = process.env.VOTE_SALT || "devlottery-v3-salt";
if (!process.env.VOTE_SALT) console.warn("WARNING: VOTE_SALT is the public default. Set a long random VOTE_SALT in Coolify, otherwise stored IP hashes can be reversed.");
if (!process.env.PUBLIC_URL) console.warn("WARNING: PUBLIC_URL is not set. Set PUBLIC_URL=https://devlottery.workproof.one so links never trust the Host header.");

const MAX_DRAWS_PER_REQ = 300;
const MAX_HITS_PER_MIN = 600;
const MAX_BUILDERS = 500;
const MAX_RADAR = 1000;
const MAX_VOTES_PER_IP = 5; // one network (home/office WiFi) can cast at most this many votes per target
const VALID_TAGS = new Set(["payouts", "tools", "relocation", "shipping"]);
const VALID_KINDS = new Set(["ship", "help"]);
const VALID_MILESTONES = new Set(["building", "first_user", "first_dollar", "mrr_100", "relocated", "stuck"]);
const VALID_HURDLES = new Set(["no_stripe", "no_card", "fx_loss", "kyc_freeze", "weak_passport", "alt_payout", "no_ai_api", "sanctions", "infra", "client_bias"]);
const VALID_RAILS = new Set(["Local Card (Buy $20 Tools)", "Paddle", "PayPal", "Stripe / Paystack", "Wise / Payoneer", "Stripe Atlas (US LLC)"]);
const VALID_STATUS = new Set(["working", "limited", "blocked"]);
// Hurdles people can say "I face this too" to (alt_payout is a workaround, not a hurdle).
const BOARD_HURDLES = ["no_stripe", "no_card", "fx_loss", "kyc_freeze", "weak_passport", "no_ai_api", "sanctions", "infra", "client_bias"];

// Single source of truth: read verified RAW dataset from assets/core.js
const coreSrc = fs.readFileSync(path.join(ASSETS_DIR, "core.js"), "utf8");
const rawMatch = coreSrc.match(/const RAW=(\[[\s\S]*?\n\]);/);
if (!rawMatch) throw new Error("Failed to parse RAW country data from assets/core.js");
const RAW_LIST = new Function("return " + rawMatch[1])();

const PAGES = {
  "/": fs.readFileSync(path.join(ROOT, "index.html"), "utf8"),
  "/index.html": fs.readFileSync(path.join(ROOT, "index.html"), "utf8"),
  "/escape": fs.readFileSync(path.join(ROOT, "escape.html"), "utf8"),
  "/escape.html": fs.readFileSync(path.join(ROOT, "escape.html"), "utf8"),
  "/ships": fs.readFileSync(path.join(ROOT, "ships.html"), "utf8"),
  "/ships.html": fs.readFileSync(path.join(ROOT, "ships.html"), "utf8")
};

const WORLD = 132405927, lmin = Math.log1p(0.38), lmax = Math.log1p(71);
const cl = (x) => Math.max(0, Math.min(1, x));
const COUNTRIES = {};
const COUNTRIES_LIST = RAW_LIST.map(([iso, flag, en, ar, earn, noteEn, noteAr, hours, visa, births, blocked, baliVisa, usVisa, flightUsd, lon, lat]) => {
  const buy = 100 * (1 - cl((Math.log1p(hours) - lmin) / (lmax - lmin)));
  const move = 100 * cl((visa - 23) / 169);
  const score = Math.round(0.4 * earn + 0.4 * buy + 0.2 * move);
  const tier = score >= 75 ? ["Easy", "EASY MODE", "#F2C230", "#111111"]
    : score >= 50 ? ["Normal", "NORMAL MODE", "#FBF9F3", "#111111"]
    : score >= 25 ? ["Hard", "HARD MODE", "#D95D14", "#FFFFFF"]
    : ["Nightmare", "NIGHTMARE MODE", "#C8201A", "#FFFFFF"];
  const obj = {
    iso, flag, en, ar, earn, noteEn, noteAr, hours, visa, births,
    blocked: !!blocked, baliVisa, usVisa, flightUsd, lon, lat,
    score, tier: tier[0], tierLabel: tier[1], bg: tier[2], fg: tier[3],
    worldBirthSharePct: Number((births / WORLD * 100).toFixed(2))
  };
  COUNTRIES[iso] = obj;
  return obj;
});

// Pages use inline scripts, so CSP keeps 'unsafe-inline' for scripts but still blocks
// third-party scripts, plugins, framing (clickjacking) and form posts to other sites.
const SECURITY_HEADERS = [
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()"],
  ["Content-Security-Policy", [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://stats.workproof.one",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com https://stats.workproof.one",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ].join("; ")]
];

const MIME = {
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8"
};

fs.mkdirSync(DATA_DIR, { recursive: true });

// A browser id lets several devices on the same WiFi vote, but the id is client-supplied,
// so every vote is also tied to the network IP and capped at MAX_VOTES_PER_IP per target.
function hashVoter(req) {
  const h = (k) => crypto.createHash("sha256").update(k + "|" + VOTE_SALT).digest("hex").slice(0, 24);
  const ip = getIp(req);
  const vid = String(req.headers["x-voter-id"] || "").trim().slice(0, 64);
  const ipKey = h("ip:" + ip);
  return { voter: /^[a-zA-Z0-9_-]{8,64}$/.test(vid) ? h("vid:" + vid) : ipKey, ip: ipKey };
}
function safeAdminCheck(req) {
  if (!ADMIN_TOKEN) return false;
  const auth = String(req.headers["authorization"] || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const a = Buffer.from(token);
  const b = Buffer.from(ADMIN_TOKEN);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/* Storage layer: built-in node:sqlite (Node 22+) with automatic JSON fallback */
let store;
let DatabaseSync = null;
try { ({ DatabaseSync } = require("node:sqlite")); } catch {}

if (DatabaseSync) {
  const sq = new DatabaseSync(SQLITE_FILE);
  sq.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, val INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS builders (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      handle TEXT NOT NULL DEFAULT '',
      iso TEXT NOT NULL,
      tag TEXT NOT NULL DEFAULT 'shipping',
      kind TEXT NOT NULL DEFAULT 'ship',
      milestone TEXT NOT NULL DEFAULT 'building',
      payout_rail TEXT NOT NULL DEFAULT '',
      card_rail TEXT NOT NULL DEFAULT '',
      project TEXT NOT NULL DEFAULT '',
      url TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL,
      hurdles TEXT NOT NULL DEFAULT '',
      votes INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS builder_replies (
      id TEXT PRIMARY KEY,
      builder_id TEXT NOT NULL,
      name TEXT NOT NULL,
      handle TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL,
      helpful INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_replies_builder ON builder_replies(builder_id);
    CREATE TABLE IF NOT EXISTS votes_log (
      target TEXT NOT NULL,
      ip_hash TEXT NOT NULL,
      PRIMARY KEY (target, ip_hash)
    );
    CREATE TABLE IF NOT EXISTS radar_reports (
      id TEXT PRIMARY KEY,
      iso TEXT NOT NULL,
      rail TEXT NOT NULL,
      status TEXT NOT NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_radar_iso ON radar_reports(iso);
    INSERT OR IGNORE INTO meta (key, val) VALUES ('draws', 0), ('salutes', 0);
  `);
  try { sq.exec("ALTER TABLE builders ADD COLUMN hurdles TEXT NOT NULL DEFAULT ''"); } catch {}
  try { sq.exec("ALTER TABLE builders ADD COLUMN kind TEXT NOT NULL DEFAULT 'ship'"); } catch {}
  try { sq.exec("ALTER TABLE builders ADD COLUMN milestone TEXT NOT NULL DEFAULT 'building'"); } catch {}
  try { sq.exec("ALTER TABLE builders ADD COLUMN payout_rail TEXT NOT NULL DEFAULT ''"); } catch {}
  try { sq.exec("ALTER TABLE builders ADD COLUMN card_rail TEXT NOT NULL DEFAULT ''"); } catch {}
  try { sq.exec("ALTER TABLE votes_log ADD COLUMN ip_key TEXT NOT NULL DEFAULT ''"); } catch {}
  sq.exec("CREATE INDEX IF NOT EXISTS idx_votes_ip ON votes_log(target, ip_key)");

  const parseHurdles = (raw) => Array.isArray(raw)
    ? raw.filter((x) => VALID_HURDLES.has(x))
    : String(raw || "").split(",").filter((x) => VALID_HURDLES.has(x));

  const qMeta = sq.prepare("SELECT key, val FROM meta");
  const uDraws = sq.prepare("UPDATE meta SET val = val + ? WHERE key='draws'");
  const uSalute = sq.prepare("UPDATE meta SET val = MAX(0, val + ?) WHERE key='salutes'");
  const qBuilders = sq.prepare("SELECT id,name,handle,iso,tag,kind,milestone,payout_rail AS payoutRail,card_rail AS cardRail,project,url,note,hurdles,votes,created_at AS createdAt FROM builders ORDER BY votes DESC, rowid DESC LIMIT ?");
  const iBuilder = sq.prepare("INSERT INTO builders (id,name,handle,iso,tag,kind,milestone,payout_rail,card_rail,project,url,note,hurdles,votes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,0,?)");
  const qExists = sq.prepare("SELECT votes FROM builders WHERE id = ?");
  const uVote = sq.prepare("UPDATE builders SET votes = MAX(0, votes + ?) WHERE id = ?");
  const iVoteLog = sq.prepare("INSERT OR IGNORE INTO votes_log (target, ip_hash, ip_key) VALUES (?, ?, ?)");
  const qIpVotes = sq.prepare("SELECT COUNT(*) AS n FROM votes_log WHERE target = ? AND ip_key = ?");
  const addVote = (target, v) => qIpVotes.get(target, v.ip).n < MAX_VOTES_PER_IP && iVoteLog.run(target, v.voter, v.ip).changes > 0;
  const dVoteLog = sq.prepare("DELETE FROM votes_log WHERE target = ? AND ip_hash = ?");
  const dBuilder = sq.prepare("DELETE FROM builders WHERE id = ?");
  const dBuilderVotes = sq.prepare("DELETE FROM votes_log WHERE target = ?");
  const dBuilderReplies = sq.prepare("DELETE FROM builder_replies WHERE builder_id = ?");
  const qAllReplies = sq.prepare("SELECT id,builder_id AS builderId,name,handle,note,helpful,created_at AS createdAt FROM builder_replies ORDER BY helpful DESC, rowid ASC");
  const iReply = sq.prepare("INSERT INTO builder_replies (id,builder_id,name,handle,note,helpful,created_at) VALUES (?,?,?,?,?,0,?)");
  const qReplyExists = sq.prepare("SELECT helpful FROM builder_replies WHERE id = ?");
  const uReplyHelpful = sq.prepare("UPDATE builder_replies SET helpful = MAX(0, helpful + ?) WHERE id = ?");
  const dReply = sq.prepare("DELETE FROM builder_replies WHERE id = ?");
  const qRadar = sq.prepare("SELECT id,iso,rail,status,note,created_at AS createdAt FROM radar_reports WHERE iso = ? ORDER BY rowid DESC LIMIT 40");
  const dRadar = sq.prepare("DELETE FROM radar_reports WHERE id = ?");
  // Hurdle votes reuse votes_log with target "h:ISO:hurdle", so each voter counts once and the per-network cap applies.
  const qHurdleCounts = sq.prepare("SELECT target, COUNT(*) AS n FROM votes_log WHERE target LIKE ? GROUP BY target");
  const qHurdlePeople = sq.prepare("SELECT COUNT(DISTINCT ip_hash) AS n FROM votes_log WHERE target LIKE ?");
  const qHurdleMine = sq.prepare("SELECT target FROM votes_log WHERE target LIKE ? AND ip_hash = ?");
  const qHurdleWorld = sq.prepare("SELECT target, COUNT(*) AS n FROM votes_log WHERE target LIKE 'h:%' GROUP BY target");
  const iRadar = sq.prepare("INSERT INTO radar_reports (id,iso,rail,status,note,created_at) VALUES (?,?,?,?,?,?)");

  store = {
    engine: "sqlite",
    getCounts() {
      const rows = Object.fromEntries(qMeta.all().map((r) => [r.key, r.val]));
      return { draws: rows.draws || 0, salutes: rows.salutes || 0 };
    },
    addDraws(n) { uDraws.run(n); return this.getCounts(); },
    toggleSalute(v, delta) {
      if (delta > 0) { if (addVote("salute", v)) uSalute.run(1); }
      else { if (dVoteLog.run("salute", v.voter).changes) uSalute.run(-1); }
      return this.getCounts();
    },
    listBuilders() {
      const byB = new Map();
      for (const rep of qAllReplies.all()) {
        if (!byB.has(rep.builderId)) byB.set(rep.builderId, []);
        byB.get(rep.builderId).push(rep);
      }
      return qBuilders.all(MAX_BUILDERS).map((r) => {
        const replies = byB.get(r.id) || [];
        return { ...r, hurdles: parseHurdles(r.hurdles), replies, replyCount: replies.length };
      });
    },
    addBuilder(b) {
      iBuilder.run(b.id, b.name, b.handle, b.iso, b.tag, b.kind, b.milestone, b.payoutRail, b.cardRail, b.project, b.url, b.note, (b.hurdles || []).join(","), b.createdAt);
      return { ...b, replies: [], replyCount: 0 };
    },
    voteBuilder(id, v, delta) {
      const row = qExists.get(id);
      if (!row) return null;
      if (delta > 0) { if (addVote(id, v)) uVote.run(1, id); }
      else { if (dVoteLog.run(id, v.voter).changes) uVote.run(-1, id); }
      return qExists.get(id).votes;
    },
    deleteBuilder(id) { dBuilderVotes.run(id); dBuilderReplies.run(id); return dBuilder.run(id).changes > 0; },
    addReply(builderId, rep) {
      if (!qExists.get(builderId)) return null;
      iReply.run(rep.id, builderId, rep.name, rep.handle, rep.note, rep.createdAt);
      return rep;
    },
    helpfulReply(id, v, delta) {
      const row = qReplyExists.get(id);
      if (!row) return null;
      const key = "rep:" + id;
      if (delta > 0) { if (addVote(key, v)) uReplyHelpful.run(1, id); }
      else { if (dVoteLog.run(key, v.voter).changes) uReplyHelpful.run(-1, id); }
      return qReplyExists.get(id).helpful;
    },
    deleteReply(id) { dBuilderVotes.run("rep:" + id); return dReply.run(id).changes > 0; },
    listRadar(iso) { return qRadar.all(iso); },
    addRadar(r) { iRadar.run(r.id, r.iso, r.rail, r.status, r.note, r.createdAt); return r; },
    deleteRadar(id) { return dRadar.run(id).changes > 0; },
    hurdleBoard(iso, voter) {
      const like = "h:" + iso + ":%";
      const counts = {}, world = {};
      for (const r of qHurdleCounts.all(like)) counts[r.target.split(":")[2]] = r.n;
      for (const r of qHurdleWorld.all()) { const k = r.target.split(":")[2]; world[k] = (world[k] || 0) + r.n; }
      const mine = qHurdleMine.all(like, voter).map((r) => r.target.split(":")[2]);
      return { counts, world, people: qHurdlePeople.get(like).n, mine };
    },
    voteHurdle(iso, hurdle, v, delta) {
      const t = "h:" + iso + ":" + hurdle;
      if (delta > 0) addVote(t, v); else dVoteLog.run(t, v.voter);
    },
    close() { try { sq.close(); } catch {} }
  };
} else {
  let db = { draws: 0, salutes: 0, builders: [], replies: [], radar: [], votesLog: {} };
  try {
    const loaded = JSON.parse(fs.readFileSync(JSON_FILE, "utf8"));
    db = { ...db, ...loaded };
    if (!Array.isArray(db.replies)) db.replies = [];
  } catch {}
  let dirty = false;
  function flushNow() {
    if (!dirty) return;
    dirty = false;
    try { fs.writeFileSync(JSON_FILE + ".tmp", JSON.stringify(db)); fs.renameSync(JSON_FILE + ".tmp", JSON_FILE); } catch {}
  }
  setInterval(flushNow, 4000);
  // votesLog[k] stores the voter's network key so the per-IP cap survives restarts
  const jsonAddVote = (target, k, v) => {
    const used = Object.keys(db.votesLog).filter((x) => x.startsWith(target + ":") && db.votesLog[x] === v.ip).length;
    if (used >= MAX_VOTES_PER_IP) return false;
    db.votesLog[k] = v.ip; return true;
  };
  const jsonDropVote = (target, k) => { delete db.votesLog[k]; };

  store = {
    engine: "json",
    getCounts() { return { draws: db.draws, salutes: db.salutes }; },
    addDraws(n) { db.draws += n; dirty = true; return this.getCounts(); },
    toggleSalute(v, delta) {
      const k = "salute:" + v.voter;
      if (delta > 0 && !db.votesLog[k] && jsonAddVote("salute", k, v)) { db.salutes += 1; dirty = true; }
      else if (delta < 0 && db.votesLog[k]) { jsonDropVote("salute", k); db.salutes = Math.max(0, db.salutes - 1); dirty = true; }
      return this.getCounts();
    },
    listBuilders() {
      return [...db.builders].sort((a, b) => (b.votes || 0) - (a.votes || 0)).map((b) => {
        const replies = db.replies.filter((r) => r.builderId === b.id).sort((x, y) => (y.helpful || 0) - (x.helpful || 0));
        return { kind: "ship", milestone: "building", payoutRail: "", cardRail: "", ...b, replies, replyCount: replies.length };
      });
    },
    addBuilder(b) { db.builders.unshift(b); if (db.builders.length > MAX_BUILDERS) db.builders.length = MAX_BUILDERS; dirty = true; flushNow(); return { ...b, replies: [], replyCount: 0 }; },
    voteBuilder(id, v, delta) {
      const b = db.builders.find((x) => x.id === id);
      if (!b) return null;
      const k = id + ":" + v.voter;
      if (delta > 0 && !db.votesLog[k] && jsonAddVote(id, k, v)) { b.votes = (Number(b.votes) || 0) + 1; dirty = true; }
      else if (delta < 0 && db.votesLog[k]) { jsonDropVote(id, k); b.votes = Math.max(0, (Number(b.votes) || 0) - 1); dirty = true; }
      return Number(b.votes) || 0;
    },
    deleteBuilder(id) {
      const n = db.builders.length;
      db.builders = db.builders.filter((x) => x.id !== id);
      db.replies = db.replies.filter((r) => r.builderId !== id);
      dirty = true; flushNow();
      return db.builders.length < n;
    },
    addReply(builderId, rep) {
      if (!db.builders.some((x) => x.id === builderId)) return null;
      db.replies.push({ ...rep, builderId });
      dirty = true; flushNow();
      return rep;
    },
    helpfulReply(id, v, delta) {
      const r = db.replies.find((x) => x.id === id);
      if (!r) return null;
      const k = "rep:" + id + ":" + v.voter;
      if (delta > 0 && !db.votesLog[k] && jsonAddVote("rep:" + id, k, v)) { r.helpful = (Number(r.helpful) || 0) + 1; dirty = true; }
      else if (delta < 0 && db.votesLog[k]) { jsonDropVote("rep:" + id, k); r.helpful = Math.max(0, (Number(r.helpful) || 0) - 1); dirty = true; }
      return Number(r.helpful) || 0;
    },
    deleteReply(id) {
      const n = db.replies.length;
      db.replies = db.replies.filter((r) => r.id !== id);
      dirty = true; flushNow();
      return db.replies.length < n;
    },
    listRadar(iso) { return db.radar.filter((r) => r.iso === iso).slice(0, 40); },
    addRadar(r) { db.radar.unshift(r); if (db.radar.length > MAX_RADAR) db.radar.length = MAX_RADAR; dirty = true; flushNow(); return r; },
    hurdleBoard(iso, voter) {
      const counts = {}, world = {}, people = new Set(), mine = [];
      for (const k of Object.keys(db.votesLog)) {
        if (!k.startsWith("h:")) continue;
        const [, kIso, h, ...rest] = k.split(":"); const who = rest.join(":");
        world[h] = (world[h] || 0) + 1;
        if (kIso !== iso) continue;
        counts[h] = (counts[h] || 0) + 1; people.add(db.votesLog[k]);
        if (who === voter) mine.push(h);
      }
      return { counts, world, people: people.size, mine };
    },
    voteHurdle(iso, hurdle, v, delta) {
      const t = "h:" + iso + ":" + hurdle, k = t + ":" + v.voter;
      if (delta > 0 && !db.votesLog[k] && jsonAddVote(t, k, v)) dirty = true;
      else if (delta < 0 && db.votesLog[k]) { jsonDropVote(t, k); dirty = true; }
    },
    deleteRadar(id) { const n = db.radar.length; db.radar = db.radar.filter((x) => x.id !== id); dirty = true; flushNow(); return db.radar.length < n; },
    close() { flushNow(); }
  };
}

// Site-wide daily caps on new public posts (spam from many IPs cannot fill the disk).
const DAILY_CAP = { builders: 60, replies: 300, radar: 300 };
let daily = { day: "", builders: 0, replies: 0, radar: 0 };
function underDailyCap(kind) {
  const today = new Date().toISOString().slice(0, 10);
  if (daily.day !== today) daily = { day: today, builders: 0, replies: 0, radar: 0 };
  if (daily[kind] >= DAILY_CAP[kind]) return false;
  daily[kind] += 1; return true;
}

const hits = new Map();
const postCooldown = new Map();
setInterval(() => { hits.clear(); postCooldown.clear(); }, 60000);

// Behind Coolify's Traefik, the LAST X-Forwarded-For entry is the address Traefik saw;
// earlier entries are whatever the client sent and can be forged.
function getIp(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").split(",").map((s) => s.trim()).filter(Boolean);
  return xff.length ? xff[xff.length - 1] : String(req.socket.remoteAddress || "");
}
function sendJson(res, code, body) { res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }); res.end(body ? JSON.stringify(body) : ""); }
function cleanStr(v, max) { return String(v || "").replace(/[\u0000-\u001F<>]/g, "").trim().slice(0, max); }
function cleanUrl(v) {
  const s = String(v || "").trim().slice(0, 200);
  if (!s) return "";
  try { const u = new URL(s.startsWith("http://") || s.startsWith("https://") ? s : "https://" + s); return (u.protocol === "https:" || u.protocol === "http:") ? u.href : ""; }
  catch { return ""; }
}
function escAttr(s) { return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m])); }
// Parse a JSON body; anything that is not a plain object (null, 5, "x", [..]) counts as empty.
function parseObj(body) {
  try { const v = JSON.parse(body); return v && typeof v === "object" && !Array.isArray(v) ? v : null; } catch { return null; }
}
// Runs cb safely: a bug or storage error answers 500 instead of crashing the whole server.
function readBody(req, limit, cb) {
  const res = req._res;
  let body = "", done = false;
  const run = (err, b) => {
    try { cb(err, b); }
    catch (e) { console.error("request failed:", e); if (res && !res.headersSent) sendJson(res, 500, { error: "server error" }); }
  };
  req.on("data", (d) => { body += d; if (body.length > limit && !done) { done = true; req.destroy(); run(new Error("too large")); } });
  req.on("end", () => { if (!done) run(null, body); });
}

function resolveBaseUrl(req) {
  if (PUBLIC_URL) return PUBLIC_URL;
  const host = String(req.headers["x-forwarded-host"] || req.headers["host"] || "").split(",")[0].trim();
  if (!/^[a-zA-Z0-9.:-]+$/.test(host)) return "https://devlottery.workproof.one";
  const proto = String(req.headers["x-forwarded-proto"] || "http").split(",")[0].trim() === "https" ? "https" : "http";
  return proto + "://" + host;
}

function renderPageHtml(req, template) {
  const base = resolveBaseUrl(req);
  let html = template.replace(/https:\/\/devlottery\.workproof\.one/g, base);
  const u = new URL(req.url || "/", "http://localhost");
  const isAr = u.searchParams.get("lang") === "ar";
  const a = COUNTRIES[(u.searchParams.get("a") || "").toUpperCase()];
  const b = COUNTRIES[(u.searchParams.get("b") || "").toUpperCase()];
  const fmtH = (h, ar) => ar ? (h < 1 ? Math.round(h * 60) + " دقيقة" : h.toFixed(1) + " ساعة") : (h < 1 ? Math.round(h * 60) + " min" : h.toFixed(1) + "h");
  const tierAr = { Easy: "سهل", Normal: "عادي", Hard: "صعب", Nightmare: "كابوس" };

  let title = null, desc = null;
  if (a && b && a !== b) {
    const hi = a.hours >= b.hours ? a : b, lo = hi === a ? b : a, mult = hi.hours / lo.hours;
    const mStr = mult >= 1.95 ? Math.round(mult) + "x" : mult.toFixed(1) + "x";
    title = isAr
      ? `${a.flag} ${a.ar} (${a.score}/100) مقابل ${b.flag} ${b.ar} (${b.score}/100) · DEV Lottery`
      : `${a.flag} ${a.en} (${a.score}/100 · ${a.tier}) vs ${b.flag} ${b.en} (${b.score}/100 · ${b.tier}) · DEV Lottery`;
    desc = isAr
      ? `نفس الكود ونفس الاجتهاد، لكن خط البداية في ${hi.ar} أصعب بـ ${mStr} من ${lo.ar}. اختبر جواز سفرك.`
      : `Same code, same hustle. ${hi.en}'s starting line is ${mStr} harder than ${lo.en}. Test your passport.`;
  } else if (a) {
    title = isAr
      ? `${a.flag} ${a.ar}: ${a.score}/100 (${tierAr[a.tier] || a.tier}) · DEV Lottery`
      : `${a.flag} ${a.en}: ${a.score}/100 (${a.tier} Mode) · DEV Lottery`;
    desc = isAr
      ? `خط البداية للمطور في ${a.ar}: ${a.noteAr} · اشتراك 20$ يكلّف ${fmtH(a.hours, true)} · ${a.visa} وجهة بلا تأشيرة.`
      : `Developer starting line in ${a.en}: ${a.noteEn} · $20/mo tool = ${fmtH(a.hours, false)} of work · ${a.visa} visa-free destinations.`;
  } else if (isAr) {
    if (u.pathname.startsWith("/escape")) {
      title = "DEV Lottery · رادار الدفع الحيّ وواقع الجوازات";
      desc = "تابع حالة البطاقات وبوابات الدفع في بلدك من تقارير المطورين، وقارن واقع جواز سفرك ولماذا الهجرة نفسها امتياز.";
    } else if (u.pathname.startsWith("/ships")) {
      title = "DEV Lottery · ساحة البنائين في المستوى الصعب";
      desc = "بدون شرط Stripe. مطوّرون أطلقوا منتجات حقيقية مع وصفات الدفع والبطاقات العاملة في بلدانهم وشارات SVG حية لـ GitHub.";
    } else {
      title = "DEV Lottery · ماذا لو وُلدتَ في…؟ مؤشر خط البداية للمطوّرين";
      desc = "معظم منصات البنائين صُمّمت للمستوى السهل. أدِر الكرة الأرضية وفق مواليد العالم الحقيقية واكشف الفارق الخفي بين الجوازات.";
    }
  }

  if (title && desc) {
    const reqUrl = base + u.pathname + u.search;
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escAttr(title)}</title>`)
      .replace(/(name="description"\s+content=")[^"]*"/, `$1${escAttr(desc)}"`)
      .replace(/(property="og:title"\s+content=")[^"]*"/, `$1${escAttr(title)}"`)
      .replace(/(name="twitter:title"\s+content=")[^"]*"/, `$1${escAttr(title)}"`)
      .replace(/(property="og:description"\s+content=")[^"]*"/, `$1${escAttr(desc)}"`)
      .replace(/(name="twitter:description"\s+content=")[^"]*"/, `$1${escAttr(desc)}"`)
      .replace(/(property="og:url"\s+content=")[^"]*"/, `$1${escAttr(reqUrl)}"`);
  }
  if (isAr) {
    html = html
      .replace('lang="en" dir="ltr"', 'lang="ar" dir="rtl"')
      .replace('property="og:locale" content="en_US"', 'property="og:locale" content="ar_AR"');
  }
  return html;
}

function renderSitemapXml(base) {
  const today = new Date().toISOString().slice(0, 10);
  const corePages = [
    { p: "/", prio: "1.0", freq: "weekly" },
    { p: "/escape", prio: "0.9", freq: "weekly" },
    { p: "/ships", prio: "0.9", freq: "daily" }
  ];
  const entries = corePages.map(({ p, prio, freq }) =>
    `  <url>\n` +
    `    <loc>${base}${p}</loc>\n` +
    `    <xhtml:link rel="alternate" hreflang="en" href="${base}${p}?lang=en"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="ar" href="${base}${p}?lang=ar"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${base}${p}"/>\n` +
    `    <lastmod>${today}</lastmod>\n` +
    `    <changefreq>${freq}</changefreq>\n` +
    `    <priority>${prio}</priority>\n` +
    `  </url>`
  );
  for (const c of COUNTRIES_LIST) {
    entries.push(
      `  <url>\n` +
      `    <loc>${base}/?a=${c.iso}</loc>\n` +
      `    <lastmod>${today}</lastmod>\n` +
      `    <changefreq>monthly</changefreq>\n` +
      `    <priority>0.7</priority>\n` +
      `  </url>`
    );
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}

function renderBadgeSvg(info) {
  const leftText = "DEV LOTTERY";
  const rightText = "SHIPPING FROM " + info.tierLabel + " · " + info.iso + " " + info.score + "/100";
  const lw = 112, rw = Math.max(240, rightText.length * 7.6 + 24), w = Math.round(lw + rw), h = 30;
  const isDarkTier = info.tier === "Hard" || info.tier === "Nightmare";
  const outerStroke = isDarkTier ? "#F2C230" : "#787266";
  const sepStroke = isDarkTier ? "#F2C230" : "#111111";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${leftText}: ${rightText}">
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="${info.bg}" stroke="${outerStroke}" stroke-width="2"/>
  <rect x="2" y="2" width="${lw - 1}" height="${h - 4}" fill="#111111"/>
  <line x1="${lw + 1}" y1="2" x2="${lw + 1}" y2="${h - 2}" stroke="${sepStroke}" stroke-width="1.5"/>
  <text x="${lw / 2 + 1}" y="19" fill="#F2C230" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="11" font-weight="700" text-anchor="middle">${leftText}</text>
  <text x="${lw + rw / 2}" y="19" fill="${info.fg}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="11" font-weight="700" text-anchor="middle">${rightText}</text>
</svg>`;
}

function serveStatic(req, res, urlPath) {
  if (PAGES[urlPath]) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
    return res.end(renderPageHtml(req, PAGES[urlPath]));
  }
  const assetName = urlPath === "/favicon.ico" ? "favicon.svg"
    : (urlPath.startsWith("/assets/") ? urlPath.slice(8) : "");
  if (!assetName || !/^[a-zA-Z0-9._-]+$/.test(assetName)) {
    res.writeHead(404); return res.end("Not found");
  }
  const full = path.join(ASSETS_DIR, assetName);
  if (!full.startsWith(ASSETS_DIR + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": (ext === ".css" || ext === ".js") ? "public, max-age=300" : "public, max-age=86400"
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  req._res = res;
  try { handle(req, res); }
  catch (e) { console.error("request failed:", e); if (!res.headersSent) sendJson(res, 500, { error: "server error" }); }
});
server.requestTimeout = 15000; // slow clients cannot hold connections open for minutes
server.headersTimeout = 10000;

function handle(req, res) {
  if (ORIGIN) {
    res.setHeader("Access-Control-Allow-Origin", ORIGIN);
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Voter-Id");
  }
  for (const [k, v] of SECURITY_HEADERS) res.setHeader(k, v);
  if (String(req.headers["x-forwarded-proto"] || "") === "https") res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

  const parsedUrl = new URL(req.url || "/", "http://localhost");
  const urlPath = parsedUrl.pathname;
  const ip = getIp(req);

  if (req.method === "GET" && urlPath === "/robots.txt") {
    const base = resolveBaseUrl(req);
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" });
    return res.end(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${base}/sitemap.xml\n`);
  }
  if (req.method === "GET" && urlPath === "/sitemap.xml") {
    const base = resolveBaseUrl(req);
    res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" });
    return res.end(renderSitemapXml(base));
  }
  if (req.method === "GET" && urlPath === "/site.webmanifest") {
    res.writeHead(200, { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=86400" });
    return res.end(JSON.stringify({
      name: "DEV Lottery · Starting Line Index",
      short_name: "DEV Lottery",
      description: "Same hustle. Different spawn point. Interactive 3D Starting Line Index for developers outside Easy Mode.",
      start_url: "/",
      display: "standalone",
      background_color: "#111111",
      theme_color: "#F2C230",
      icons: [
        { src: "/assets/icon.svg", sizes: "any", type: "image/svg+xml" },
        { src: "/assets/favicon.svg", sizes: "any", type: "image/svg+xml" }
      ]
    }));
  }
  if (req.method === "GET" && urlPath === "/health") return sendJson(res, 200, { ok: true, engine: store.engine, countries: COUNTRIES_LIST.length });
  if (req.method === "GET" && urlPath === "/api/countries") return sendJson(res, 200, { totalWorldBirths: WORLD, count: COUNTRIES_LIST.length, countries: COUNTRIES_LIST });
  if (req.method === "GET" && (urlPath === "/api/count" || urlPath === "/count")) return sendJson(res, 200, store.getCounts());
  if (req.method === "GET" && urlPath === "/api/builders") return sendJson(res, 200, { builders: store.listBuilders() });
  if (req.method === "GET" && urlPath === "/api/radar") {
    const iso = (parsedUrl.searchParams.get("iso") || "").toUpperCase();
    if (!COUNTRIES[iso]) return sendJson(res, 400, { error: "valid iso required" });
    return sendJson(res, 200, { iso, reports: store.listRadar(iso) });
  }

  const bm = req.method === "GET" && urlPath.match(/^\/badge\/([a-zA-Z]{3})\.svg$/);
  if (bm) {
    const info = COUNTRIES[bm[1].toUpperCase()];
    if (!info) { res.writeHead(404); return res.end("Unknown country ISO"); }
    res.writeHead(200, { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" });
    return res.end(renderBadgeSvg(info));
  }

  if (req.method === "POST" && (urlPath === "/api/draws" || urlPath === "/draws" || urlPath === "/api/salute" || urlPath === "/salute")) {
    return readBody(req, 256, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const parsed = parseObj(body) || {};
      const used = hits.get(ip) || 0;
      if (urlPath.endsWith("/salute")) {
        if (used + 1 > MAX_HITS_PER_MIN) return sendJson(res, 429, { error: "slow down" });
        hits.set(ip, used + 1);
        return sendJson(res, 200, store.toggleSalute(hashVoter(req), parsed.delta === -1 ? -1 : 1));
      }
      let n = parseInt(parsed.n, 10);
      if (!Number.isFinite(n) || n < 1) n = 1;
      n = Math.min(n, MAX_DRAWS_PER_REQ);
      if (used + n > MAX_HITS_PER_MIN) return sendJson(res, 429, { error: "slow down" });
      hits.set(ip, used + n);
      return sendJson(res, 200, store.addDraws(n));
    });
  }

  if (req.method === "POST" && urlPath === "/api/radar") {
    const count = postCooldown.get(ip) || 0;
    if (count >= 8) return sendJson(res, 429, { error: "too many reports, try again in a minute" });
    return readBody(req, 1024, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const p = parseObj(body); if (!p) return sendJson(res, 400, { error: "invalid json" });
      const iso = cleanStr(p.iso, 3).toUpperCase();
      const rail = cleanStr(p.rail, 40);
      const status = cleanStr(p.status, 16);
      const note = cleanStr(p.note, 180);
      if (!COUNTRIES[iso] || !VALID_RAILS.has(rail) || !VALID_STATUS.has(status) || !note) {
        return sendJson(res, 400, { error: "valid iso, rail, status, and note are required" });
      }
      if (!underDailyCap("radar")) return sendJson(res, 429, { error: "daily limit reached, try tomorrow" });
      postCooldown.set(ip, count + 1);
      const report = store.addRadar({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        iso, rail, status, note, createdAt: new Date().toISOString().slice(0, 10)
      });
      return sendJson(res, 201, { report });
    });
  }

  const vm = req.method === "POST" && urlPath.match(/^\/api\/builders\/([a-zA-Z0-9_-]{4,32})\/vote$/);
  if (vm) {
    const used = hits.get(ip) || 0;
    if (used + 1 > MAX_HITS_PER_MIN) return sendJson(res, 429, { error: "slow down" });
    hits.set(ip, used + 1);
    return readBody(req, 128, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const parsed = parseObj(body) || {};
      const votes = store.voteBuilder(vm[1], hashVoter(req), parsed.delta === -1 ? -1 : 1);
      if (votes === null) return sendJson(res, 404, { error: "builder not found" });
      return sendJson(res, 200, { id: vm[1], votes });
    });
  }

  const dm = req.method === "DELETE" && urlPath.match(/^\/api\/builders\/([a-zA-Z0-9_-]{4,32})$/);
  if (dm) {
    if (!safeAdminCheck(req)) return sendJson(res, 401, { error: "unauthorized" });
    const removed = store.deleteBuilder(dm[1]);
    return sendJson(res, removed ? 200 : 404, { ok: removed });
  }

  const rm = req.method === "POST" && urlPath.match(/^\/api\/builders\/([a-zA-Z0-9_-]{4,32})\/replies$/);
  if (rm) {
    const count = postCooldown.get(ip) || 0;
    if (count >= 10) return sendJson(res, 429, { error: "too many replies, try again in a minute" });
    return readBody(req, 1536, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const p = parseObj(body); if (!p) return sendJson(res, 400, { error: "invalid json" });
      const name = cleanStr(p.name, 48);
      const handle = cleanStr(p.handle, 40).replace(/^@+/, "");
      const note = cleanStr(p.note, 240);
      if (!name || !note) return sendJson(res, 400, { error: "name and reply are required" });
      if (!underDailyCap("replies")) return sendJson(res, 429, { error: "daily limit reached, try tomorrow" });
      postCooldown.set(ip, count + 1);
      const reply = store.addReply(rm[1], {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        builderId: rm[1], name, handle, note, helpful: 0,
        createdAt: new Date().toISOString().slice(0, 10)
      });
      if (!reply) return sendJson(res, 404, { error: "builder not found" });
      return sendJson(res, 201, { reply });
    });
  }

  const hm = req.method === "POST" && urlPath.match(/^\/api\/replies\/([a-zA-Z0-9_-]{4,32})\/helpful$/);
  if (hm) {
    const used = hits.get(ip) || 0;
    if (used + 1 > MAX_HITS_PER_MIN) return sendJson(res, 429, { error: "slow down" });
    hits.set(ip, used + 1);
    return readBody(req, 128, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const parsed = parseObj(body) || {};
      const helpful = store.helpfulReply(hm[1], hashVoter(req), parsed.delta === -1 ? -1 : 1);
      if (helpful === null) return sendJson(res, 404, { error: "reply not found" });
      return sendJson(res, 200, { id: hm[1], helpful });
    });
  }

  if (req.method === "GET" && urlPath === "/api/hurdles") {
    const iso = (parsedUrl.searchParams.get("iso") || "").toUpperCase();
    if (!COUNTRIES[iso]) return sendJson(res, 400, { error: "valid iso required" });
    return sendJson(res, 200, { iso, hurdles: BOARD_HURDLES, ...store.hurdleBoard(iso, hashVoter(req).voter) });
  }
  if (req.method === "POST" && urlPath === "/api/hurdles/vote") {
    const used = hits.get(ip) || 0;
    if (used + 1 > MAX_HITS_PER_MIN) return sendJson(res, 429, { error: "slow down" });
    hits.set(ip, used + 1);
    return readBody(req, 256, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const p = parseObj(body); if (!p) return sendJson(res, 400, { error: "invalid json" });
      const iso = cleanStr(p.iso, 3).toUpperCase(), hurdle = String(p.hurdle || "");
      if (!COUNTRIES[iso] || !BOARD_HURDLES.includes(hurdle)) return sendJson(res, 400, { error: "valid iso and hurdle required" });
      const v = hashVoter(req);
      store.voteHurdle(iso, hurdle, v, p.delta === -1 ? -1 : 1);
      return sendJson(res, 200, { iso, ...store.hurdleBoard(iso, v.voter) });
    });
  }

  const radm = req.method === "DELETE" && urlPath.match(/^\/api\/radar\/([a-zA-Z0-9_-]{4,32})$/);
  if (radm) {
    if (!safeAdminCheck(req)) return sendJson(res, 401, { error: "unauthorized" });
    const removed = store.deleteRadar(radm[1]);
    return sendJson(res, removed ? 200 : 404, { ok: removed });
  }

  const drm = req.method === "DELETE" && urlPath.match(/^\/api\/replies\/([a-zA-Z0-9_-]{4,32})$/);
  if (drm) {
    if (!safeAdminCheck(req)) return sendJson(res, 401, { error: "unauthorized" });
    const removed = store.deleteReply(drm[1]);
    return sendJson(res, removed ? 200 : 404, { ok: removed });
  }

  if (req.method === "POST" && urlPath === "/api/builders") {
    const count = postCooldown.get(ip) || 0;
    if (count >= 5) return sendJson(res, 429, { error: "too many submissions, try again in a minute" });
    return readBody(req, 4096, (err, body) => {
      if (err) return sendJson(res, 413, { error: "payload too large" });
      const p = parseObj(body); if (!p) return sendJson(res, 400, { error: "invalid json" });
      const name = cleanStr(p.name, 48);
      const handle = cleanStr(p.handle, 40).replace(/^@+/, "");
      const iso = cleanStr(p.iso, 3).toUpperCase();
      const tag = VALID_TAGS.has(p.tag) ? p.tag : "shipping";
      const kind = VALID_KINDS.has(p.kind) ? p.kind : "ship";
      const milestone = VALID_MILESTONES.has(p.milestone) ? p.milestone : (kind === "help" ? "stuck" : "building");
      const payoutRail = cleanStr(p.payoutRail, 60);
      const cardRail = cleanStr(p.cardRail, 60);
      const project = cleanStr(p.project, 60);
      const url = cleanUrl(p.url);
      const note = cleanStr(p.note, 240);
      const hurdles = Array.isArray(p.hurdles) ? [...new Set(p.hurdles.filter((x) => VALID_HURDLES.has(x)))].slice(0, 10) : [];
      if (!name || !COUNTRIES[iso] || !note) return sendJson(res, 400, { error: "name, valid country, and experience are required" });
      if (!underDailyCap("builders")) return sendJson(res, 429, { error: "daily limit reached, try tomorrow" });
      postCooldown.set(ip, count + 1);
      const builder = store.addBuilder({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name, handle, iso, tag, kind, milestone, payoutRail, cardRail, project, url, note, hurdles, votes: 0,
        createdAt: new Date().toISOString().slice(0, 10)
      });
      const v = hashVoter(req);
      for (const h of hurdles) if (BOARD_HURDLES.includes(h)) store.voteHurdle(iso, h, v, 1);
      return sendJson(res, 201, { builder });
    });
  }

  if (req.method === "GET" || req.method === "HEAD") return serveStatic(req, res, urlPath);
  res.writeHead(404); res.end("Not found");
}

server.listen(PORT, () => console.log("DEV Lottery v3 server running on :" + PORT + " (" + store.engine + ")"));

function shutdown() {
  server.close(() => { store.close(); process.exit(0); });
  setTimeout(() => { store.close(); process.exit(0); }, 2000).unref();
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
