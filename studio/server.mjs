// Studio : tableau de bord local de la chaîne (suivi des épisodes + lancement des commandes du dépôt).
//   node studio/server.mjs            → http://localhost:4321
//   node studio/server.mjs --open     ouvre aussi le navigateur
//   Sous Windows : double-cliquer sur Studio.cmd (ou le raccourci « Studio vidéos » du bureau).
//   PORT=5000 node studio/server.mjs
// Aucune dépendance. Écoute uniquement sur 127.0.0.1. Seules les commandes listées dans ACTIONS peuvent être lancées.
import fs from "node:fs";
import fsp from "node:fs/promises";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const EPISODES = path.join(root, "episodes");
const PORT = +process.env.PORT || 4321;
const WIN = process.platform === "win32";
const PY = process.env.PYTHON || (WIN ? "python" : "python3");
const SETUP_HINT = WIN ? "double-cliquer sur Installer.cmd" : "bash tools/setup.sh";
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,59}$/;
const workersAuto = () => +process.env.FACELESS_WORKERS || Math.max(4, Math.floor(os.availableParallelism() / 2));

// ───────────────────────── état d'un épisode, lu sur le disque ─────────────────────────
const exists = (p) => fs.existsSync(p);
const read = (p, d = "") => { try { return fs.readFileSync(p, "utf8"); } catch { return d; } };
const json = (p, d = null) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return d; } };
const mtime = (p) => { try { return fs.statSync(p).mtimeMs; } catch { return 0; } };
const size = (p) => { try { return fs.statSync(p).size; } catch { return 0; } };
const ls = (d, re = /./) => { try { return fs.readdirSync(d).filter((f) => re.test(f)).sort(); } catch { return []; } };
const MEDIA_EXT = /\.(mp4|mov|m4a|mp3|wav|aac|ogg|webm|mkv|flac|3gp)$/i;

