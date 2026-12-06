// SHORT NATIF VERTICAL (1080×1920) — « La machine que Washington a bloquée » (partie 11). Pas de portraits : noms en texte.
/* global M */
(() => {
  const C = M.C, c = M.cues("11"), CX = M.W / 2;

  // V1 — 2018 : un fabricant chinois commande une machine EUV ; La Haye accorde la licence -----------------------------------------------
  const t18 = c("2018"), tCmd = c("commande une machine"), tLic = c("licence d'exportation");
  M.sfx("typewriter", t18 + 0.3, -15, { len: 1 }); M.sfx("stamp", tLic + 0.6, -9);
  M.shot({
    t0: t18 - 0.4,
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "2018", CX, 380, { size: 220, w: 900, ls: 12, al: "center" });
      M.txt(ctx, "UN FABRICANT CHINOIS", CX, 520, { size: 54, w: 900, ls: 3, al: "center" });
      M.txt(ctx, "COMMANDE UNE MACHINE EUV", CX, 590, { size: 54, w: 900, ls: 3, al: "center", col: M.LIGHT, a: M.p(t, tCmd, 0.5) });
      M.machine(ctx, CX, 800, 0.7, t, { a: M.p(t, tCmd, 0.6), l1: "", l2: "", l3: "" });
      M.stampTxt(ctx, t, tLic + 0.4, "LICENCE ACCORDÉE", CX, 1080, { size: 60, col: C.beige });
    },
  });

  // V2 — Washington s'en mêle : selon Reuters, Pompeo fait pression ; renseignements montrés à Mark Rutte --------------------------------
  const tMel = c("s'en mêle"), tReu = c("Reuters"), tPom = c("Mike Pompeo"), tMai = c("Maison Blanche"), tRut = c("Mark Rutte");
  M.sfx("alarm_low", tMel, -12, { len: 1.6 }); M.sfx("paper", tMai + 0.3, -11);
  M.shot({
    t0: c("Et là, Washington") - 0.3, tin: { type: "whip", dur: 0.4, dir: "up" },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.14)" });
      M.chars(ctx, "WASHINGTON", CX, 360, t, tMel - 0.6, { size: 120, w: 900, ls: 6, al: "center", stagger: 0.03, col: C.red });
      M.txt(ctx, "S'EN MÊLE", CX, 460, { size: 64, w: 300, ls: 12, al: "center", a: M.p(t, tMel, 0.5) });
      M.txt(ctx, "SELON REUTERS :", CX, 620, { size: 36, w: 700, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tReu, 0.5) });
      const card = (y, txt, sub, tm) => { const a = M.p(t, tm - 0.1, 0.5, M.e.outBack);
        M.rrect(ctx, 100, y - 70, 880, 160, 12, { fill: "#1b1b1b", stroke: C.red, w: 2, a });
        M.txt(ctx, txt, CX, y + 4, { size: 44, w: 900, ls: 2, al: "center", a });
        M.txt(ctx, sub, CX, y + 56, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a }); };
      card(760, "MIKE POMPEO", "fait pression sur La Haye", tPom);
      card(960, "LA MAISON-BLANCHE", "montre des renseignements à Mark Rutte", tMai);
      void tRut;
    },
  });

  // V3 — La licence n'est pas renouvelée, la machine ne part jamais ; aucune EUV vendue à la Chine depuis ---------------------------------
  const tNon = c("n'est pas renouvelée"), tJam = c("ne part jamais"), tAuc = c("aucune machine EUV");
  M.sfx("door_close", tNon + 0.2, -8); M.sfx("lock_click", tJam + 0.3, -7);
  M.shot({
    t0: tNon - 0.6, tin: { type: "cut", dur: 0 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.stampTxt(ctx, t, tNon + 0.1, "LICENCE NON RENOUVELÉE", CX, 300, { size: 56 });
      M.machine(ctx, CX, 640, 0.7, t, { l1: "", l2: "", l3: "" });
      M.icon(ctx, "lock", CX, 640, 160, { col: C.red, a: M.p(t, tJam + 0.1, 0.3) });
      M.txt(ctx, "LA MACHINE", CX, 900, { size: 80, w: 900, ls: 3, al: "center", a: M.p(t, tJam, 0.5) });
      M.txt(ctx, "NE PART JAMAIS", CX, 990, { size: 80, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tJam + 0.3, 0.5) });
      M.txt(ctx, "aucune EUV n'a jamais été vendue à la Chine", CX, 1100, { size: 36, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAuc, 0.5) });
    },
  });

  // V4 — Sans EUV, pas de puces de pointe (IA, armée) : les machines d'ASML sont devenues une arme ----------------------------------------
  const tSim = c("c'est simple"), tSans = c("Sans EUV"), tIA = c("celles de l'IA"), tArm = c("une arme");
  M.sfx("impact_big", tArm + 0.2, -7);
  M.shot({
    t0: tSim - 1.0, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.txt(ctx, "POUR WASHINGTON", CX, 300, { size: 44, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tSim - 0.8, 0.5) });
      M.txt(ctx, "SANS EUV", CX, 440, { size: 100, w: 900, ls: 4, al: "center", a: M.p(t, tSans, 0.5) });
      M.txt(ctx, "PAS DE PUCES DE POINTE", CX, 530, { size: 54, w: 900, ls: 2, al: "center", a: M.p(t, tSans + 0.6, 0.5) });
      [["brain", "IA", -1], ["swords", "ARMÉE", 1]].forEach(([ic, l, k]) => {
        const a = M.p(t, tIA - 0.1 + (k > 0 ? 0.8 : 0), 0.4, M.e.outBack), x = CX + k * 200;
        M.icon(ctx, ic, x, 700, 90, { col: C.white, a });
        M.txt(ctx, l, x, 810, { size: 40, w: 900, ls: 4, al: "center", a });
      });
      M.chars(ctx, "UNE ARME", CX, 1060, t, tArm - 0.2, { size: 160, w: 900, ls: 6, al: "center", stagger: 0.05, col: C.red });
    },
  });
})();
