// Vérifie en une passe que tous les repères c("…") des scènes existent dans la transcription.
//   node motion/cuecheck.mjs <slug>
import fs from "node:fs";
import path from "node:path";
const slug = process.argv[2], dir = path.join("episodes", slug, "motion");
const tl = JSON.parse(fs.readFileSync(path.join(dir, "build", "timeline.json")));
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/œ/g, "oe").match(/[a-z0-9]+/g) || [];
const sc = {};
for (const s of tl.scenes) { const t = []; s.words.forEach((w) => norm(w.w).forEach((k) => t.push(k))); sc[s.id] = " " + t.join(" ") + " "; }
let bad = 0;
for (const f of fs.readdirSync(dir).filter((f) => /^\d\d_.*\.js$/.test(f)).sort()) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  for (const m of src.matchAll(/(\w+)\s*=\s*M\.cues\("(\d+)"\)/g)) {
    const [, fn, id] = m;
    const re = new RegExp(`\\b${fn}\\("([^"]+)"(\\s*,\\s*\\{\\s*occ:\\s*(\\d+))?`, "g");
    for (const k of src.matchAll(re)) {
      const q = " " + norm(k[1]).join(" ") + " ", occ = +(k[3] || 0);   // occ commence à 0
      const n = sc[id].split(q).length - 1;
      if (n <= occ) { bad++; console.log(`${f} [${id}] introuvable : « ${k[1]} »${occ ? ` (occ ${occ}, ${n} trouvé)` : ""}`); }
    }
  }
}
console.log(bad ? `${bad} repère(s) à corriger` : "tous les repères sont trouvés");
