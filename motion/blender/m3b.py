"""Bibliothèque des plans 3D RÉALISTES (Blender + Cycles), pilotée en Python par les scripts de scène.

Utilisation (dans un script de scène, lancé par motion/blender_rendu.py) :
    import m3b as B
    B.setup(duree=13.5, fps=30)
    B.ciel("kloofendal_48d_partly_cloudy_puresky")
    im = B.immeuble(etages=6)               # immeuble haussmannien procédural, textures Poly Haven
    rue = B.rue(im)                         # chaussée, trottoirs, voisins, arbres, réverbères
    B.camera([(0, (x, y, z), (cx, cy, cz), 24), …])     # (temps s, position, point visé, focale mm)
    rue.isoler(3.0, 4.6)                    # rue → immeuble seul sur sol miroir noir
    im.rayons_x(4.6, 6.2)                   # balayage : pierre → transparence (arêtes lumineuses)
Axes Blender : X à droite, Y vers le fond, Z vers le haut (mètres).
Textures, ciels et modèles : Poly Haven (CC0, sans crédit obligatoire), téléchargés une fois dans assets/polyhaven/.
"""
from __future__ import annotations

import json
import math
import os
import sys
import urllib.request
from pathlib import Path
from types import SimpleNamespace as NS

import bmesh
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / "assets" / "polyhaven"
UA = {"User-Agent": "faceless-studio/1.0 (outil local de montage video)"}
FPS = 30
SC = None


# ───────────────────────── outils ─────────────────────────
def f(t: float) -> int:
    """temps (s) → numéro d'image Blender (commence à 1)"""
    return int(round(t * FPS)) + 1


def smooth(x: float) -> float:
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def _dl(url: str, dst: Path) -> Path:
    if dst.exists() and dst.stat().st_size > 0:
        return dst
    dst.parent.mkdir(parents=True, exist_ok=True)
    tmp = dst.with_suffix(dst.suffix + ".part")
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=300) as r, open(tmp, "wb") as o:
        while chunk := r.read(1 << 20):
            o.write(chunk)
    tmp.replace(dst)
    return dst


def _files(asset: str) -> dict:
    p = CACHE / asset / "files.json"
    if not p.exists():
        _dl(f"https://api.polyhaven.com/files/{asset}", p)
    return json.loads(p.read_text(encoding="utf-8"))


def collection(name: str, parent=None):
    c = bpy.data.collections.new(name)
    (parent or SC.collection).children.link(c)
    return c


def link(obj, coll=None):
    (coll or SC.collection).objects.link(obj)
    return obj


def mesh_obj(name: str, bm: bmesh.types.BMesh, mat=None, coll=None):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    if mat:
        o.data.materials.append(mat)
    return link(o, coll)


