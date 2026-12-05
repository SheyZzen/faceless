// Prépare les données statiques du moteur : contours des pays (Mercator pré-projeté)
// et pictogrammes Lucide. Écrit motion/build/static.js (window.GEO, window.ICONS).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as topojson from "topojson-client";

const here = path.dirname(fileURLToPath(import.meta.url));
const nm = path.join(here, "node_modules");
const out = path.join(here, "build");
fs.mkdirSync(out, { recursive: true });

const X = (lon) => (lon + 180) / 360;
const Y = (lat) => {
  const φ = Math.max(-85, Math.min(85, lat)) * Math.PI / 180;
  return (1 - Math.log(Math.tan(Math.PI / 4 + φ / 2)) / Math.PI) / 2;
};

function geo(file) {
  const topo = JSON.parse(fs.readFileSync(path.join(nm, "world-atlas", file)));
  const fc = topojson.feature(topo, topo.objects.countries);
  return fc.features.map((f) => {
    const polys = f.geometry ? (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) : [];
    const rings = [];
    for (const poly of polys) for (const ring of poly) {
      // anneau en coordonnées monde [0,1] (Mercator), arrondi à 1e-5
      const a = [];
      let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
      for (const [lon, lat] of ring) {
        if (lat < -60) continue; // Antarctique hors cadre
        const x = +X(lon).toFixed(5), y = +Y(lat).toFixed(5);
        a.push(x, y);
        x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      }
      if (a.length >= 6) rings.push({ b: [x0, y0, x1, y1], p: a });
    }
    return { id: f.id, n: f.properties.name, r: rings };
  }).filter((c) => c.r.length);
}

const ICON_NAMES = ["shirt", "factory", "ship", "container", "truck", "store", "user", "users", "eye",
  "pencil", "package", "smartphone", "chart-line", "coins", "scissors", "warehouse", "building-2",
  "map-pin", "train-front", "clock", "calendar", "tag", "percent", "shopping-bag", "shopping-cart",
  "globe", "trending-up", "trending-down", "landmark", "camera", "bell", "scale", "gavel", "leaf",
  "trash-2", "ruler", "box", "boxes", "search", "badge-check", "x", "check", "repeat", "refresh-cw",
  "newspaper", "megaphone", "zap", "gauge", "circle-help", "bell-ring", "receipt-euro", "euro",
  "anchor", "waves", "graduation-cap", "file-text", "ear", "rocket", "crown", "sparkles", "dices",
  "brain", "hand-coins", "badge-percent", "monitor", "heart", "star", "lightbulb", "move-right",
  "arrow-down", "arrow-up", "siren", "shield-alert", "house", "baby", "school", "image-off",
  "user-round", "mic-off", "cup-soda", "glass-water", "wine", "pill", "flask-conical", "candy", "gift", "music", "trophy", "lock", "lock-open", "gamepad-2", "dollar-sign", "cooking-pot", "droplets", "droplet", "beaker", "test-tube", "snowflake", "tree-pine", "mountain", "users-round", "phone-call", "mail", "mails", "flag", "swords", "radio", "skull", "bug", "vault", "piggy-bank", "banknote", "badge-dollar-sign", "briefcase", "heart-pulse", "activity", "cloud-rain", "sun", "earth", "scroll-text", "stamp", "hash", "chart-column-increasing", "medal", "eye-off", "syringe", "building", "key-round", "lock-keyhole", "plane", "network", "layers", "infinity", "timer", "hourglass",
  "cpu", "code-xml", "cable", "folder-open", "server", "coffee", "utensils", "link", "key", "cat", "car", "flower", "microchip", "door-open", "circuit-board", "memory-stick", "hard-drive", "handshake", "message-square", "folder", "file-search", "fingerprint", "door-closed", "cloud", "atom", "image", "trophy", "bed", "landmark", "split", "lock", "unplug"];
const icons = {};
for (const n of ICON_NAMES) {
  const f = path.join(nm, "lucide-static", "icons", `${n}.svg`);
  if (!fs.existsSync(f)) { console.warn("pictogramme absent :", n); continue; }
  icons[n] = fs.readFileSync(f, "utf8").replace(/<!--.*?-->/s, "").replace(/\s+/g, " ").trim();
}

const data = { lo: geo("countries-110m.json"), hi: geo("countries-50m.json") };
fs.writeFileSync(path.join(out, "static.js"),
  `window.GEO=${JSON.stringify(data)};\nwindow.ICONS=${JSON.stringify(icons)};\n`);
const pts = (d) => d.reduce((s, c) => s + c.r.reduce((t, r) => t + r.p.length / 2, 0), 0);
console.log(`static.js : ${data.lo.length} pays (110m, ${pts(data.lo)} pts), ${data.hi.length} pays (50m, ${pts(data.hi)} pts), ${Object.keys(icons).length} pictogrammes`);
