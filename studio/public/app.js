// Studio — interface (sans dépendance). Données : API de studio/server.mjs.
"use strict";
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (ms) => new Date(ms).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
const fmtDur = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const gb = (n) => (n >= 1024 ** 3 ? `${(n / 1024 ** 3).toFixed(1)} Go` : `${Math.round(n / 1024 ** 2)} Mo`);

async function api(url, opts = {}) {
  const r = await fetch(url, { ...opts, headers: { "content-type": "application/json" }, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || `erreur ${r.status}`);
  return data;
}
function toast(msg, bad = false) {
  const d = document.createElement("div");
  d.textContent = msg; if (bad) d.className = "bad";
  $("#toast").append(d); setTimeout(() => d.remove(), bad ? 7000 : 3500);
}
const media = (slug, rel) => `/media/${encodeURIComponent(slug)}/${rel.split("/").map(encodeURIComponent).join("/")}`;
const initials = (t) => t.replace(/^(comment|pourquoi|quand)\s+/i, "").split(/\s+/)[0].slice(0, 12);
function thumbStyle(e) {
  if (e.thumb) return `background-image:url('${media(e.slug, e.thumb)}')`;
  let h = 0; for (const c of e.slug) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `background:linear-gradient(135deg,hsl(${h} 70% 42%),hsl(${(h + 40) % 360} 75% 22%))`;
}

// ───────────────────────── mini-markdown (lecture des notes et du script) ─────────────────────────
function md(src) {
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s)<]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  const lines = src.replace(/<!--[\s\S]*?-->/g, "").split("\n");
  let html = "", para = [], list = null, table = null;
  const flush = () => {
    if (para.length) { html += `<p>${inline(para.join(" "))}</p>`; para = []; }
    if (list) { html += `<${list.t}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.t}>`; list = null; }
    if (table) {
      const rows = table.filter((r) => !/^\s*\|?\s*:?-{2,}/.test(r)).map((r) => r.replace(/^\s*\||\|\s*$/g, "").split("|"));
      html += `<table>${rows.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${inline(c.trim())}</td>` : `<th>${inline(c.trim())}</th>`)).join("")}</tr>`).join("")}</table>`;
      table = null;
    }
  };
  for (const l of lines) {
    const t = l.trim();
    let m;
    if (!t) { flush(); continue; }
    if (t.startsWith("|")) { if (!table) { flush(); table = []; } table.push(t); continue; }
    if ((m = t.match(/^(#{1,3})\s+(.*)/))) { flush(); html += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`; continue; }
    if (t.startsWith(">")) { flush(); html += `<blockquote>${inline(t.replace(/^>\s?/, ""))}</blockquote>`; continue; }
    if ((m = t.match(/^([-*]|\d+\.)\s+(.*)/))) {
      const tp = /\d/.test(m[1]) ? "ol" : "ul";
      if (para.length || table) flush();
      if (!list || list.t !== tp) { if (list) flush(); list = { t: tp, items: [] }; }
      list.items.push(m[2]); continue;
    }
    if (list) flush();
    para.push(t);
  }
  flush();
  return html;
}

// ───────────────────────── tâches (console en bas de page) ─────────────────────────
let stream = null, currentJob = null, onJobEnd = null;
function consoleHTML() { return `<div class="console" id="console" hidden></div>`; }
function showJob(job, lines = []) {
  const box = $("#console"); if (!box) return;
  box.hidden = false;
  const cls = job.status === "en cours" ? "run" : job.status === "terminée" ? "ok" : "bad";
  box.innerHTML = `<div class="h"><span class="state ${cls}">${esc(job.status)}</span><b>${esc(job.label)}${job.slug ? ` · ${esc(job.slug)}` : ""}</b>
    <span id="eta" class="meta"></span>
    ${job.status === "en cours" ? `<button class="btn small danger" id="stop">Arrêter</button>` : `<button class="btn small" id="hide">Masquer</button>`}</div>
    <div class="bar" id="jbar" ${job.progress ? "" : "hidden"}><div style="width:${job.progress?.pct || 0}%"></div></div>
    <pre id="log"></pre>`;
  const log = $("#log");
  log.textContent = lines.join("\n");
  log.scrollTop = log.scrollHeight;
  setProgress(job.progress);
  $("#stop")?.addEventListener("click", async () => {
    if (!confirm("Arrêter cette tâche ?")) return;
    await api(`/api/jobs/${job.id}/stop`, { method: "POST" }).catch((e) => toast(e.message, true));
  });
  $("#hide")?.addEventListener("click", () => { box.hidden = true; });
}
function setProgress(p) {
  const bar = $("#jbar"); if (!bar || !p) return;
  bar.hidden = false; bar.firstElementChild.style.width = `${p.pct}%`;
  const eta = $("#eta"); if (eta) eta.textContent = `${p.pct} %${p.reste ? ` · reste ≈ ${p.reste.toFixed(1)} min` : ""}`;
}
function follow(job) {
  stream?.close();
  currentJob = job;
  let live = false;   // la tâche tournait quand on s'y est branché : sa fin déclenche notification + rafraîchissement
  stream = new EventSource(`/api/jobs/${job.id}/stream`);
  stream.onmessage = (m) => {
    const ev = JSON.parse(m.data);
    if (ev.type === "init") { currentJob = ev.job; live = ev.job.status === "en cours"; showJob(ev.job, ev.lines); }
    if (ev.type === "line") {
      const log = $("#log"); if (!log) return;
      const atEnd = log.scrollTop + log.clientHeight >= log.scrollHeight - 30;
      log.textContent += (log.textContent ? "\n" : "") + ev.line;
      if (atEnd) log.scrollTop = log.scrollHeight;
      setProgress(ev.progress);
    }
    if (ev.type === "end") {
      stream.close(); stream = null;
      currentJob = { ...currentJob, status: ev.status, code: ev.code };
      const log = $("#log")?.textContent.split("\n") || [];
      showJob(currentJob, log);
      if (!live) return;
      toast(`${currentJob.label} : ${ev.status}`, ev.status !== "terminée");
      onJobEnd?.(currentJob);
    }
  };
}
async function run(action, slug, options = {}) {
  try {
    const job = await api("/api/actions/" + action, { method: "POST", body: { slug, options } });
    follow(job);
    $("#console")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (e) { toast(e.message, true); }
}
async function attachRunningJob(filterSlug) {
  const list = await api("/api/jobs").catch(() => []);
  const j = list.find((x) => x.status === "en cours") || list.find((x) => x.slug === filterSlug);
  if (j && (j.status === "en cours" || filterSlug)) follow(j);
}

// ───────────────────────── pages ─────────────────────────
let SYS = null;
async function loadSystem() {
  SYS = await api("/api/system").catch(() => null);
  if (SYS) {
    const used = SYS.disk ? SYS.disk.total - SYS.disk.free : 0;
    $("#storage").innerHTML = `<b>Stockage</b>Épisodes : ${gb(SYS.episodesSize)}${SYS.disk ? `<br>${gb(SYS.disk.free)} libres` : ""}
      ${SYS.disk ? `<div class="bar"><div style="width:${Math.round((used / SYS.disk.total) * 100)}%"></div></div>` : ""}`;
  }
}

async function pageHome() {
  const eps = await api("/api/episodes");
  app.innerHTML = `
    <div class="top"><div class="grow"><h1>Bonjour 👋</h1><p>Prêt à créer la prochaine vidéo ?</p></div></div>
    <div class="hero"><div><h2>Créer une nouvelle vidéo</h2>
      <p>Lancez un nouveau projet et suivez chaque étape de la production, de l'idée à la publication.</p>
      <a class="btn primary" href="#/nouvelle">＋ Nouvelle vidéo</a></div>
      <div style="font-size:64px;opacity:.85">🎬</div></div>
    <div class="section-title"><h2>Mes vidéos</h2><span class="meta">${eps.length} épisode${eps.length > 1 ? "s" : ""}</span></div>
    <div class="list">${eps.length ? eps.map((e) => `
      <a class="ep" href="#/ep/${encodeURIComponent(e.slug)}">
        <div class="thumb" style="${thumbStyle(e)}">${e.thumb ? "" : esc(initials(e.title))}
          ${e.duration ? `<span class="d">${e.estimated ? "≈ " : ""}${fmtDur(e.duration)}</span>` : ""}</div>
        <div><h3>${esc(e.title)}</h3><div class="meta">🗓 Modifié le ${fmtDate(e.modified)}</div>
          <div style="display:flex;align-items:center;gap:12px"><div class="bar" style="flex:1"><div style="width:${e.progress}%"></div></div><span class="pct">${e.progress} %</span></div></div>
        <div>${e.published ? `<span class="badge ok">✓ Publiée</span>` : `<span class="badge">● ${esc(e.step)}</span>`}</div>
      </a>`).join("") : `<div class="empty">Aucun épisode pour l'instant.</div>`}</div>
    ${consoleHTML()}`;
  attachRunningJob();
}

function pageNew() {
  app.innerHTML = `
    <div class="top"><a class="back" href="#/" style="display:flex;align-items:center;justify-content:center">←</a>
      <div class="grow"><h1>Nouvelle vidéo</h1><p>Le dossier de l'épisode est créé ici ; Claude Code prend ensuite le relais.</p></div></div>
    <div class="card"><form class="form" id="f">
      <label>Titre de travail<input name="title" required placeholder="Comment Red Bull a vendu des ailes" autofocus></label>
      <label>Identifiant <small>(facultatif : minuscules, chiffres, tirets — sinon calculé à partir du titre)</small><input name="slug" placeholder="red-bull" pattern="[a-z0-9][a-z0-9-]*"></label>
      <div><button class="btn primary">Créer l'épisode</button></div>
    </form></div>`;
  $("#f").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    try {
      const r = await api("/api/episodes", { method: "POST", body: { title: fd.get("title"), slug: fd.get("slug") || undefined } });
      toast("Épisode créé");
      location.hash = `#/ep/${r.slug}`;
    } catch (e) { toast(e.message, true); }
  });
}

async function pageSystem() {
  await loadSystem();
  const s = SYS;
  if (!s) { app.innerHTML = `<div class="empty">Serveur injoignable.</div>`; return; }
  app.innerHTML = `
    <div class="top"><div class="grow"><h1>Machine</h1><p>${esc(s.root)}${s.branch ? ` · branche <b>${esc(s.branch)}</b>` : ""}</p></div>
      <button class="btn" id="setup">Préparer l'environnement</button></div>
    <div class="kpis">
      <div class="kpi"><small>Processeur</small><b style="font-size:15px">${esc(s.cpu)}</b></div>
      <div class="kpi"><small>Threads</small><b>${s.threads}</b></div>
      <div class="kpi"><small>Processus de rendu (auto)</small><b>${s.workers}</b></div>
      <div class="kpi"><small>Mémoire</small><b>${gb(s.ram)}</b></div>
      <div class="kpi"><small>Système</small><b>${s.win ? "Windows" : "Linux"}</b></div>
    </div>
    <div class="card"><h3 style="margin-bottom:14px">Vérifications</h3><div class="checks">
      ${s.checks.map((c) => `<div><span class="${c.ok ? "y" : ""}" style="${c.ok ? "" : "color:var(--bad);font-weight:700"}">${c.ok ? "✓" : "✗"}</span>${esc(c.name)}${c.ok ? "" : `<code>${esc(c.hint)}</code>`}</div>`).join("")}
    </div></div>
    ${consoleHTML()}`;
  $("#setup").addEventListener("click", () => run("setup"));
  onJobEnd = () => pageSystem();
  attachRunningJob();
}

// ───────────────────────── page d'un épisode ─────────────────────────
const STEPS = {
  recherche: { ico: "🔎", title: "Recherche sourcée", desc: "Angle, chronologie, chiffres clés : chaque fait avec sa source.",
    todo: ["Dans Claude Code, lancez la commande ci-contre : Claude cherche, propose 3 angles puis remplit la fiche de recherche.",
      "Points ❌ (erreur) et 🔎 (à vérifier) à régler avant l'enregistrement."], doc: "notes/recherche.md" },
  script: { ico: "📝", title: "Rédaction du script", desc: "Une partie « ## NN — Titre » = un enregistrement = un chapitre YouTube.",
    todo: ["Relisez et adaptez le texte à votre ton (modifiable ci-dessous ou dans Claude Code).", "Dites à Claude « le script me convient » pour passer à l'enregistrement."], doc: "script.md" },
  enregistrement: { ico: "🎙️", title: "Enregistrement de la voix", desc: "Un fichier par partie : 01.mp4, 02.mp4… (vidéo du téléphone ou audio).",
    todo: ["Même pièce, même distance du micro (20-30 cm), mode avion ; comptez 2 secondes avant de parler.",
      "Désactivez la réduction de bruit du téléphone (iPhone, Dictaphone : « Améliorer l'enregistrement »).",
      "Une erreur ? Pause, puis reprenez la phrase depuis le début : la reprise est coupée automatiquement.",
      "Déposez les fichiers dans le dossier « recordings » (bouton ci-dessous), puis dites à Claude « les enregistrements sont prêts »."] },
  voix: { ico: "🔊", title: "Import et vérification de la voix", desc: "Nettoyage, reprises coupées, timbre de la chaîne, vérification de chaque fait prononcé.",
    todo: ["Claude importe la voix et vous liste les phrases à réenregistrer éventuellement.", "Dernier moment pour toucher à la voix."] },
  motion: { ico: "🎬", title: "Motion design, musique et bruitages", desc: "Une scène par partie, une ambiance sonore marquée par partie, les Shorts.",
    todo: ["Claude présente le plan visuel et les idées de Shorts ; vous validez puis il produit les scènes.",
      "Les outils ci-dessous servent à vérifier ou relancer une partie du travail."] },
  controle: { ico: "✅", title: "Contrôle avant rendu", desc: "Toute la vidéo est dessinée image par image et vérifiée avant l'unique rendu final.",
    todo: ["Lancez le contrôle complet (ou laissez Claude le faire), puis regardez toutes les planches et les textes ci-dessous.",
      "Quand tout est bon : « Valider le contrôle ». Toute modification ultérieure annule la validation."] },
  rendu: { ico: "⚙️", title: "Rendu final 1080p", desc: "Le rendu utilise tous les cœurs du processeur ; il n'est possible qu'après validation du contrôle.",
    todo: ["Facultatif : un extrait de test de 60 s pour mesurer la vitesse.", "Puis le rendu complet. La console affiche l'avancement et le temps restant."] },
  livraison: { ico: "📦", title: "Livraison", desc: "Mixage, compression, sous-titres, chapitres, piste audio et les 3 Shorts.",
    todo: ["Lancez la livraison après le rendu.", "Les fichiers finaux sont dans le dossier « out » de l'épisode."] },
  miniature: { ico: "🖼️", title: "Création de la miniature", desc: "1280×720, dessinée en code par Claude en suivant le prompt du modèle choisi.",
    todo: ["Choisissez un modèle (page « Miniatures » pour en créer ou les modifier).",
      "« Créer avec Claude » copie la commande et ouvre Claude Code : collez-la (clic droit), puis Entrée.",
      "Claude vous montre les propositions ; demandez-lui les retouches dans la même fenêtre."] },
  publication: { ico: "🚀", title: "Publication", desc: "Titres, miniature, description et chapitres pour YouTube.",
    todo: ["Reprenez titre, description et chapitres ci-dessous.", "Une fois en ligne, marquez l'épisode comme publié."], doc: "notes/publication.md" },
};

let EP = null, SEL = null, DOC = null;
async function pageEpisode(slug, sel) {
  [EP] = await Promise.all([api(`/api/episodes/${encodeURIComponent(slug)}`), loadModels()]);
  if (!SYS) await loadSystem();
  SEL = sel && STEPS[sel] ? sel : EP.current;
  const idx = EP.steps.findIndex((s) => s.key === SEL);
  const st = EP.steps[idx], info = STEPS[SEL];
  app.innerHTML = `
    <div class="top"><a class="back" href="#/" style="display:flex;align-items:center;justify-content:center">←</a>
      <div class="grow"><h1>${esc(EP.title)}</h1><p>Projet : ${esc(EP.slug)} · ${EP.progress} % · modifié le ${fmtDate(EP.modified)}</p></div>
      <button class="btn" data-open="">📁 Ouvrir le dossier</button></div>
    <div class="stepper">${EP.steps.map((s, i) => `
      <a class="st ${s.done ? "done" : ""} ${s.key === EP.current && !s.done ? "cur" : ""} ${s.partial ? "partial" : ""} ${s.key === SEL ? "sel" : ""}"
         href="#/ep/${encodeURIComponent(EP.slug)}/${s.key}" title="${esc(s.detail)}">
        <span class="n">${s.done ? "✓" : i + 1}</span>${esc(s.label)}</a>`).join("")}</div>
    <div class="grid">
      <div>
        <div class="card">
          <div class="head"><div class="ico">${info.ico}</div>
            <div><h3>${idx + 1}. ${esc(info.title)}</h3><p>${esc(info.desc)}</p></div>
            <span class="badge ${st.done ? "ok" : st.partial ? "" : "grey"}" style="margin-left:auto">${st.done ? "✓ Terminé" : st.partial ? "◆ En cours" : "À faire"}</span></div>
          <div class="meta" style="font-size:14px">${esc(st.detail)}</div>
          <ul class="todo">${info.todo.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          ${stepActions(SEL)}
        </div>
        <div class="card" id="content">${stepContent(SEL)}</div>
        ${consoleHTML()}
      </div>
      <div>${sidePanel()}</div>
    </div>`;
  bindEpisode();
  if (info.doc) loadDoc(info.doc);
  onJobEnd = (j) => { if (j.slug === EP.slug) pageEpisode(EP.slug, SEL); };
  attachRunningJob(EP.slug);
}

function stepActions(k) {
  const v = EP.validated, w = SYS?.workers || 4;
  const A = (action, label, cls = "", dis = false, extra = "") => `<button class="btn ${cls}" data-run="${action}" ${dis ? "disabled" : ""} ${extra}>${label}</button>`;
  const O = (rel, label) => `<button class="btn" data-open="${rel}">📁 ${label}</button>`;
  switch (k) {
    case "enregistrement": return `<div class="actions">${O("recordings", "Ouvrir le dossier recordings")}</div>`;
    case "voix": return `<div class="actions">${A("timeline", "Reconstruire la timeline", "", !EP.parts.some((p) => p.voice))}</div>`;
    case "motion": return `<div class="actions">${A("gen_audio", "Générer musiques et bruitages")}${A("cuecheck", "Vérifier les repères")}${A("check", "Contrôle rapide du dessin")}</div>
      <div class="actions"><strong style="align-self:center">Intro</strong>
      ${EP.intro.conf ? `${A("intro_planche", "Planche de l'intro")}${A("intro", "Rendre l'intro (image + son)")}${EP.intro.images ? "" : A("intro_images", "Retélécharger les images")}`
        : `<button class="btn" id="intro-claude">✦ Créer l'intro avec Claude</button>`}</div>`;
    case "controle": return `<div class="actions">${A("preflight", "Lancer le contrôle complet", "primary")}
      ${A("valider", "Valider le contrôle", "", !EP.preflightOk || v, `data-confirm="Avez-vous regardé TOUTES les planches et relu les textes ? Le rendu complet sera autorisé."`)}
      ${v ? `<span class="badge ok">✓ Rendu autorisé</span>` : ""}</div>`;
    case "rendu": return `<div class="actions">
      <label>De <input id="from" type="number" min="0" value="0"> à <input id="to" type="number" min="1" value="60"> s</label>
      ${A("extrait", "Rendre l'extrait")}</div>
      <div class="actions"><label>Processus <input id="workers" type="number" min="1" max="64" value="${w}"></label>
      ${A("rendu", "Lancer le rendu complet", "primary", !v, `data-confirm="Lancer le rendu final complet ?"`)}
      ${v ? "" : `<span class="meta">Validez d'abord le contrôle (étape 6).</span>`}</div>`;
    case "livraison": return `<div class="actions">${A("livrer", "Lancer la livraison", "primary", !EP.hasVideo)}${A("shorts", "Refaire les Shorts seulement", "", !EP.hasVideo)}${O("out", "Ouvrir le dossier out")}</div>`;
    case "miniature": {
      if (!MODELS.length) return `<div class="actions"><a class="btn primary" href="#/miniatures">＋ Créer un premier modèle</a></div>`;
      const cur = curModel().id;
      return `<div class="actions"><label>Modèle <select id="modele" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;font:inherit">
        ${MODELS.map((m) => `<option value="${esc(m.id)}" ${m.id === cur ? "selected" : ""}>${esc(m.nom)}</option>`).join("")}</select></label>
        <button class="btn primary" id="mini-claude">✦ Créer avec Claude</button>
        <a class="btn" href="#/miniatures">Gérer les modèles</a>
        ${EP.miniatures.length ? O("out/miniatures", "Ouvrir le dossier") : ""}</div>
        <div class="copy" style="margin-top:8px"><code id="mini-cmd"></code></div>`;
    }
    case "publication": return `<div class="actions">
      <label>Lien YouTube <input id="yt" style="width:280px" value="${esc(EP.youtube)}" placeholder="https://youtu.be/…"></label>
      <button class="btn ${EP.published ? "" : "primary"}" id="pub">${EP.published ? "Marquer comme non publiée" : "✓ Marquer comme publiée"}</button></div>`;
    default: return "";
  }
}

function partsTable(col, label) {
  if (!EP.parts.length) return `<div class="meta">Aucune partie dans le script.</div>`;
  return `<table class="parts"><tr><th>Partie</th><th>Titre</th><th>Mots</th>${col ? `<th>${label}</th>` : ""}</tr>
    ${EP.parts.map((p) => `<tr><td>${p.id}</td><td>${esc(p.label)}</td><td>${p.words}</td>${col ? `<td class="${p[col] ? "y" : "x"}">${p[col] ? "✓" : "—"}</td>` : ""}</tr>`).join("")}</table>`;
}

function introBlock() {
  const I = EP.intro;
  if (!I.conf) return `<h3>Intro (~15 s)</h3><div class="meta" style="margin-bottom:16px">Pas encore d'intro : « Créer l'intro avec Claude » (œuvres de musées du domaine public animées, musique et bruitages, sans voix). Elle est placée automatiquement en tête à la livraison.</div>`;
  return `<h3>Intro (~15 s)</h3>
    ${I.video ? `<video controls preload="metadata" src="${media(EP.slug, "motion/build/intro.mp4")}?v=${Math.round(I.video)}" style="max-width:640px"></video>` : ""}
    ${I.planche ? `<a href="${media(EP.slug, "motion/build/intro/planche.jpg")}" target="_blank"><img src="${media(EP.slug, "motion/build/intro/planche.jpg")}?v=${Math.round(I.planche)}" style="max-width:640px;display:block;margin-top:8px;border-radius:8px"></a>` : ""}
    ${!I.video && !I.planche ? `<div class="meta">Intro définie (${I.images} images) : lancez la planche ou le rendu.</div>` : ""}<div style="height:16px"></div>`;
}

function stepContent(k) {
  const info = STEPS[k];
  if (info.doc) return `<div id="docbox"><div class="meta">Chargement…</div></div>${k === "script" ? `<h3 style="margin:18px 0 0">Parties</h3>${partsTable()}` : ""}`;
  if (k === "miniature") {
    const cur = curModel();
    return `${cur ? `<h3>Prompt du modèle « ${esc(cur.nom)} »</h3><pre class="doc" style="white-space:pre-wrap;max-height:200px">${esc(cur.prompt || "(prompt vide)")}</pre>` : ""}
      <h3 style="margin-top:16px">Miniatures de l'épisode (${EP.miniatures.length})</h3>
      ${EP.miniatures.length ? `<div class="gallery">${EP.miniatures.map((m) => `<a href="${media(EP.slug, m.file)}" target="_blank">
        <img loading="lazy" src="${media(EP.slug, m.file)}?v=${Math.round(m.mtime)}"><span>${esc(m.file.split("/").pop())} · ${fmtDate(m.mtime)}</span></a>`).join("")}</div>`
        : `<div class="meta">Aucune miniature pour l'instant.</div>`}`;
  }
  if (k === "enregistrement") return `<h3>Parties à enregistrer</h3>${partsTable("rec", "Enregistré")}
    ${EP.recordings.length ? `<p class="meta">Fichiers : ${EP.recordings.map(esc).join(", ")}</p>` : ""}`;
  if (k === "voix") return `<h3>Voix par partie</h3>${partsTable("voice", "Importée")}`;
  if (k === "motion") return `${introBlock()}<h3>Scènes par partie</h3>${partsTable("scene", "Scène")}
    <h3 style="margin-top:18px">Shorts prévus</h3>${EP.shortsDef.length ? `<table class="parts">${EP.shortsDef.map((s) => `<tr><td>${esc(s.id)}</td><td>${esc(s.title)}</td><td>${s.native ? "vertical natif" : "recadré"}</td></tr>`).join("")}</table>` : `<div class="meta">Aucun.</div>`}`;
  if (k === "controle") return `<div class="doc-bar"><h3 style="flex:1">Planches (${EP.planches.length})</h3>
      ${EP.planches.length ? `<button class="btn small" id="textes">Textes à l'écran</button>` : ""}</div>
    ${EP.planches.length ? `<div class="gallery">${EP.planches.map((p) => `<a href="${media(EP.slug, "motion/build/preflight/" + p)}" target="_blank"><img loading="lazy" src="${media(EP.slug, "motion/build/preflight/" + p)}"><span>${esc(p)}</span></a>`).join("")}</div>`
      : `<div class="meta">Les planches apparaîtront ici après le contrôle complet.</div>`}<div id="docbox"></div>`;
  if (k === "rendu") {
    const vids = [...(EP.hasVideo ? ["video.mp4"] : []), ...EP.hasExtracts];
    return vids.length ? vids.map((v) => `<h3 style="margin:4px 0 8px">${esc(v)}</h3><video controls preload="metadata" src="${media(EP.slug, "motion/build/" + v)}"></video>`).join("<br><br>")
      : `<div class="meta">Aucune vidéo rendue pour l'instant.</div>`;
  }
  if (k === "livraison") {
    const final = EP.outFiles.find((f) => f.endsWith("_1080p_youtube.mp4"));
    return `${final ? `<video controls preload="metadata" src="${media(EP.slug, "out/" + final)}"></video>` : ""}
      <h3 style="margin:14px 0 8px">Fichiers livrés</h3>
      <div class="files">${[...EP.outFiles.map((f) => `out/${f}`), ...EP.shorts.map((f) => `out/shorts/${f}`)].map((f) => `<a href="${media(EP.slug, f)}" target="_blank">${esc(f)}</a>`).join("") || `<span class="meta">Rien pour l'instant.</span>`}</div>`;
  }
  return "";
}