def box(bm, x0, y0, z0, x1, y1, z1):
    """ajoute un pavé (coins opposés) au bmesh"""
    v = [bm.verts.new((x, y, z)) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    for a, b, c, d in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
        bm.faces.new((v[a], v[b], v[c], v[d]))


def key(target, path: str, values: list[tuple[float, object]], index: int = -1, interp: str = "BEZIER"):
    """images clés : values = [(temps s, valeur), …]"""
    for t, val in values:
        setattr(target, path, val) if index < 0 else getattr(target, path).__setitem__(index, val)
        target.keyframe_insert(path, index=index, frame=f(t))
    ad = getattr(target, "id_data", target).animation_data
    if ad and ad.action and interp != "BEZIER":
        full = target.path_from_id(path) if hasattr(target, "path_from_id") and target != target.id_data else path
        for fc in _fcurves(ad.action):
            if fc.data_path == full and (index < 0 or fc.array_index == index):
                for kp in fc.keyframe_points:
                    kp.interpolation = interp


def _fcurves(action):
    if hasattr(action, "fcurves") and action.fcurves:
        return list(action.fcurves)
    out = []
    for layer in getattr(action, "layers", []):                     # actions « en couches » (Blender ≥ 4.4)
        for strip in layer.strips:
            for bag in getattr(strip, "channelbags", []):
                out += list(bag.fcurves)
    return out


def per_frame(t0: float, t1: float, fn):
    """appelle fn(t) image par image entre t0 et t1 (animations calculées : ondes, impulsions…)"""
    for k in range(f(t0), f(t1) + 1):
        fn((k - 1) / FPS, k)


# ───────────────────────── scène et rendu ─────────────────────────
def setup(duree: float, fps: int = 30, moteur: str = "CYCLES", echantillons: int = 64):
    global SC, FPS
    FPS = fps
    bpy.ops.wm.read_factory_settings(use_empty=True)
    SC = bpy.context.scene
    SC.render.fps = fps
    SC.frame_start, SC.frame_end = 1, f(duree) - 1
    r = SC.render
    r.resolution_x, r.resolution_y = 1920, 1080
    r.engine = moteur
    SC.view_settings.view_transform = "AgX"
    SC.view_settings.look = "AgX - Medium High Contrast"
    if moteur == "CYCLES":
        c = SC.cycles
        c.samples = echantillons
        c.use_denoising = True
        c.denoiser = "OPENIMAGEDENOISE"
        c.max_bounces, c.diffuse_bounces, c.glossy_bounces = 6, 3, 3
        c.transparent_max_bounces = 48
        c.use_adaptive_sampling = True
        c.adaptive_threshold = 0.02
        _gpu()
    r.use_motion_blur = True
    r.use_persistent_data = True                       # garde la scène en mémoire d'une image à l'autre (plus rapide)
    r.motion_blur_shutter = 0.35
    _compositor()
    return SC


def _gpu():
    """carte graphique si disponible : NVIDIA (OptiX/CUDA), AMD (HIP), Intel (oneAPI), Mac (Metal) ; sinon processeur.
    La puce graphique intégrée au processeur (« AMD Radeon(TM) Graphics », Intel UHD/Iris) est écartée quand une vraie
    carte est présente : avec HIP elle fait planter le rendu. FACELESS_GPU=<morceau du nom> impose une carte ;
    FACELESS_GPU=cpu impose le processeur."""
    import re
    choix = os.environ.get("FACELESS_GPU", "").strip()
    if choix.lower() in ("cpu", "processeur"):
        SC.cycles.device = "CPU"
        print("rendu sur le processeur (FACELESS_GPU=cpu)", flush=True)
        return
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
    except KeyError:
        return
    integre = re.compile(r"Radeon\(TM\) Graphics$|Radeon Graphics$|Intel.*(UHD|Iris|Graphics)|Vega \d+ Graphics", re.I)
    for kind in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
        try:
            prefs.compute_device_type = kind
            prefs.get_devices()
        except TypeError:
            continue
        devs = [d for d in prefs.devices if d.type == kind]
        if choix:
            devs = [d for d in devs if choix.lower() in d.name.lower()]
        elif len(devs) > 1:
            devs = [d for d in devs if not integre.search(d.name.strip())] or devs[:1]
        if devs:
            for d in prefs.devices:
                d.use = d in devs
            SC.cycles.device = "GPU"
            print(f"rendu sur la carte graphique ({kind}) : {', '.join(d.name for d in devs)}", flush=True)
            return
    SC.cycles.device = "CPU"
    print("rendu sur le processeur (aucune carte graphique compatible trouvée)", flush=True)


def _compositor():
    """halo lumineux (bloom) autour des éléments très lumineux"""
    ng = bpy.data.node_groups.new("Compo", "CompositorNodeTree")
    ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = ng.nodes.new("CompositorNodeRLayers")
    gl = ng.nodes.new("CompositorNodeGlare")
    gl.inputs["Type"].default_value = "Bloom"
    gl.inputs["Threshold"].default_value = 1.2
    gl.inputs["Strength"].default_value = 0.6
    gl.inputs["Size"].default_value = 0.6
    out = ng.nodes.new("NodeGroupOutput")
    ng.links.new(rl.outputs["Image"], gl.inputs["Image"])
    ng.links.new(gl.outputs["Image"], out.inputs["Image"])
    SC.compositing_node_group = ng
    SC.render.use_compositing = True


# ───────────────────────── ciel ─────────────────────────
def ciel(asset: str = "kloofendal_48d_partly_cloudy_puresky", force: float = 1.0, rotation: float = 0.0, res: str = "2k"):
    """ciel photographique Poly Haven (éclaire toute la scène) ; noir(t0, t1) le fait disparaître"""
    url = _files(asset)["hdri"][res]["hdr"]["url"]
    path = _dl(url, CACHE / asset / f"{asset}_{res}.hdr")
    w = bpy.data.worlds.new("Monde")
    SC.world = w
    nt = w.node_tree
    nt.nodes.clear()
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value[2] = math.radians(rotation)
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(str(path), check_existing=True)
    bg = nt.nodes.new("ShaderNodeBackground")
    bg.inputs["Strength"].default_value = force
    black = nt.nodes.new("ShaderNodeBackground")
    black.inputs["Color"].default_value = (0.004, 0.005, 0.007, 1)
    black.inputs["Strength"].default_value = 1
    mix = nt.nodes.new("ShaderNodeMixShader")
    mix.name = "nuit"
    out = nt.nodes.new("ShaderNodeOutputWorld")
    nt.links.new(tc.outputs["Generated"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], env.inputs["Vector"])
    nt.links.new(env.outputs["Color"], bg.inputs["Color"])
    nt.links.new(bg.outputs[0], mix.inputs[1])
    nt.links.new(black.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    mix.inputs[0].default_value = 0
    return w


def ciel_noir(t0: float, t1: float, fin: float = 1.0):
    mix = SC.world.node_tree.nodes["nuit"].inputs[0]
    key(mix, "default_value", [(t0, 0.0), (t1, fin)])


def studio(t0: float, t1: float, force: float = 2500.0):
    """éclairage de studio (grandes sources douces) qui s'allume quand le ciel devient noir"""
    for k, (pos, rot, e) in enumerate((((30, -35, 30), (0.9, 0, 0.7), 1.0), ((-30, -10, 20), (1.1, 0, -1.2), 0.45),
                                       ((0, 35, 25), (-0.9, 0, 3.1), 0.6))):
        l = bpy.data.lights.new(f"studio_{k}", "AREA")
        l.size = 18
        l.color = (1, 0.97, 0.92) if k == 0 else (0.75, 0.85, 1.0)
        o = link(bpy.data.objects.new(f"studio_{k}", l))
        o.location, o.rotation_euler = pos, rot
        key(l, "energy", [(t0, 0.0), (t1, force * e)])


def soleil(azimut: float = 135, hauteur: float = 42, force: float = 3.5, couleur=(1, 0.96, 0.9)):
    d = bpy.data.lights.new("Soleil", "SUN")
    d.energy, d.color, d.angle = force, couleur, math.radians(1.2)
    o = link(bpy.data.objects.new("Soleil", d))
    o.rotation_euler = (math.radians(90 - hauteur), 0, math.radians(azimut))
    return o


# ───────────────────────── matériaux ─────────────────────────
def texture(asset: str, taille: float = 3.0, teinte=None, rugosite: float | None = None, res: str = "1k", nom: str | None = None):
    """matériau réaliste Poly Haven (couleur, relief, rugosité) projeté en coordonnées réelles (taille = m par répétition)"""
    fl = _files(asset)
    maps = {}
    for k, key_ in (("diff", "Diffuse"), ("nor", "nor_gl"), ("rough", "Rough")):
        if key_ in fl and res in fl[key_]:
            u = fl[key_][res]["jpg"]["url"]
            maps[k] = _dl(u, CACHE / asset / Path(u).name)
    m = bpy.data.materials.new(nom or asset)
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1 / taille,) * 3
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])

    def img(p, non_color=False):
        n = nt.nodes.new("ShaderNodeTexImage")
        n.image = bpy.data.images.load(str(p), check_existing=True)
        if non_color:
            n.image.colorspace_settings.name = "Non-Color"
        n.projection = "BOX"
        n.projection_blend = 0.25
        nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
        return n
    if "diff" in maps:
        d = img(maps["diff"])
        if teinte:
            mul = nt.nodes.new("ShaderNodeMix")
            mul.data_type, mul.blend_type = "RGBA", "MULTIPLY"
            mul.inputs["Factor"].default_value = 1
            mul.inputs["B"].default_value = (*teinte, 1)
            nt.links.new(d.outputs["Color"], mul.inputs["A"])
            nt.links.new(mul.outputs["Result"], bsdf.inputs["Base Color"])
        else:
            nt.links.new(d.outputs["Color"], bsdf.inputs["Base Color"])
    if "rough" in maps and rugosite is None:
        nt.links.new(img(maps["rough"], True).outputs["Color"], bsdf.inputs["Roughness"])
    else:
        bsdf.inputs["Roughness"].default_value = rugosite if rugosite is not None else 0.8
    if "nor" in maps:
        nm = nt.nodes.new("ShaderNodeNormalMap")
        nt.links.new(img(maps["nor"], True).outputs["Color"], nm.inputs["Color"])
        nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def mat(nom: str, couleur=(0.8, 0.8, 0.8), rugosite=0.5, metal=0.0, emission=None, force=0.0, alpha=1.0, transmission=0.0, coat=0.0):
    m = bpy.data.materials.new(nom)
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*couleur, 1)
    b.inputs["Roughness"].default_value = rugosite
    b.inputs["Metallic"].default_value = metal
    b.inputs["Alpha"].default_value = alpha
    b.inputs["Transmission Weight"].default_value = transmission
    b.inputs["Coat Weight"].default_value = coat
    if emission:
        b.inputs["Emission Color"].default_value = (*emission, 1)
        b.inputs["Emission Strength"].default_value = force
    return m