function parseScript(txt) {
  const raw = txt.replace(/<!--[\s\S]*?-->/g, "");
  const parts = [];
  let cur = null;
  for (const line of raw.split("\n")) {
    const m = line.trim().match(/^##\s+(\d+)\s*[—–-]\s*(.+)$/);
    if (m) { cur = { id: m[1].padStart(2, "0"), label: m[2].trim(), words: 0, body: "" }; parts.push(cur); continue; }
    if (!cur || line.trim().startsWith(">")) continue;
    cur.body += line + "\n";
    cur.words += line.split(/\s+/).filter(Boolean).length;
  }
  return parts;
}

function latestMtime(dir, depth = 2) {
  let m = mtime(dir);
  if (depth <= 0) return m;
  for (const f of ls(dir)) {
    if (f === "node_modules") continue;
    const p = path.join(dir, f);
    try { m = Math.max(m, fs.statSync(p).isDirectory() ? latestMtime(p, depth - 1) : mtime(p)); } catch { /* fichier disparu */ }
  }
  return m;
}

function episodeState(slug) {
  const ep = path.join(EPISODES, slug);
  const mdir = path.join(ep, "motion"), build = path.join(mdir, "build"), pre = path.join(build, "preflight"), out = path.join(ep, "out");
  const cfg = json(path.join(ep, "config.json"), {});
  const studio = json(path.join(ep, "studio.json"), {});
  const script = read(path.join(ep, "script.md"));
  const parts = parseScript(script);
  const realParts = parts.filter((p) => p.words > 5 && p.body.trim() !== "Texte.");
  const words = realParts.reduce((a, p) => a + p.words, 0);
  const ids = parts.map((p) => p.id);

  const research = read(path.join(ep, "notes", "recherche.md"));
  const facts = research.split("\n").filter((l) => /^\|.*(✅|⚠️|❌|🔎)/.test(l));
  const factsBad = facts.filter((l) => /❌/.test(l)).length;
  const factsCheck = facts.filter((l) => /🔎/.test(l)).length;

  const recs = ls(path.join(ep, "recordings"), MEDIA_EXT);
  const recIds = new Set(recs.map((f) => f.slice(0, 2)));
  const voices = ls(path.join(ep, "audio"), /^\d+\.mp3$/).map((f) => f.slice(0, 2));
  const tl = json(path.join(build, "timeline.json"));
  const scenes = ls(mdir, /^\d+_.+\.js$/).filter((f) => !f.startsWith("00_"));
  const sceneIds = new Set(scenes.map((f) => f.slice(0, 2)));
  const music = ls(path.join(build, "audio", "music"), /\.mp3$/);
  const sfx = ls(path.join(build, "audio", "sfx"), /\.mp3$/);
  const shortsDef = json(path.join(mdir, "shorts.json"), []);
  const etat = json(path.join(pre, "etat.json"));
  const valide = json(path.join(pre, "valide.json"));
  const planches = ls(pre, /^planche_.*\.(png|jpg)$/);
  const video = path.join(build, "video.mp4");
  const videoOk = exists(video) && valide && mtime(video) >= mtime(path.join(pre, "valide.json"));
  const finalName = `${slug}_1080p_youtube.mp4`;
  const outFiles = ls(out, /\.(mp4|srt|txt|m4a)$/);
  const shorts = ls(path.join(out, "shorts"), /\.mp4$/);
  const publication = read(path.join(ep, "notes", "publication.md"));

  const all = (need, have) => need.length > 0 && need.every((id) => have.has(id));
  const S = [];
  const step = (key, label, done, detail, who, partial = false) => S.push({ key, label, done: !!done, partial: !!partial && !done, detail, who });
  step("recherche", "Recherche", facts.length >= 3,
    facts.length ? `${facts.length} faits notés${factsBad ? ` · ${factsBad} ❌` : ""}${factsCheck ? ` · ${factsCheck} 🔎 à vérifier` : ""}` : "fiche de recherche vide",
    "claude", facts.length > 0);
  step("script", "Script", realParts.length >= 2 && realParts.length === parts.length,
    realParts.length ? `${realParts.length} parties · ${words} mots · ≈ ${Math.round(words / 150)} min` : "script à écrire",
    "claude", realParts.length > 0);
  step("enregistrement", "Enregistrement", all(ids, recIds),
    recs.length ? `${recIds.size}/${ids.length} parties enregistrées` : "aucun enregistrement dans recordings/", "vous", recs.length > 0);
  step("voix", "Voix", all(ids, new Set(voices)) && !!tl,
    voices.length ? `${voices.length}/${ids.length} parties importées${tl ? ` · durée ${fmtDur(tl.duration)}` : " · timeline à construire"}` : "voix non importée",
    "claude", voices.length > 0);
  step("motion", "Motion", all(ids, sceneIds) && music.length > 0,
    `${sceneIds.size}/${ids.length} scènes · ${music.length} musiques · ${sfx.length} bruitages`, "claude", scenes.length > 0);
  step("controle", "Contrôle", !!valide,
    valide ? "contrôle validé : rendu autorisé" : etat?.ok ? `contrôle réussi (${planches.length} planches) : à relire puis valider` : etat ? "dernier contrôle en échec" : "contrôle pas encore lancé",
    "vous", !!etat?.ok);
  step("rendu", "Rendu", videoOk,
    exists(video) ? `video.mp4 · ${mib(size(video))}${videoOk ? "" : " (antérieure à la dernière validation)"}` : "pas encore rendu", "machine");
  step("livraison", "Livraison", outFiles.includes(finalName),
    outFiles.includes(finalName) ? `${mib(size(path.join(out, finalName)))} · ${shorts.length} Shorts` : "fichiers finaux pas encore produits", "machine", outFiles.length > 0);
  const minis = ls(path.join(out, "miniatures"), /^[^_].*\.(png|jpg)$/).filter((f) => !f.includes("_petit"));
  step("miniature", "Miniature", minis.length > 0,
    minis.length ? `${minis.length} miniature${minis.length > 1 ? "s" : ""} prête${minis.length > 1 ? "s" : ""}` : "à créer à partir d'un modèle", "claude");
  step("publication", "Publication", !!studio.published,
    studio.published ? `publiée le ${new Date(studio.published).toLocaleDateString("fr-FR")}` : "à publier sur YouTube", "vous", publication.length > 400);
  if (studio.published) S.forEach((s) => { s.done = true; s.partial = false; });

  const doneN = S.filter((s) => s.done).length;
  const current = S.find((s) => !s.done)?.key || "publication";
  const lastMini = [...minis].sort((x, y) => mtime(path.join(out, "miniatures", y)) - mtime(path.join(out, "miniatures", x)))[0];
  const thumb = (lastMini ? `out/miniatures/${lastMini}` : null)
    || ["miniature.png", "miniature.jpg"].map((f) => `out/${f}`).find((f) => exists(path.join(ep, f)))
    || (planches.length ? `motion/build/preflight/${planches[0]}` : null);
  return {
    slug, title: cfg.title || slug, steps: S, current, progress: Math.round((doneN / S.length) * 100),
    modified: latestMtime(ep), duration: tl?.duration || etat?.total_s || (words ? (words / 150) * 60 : 0), estimated: !tl && !etat,
    thumb, published: studio.published || null, youtube: studio.youtube || "",
    miniatures: minis.map((f) => ({ file: `out/miniatures/${f}`, mtime: mtime(path.join(out, "miniatures", f)) })).sort((x, y) => y.mtime - x.mtime),
    parts: parts.map((p) => ({ id: p.id, label: p.label, words: p.words, rec: recIds.has(p.id), voice: voices.includes(p.id), scene: sceneIds.has(p.id) })),
    planches, outFiles, shorts, shortsDef: Array.isArray(shortsDef) ? shortsDef.map((s) => ({ id: s.id, native: !!s.native, title: (s.title || []).join(" ").replace(/\*/g, "") })) : [],
    hasVideo: exists(video), hasExtracts: ls(build, /^extrait_.*\.mp4$/), recordings: recs,
    intro: { conf: exists(path.join(ep, "intro", "intro.json")), video: exists(path.join(build, "intro.mp4")) ? mtime(path.join(build, "intro.mp4")) : 0,
      planche: exists(path.join(build, "intro", "planche.jpg")) ? mtime(path.join(build, "intro", "planche.jpg")) : 0,
      images: ls(path.join(ep, "intro", "images"), /\.jpg$/).length },
    validated: !!valide, preflightOk: !!etat?.ok, factsBad, factsCheck,
  };
}
const fmtDur = (s) => `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, "0")}`;
const mib = (n) => (n > 1024 ** 3 ? `${(n / 1024 ** 3).toFixed(1)} Go` : `${Math.round(n / 1024 ** 2)} Mo`);
const listEpisodes = () => ls(EPISODES).filter((s) => SLUG_RE.test(s) && exists(path.join(EPISODES, s, "config.json")));

// ───────────────────────── commandes autorisées ─────────────────────────
const ACTIONS = {
  setup:       { label: "Préparer l'environnement", global: true,
    cmd: () => (WIN ? ["powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "tools\\setup.ps1", "-Auto"]] : ["bash", ["tools/setup.sh"]]) },
  timeline:    { label: "Construire la timeline", cmd: (s) => [PY, ["motion/build_timeline.py", s]] },
  gen_audio:   { label: "Générer musiques et bruitages (ElevenLabs)", cmd: (s) => [PY, ["motion/gen_audio.py", s]] },
  cuecheck:    { label: "Vérifier les repères", cmd: (s) => ["node", ["motion/cuecheck.mjs", s]] },
  intro:       { label: "Rendu de l'intro", cmd: (s) => ["node", ["motion/intro.mjs", s]] },
  intro_planche: { label: "Planche de l'intro", cmd: (s) => ["node", ["motion/intro.mjs", s, "--planche"]] },
  intro_images: { label: "Images de l'intro", cmd: (s) => [PY, ["tools/intro_images.py", "restaurer", s]] },
  check:       { label: "Contrôle rapide du dessin", cmd: (s) => ["node", ["motion/render.mjs", s, "--check"]] },
  preflight:   { label: "Contrôle complet avant rendu", cmd: (s) => [PY, ["motion/preflight.py", s]] },
  valider:     { label: "Valider le contrôle", cmd: (s) => [PY, ["motion/preflight.py", s, "--valider"]] },
  extrait:     { label: "Extrait de test", cmd: (s, o) => ["node", ["motion/render.mjs", s, "--from", num(o.from, 0), "--to", num(o.to, 60), "--workers", num(o.workers, workersAuto())]] },
  rendu:       { label: "Rendu complet", cmd: (s, o) => ["node", ["motion/render.mjs", s, "--workers", num(o.workers, workersAuto())]] },
  livrer:      { label: "Livraison (mixage, compression, Shorts)", cmd: (s) => [PY, ["motion/deliver.py", s]] },
  shorts:      { label: "Shorts seulement", cmd: (s) => ["node", ["motion/shorts.mjs", s]] },
};
const num = (v, d) => String(Number.isFinite(+v) && +v >= 0 && v !== "" && v != null ? Math.round(+v * 100) / 100 : d);

const jobs = new Map();
let jobSeq = 0;
function startJob(action, slug, opts = {}) {
  const A = ACTIONS[action];
  if (!A) throw httpErr(400, "action inconnue");
  if (!A.global && !listEpisodes().includes(slug)) throw httpErr(404, "épisode introuvable");
  const running = [...jobs.values()].find((j) => j.status === "en cours");
  if (running) throw httpErr(409, `une tâche est déjà en cours : « ${running.label} » (${running.slug || "système"})`);
  const [bin, args] = A.cmd(slug, opts);
  const id = String(++jobSeq);
  const job = { id, action, label: A.label, slug: A.global ? null : slug, cmd: [bin, ...args].join(" "), status: "en cours",
    code: null, start: Date.now(), end: null, lines: [], progress: null, listeners: new Set() };
  // Linux : groupe de processus à part pour que « Arrêter » coupe aussi Chromium, ffmpeg… (Windows : taskkill /T)
  const proc = spawn(bin, args, { cwd: root, detached: !WIN, windowsHide: true,
    env: { ...process.env, PYTHONUNBUFFERED: "1", PYTHONUTF8: "1", FORCE_COLOR: "0" } });
  job.proc = proc;
  const push = (chunk) => {
    for (const line of chunk.toString().split(/\r?\n|\r/)) {
      if (!line.trim()) continue;
      job.lines.push(line);
      if (job.lines.length > 4000) job.lines.splice(0, 1000);
      const m = line.match(/(\d+)\/(\d+) images.*reste ~([\d.]+) min/);
      if (m) job.progress = { pct: Math.round((+m[1] / +m[2]) * 100), reste: +m[3] };
      for (const l of job.listeners) l({ type: "line", line, progress: job.progress });
    }
  };
  proc.stdout.on("data", push);
  proc.stderr.on("data", push);
  proc.on("error", (e) => push(`✗ impossible de lancer ${bin} : ${e.message}`));
  proc.on("close", (code) => {
    job.code = code; job.end = Date.now();
    job.status = job.stopped ? "arrêtée" : code === 0 ? "terminée" : "échec";
    if (code === 0 && /^(rendu|extrait)$/.test(action)) job.progress = { pct: 100, reste: 0 };
    for (const l of job.listeners) l({ type: "end", status: job.status, code });
    job.listeners.clear();
    const old = [...jobs.keys()].slice(0, -30); old.forEach((k) => jobs.delete(k));
  });
  jobs.set(id, job);
  return job;
}
const jobView = (j) => ({ id: j.id, action: j.action, label: j.label, slug: j.slug, cmd: j.cmd, status: j.status, code: j.code,
  start: j.start, end: j.end, progress: j.progress });

// ───────────────────────── système ─────────────────────────
function which(bin) {
  return WIN ? spawnSync("where", [bin], { encoding: "utf8", windowsHide: true }).status === 0
    : spawnSync("bash", ["-lc", `command -v ${bin}`], { encoding: "utf8" }).status === 0;
}
function systemInfo() {
  const pyMods = spawnSync(PY, ["-c", "import numpy, requests, PIL, scipy, soundfile"], { encoding: "utf8" }).status === 0;
  const pw = spawnSync("node", ["-e", "require('playwright')"], { cwd: path.join(root, "motion"), encoding: "utf8" }).status === 0;
  const env = read(path.join(root, ".env"));
  const key = !!process.env.ELEVENLABS_API_KEY || /^ELEVENLABS_API_KEY=.+/m.test(env) || exists("/root/.ccr/README.md");
  const checks = [
    { name: "ffmpeg", ok: which("ffmpeg"), hint: SETUP_HINT },
    { name: "Python + modules", ok: pyMods, hint: SETUP_HINT },
    { name: "Polices Inter (dans le dépôt)", ok: exists(path.join(root, "assets", "fonts", "inter", "Inter-Bold.otf")), hint: "git pull" },
    { name: "Cartes et pictogrammes", ok: exists(path.join(root, "motion", "build", "static.js")), hint: SETUP_HINT },
    { name: "Playwright + Chromium", ok: pw, hint: SETUP_HINT },
    { name: "Clé ElevenLabs (.env)", ok: key, hint: WIN ? "relancer Installer.cmd et saisir la clé" : "ajouter ELEVENLABS_API_KEY=… dans .env" },
    { name: "Claude Code", ok: which("claude"), hint: SETUP_HINT },
    { name: "Blender (plans 3D réalistes, facultatif)", ok: spawnSync(PY, [path.join(root, "motion", "blender_rendu.py"), "--ou"], { encoding: "utf8", windowsHide: true }).status === 0,
      hint: WIN ? "relancer Installer.cmd (ou winget install BlenderFoundation.Blender)" : "installer Blender (blender.org) ou définir BLENDER=…" },
  ];
  if (WIN) checks.push({ name: "Python en UTF-8 (accents)", ok: process.env.PYTHONUTF8 === "1", hint: SETUP_HINT + ", puis relancer le Studio" });
  if (WIN) checks.push({ name: "Dossier hors OneDrive", ok: !/onedrive/i.test(root), hint: "déplacer le dépôt dans C:\\Users\\<vous>\\faceless" });
  let disk = null;
  try { const s = fs.statfsSync(root); disk = { free: s.bavail * s.bsize, total: s.blocks * s.bsize }; } catch { /* ignoré */ }
  return { cpu: os.cpus()[0]?.model?.trim() || "?", threads: os.availableParallelism(), workers: workersAuto(),
    ram: os.totalmem(), win: WIN, root, disk, checks, branch: spawnSync("git", ["branch", "--show-current"], { cwd: root, encoding: "utf8" }).stdout.trim() };
}
async function dirSize(d) {
  let n = 0;
  for (const e of await fsp.readdir(d, { withFileTypes: true }).catch(() => [])) {
    const p = path.join(d, e.name);
    n += e.isDirectory() ? await dirSize(p) : (await fsp.stat(p).catch(() => ({ size: 0 }))).size;
  }
  return n;
}

function openInOS(p) {
  if (WIN) {
    spawn("explorer.exe", [p], { detached: true, stdio: "ignore" }).on("error", () => {}).unref();
  } else {
    spawn(process.platform === "darwin" ? "open" : "xdg-open", [p], { detached: true, stdio: "ignore" }).on("error", () => {}).unref();
  }
}

// ───────────────────────── modèles de miniature (assets/miniatures/modeles.json, lu par /miniature) ─────────────────────────
const MODELS = path.join(root, "assets", "miniatures", "modeles.json");
const readModels = () => { const l = json(MODELS, []); return Array.isArray(l) ? l : []; };
function writeModels(list) {
  fs.mkdirSync(path.dirname(MODELS), { recursive: true });
  const tmp = MODELS + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, MODELS);
}
const slugify = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

// ───────────────────────── fichiers éditables ─────────────────────────
const EDITABLE = ["script.md", "notes/recherche.md", "notes/publication.md"];
const READABLE = [...EDITABLE, "notes/transcription_brute.md", "motion/build/preflight/textes.txt", "out/chapitres.txt", "config.json"];

function safeEpPath(slug, rel) {
  if (!listEpisodes().includes(slug)) throw httpErr(404, "épisode introuvable");
  const ep = path.join(EPISODES, slug);
  const p = path.resolve(ep, rel || "");
  if (p !== ep && !p.startsWith(ep + path.sep)) throw httpErr(400, "chemin refusé");
  return p;
}

// ───────────────────────── HTTP ─────────────────────────
const httpErr = (status, message) => Object.assign(new Error(message), { status });
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".m4a": "audio/mp4",
  ".mp3": "audio/mpeg", ".wav": "audio/wav", ".srt": "text/plain; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".json": "application/json" };

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "content-type": type, "cache-control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let b = ""; req.on("data", (c) => { b += c; if (b.length > 5e6) req.destroy(); });
    req.on("end", () => { try { resolve(b ? JSON.parse(b) : {}); } catch { reject(httpErr(400, "JSON invalide")); } });
  });
}
function serveFile(req, res, p) {
  let st;
  try { st = fs.statSync(p); } catch { return send(res, 404, { error: "fichier introuvable" }); }
  if (!st.isFile()) return send(res, 404, { error: "fichier introuvable" });
  const type = TYPES[path.extname(p).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
  if (range) {
    const a = range[1] ? +range[1] : 0, b = range[2] ? Math.min(+range[2], st.size - 1) : st.size - 1;
    res.writeHead(206, { "content-type": type, "content-range": `bytes ${a}-${b}/${st.size}`, "accept-ranges": "bytes", "content-length": b - a + 1 });
    return fs.createReadStream(p, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { "content-type": type, "content-length": st.size, "accept-ranges": "bytes", "cache-control": "no-store" });
  fs.createReadStream(p).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    // protection contre les requêtes envoyées par d'autres sites ouverts dans le navigateur
    const origin = req.headers.origin;
    if (req.method !== "GET" && origin && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return send(res, 403, { error: "origine refusée" });
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || "")) return send(res, 403, { error: "hôte refusé" });

    const url = new URL(req.url, "http://localhost");
    const seg = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);

    if (seg[0] !== "api" && seg[0] !== "media") {
      const f = seg.length ? seg.join("/") : "index.html";
      if (!/^[\w.-]+$/.test(f)) return send(res, 404, { error: "introuvable" });
      return serveFile(req, res, path.join(here, "public", f));
    }
    if (seg[0] === "media") return serveFile(req, res, safeEpPath(seg[1], seg.slice(2).join("/")));

    const [, a, slug, b, c] = seg;
    const M = req.method;
    if (a === "system" && M === "GET") {
      return send(res, 200, { ...systemInfo(), episodesSize: await dirSize(EPISODES) });
    }
    if (a === "jobs" && !slug && M === "GET") return send(res, 200, [...jobs.values()].map(jobView).reverse());
    if (a === "jobs" && slug && !b && M === "GET") {
      const j = jobs.get(slug); if (!j) throw httpErr(404, "tâche inconnue");
      return send(res, 200, { ...jobView(j), lines: j.lines.slice(-1500) });
    }
    if (a === "jobs" && slug && b === "stream") {
      const j = jobs.get(slug); if (!j) throw httpErr(404, "tâche inconnue");
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store", connection: "keep-alive" });
      const emit = (ev) => res.write(`data: ${JSON.stringify(ev)}\n\n`);
      emit({ type: "init", job: jobView(j), lines: j.lines.slice(-1500) });
      if (j.status !== "en cours") { emit({ type: "end", status: j.status, code: j.code }); return res.end(); }
      const l = (ev) => { emit(ev); if (ev.type === "end") res.end(); };
      j.listeners.add(l);
      const ka = setInterval(() => res.write(": ka\n\n"), 15000);
      req.on("close", () => { clearInterval(ka); j.listeners.delete(l); });
      return;
    }
    if (a === "jobs" && slug && b === "stop" && M === "POST") {
      const j = jobs.get(slug); if (!j) throw httpErr(404, "tâche inconnue");
      if (j.status === "en cours") { j.stopped = true; killTree(j.proc, "SIGTERM"); setTimeout(() => j.status === "en cours" && killTree(j.proc, "SIGKILL"), 5000); }
      return send(res, 200, jobView(j));
    }
    if (a === "actions" && M === "POST") {
      const body = await readBody(req);
      return send(res, 200, jobView(startJob(slug, body.slug, body.options || {})));
    }
    if (a === "episodes" && !slug && M === "GET") {
      return send(res, 200, listEpisodes().map(episodeState).sort((x, y) => y.modified - x.modified)
        .map(({ steps, parts, ...e }) => ({ ...e, step: steps.find((s) => s.key === e.current)?.label })));
    }
    if (a === "episodes" && !slug && M === "POST") {
      const { title, slug: s } = await readBody(req);
      if (!title?.trim()) throw httpErr(400, "titre manquant");
      if (s && !SLUG_RE.test(s)) throw httpErr(400, "identifiant invalide (minuscules, chiffres, tirets)");
      const r = spawnSync(PY, ["tools/new_episode.py", title.trim(), ...(s ? [s] : [])], { cwd: root, encoding: "utf8" });
      if (r.status) throw httpErr(400, (r.stderr || r.stdout || "échec").trim().split("\n").pop());
      const made = (r.stdout.match(/épisode créé : (.+)/) || [])[1];
      return send(res, 200, { slug: made ? path.basename(made.trim()) : s });
    }
    if (a === "episodes" && slug && !b && M === "GET") {
      if (!listEpisodes().includes(slug)) throw httpErr(404, "épisode introuvable");
      return send(res, 200, episodeState(slug));
    }
    if (a === "episodes" && slug && b === "file") {
      const rel = url.searchParams.get("path") || "";
      if (!READABLE.includes(rel)) throw httpErr(400, "fichier non autorisé");
      const p = safeEpPath(slug, rel);
      if (M === "GET") return send(res, 200, { path: rel, content: read(p), mtime: mtime(p), editable: EDITABLE.includes(rel), exists: exists(p) });
      if (M === "PUT") {
        if (!EDITABLE.includes(rel)) throw httpErr(400, "fichier en lecture seule");
        const { content, mtime: m } = await readBody(req);
        if (typeof content !== "string") throw httpErr(400, "contenu manquant");
        if (m && Math.abs(mtime(p) - m) > 1) throw httpErr(409, "le fichier a été modifié entre-temps (par Claude ?) : rechargez-le avant d'enregistrer");
        fs.writeFileSync(p, content, "utf8");
        return send(res, 200, { mtime: mtime(p) });
      }
    }
    if (a === "episodes" && slug && b === "studio" && M === "PUT") {
      const p = safeEpPath(slug, "studio.json");
      const body = await readBody(req);
      const cur = json(p, {});
      if ("published" in body) cur.published = body.published ? new Date().toISOString() : null;
      if ("youtube" in body) cur.youtube = String(body.youtube || "").slice(0, 300);
      fs.writeFileSync(p, JSON.stringify(cur, null, 1) + "\n");
      return send(res, 200, cur);
    }
    if (a === "modeles") {
      if (M === "GET" && !slug) return send(res, 200, readModels());
      if (M === "POST" && !slug) {
        const { nom, prompt } = await readBody(req);
        const list = readModels();
        const base = slugify(nom || "modele") || "modele";
        let id = base; for (let i = 2; id === "nouveau" || list.some((m) => m.id === id); i++) id = `${base}-${i}`;
        const now = new Date().toISOString();
        const m = { id, nom: String(nom || "Nouveau modèle").slice(0, 80), prompt: String(prompt || ""), cree: now, modifie: now };
        writeModels([...list, m]);
        return send(res, 200, m);
      }
      const list = readModels(), i = list.findIndex((m) => m.id === slug);
      if (i < 0) throw httpErr(404, "modèle introuvable");
      if (M === "GET") return send(res, 200, list[i]);
      if (M === "PUT") {
        const { nom, prompt } = await readBody(req);
        if (nom != null) list[i].nom = String(nom).slice(0, 80) || list[i].nom;
        if (prompt != null) list[i].prompt = String(prompt).slice(0, 20000);
        list[i].modifie = new Date().toISOString();
        writeModels(list);
        return send(res, 200, list[i]);
      }
      if (M === "DELETE") { list.splice(i, 1); writeModels(list); return send(res, 200, { ok: true }); }
    }
    if (a === "claude" && M === "POST") {
      if (!WIN) throw httpErr(400, "disponible sous Windows : ailleurs, lancez « claude » dans le dossier du dépôt");
      if (!which("claude")) throw httpErr(400, "Claude Code n'est pas installé : double-cliquez sur Installer.cmd");
      // ligne de commande passée telle quelle : « start » exige un titre entre guillemets avant le programme
      spawn("cmd.exe", [`/c start "Claude Code" "${path.join(root, "Lancer-Claude.cmd")}"`],
        { cwd: root, detached: true, stdio: "ignore", windowsVerbatimArguments: true }).on("error", () => {}).unref();
      return send(res, 200, { ok: true });
    }
    if (a === "episodes" && slug && b === "open" && M === "POST") {
      const { path: rel } = await readBody(req);
      const p = safeEpPath(slug, rel || "");
      if (!exists(p)) throw httpErr(404, "dossier introuvable");
      openInOS(p);
      return send(res, 200, { ok: true });
    }
    void c;
    throw httpErr(404, "route inconnue");
  } catch (e) {
    send(res, e.status || 500, { error: e.message });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  const u = `http://localhost:${PORT}`;
  console.log(`Studio prêt : ${u}   (Ctrl+C pour arrêter)`);
  if (process.argv.includes("--open")) {
    if (WIN) spawn("cmd.exe", ["/c", "start", "", u], { detached: true, stdio: "ignore", windowsHide: true }).on("error", () => {}).unref();
    else spawn(process.platform === "darwin" ? "open" : "xdg-open", [u], { detached: true, stdio: "ignore" }).on("error", () => {}).unref();
  }
});
function killTree(proc, sig) {
  if (WIN) { spawnSync("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { windowsHide: true }); return; }
  try { process.kill(-proc.pid, sig); } catch { try { proc.kill(sig); } catch { /* déjà fini */ } }
}
const stopAll = () => { for (const j of jobs.values()) if (j.status === "en cours") killTree(j.proc, "SIGTERM"); process.exit(0); };
process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);