function sidePanel() {
  const cmd = `/start video "${EP.title.replace(/"/g, "'")}" episodes/${EP.slug}`;
  const res = [
    ["📝", "Script", "script"], ["🔎", "Recherche", "recherche"], ["🖼️", "Planches", "controle", EP.planches.length],
    ["🎞️", "Vidéo rendue", "rendu", EP.hasVideo ? "✓" : ""], ["📦", "Fichiers livrés", "livraison", EP.outFiles.length + EP.shorts.length], ["🖼️", "Miniatures", "miniature", EP.miniatures.length], ["🚀", "Publication", "publication"],
  ];
  return `
    <div class="card"><div class="head" style="margin-bottom:10px"><div class="ico">✦</div><div><h3>Claude Code</h3><p>Pour avancer ou reprendre cet épisode</p></div></div>
      <div class="copy"><code>${esc(cmd)}</code><button data-copy="${esc(cmd)}">Copier</button></div>
      ${SYS?.win ? `<div class="actions"><button class="btn primary" id="claude">✦ Ouvrir Claude Code</button></div>
        <p class="meta" style="margin:6px 0 0">Le bouton copie la commande et ouvre Claude Code : faites clic droit dans la fenêtre pour la coller, puis Entrée. Claude reprend là où l'épisode s'est arrêté.</p>`
      : `<p class="meta" style="margin:10px 0 0">Lancez <code>claude</code> dans le dossier du dépôt et collez la commande : Claude reprend là où l'épisode s'est arrêté.</p>`}</div>
    <div class="card"><h3 style="margin-bottom:6px">Ressources du projet</h3><div class="res">
      ${res.map(([i, l, k, c]) => `<a href="#/ep/${encodeURIComponent(EP.slug)}/${k}">${i} ${l}<span class="c">${c ?? ""} ›</span></a>`).join("")}
      <button data-open="">📁 Dossier de l'épisode<span class="c">›</span></button></div></div>`;
}