def lumineux(nom: str, couleur=(1, 0.08, 0.06), force: float = 12.0):
    """matériau émissif pur (tuyau, ondes…) ; force animable : node 'Emission'"""
    m = bpy.data.materials.new(nom)
    nt = m.node_tree
    nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission")
    em.name = "Emission"
    em.inputs["Color"].default_value = (*couleur, 1)
    em.inputs["Strength"].default_value = force
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix = nt.nodes.new("ShaderNodeMixShader")
    mix.name = "Visible"
    mix.inputs[0].default_value = 1.0
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    return m


def verre_xray(nom: str = "verre_xray", couleur=(0.55, 0.72, 1.0), opacite: float = 0.06, lueur: float = 0.25):
    """surface « rayons X » : presque transparente, bords (incidence rasante) plus lumineux"""
    m = bpy.data.materials.new(nom)
    nt = m.node_tree
    nt.nodes.clear()
    fr = nt.nodes.new("ShaderNodeLayerWeight")
    fr.inputs["Blend"].default_value = 0.35
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*couleur, 1)
    mathn = nt.nodes.new("ShaderNodeMath")
    mathn.operation = "MULTIPLY_ADD"
    mathn.inputs[1].default_value = lueur
    mathn.inputs[2].default_value = 0.03
    nt.links.new(fr.outputs["Facing"], mathn.inputs[0])
    nt.links.new(mathn.outputs[0], em.inputs["Strength"])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix = nt.nodes.new("ShaderNodeMixShader")
    mix.inputs[0].default_value = opacite
    add = nt.nodes.new("ShaderNodeAddShader")
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], add.inputs[0])
    nt.links.new(tr.outputs[0], add.inputs[1])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    nt.nodes.remove(add)
    return m


# ── balayage (sweep) : un seul nœud « seuil » animé, partagé par les matériaux d'un objet ──
def _sweep_group(nom: str):
    g = bpy.data.node_groups.get(nom)
    if g:
        return g
    g = bpy.data.node_groups.new(nom, "ShaderNodeTree")
    g.interface.new_socket("Au-dessus", in_out="OUTPUT", socket_type="NodeSocketFloat")
    geo = g.nodes.new("ShaderNodeNewGeometry")
    sep = g.nodes.new("ShaderNodeSeparateXYZ")
    val = g.nodes.new("ShaderNodeValue")
    val.name = "seuil"
    val.outputs[0].default_value = 1e4
    cmp = g.nodes.new("ShaderNodeMath")
    cmp.operation = "GREATER_THAN"
    out = g.nodes.new("NodeGroupOutput")
    g.links.new(geo.outputs["Position"], sep.inputs[0])
    g.links.new(sep.outputs["Z"], cmp.inputs[0])
    g.links.new(val.outputs[0], cmp.inputs[1])
    g.links.new(cmp.outputs[0], out.inputs[0])
    return g


def _wrap(m, group, solide: bool):
    """solide : visible sous le seuil ; sinon (rayons X) : visible au-dessus"""
    nt = m.node_tree
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    src = out.inputs["Surface"].links[0].from_socket
    gn = nt.nodes.new("ShaderNodeGroup")
    gn.node_tree = group
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(gn.outputs[0], mix.inputs[0])
    if solide:
        nt.links.new(src, mix.inputs[1])
        nt.links.new(tr.outputs[0], mix.inputs[2])
    else:
        nt.links.new(tr.outputs[0], mix.inputs[1])
        nt.links.new(src, mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])


