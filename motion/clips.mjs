// Plans 3D réalistes pré-rendus : episodes/<slug>/motion/clips/<nom>/info.json (écrit par motion/blender_rendu.py)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export function clipInfoFiles(ep, dir = null) {
  const d = dir || path.join(ep, "motion", "clips");
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).sort().map((n) => path.join(d, n, "info.json")).filter((f) => fs.existsSync(f));
}

export function clipsInfo(ep, dir = null) {
  const out = {};
  for (const f of clipInfoFiles(ep, dir)) {
    const i = JSON.parse(fs.readFileSync(f, "utf8"));
    out[path.basename(path.dirname(f))] = { fps: i.fps, images: i.images, premiere: i.premiere, pas: i.pas || 1, chiffres: i.chiffres,
      base: pathToFileURL(path.dirname(f)).href + "/" };
  }
  return out;
}