async function loadDoc(rel, view = "lecture") {
  const box = $("#docbox"); if (!box) return;
  try {
    DOC = await api(`/api/episodes/${encodeURIComponent(EP.slug)}/file?path=${encodeURIComponent(rel)}`);
  } catch (e) { box.innerHTML = `<div class="meta">${esc(e.message)}</div>`; return; }
  const tabs = DOC.editable ? `<div class="tabs"><button data-view="lecture" class="${view === "lecture" ? "on" : ""}">Lecture</button><button data-view="edition" class="${view === "edition" ? "on" : ""}">Modifier</button></div>` : "";
  box.innerHTML = `<div class="doc-bar"><h3 style="flex:1">${esc(rel)}</h3>${tabs}
      ${view === "edition" ? `<button class="btn small primary" id="save">Enregistrer</button>` : ""}</div>
    ${!DOC.exists ? `<div class="meta">Fichier absent.</div>` : view === "edition" ? `<textarea class="editor" id="ed">${esc(DOC.content)}</textarea>`
      : rel.endsWith(".txt") ? `<pre class="doc" style="white-space:pre-wrap">${esc(DOC.content)}</pre>` : `<div class="doc">${md(DOC.content)}</div>`}`;
  box.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => loadDoc(rel, b.dataset.view)));
  $("#save")?.addEventListener("click", async () => {
    try {
      const r = await api(`/api/episodes/${encodeURIComponent(EP.slug)}/file?path=${encodeURIComponent(rel)}`, { method: "PUT", body: { content: $("#ed").value, mtime: DOC.mtime } });
      DOC.mtime = r.mtime; toast("Enregistré");
    } catch (e) { toast(e.message, true); }
  });
}