def _fade_wrap(m, group_name: str = "FONDU"):
    """matériau qui disparaît quand la valeur du groupe FONDU passe de 0 à 1 (rue isolée)"""
    g = bpy.data.node_groups.get(group_name)
    if not g:
        g = bpy.data.node_groups.new(group_name, "ShaderNodeTree")
        g.interface.new_socket("Fondu", in_out="OUTPUT", socket_type="NodeSocketFloat")
        v = g.nodes.new("ShaderNodeValue")
        v.name = "valeur"
        v.outputs[0].default_value = 0
        o = g.nodes.new("NodeGroupOutput")
        g.links.new(v.outputs[0], o.inputs[0])
    nt = m.node_tree
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    src = out.inputs["Surface"].links[0].from_socket
    gn = nt.nodes.new("ShaderNodeGroup")
    gn.node_tree = g
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(gn.outputs[0], mix.inputs[0])
    nt.links.new(src, mix.inputs[1])
    nt.links.new(tr.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    return g


# ───────────────────────── immeuble haussmannien ─────────────────────────
class Immeuble:
    pass


def immeuble(etages: int = 6, largeur: float = 16.0, profondeur: float = 11.0, h_etage: float = 3.1, h_rdc: float = 4.2,
             x: float = 0.0, y: float = 0.0, pierre: str = "beige_wall_001", graine: int = 1, heros: bool = True, coll=None):
    """Immeuble en pierre de taille : fenêtres en retrait (vitres, encadrements, croisillons), corniches, balcons filants
    en fer forgé aux 2e et 5e étages, toit mansardé en zinc avec lucarnes, cheminées. heros=True : prépare la vue en
    transparence (rayons_x) et les planchers intérieurs."""
    import random
    rnd = random.Random(graine)
    coll = coll or collection(f"immeuble_{graine}")
    I = Immeuble()
    I.coll, I.etages, I.w, I.d, I.x, I.y = coll, etages, largeur, profondeur, x, y
    zs = [0.0, h_rdc] + [h_rdc + k * h_etage for k in range(1, etages)]
    H = h_rdc + (etages - 1) * h_etage
    I.H, I.zs = H, zs
    I.niveau = lambda k: zs[k]
    t = 0.45                                                   # épaisseur des murs
    stone = texture(pierre, taille=2.5, teinte=(1.25, 1.17, 1.02), nom=f"pierre_{graine}")
    glass = mat(f"vitre_{graine}", (0.03, 0.04, 0.05), rugosite=0.04, coat=1.0)
    frame = mat(f"menuiserie_{graine}", (0.86, 0.85, 0.82), rugosite=0.45)
    iron = mat(f"ferronnerie_{graine}", (0.02, 0.02, 0.022), rugosite=0.35, metal=0.8)
    zinc = texture("roof_slates_02", taille=2.0, teinte=(0.55, 0.6, 0.66), nom=f"zinc_{graine}")
    door = mat(f"porte_{graine}", (0.03, 0.12, 0.08), rugosite=0.3, coat=0.6)
    I.mats_solides = [stone, glass, frame, iron, zinc, door]

    # façades : grille percée par les fenêtres, épaissie vers l'intérieur → vraies embrasures
    walls = bmesh.new()
    win = bmesh.new()
    frames = bmesh.new()
    doors = bmesh.new()
    sills = bmesh.new()
    sides = [((-largeur / 2, -profondeur / 2), (1, 0), largeur), ((largeur / 2, -profondeur / 2), (0, 1), profondeur),
             ((largeur / 2, profondeur / 2), (-1, 0), largeur), ((-largeur / 2, profondeur / 2), (0, -1), profondeur)]
    I.fenetres = []
    for (ox, oy), (dx, dy), L in sides:
        ncol = max(2, round(L / 3.0))
        cw = L / ncol
        nx, ny = dy, -dx                                       # normale extérieure
        us, rows = [0.0], []
        for c in range(ncol):
            ww = cw * 0.44
            us += [c * cw + (cw - ww) / 2, c * cw + (cw + ww) / 2]
        us.append(L)
        zb = [0.0]
        for k in range(etages):
            z0, z1 = zs[k], zs[k + 1] if k + 1 < len(zs) else H
            hh = (z1 - z0)
            wz0, wz1 = (z0 + 0.25, z0 + hh * 0.82) if k == 0 else (z0 + hh * 0.12, z0 + hh * 0.78)
            rows.append((wz0, wz1))
            zb += [wz0, wz1]
        zb.append(H)
        P = lambda u, z: (ox + dx * u, oy + dy * u, z)
        verts = [[walls.verts.new(P(u, z)) for u in us] for z in zb]
        for j in range(len(zb) - 1):
            for i in range(len(us) - 1):
                is_win = (i % 2 == 1) and (j % 2 == 1)
                if not is_win:
                    walls.faces.new((verts[j][i], verts[j][i + 1], verts[j + 1][i + 1], verts[j + 1][i]))
        for k, (wz0, wz1) in enumerate(rows):
            for c in range(ncol):
                u0, u1 = us[1 + 2 * c], us[2 + 2 * c]
                is_door = k == 0 and c == ncol // 2 and dx == 1
                inset = 0.22
                q = lambda u, z, dd=inset: Vector(P(u, z)) - Vector((nx, ny, 0)) * dd
                tgt = doors if is_door else win
                vs = [tgt.verts.new(q(u0, wz0)), tgt.verts.new(q(u1, wz0)), tgt.verts.new(q(u1, wz1)), tgt.verts.new(q(u0, wz1))]
                tgt.faces.new(vs)
                I.fenetres.append((P(u0, wz0), P(u1, wz1), (nx, ny)))
                if not is_door:                               # encadrement + croisillons (bois peint)
                    fw = 0.07
                    for a0, a1, b0, b1 in ((u0, u1, wz0, wz0 + fw), (u0, u1, wz1 - fw, wz1), (u0, u0 + fw, wz0, wz1),
                                           (u1 - fw, u1, wz0, wz1), ((u0 + u1) / 2 - fw / 2, (u0 + u1) / 2 + fw / 2, wz0, wz1),
                                           (u0, u1, wz0 + (wz1 - wz0) * 0.66, wz0 + (wz1 - wz0) * 0.66 + fw)):
                        c0 = Vector(P(a0, b0)) - Vector((nx, ny, 0)) * (inset - 0.06)
                        c1 = Vector(P(a1, b1)) - Vector((nx, ny, 0)) * (inset - 0.01)
                        box(frames, min(c0.x, c1.x) - (0.0 if dx else 0.0), min(c0.y, c1.y), b0, max(c0.x, c1.x), max(c0.y, c1.y), b1)
                    # appui de fenêtre en pierre
                    c0 = Vector(P(u0 - 0.12, 0)) + Vector((nx, ny, 0)) * 0.12
                    c1 = Vector(P(u1 + 0.12, 0)) - Vector((nx, ny, 0)) * 0.05
                    box(sills, min(c0.x, c1.x), min(c0.y, c1.y), wz0 - 0.12, max(c0.x, c1.x), max(c0.y, c1.y), wz0)
    o_w = mesh_obj("facades", walls, stone, coll)
    sol = o_w.modifiers.new("épaisseur", "SOLIDIFY")
    sol.thickness, sol.offset = t, -1.0
    for name, bm_, m in (("appuis", sills, stone), ("vitres", win, glass), ("menuiseries", frames, frame), ("portes", doors, door)):
        mesh_obj(name, bm_, m, coll)
    # corniches (bandeaux saillants) et balcons filants
    bm = bmesh.new()
    iron_bm = bmesh.new()
    for k in range(1, etages + 1):
        z = zs[k] if k < len(zs) else H
        out_ = 0.35 if k == etages else 0.12
        hh = 0.5 if k == etages else 0.18
        box(bm, -largeur / 2 - out_, -profondeur / 2 - out_, z - hh, largeur / 2 + out_, profondeur / 2 + out_, z)
    for k in (2, 5):
        if k >= etages:
            continue
        z = zs[k]
        dep = 0.85
        box(bm, -largeur / 2 - dep, -profondeur / 2 - dep, z - 0.12, largeur / 2 + dep, -profondeur / 2, z + 0.05)
        box(bm, largeur / 2, -profondeur / 2 - dep, z - 0.12, largeur / 2 + dep, profondeur / 2 + dep, z + 0.05)
        # garde-corps : main courante + barreaux
        for (ax, ay), (bx, by) in (((-largeur / 2 - dep, -profondeur / 2 - dep), (largeur / 2 + dep, -profondeur / 2 - dep)),
                                   ((largeur / 2 + dep, -profondeur / 2 - dep), (largeur / 2 + dep, profondeur / 2 + dep))):
            L = math.hypot(bx - ax, by - ay)
            ux, uy = (bx - ax) / L, (by - ay) / L
            box(iron_bm, min(ax, bx) - 0.03, min(ay, by) - 0.03, z + 0.98, max(ax, bx) + 0.03, max(ay, by) + 0.03, z + 1.04)
            box(iron_bm, min(ax, bx) - 0.02, min(ay, by) - 0.02, z + 0.12, max(ax, bx) + 0.02, max(ay, by) + 0.02, z + 0.16)
            n = int(L / 0.12)
            for s in range(n + 1):
                px, py = ax + ux * s * L / n, ay + uy * s * L / n
                box(iron_bm, px - 0.012, py - 0.012, z + 0.05, px + 0.012, py + 0.012, z + 0.98)
    for sx in (-1, 1):                                          # chaînages d'angle (pierres saillantes aux coins)
        for sy in (-1, 1):
            cx, cy = sx * largeur / 2, sy * profondeur / 2
            box(bm, cx - 0.42, cy - 0.42, 0, cx + 0.42, cy + 0.42, H)
    mesh_obj("corniches_balcons", bm, stone, coll)
    mesh_obj("ferronneries", iron_bm, iron, coll)
    # toit mansardé (brisis à 70°, terrasson presque plat) + lucarnes + cheminées
    rh, inset_r = 3.4, 1.1
    rb = bmesh.new()
    b0 = [rb.verts.new(v) for v in ((-largeur / 2, -profondeur / 2, H), (largeur / 2, -profondeur / 2, H), (largeur / 2, profondeur / 2, H), (-largeur / 2, profondeur / 2, H))]
    b1 = [rb.verts.new(v) for v in ((-largeur / 2 + inset_r, -profondeur / 2 + inset_r, H + rh), (largeur / 2 - inset_r, -profondeur / 2 + inset_r, H + rh),
                                    (largeur / 2 - inset_r, profondeur / 2 - inset_r, H + rh), (-largeur / 2 + inset_r, profondeur / 2 - inset_r, H + rh))]
    for i in range(4):
        rb.faces.new((b0[i], b0[(i + 1) % 4], b1[(i + 1) % 4], b1[i]))
    rb.faces.new(b1)
    mesh_obj("toit", rb, zinc, coll)
    lb = bmesh.new()
    lw = bmesh.new()
    for (ox, oy), (dx, dy), L in sides[:2]:
        ncol = max(2, round(L / 3.0))
        cw = L / ncol
        nx, ny = dy, -dx
        for c in range(ncol):
            u = c * cw + cw / 2
            cx, cy = ox + dx * u + nx * (-0.35), oy + dy * u + ny * (-0.35)
            hw = 0.55
            box(lb, cx - (hw if dx else 0.45), cy - (0.45 if dx else hw), H + 0.3, cx + (hw if dx else 0.45), cy + (0.45 if dx else hw), H + 2.1)
            gx, gy = cx + nx * 0.47, cy + ny * 0.47
            box(lw, gx - (0.35 if dx else 0.02), gy - (0.02 if dx else 0.35), H + 0.6, gx + (0.35 if dx else 0.02), gy + (0.02 if dx else 0.35), H + 1.75)
    mesh_obj("lucarnes", lb, stone, coll)
    mesh_obj("vitres_lucarnes", lw, glass, coll)
    cb = bmesh.new()
    for k in range(3):
        cx = (k - 1) * largeur * 0.32
        cy = (rnd.random() - 0.5) * profondeur * 0.3
        box(cb, cx - 0.5, cy - 0.35, H + 1, cx + 0.5, cy + 0.35, H + rh + 1.3)
    mesh_obj("cheminees", cb, stone, coll)
    I.top = H + rh + 1.3
    for o in list(coll.objects):
        o.location.x += x
        o.location.y += y
        o.visible_shadow = True
    if heros:
        _xray_prep(I)
    return I


def _xray_prep(I):
    """version transparente : coque de verre, arêtes lumineuses (façades, planchers, fenêtres), planchers translucides"""
    g = _sweep_group("BALAYAGE")
    I.sweep = g
    for m in I.mats_solides:
        _wrap(m, g, solide=True)
    xc = collection("rayons_x", I.coll)
    I.xcoll = xc
    edge = lumineux("aretes_xray", (0.62, 0.78, 1.0), 2.2)
    edge_w = lumineux("aretes_fenetres", (0.62, 0.78, 1.0), 0.9)
    shell = verre_xray()
    slab = verre_xray("plancher_xray", (0.8, 0.88, 1.0), 0.22, 0.35)
    for m in (edge, edge_w, shell, slab):
        _wrap(m, g, solide=False)
    w, d, H = I.w, I.d, I.H
    bm = bmesh.new()
    box(bm, -w / 2, -d / 2, 0, w / 2, d / 2, H)
    o = mesh_obj("coque_xray", bm, shell, xc)
    cage = bmesh.new()
    box(cage, -w / 2, -d / 2, 0, w / 2, d / 2, H)
    for z in I.zs[1:]:
        vs = [cage.verts.new(v) for v in ((-w / 2, -d / 2, z), (w / 2, -d / 2, z), (w / 2, d / 2, z), (-w / 2, d / 2, z))]
        cage.faces.new(vs)
    oc = mesh_obj("aretes_xray", cage, edge, xc)
    wf = oc.modifiers.new("fil", "WIREFRAME")
    wf.thickness, wf.use_replace, wf.use_even_offset = 0.06, True, True
    cage = bmesh.new()
    for (x0, y0, z0), (x1, y1, z1), (nx, ny) in I.fenetres:
        e = 0.02
        vs = [cage.verts.new((x0 + nx * e, y0 + ny * e, z0)), cage.verts.new((x1 + nx * e, y1 + ny * e, z0)),
              cage.verts.new((x1 + nx * e, y1 + ny * e, z1)), cage.verts.new((x0 + nx * e, y0 + ny * e, z1))]
        cage.faces.new(vs)
    oc = mesh_obj("aretes_fenetres", cage, edge_w, xc)
    wf = oc.modifiers.new("fil", "WIREFRAME")
    wf.thickness, wf.use_replace, wf.use_even_offset = 0.03, True, True
    sl = bmesh.new()
    for z in I.zs[1:]:
        box(sl, -w / 2 + 0.3, -d / 2 + 0.3, z - 0.12, w / 2 - 0.3, d / 2 - 0.3, z + 0.02)
    mesh_obj("planchers_xray", sl, slab, xc)
    roof = bmesh.new()
    ri = 1.1
    b0 = [roof.verts.new(v) for v in ((-w / 2, -d / 2, H), (w / 2, -d / 2, H), (w / 2, d / 2, H), (-w / 2, d / 2, H))]
    b1 = [roof.verts.new(v) for v in ((-w / 2 + ri, -d / 2 + ri, H + 3.4), (w / 2 - ri, -d / 2 + ri, H + 3.4), (w / 2 - ri, d / 2 - ri, H + 3.4), (-w / 2 + ri, d / 2 - ri, H + 3.4))]
    for i in range(4):
        roof.faces.new((b0[i], b0[(i + 1) % 4], b1[(i + 1) % 4], b1[i]))
    roof.faces.new(b1)
    orf = mesh_obj("toit_xray", roof, shell, xc)
    orc = orf.copy()
    orc.data = orf.data.copy()
    orc.data.materials[0] = edge
    w2 = orc.modifiers.new("fil", "WIREFRAME")
    w2.thickness, w2.use_replace = 0.05, True
    xc.objects.link(orc)
    for o2 in list(xc.objects):
        o2.location.x += I.x
        o2.location.y += I.y
        o2.visible_shadow = False

    def rayons_x(t0, t1):
        v = g.nodes["seuil"].outputs[0]
        key(v, "default_value", [(0, I.top + 1), (t0, I.top + 1), (t1, -1.0)])
    I.rayons_x = rayons_x
    # liseré lumineux qui descend avec le balayage
    sb = bmesh.new()
    vs = [sb.verts.new(v) for v in ((-w / 2 - 0.2, -d / 2 - 0.2, 0), (w / 2 + 0.2, -d / 2 - 0.2, 0), (w / 2 + 0.2, d / 2 + 0.2, 0), (-w / 2 - 0.2, d / 2 + 0.2, 0))]
    sb.faces.new(vs)
    scan = mesh_obj("liseré", sb, lumineux("liseré", (0.85, 0.92, 1.0), 25.0), I.coll)
    wf3 = scan.modifiers.new("fil", "WIREFRAME")
    wf3.thickness, wf3.use_replace = 0.08, True
    scan.location = (I.x, I.y, I.top + 2)

    def scan_anim(t0, t1):
        key(scan, "location", [(t0, I.top + 1), (t1, -1.0)], index=2, interp="LINEAR")
        key(scan, "hide_render", [(0, True), (t0, False), (t1, True)], interp="CONSTANT")
    I._scan = scan_anim
    old = I.rayons_x

    def rx(t0, t1):
        old(t0, t1)
        scan_anim(t0, t1)
    I.rayons_x = rx


# ───────────────────────── rue ─────────────────────────
class Rue:
    pass


def modele(asset: str, res: str = "1k"):
    """importe un modèle Poly Haven (.blend) dans une collection masquée ; retourne la collection (à instancier)"""
    fl = _files(asset)["blend"][res]["blend"]
    base = CACHE / asset / res
    path = _dl(fl["url"], base / Path(fl["url"]).name)
    for rel, inf in fl.get("include", {}).items():
        _dl(inf["url"], base / rel)
    with bpy.data.libraries.load(str(path), link=False) as (src, dst):
        dst.objects = list(src.objects)
    c = bpy.data.collections.new(f"modele_{asset}")
    for o in dst.objects:
        if o is not None and o.type in {"MESH", "EMPTY", "CURVE"}:
            c.objects.link(o)
    return c


def instance(c, x, y, z=0.0, rot=0.0, echelle=1.0, coll=None):
    e = bpy.data.objects.new(c.name + "_inst", None)
    e.instance_type = "COLLECTION"
    e.instance_collection = c
    e.location = (x, y, z)
    e.rotation_euler[2] = rot
    e.scale = (echelle,) * 3
    return link(e, coll)


def rue(I, arbres: bool = True, voisins: int = 5):
    """Carrefour autour de l'immeuble (posé à l'angle) : chaussée, passages piétons, trottoirs + bordures, immeubles
    voisins, arbres et réverbères. R.isoler(t0, t1) : tout s'enfonce et s'efface, le ciel devient noir, un sol miroir
    sombre apparaît ; seul l'immeuble reste, sur son bout de trottoir."""
    R = Rue()
    c = collection("rue")
    sink = collection("voisins", c)
    w, d = I.w, I.d
    asphalt = texture("asphalt_02", taille=4.0, nom="bitume")
    pave = texture("concrete_pavement", taille=1.6, teinte=(0.95, 0.93, 0.9), nom="trottoir")
    curb = texture("granite_tile", taille=1.0, nom="bordure")
    paint = mat("peinture", (0.85, 0.85, 0.82), rugosite=0.6)
    fade_mats = [asphalt, pave, curb, paint]
    for m in fade_mats:
        _fade_wrap(m)
    bm = bmesh.new()
    box(bm, -300, -300, -0.05, 300, 300, 0)
    mesh_obj("chaussee", bm, asphalt, c)
    # trottoirs : îlot de l'immeuble (reste) + autres îlots
    side = 4.5
    islands = [(0, 0)] + [(sx, sy) for sx, sy in ((1, 0), (0, 1), (1, 1), (-1, 0), (0, -1), (-1, -1), (1, -1), (-1, 1))]
    road = 12.0
    for ix, iy in islands:
        cx, cy = ix * (w + 2 * side + road), iy * (d + 2 * side + road)
        bm = bmesh.new()
        box(bm, cx - w / 2 - side, cy - d / 2 - side, 0, cx + w / 2 + side, cy + d / 2 + side, 0.16)
        o = mesh_obj(f"trottoir_{ix}_{iy}", bm, pave if (ix, iy) != (0, 0) else texture("concrete_pavement", taille=1.6, teinte=(0.95, 0.93, 0.9), nom="trottoir_heros"), c if (ix, iy) != (0, 0) else I.coll)
        bm = bmesh.new()
        box(bm, cx - w / 2 - side - 0.25, cy - d / 2 - side - 0.25, -0.01, cx + w / 2 + side + 0.25, cy + d / 2 + side + 0.25, 0.15)
        mesh_obj(f"bordure_{ix}_{iy}", bm, curb, c)
    # passages piétons
    bm = bmesh.new()
    for k in range(7):
        x0 = w / 2 + side + 1.2 + k * 1.4
        box(bm, x0, -d / 2 + 1, 0.0, x0 + 0.6, -d / 2 + 5, 0.008)
        y0 = -d / 2 - side - road + 1 + k * 1.4
        box(bm, -w / 2 + 1, y0, 0.0, -w / 2 + 5, y0 + 0.6, 0.008)
    mesh_obj("passages", bm, paint, c)
    # immeubles voisins
    others = []
    spots = [(1, 0), (0, 1), (1, 1), (-1, 0), (0, -1), (-1, -1), (1, -1), (-1, 1)][:voisins]
    for k, (ix, iy) in enumerate(spots):
        cx, cy = ix * (w + 2 * side + road), iy * (d + 2 * side + road)
        V = immeuble(etages=5 + (k % 3 == 0), x=cx, y=cy, graine=10 + k, heros=False, coll=collection(f"voisin_{k}", sink),
                     pierre=["beige_wall_001", "beige_wall_002", "plastered_wall_02"][k % 3])
        others.append(V)
    # arbres et réverbères le long des trottoirs
    props = []
    if arbres:
        try:
            tree = modele("tree_small_02")
            lamp = modele("street_lamp_01")
            for k in range(-3, 5):
                for (px, py, rot) in ((k * 7.5 + 2, -d / 2 - side + 1.0, 0), (w / 2 + side - 1.0, k * 7.5 + 1.5, 1.57)):
                    if abs(px) < w / 2 + 0.5 and abs(py) < d / 2 + 0.5:
                        continue
                    props.append(instance(tree if k % 2 == 0 else lamp, px, py, 0.16, rot + k, 1.0 if k % 2 == 0 else 1.0, sink))
        except Exception as e:                                   # pas de réseau : la scène reste rendable sans
            print("arbres/réverbères indisponibles :", e)
    # sol miroir sombre sous la chaussée (visible quand elle s'efface)
    bm = bmesh.new()
    box(bm, -400, -400, -0.4, 400, 400, -0.3)
    mesh_obj("sol_miroir", bm, mat("miroir", (0.01, 0.012, 0.015), rugosite=0.12, coat=1.0))

    def isoler(t0, t1):
        g = bpy.data.node_groups["FONDU"]
        key(g.nodes["valeur"].outputs[0], "default_value", [(t0, 0.0), (t1, 1.0)])
        groups = [list(cc.all_objects) for cc in sink.children] + [[o] for o in sink.objects]
        for k, objs in enumerate(groups):                       # chaque voisin s'enfonce d'un bloc, en léger décalé
            d0 = t0 + (k % 6) * 0.1
            for o in objs:
                if o.parent is None:
                    key(o, "location", [(d0, o.location.z), (min(t1, d0 + 1.4), o.location.z - 45)], index=2)
        ciel_noir(t0, t1)
        studio(t0, t1)
    R.isoler, R.coll = isoler, c
    return R


# ───────────────────────── éléments d'explication ─────────────────────────
def tuyau(x, y, z0, z1, rayon=0.14, couleur=(1, 0.06, 0.04), force=18.0):
    """tuyau lumineux vertical ; .pousser(t0, t1) le fait apparaître du haut vers le bas ; .debit(t0, t1) impulsions"""
    bpy.ops.mesh.primitive_cylinder_add(radius=rayon, depth=1, vertices=24, location=(x, y, 0))
    o = bpy.context.active_object
    o.data.transform(__import__("mathutils").Matrix.Translation((0, 0, -0.5)))
    o.location.z = z1
    o.scale.z = z1 - z0
    o.data.materials.append(lumineux("tuyau", couleur, force))
    o.visible_shadow = False

    def pousser(t0, t1):
        key(o, "scale", [(0, 0.001), (t0, 0.001), (t1, z1 - z0)], index=2)
    T = NS(obj=o, pousser=pousser)
    pulses = []
    for k in range(4):
        bpy.ops.mesh.primitive_cylinder_add(radius=rayon * 1.3, depth=0.7, vertices=24, location=(x, y, z1))
        p = bpy.context.active_object
        p.data.materials.append(lumineux(f"impulsion_{k}", (1, 0.75, 0.7), 40.0))
        p.hide_render = True
        pulses.append(p)

    def debit(t0, t1, vitesse=0.45):
        for k, p in enumerate(pulses):
            def fn(t, fr, p=p, k=k):
                ph = (t * vitesse + k / len(pulses)) % 1.0
                p.location.z = z1 + (z0 - z1) * ph
                p.keyframe_insert("location", index=2, frame=fr)
            per_frame(t0, t1, fn)
            key(p, "hide_render", [(0, True), (t0, False), (t1, True)], interp="CONSTANT")
            for fc in _fcurves(p.animation_data.action):
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR" if fc.data_path == "location" else "CONSTANT"
    T.debit = debit
    return T


def ondes(x, y, niveaux, n=3, r0=0.3, r1=4.0, vitesse=0.8, couleur=(1, 0.1, 0.08), force=25.0):
    """anneaux lumineux qui s'élargissent (son, signal) autour de (x, y) à chaque hauteur de niveaux ; .jouer(t0, t1)"""
    rings = []
    for z in niveaux:
        for i in range(n):
            bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=0.035, major_segments=96, minor_segments=8, location=(x, y, z))
            o = bpy.context.active_object
            m = lumineux(f"onde_{len(rings)}", couleur, force)
            o.data.materials.append(m)
            o.visible_shadow = False
            o.hide_render = True
            rings.append((o, i, m))

    class O:
        pass
    W = O()

    def jouer(t0, t1, fondu=0.4):
        for o, i, m in rings:
            em = m.node_tree.nodes["Emission"].inputs["Strength"]

            def fn(t, fr, o=o, i=i, em=em):
                ph = ((t - t0) * vitesse + i / n) % 1.0
                s = r0 + ph * (r1 - r0)
                on = min(1.0, (t - t0) / fondu, (t1 - t) / fondu)
                o.scale = (s, s, s)
                o.keyframe_insert("scale", frame=fr)
                em.default_value = max(0.0, on) * force * (1 - ph) ** 1.5
                em.keyframe_insert("default_value", frame=fr)
            per_frame(t0, t1, fn)
            key(o, "hide_render", [(0, True), (t0, False), (t1, True)], interp="CONSTANT")
    W.jouer = jouer
    return W