function bindEpisode() {
  app.querySelectorAll("[data-run]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.confirm && !confirm(b.dataset.confirm)) return;
    const o = {};
    for (const k of ["from", "to", "workers"]) { const el = $("#" + k); if (el) o[k] = el.value; }
    run(b.dataset.run, EP.slug, o);
  }));
  app.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", async () => {
    try { await api(`/api/episodes/${encodeURIComponent(EP.slug)}/open`, { method: "POST", body: { path: b.dataset.open } }); }
    catch (e) { toast(e.message, true); }
  }));
  app.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("Commande copiée"); } catch { toast("Copie impossible : sélectionnez le texte", true); }
  }));
  $("#claude")?.addEventListener("click", () => openClaude(app.querySelector("[data-copy]")?.dataset.copy));
  const miniCmd = () => `/miniature episodes/${EP.slug} modele=${$("#modele").value}`;
  if ($("#modele")) {
    $("#mini-cmd").textContent = miniCmd();
    $("#modele").addEventListener("change", (e) => { localStorage.setItem("modele", e.target.value); pageEpisode(EP.slug, "miniature"); });
    $("#mini-claude").addEventListener("click", () => openClaude(miniCmd()));
  }
  $("#intro-claude")?.addEventListener("click", () => openClaude(`/intro episodes/${EP.slug}`));
  $("#textes")?.addEventListener("click", () => loadDoc("motion/build/preflight/textes.txt"));
  $("#pub")?.addEventListener("click", async () => {
    await api(`/api/episodes/${encodeURIComponent(EP.slug)}/studio`, { method: "PUT", body: { published: !EP.published, youtube: $("#yt").value } })
      .catch((e) => toast(e.message, true));
    pageEpisode(EP.slug, "publication");
  });
  $("#yt")?.addEventListener("change", (e) => api(`/api/episodes/${encodeURIComponent(EP.slug)}/studio`, { method: "PUT", body: { youtube: e.target.value } }).then(() => toast("Lien enregistré")));
}

// Copie la commande puis ouvre Claude Code (Windows) ; ailleurs, copie seulement.
async function openClaude(cmd) {
  const copied = cmd ? await navigator.clipboard.writeText(cmd).then(() => true, () => false) : false;
  if (!SYS?.win) { toast(copied ? "Commande copiée : collez-la dans Claude Code" : "Copie impossible : sélectionnez la commande", !copied); return; }
  api("/api/claude", { method: "POST" }).then(
    () => toast(copied ? "Claude Code s'ouvre. La commande est copiée : clic droit dans la fenêtre pour la coller, puis Entrée."
      : "Claude Code s'ouvre dans une nouvelle fenêtre"),
    (e) => toast(e.message, true));
}

// ───────────────────────── modèles de miniature ─────────────────────────
let MODELS = [];
const curModel = () => MODELS.find((m) => m.id === localStorage.getItem("modele")) || MODELS[0];
const loadModels = async () => { MODELS = await api("/api/modeles").catch(() => []); return MODELS; };
const PROMPT_HINT = `Exemple :
Fond noir profond, une seule couleur d'accent rouge vif (#e8382b).
Texte : 3 à 5 mots maximum, énormes, en Inter Display Black, alignés à gauche ; le mot clé en rouge.
Au-dessus, petit sur-titre en majuscules espacées : MARQUE · ANNÉE.
À droite : un objet emblématique du sujet en grand (pictogramme ou forme simple), légèrement incliné.
Ambiance : choc, curiosité ; un chiffre fort si l'épisode en a un.
Rien dans le coin en bas à droite (durée affichée par YouTube).`;