def personnage(x, y, z, rot=0.0, couleur=(0.42, 0.6, 0.95)):
    """personnage pictogramme (silhouette lisse, plastique mat) ; .bras(t0, t1) lève le bras droit ; .teinter(t0, t1, couleur)"""
    m = mat("pictogramme", couleur, rugosite=0.38, emission=couleur, force=0.0, coat=0.3)
    parts = []

    def cap(r, h, px, py, pz):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=24, ring_count=16, location=(px, py, pz))
        s = bpy.context.active_object
        s.scale.z = h / (2 * r)
        bpy.ops.object.shade_smooth()
        s.data.materials.append(m)
        parts.append(s)
        return s
    root = bpy.data.objects.new("personnage", None)
    link(root)
    for sx in (-0.12, 0.12):
        cap(0.11, 0.95, sx, 0, 0.48)
    cap(0.24, 0.85, 0, 0, 1.25)
    cap(0.17, 0.34, 0, 0, 1.82)
    arm_pivots = []
    for sx in (-1, 1):
        pv = bpy.data.objects.new("épaule", None)
        link(pv)
        pv.location = (sx * 0.3, 0, 1.5)
        a = cap(0.075, 0.7, 0, 0, 0)
        a.location = (0, 0, -0.32)
        a.parent = pv
        pv.parent = root
        arm_pivots.append(pv)
    for p in parts:
        if p.parent is None:
            p.parent = root
    root.location = (x, y, z)
    root.rotation_euler[2] = rot

    def bras(t0, t1):
        key(arm_pivots[1], "rotation_euler", [(t0, 0.0), (t1, -1.3)], index=0)
    def teinter(t0, t1, c2=(1, 0.35, 0.55), lueur=3.0):
        b = m.node_tree.nodes["Principled BSDF"]
        key(b.inputs["Base Color"], "default_value", [(t0, (*couleur, 1)), (t1, (*c2, 1))])
        key(b.inputs["Emission Color"], "default_value", [(t0, (*couleur, 1)), (t1, (*c2, 1))])
        key(b.inputs["Emission Strength"], "default_value", [(t0, 0.0), (t1, lueur)])
    return NS(obj=root, bras=bras, teinter=teinter, materiau=m)


def salle_de_bains(x, y, z, w=3.4, d=3.0, h=2.8):
    """pièce en coupe (carrelage, lavabo, WC, douche vitrée, arêtes lumineuses)"""
    c = collection("salle_de_bains")
    ceramic = mat("ceramique", (0.92, 0.93, 0.95), rugosite=0.08, coat=1.0)
    chrome = mat("chrome", (0.9, 0.9, 0.9), rugosite=0.08, metal=1.0)
    tiles = texture("long_white_tiles", taille=1.2, nom="carrelage")
    glass = mat("vitre_douche", (0.9, 0.95, 1.0), rugosite=0.02, transmission=1.0, alpha=1.0)
    bm = bmesh.new()
    box(bm, -w / 2, -d / 2, -0.12, w / 2, d / 2, 0)
    mesh_obj("sol_sdb", bm, tiles, c)
    bm = bmesh.new()
    box(bm, -w / 2, d / 2 - 0.08, 0, w / 2, d / 2, h)
    box(bm, -w / 2, -d / 2, 0, -w / 2 + 0.08, d / 2, h)
    mesh_obj("murs_sdb", bm, tiles, c)
    bm = bmesh.new()
    box(bm, -w * 0.32, d / 2 - 0.55, 0.78, -w * 0.32 + 0.7, d / 2 - 0.08, 0.92)         # lavabo
    box(bm, -w * 0.32 + 0.2, d / 2 - 0.35, 0, -w * 0.32 + 0.5, d / 2 - 0.12, 0.78)
    box(bm, w * 0.12, d / 2 - 0.7, 0, w * 0.12 + 0.42, d / 2 - 0.1, 0.42)             # WC
    box(bm, w * 0.12, d / 2 - 0.25, 0.42, w * 0.12 + 0.42, d / 2 - 0.08, 0.9)
    o = mesh_obj("sanitaires", bm, ceramic, c)
    bv = o.modifiers.new("arrondi", "BEVEL")
    bv.width, bv.segments = 0.05, 4
    bm = bmesh.new()
    box(bm, -w * 0.32 + 0.33, d / 2 - 0.2, 0.92, -w * 0.32 + 0.37, d / 2 - 0.12, 1.12)  # robinet
    box(bm, w * 0.36, d / 2 - 0.15, 0, w * 0.36 + 0.04, d / 2 - 0.1, 2.15)             # douche
    box(bm, w * 0.3, d / 2 - 0.45, 2.1, w * 0.42, d / 2 - 0.1, 2.14)
    mesh_obj("robinetterie", bm, chrome, c)
    bm = bmesh.new()
    box(bm, w * 0.26, d / 2 - 1.1, 0, w * 0.27, d / 2 - 0.08, 2.0)
    mesh_obj("paroi", bm, glass, c)
    bm = bmesh.new()
    box(bm, -w / 2, -d / 2, 0, w / 2, d / 2, h)
    e = mesh_obj("aretes_sdb", bm, lumineux("aretes_sdb", (0.9, 0.95, 1.0), 4.0), c)
    wf = e.modifiers.new("fil", "WIREFRAME")
    wf.thickness, wf.use_replace = 0.03, True
    for o in list(c.objects):
        o.location.x += x
        o.location.y += y
        o.location.z += z
    return NS(coll=c, robinet=Vector((x - w * 0.32 + 0.35, y + d / 2 - 0.16, z + 1.0)))