async function pageMinis(id) {
  await loadModels();
  if (id) return pageModel(id);
  app.innerHTML = `
    <div class="top"><div class="grow"><h1>Miniatures</h1><p>Vos modèles : chacun contient le prompt que Claude suit pour créer la miniature d'un épisode.</p></div></div>
    <div class="models">
      <button class="model add" id="add"><span>＋</span>Nouveau modèle</button>
      ${MODELS.map((m) => `<a class="model" href="#/miniatures/${encodeURIComponent(m.id)}">
        <b>${esc(m.nom)}</b><p>${esc((m.prompt || "Prompt vide").slice(0, 220))}${(m.prompt || "").length > 220 ? "…" : ""}</p>
        <small>Modifié le ${fmtDate(Date.parse(m.modifie))}</small></a>`).join("")}
    </div>`;
  $("#add").addEventListener("click", () => { location.hash = "#/miniatures/nouveau"; });
}

async function pageModel(id) {
  const isNew = id === "nouveau";
  const m = isNew ? { id: "", nom: "", prompt: "" } : MODELS.find((x) => x.id === id);
  if (!m) { app.innerHTML = `<div class="empty">Modèle introuvable. <a href="#/miniatures">Retour</a></div>`; return; }
  const eps = await api("/api/episodes").catch(() => []);
  app.innerHTML = `
    <div class="top"><a class="back" href="#/miniatures" style="display:flex;align-items:center;justify-content:center">←</a>
      <div class="grow"><h1>${isNew ? "Nouveau modèle" : esc(m.nom)}</h1><p>${isNew ? "Donnez-lui un nom et écrivez le prompt, puis enregistrez."
        : `Modèle de miniature · identifiant <code>${esc(m.id)}</code>`}</p></div>
      ${isNew ? "" : `<button class="btn danger" id="del">Supprimer</button>`}</div>
    <div class="grid"><div class="card"><form class="form" id="f" style="max-width:none">
      <label>Nom du modèle<input name="nom" value="${esc(m.nom)}" required maxlength="80" placeholder="Choc rouge" ${isNew ? "autofocus" : ""}></label>
      <label>Prompt <small>— les consignes que Claude suivra : style, couleurs, texte, composition, émotion, éléments à montrer ou à éviter</small>
        <textarea class="editor" name="prompt" style="min-height:46vh" placeholder="${esc(PROMPT_HINT)}">${esc(m.prompt)}</textarea></label>
      <div class="actions"><button class="btn primary">Enregistrer</button><span class="meta" id="saved"></span></div>
    </form></div>
    <div>${isNew ? "" : `<div class="card"><h3 style="margin-bottom:10px">Utiliser ce modèle</h3>
      ${eps.length ? `<label class="meta" style="display:grid;gap:6px">Épisode<select id="ep" style="width:100%;padding:9px;border:1px solid var(--line);border-radius:8px;font:inherit">
        ${eps.map((e) => `<option value="${esc(e.slug)}">${esc(e.title)}</option>`).join("")}</select></label>
        <div class="actions"><button class="btn primary" id="use">✦ Créer avec Claude</button></div>
        <p class="meta" style="margin:6px 0 0">Enregistrez d'abord vos modifications : Claude lit le prompt enregistré.</p>` : `<p class="meta">Aucun épisode.</p>`}</div>`}
      <div class="card"><h3 style="margin-bottom:8px">Bon à savoir</h3><ul class="todo">
        <li>La miniature est dessinée en code (formes, texte, pictogrammes, cartes) : pas de photo générée par IA.</li>
        <li>Pour une photo ou une image à vous, déposez-la dans le dossier « miniature » de l'épisode et citez son nom dans le prompt.</li>
        <li>Logos et photos sont permis : déposez le fichier (logo officiel, photo) dans le dossier « miniature » de l'épisode et citez son nom dans le prompt.</li></ul></div></div></div>`;
  const form = $("#f");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(form);
    if (isNew) {
      try { const c = await api("/api/modeles", { method: "POST", body: { nom: fd.get("nom"), prompt: fd.get("prompt") } });
        toast("Modèle créé"); location.hash = `#/miniatures/${encodeURIComponent(c.id)}`; }
      catch (e) { toast(e.message, true); }
      return;
    }
    try { await api(`/api/modeles/${encodeURIComponent(id)}`, { method: "PUT", body: { nom: fd.get("nom"), prompt: fd.get("prompt") } });
      toast("Modèle enregistré"); $("#saved").textContent = "Enregistré"; app.querySelector(".top h1").textContent = fd.get("nom"); await loadModels(); }
    catch (e) { toast(e.message, true); }
  });
  form.addEventListener("input", () => { $("#saved").textContent = "Modifications non enregistrées"; });
  $("#del")?.addEventListener("click", async () => {
    if (!confirm(`Supprimer le modèle « ${m.nom} » ?`)) return;
    await api(`/api/modeles/${encodeURIComponent(id)}`, { method: "DELETE" }).catch((e) => toast(e.message, true));
    location.hash = "#/miniatures";
  });
  $("#use")?.addEventListener("click", () => {
    if ($("#saved").textContent.startsWith("Modifications") && !confirm("Le prompt n'est pas enregistré : Claude utilisera l'ancienne version. Continuer ?")) return;
    localStorage.setItem("modele", id);
    openClaude(`/miniature episodes/${$("#ep").value} modele=${id}`);
  });
}

// ───────────────────────── routage ─────────────────────────
async function route() {
  stream?.close(); stream = null; onJobEnd = null;
  const [, page, slug, step] = location.hash.replace(/^#/, "").split("/").map(decodeURIComponent);
  document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("on",
    a.dataset.nav === (page === "nouvelle" ? "new" : page === "systeme" ? "system" : page === "miniatures" ? "minis" : page === "ep" ? "" : "home")));
  try {
    if (page === "nouvelle") pageNew();
    else if (page === "systeme") await pageSystem();
    else if (page === "miniatures") await pageMinis(slug);
    else if (page === "ep" && slug) await pageEpisode(slug, step);
    else await pageHome();
  } catch (e) { app.innerHTML = `<div class="empty">${esc(e.message)}</div>`; }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
loadSystem();
route();