def apparaitre(coll, t, invisible_avant=True):
    """rend une collection visible au rendu à partir de t"""
    apparaitre_objets(list(coll.all_objects), t, invisible_avant)   # liste figée : la collection change pendant la boucle


def apparaitre_objets(objs, t, invisible_avant=True):
    for o in list(objs):
        key(o, "hide_render", [(0, invisible_avant), (t, False)], interp="CONSTANT")


# ───────────────────────── caméra ─────────────────────────
def camera(cles, flou: float | None = None):
    """cles = [(t, (x, y, z), (cible x, y, z), focale_mm), …] ; mouvement lissé (courbes de Bézier)"""
    cd = bpy.data.cameras.new("Camera")
    cam = link(bpy.data.objects.new("Camera", cd))
    tgt = link(bpy.data.objects.new("cible", None))
    tc = cam.constraints.new("TRACK_TO")
    tc.target, tc.track_axis, tc.up_axis = tgt, "TRACK_NEGATIVE_Z", "UP_Y"
    SC.camera = cam
    cd.clip_start, cd.clip_end = 0.1, 2000
    cd.sensor_width = 36
    for t, pos, look, fl in cles:
        cam.location = pos
        cam.keyframe_insert("location", frame=f(t))
        tgt.location = look
        tgt.keyframe_insert("location", frame=f(t))
        cd.lens = fl
        cd.keyframe_insert("lens", frame=f(t))
    for ob in (cam, tgt, cd):
        for fc in _fcurves(ob.animation_data.action):
            for kp in fc.keyframe_points:
                kp.interpolation = "BEZIER"
                kp.easing = "AUTO"
            fc.update()
    if flou:
        cd.dof.use_dof = True
        cd.dof.focus_object = tgt
        cd.dof.aperture_fstop = flou
    return cam


def rendre_si_appele():
    """à la fin d'un script de scène : rendu selon les arguments de blender_rendu.py (après « -- »)"""
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    out = opt("--out")
    if not out:
        return
    r = SC.render
    r.resolution_percentage = int(opt("--res", 100))
    if opt("--echantillons"):
        SC.cycles.samples = int(opt("--echantillons"))
    r.image_settings.file_format = "JPEG"
    r.image_settings.quality = 95
    if opt("--stills"):
        for s in opt("--stills").split(","):
            SC.frame_set(f(float(s)))
            r.filepath = os.path.join(out, f"still_{float(s):06.2f}.jpg")
            bpy.ops.render.render(write_still=True)
            print(f"image fixe : {r.filepath}", flush=True)
        return
    if opt("--frames"):
        a0, a1 = opt("--frames").split("-")
        SC.frame_start, SC.frame_end = int(a0), int(a1)
    if opt("--pas"):
        SC.frame_step = int(opt("--pas"))                 # aperçu : une image sur N
    Path(out, "_scene.json").write_text(json.dumps({"fps": FPS, "images": SC.frame_end - SC.frame_start + 1}), encoding="utf-8")
    r.filepath = os.path.join(out, "####")
    r.use_file_extension = True
    r.use_overwrite = False                              # reprise possible : les images déjà faites sont gardées
    r.use_placeholder = True
    bpy.ops.render.render(animation=True)
