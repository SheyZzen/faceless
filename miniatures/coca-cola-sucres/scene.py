# Piste 1 : tour monumentale de 7 morceaux de sucre a cote d'un simple verre d'eau.
import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix
argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
OUT=argv[0] if argv else '/tmp/out.png'; RX=int(argv[1]) if len(argv)>1 else 640; SAMPLES=int(argv[2]) if len(argv)>2 else 32
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True
sc.cycles.max_bounces=12; sc.cycles.transmission_bounces=12; sc.cycles.glossy_bounces=6; sc.cycles.diffuse_bounces=3
sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.cycles.blur_glossy=1.0
sc.render.resolution_x=RX; sc.render.resolution_y=RX*9//16
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'
sc.render.filepath=OUT
def mat(n): m=bpy.data.materials.new(n); m.use_nodes=True; return m
def P(m): return m.node_tree.nodes['Principled BSDF']
def L(m,a,b): m.node_tree.links.new(a,b)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)

# --- cove (seamless studio)
me=bpy.data.meshes.new('cove'); bm=bmesh.new()
prof=[(y,0.0) for y in [-14,-6,-2,0,2,4]]
for i in range(1,13): t=i/12*math.pi/2; prof.append((4+3*math.sin(t),3-3*math.cos(t)))
prof+=[(7.0,z) for z in [5,9,16]]
rows=[[bm.verts.new((x,y,z)) for x in (-24,0,24)] for (y,z) in prof]
for r0,r1 in zip(rows,rows[1:]):
    for i in range(2): bm.faces.new((r0[i],r0[i+1],r1[i+1],r1[i]))
bm.to_mesh(me); bm.free()
for p in me.polygons: p.use_smooth=True
cv=bpy.data.objects.new('cove',me); sc.collection.objects.link(cv); cv.modifiers.new('s','SUBSURF').render_levels=2
mc=mat('cove'); nt=mc.node_tree; p=P(mc)
geo=nt.nodes.new('ShaderNodeNewGeometry'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); L(mc,geo.outputs['Position'],sep.inputs[0])
mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Max'].default_value=1.5; L(mc,sep.outputs['Z'],mr.inputs['Value'])
mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs['A'].default_value=(0.002,0.0015,0.0015,1); mx.inputs['B'].default_value=(0.03,0.025,0.025,1)
L(mc,mr.outputs['Result'],mx.inputs['Factor']); L(mc,mx.outputs['Result'],p.inputs['Base Color'])
p.inputs['Roughness'].default_value=0.22; p.inputs['Specular IOR Level'].default_value=0.35
cv.data.materials.append(mc)

# --- sugar material: crystalline grains
ms=mat('sugar'); nt=ms.node_tree; p=P(ms)
p.inputs['Base Color'].default_value=(0.8,0.79,0.77,1); p.inputs['Roughness'].default_value=0.5
p.inputs['Subsurface Weight'].default_value=0.5; p.inputs['Subsurface Radius'].default_value=(0.03,0.03,0.03); p.inputs['Subsurface Scale'].default_value=0.5
p.inputs['Specular IOR Level'].default_value=0.7
vo=nt.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=160; vo.feature='F1'
nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=700; nz.inputs['Detail'].default_value=3
ad=nt.nodes.new('ShaderNodeMath'); ad.operation='ADD'; L(ms,vo.outputs['Distance'],ad.inputs[0]); L(ms,nz.outputs['Fac'],ad.inputs[1])
bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=0.9; bp.inputs['Distance'].default_value=0.01
L(ms,ad.outputs['Value'],bp.inputs['Height']); L(ms,bp.outputs['Normal'],p.inputs['Normal'])
# sparkle: tiny glossy flecks
cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=0.0; cr.color_ramp.elements[1].position=0.08
cr.color_ramp.elements[0].color=(0,0,0,1); cr.color_ramp.elements[1].color=(1,1,1,1)
vo2=nt.nodes.new('ShaderNodeTexVoronoi'); vo2.inputs['Scale'].default_value=260
L(ms,vo2.outputs['Distance'],cr.inputs['Fac'])
rg=nt.nodes.new('ShaderNodeMapRange'); rg.inputs['To Min'].default_value=0.12; rg.inputs['To Max'].default_value=0.6
L(ms,cr.outputs['Color'],rg.inputs['Value']); L(ms,rg.outputs['Result'],p.inputs['Roughness'])

def cube(loc,s,rz,rx=0,ry=0):
    bpy.ops.mesh.primitive_cube_add(size=s,location=loc,rotation=(math.radians(rx),math.radians(ry),math.radians(rz)))
    c=bpy.context.object; b=c.modifiers.new('b','BEVEL'); b.width=s*0.045; b.segments=4
    sb=c.modifiers.new('ss','SUBSURF'); sb.subdivision_type='SIMPLE'; sb.levels=0; sb.render_levels=4
    tx=bpy.data.textures.new('n%d'%len(bpy.data.textures),'CLOUDS'); tx.noise_scale=0.05; tx.noise_depth=2
    d=c.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=0.012; d.mid_level=0.6
    c.data.materials.append(ms); bpy.ops.object.shade_smooth(); return c
S=0.56; z=S/2
for i in range(7):
    lean=0.012*i*i   # tower leans to the right, as if about to topple
    cube((lean+random.uniform(-.02,.02),random.uniform(-.02,.02),z),S,random.uniform(-9,9),0,math.degrees(0.02*i))
    z+=S*0.995
# loose grains + a crumb at the base
gm=bpy.data.meshes.new('grains'); bm=bmesh.new()
for i in range(500):
    a=random.uniform(0,2*math.pi); r=0.35+abs(random.gauss(0,0.35)); s_=random.uniform(0.006,0.016)
    bmesh.ops.create_cube(bm,size=s_,matrix=Matrix.Translation((r*math.cos(a),r*math.sin(a),s_/2))@Matrix.Rotation(random.uniform(0,6),4,'Z'))
# falling grains from the top
for i in range(160):
    zz=random.uniform(0.3,3.6); s_=random.uniform(0.006,0.014)
    bmesh.ops.create_cube(bm,size=s_,matrix=Matrix.Translation((0.32+random.gauss(0,0.05),-0.1+random.gauss(0,0.05),zz))@Matrix.Rotation(random.uniform(0,6),4,'X'))
bm.to_mesh(gm); bm.free(); go=bpy.data.objects.new('grains',gm); sc.collection.objects.link(go); go.data.materials.append(ms)

# --- simple glass of clear water
def lathe(profile,name,seg=128):
    me=bpy.data.meshes.new(name); bm=bmesh.new(); rings=[]
    for (r,zz) in profile: rings.append([bm.verts.new((r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),zz)) for i in range(seg)])
    for a,b in zip(rings,rings[1:]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bm.to_mesh(me); bm.free(); ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob)
    for p_ in me.polygons: p_.use_smooth=True
    return ob
GX,GY=1.05,-0.55; RT,RB,HG,TH=0.34,0.29,0.95,0.018
rt=lambda zz:RB+(RT-RB)*zz/HG
prof=[(0,0),(RB-0.02,0),(RB,0.02)]+[(rt(zz),zz) for zz in [0.1,0.5,HG-0.01]]+[(RT-TH*.5,HG+0.003),(RT-TH,HG-0.01)]+[(rt(zz)-TH,zz) for zz in [0.5,0.14]]+[(RB-TH-0.02,0.12),(0,0.13)]
g=lathe(prof,'glass'); g.location=(GX,GY,0)
mg=mat('glass'); p=P(mg); p.inputs['Roughness'].default_value=0; p.inputs['IOR'].default_value=1.5; p.inputs['Transmission Weight'].default_value=1
g.data.materials.append(mg)
WZ=0.72
wp=[(0,0.131),(RB-TH-0.021,0.121)]+[(rt(zz)-TH-0.001,zz) for zz in [0.2,0.5,WZ-0.008]]+[(rt(WZ)-TH-0.012,WZ),(0,WZ)]
wo=lathe(wp,'water'); wo.location=(GX,GY,0)
mw=mat('water'); p=P(mw); p.inputs['Roughness'].default_value=0; p.inputs['IOR'].default_value=1.33; p.inputs['Transmission Weight'].default_value=1
p.inputs['Base Color'].default_value=(0.92,0.97,1,1)
wo.data.materials.append(mw)

# --- lights
def area(n,loc,tgt,size,e,col,sy=None,spread=None):
    l=bpy.data.lights.new(n,'AREA'); l.energy=e; l.color=col; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    if spread: l.spread=math.radians(spread)
    o=bpy.data.objects.new(n,l); sc.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
area('key',(-2.5,-2.5,6.5),(0,0,2.2),1.2,520,(1,0.97,0.93),spread=35)
area('rimL',(-2.4,2.0,2.5),(0,0,2),0.3,700,(1,0.15,0.12),sy=5)
area('rimR',(2.4,2.2,2.8),(0,0,2),0.3,500,(1,0.85,0.8),sy=5)
area('fill',(2.5,-5,1.5),(0.5,0,1.2),3,60,(1,0.95,0.95))
area('glassback',(GX+0.3,GY+2.5,0.8),(GX,GY,0.5),1.2,260,(1,0.9,0.85))
area('glow',(0.4,3.6,0.6),(0.4,7,2.8),2.5,2600,(1,0.03,0.03),spread=80)
for n in ('key','fill','glow','glassback'): bpy.data.objects[n].visible_glossy=False
rc=bpy.data.collections.new('hero')
for ob in list(sc.collection.objects):
    if ob.type=='MESH' and ob.name!='cove': rc.objects.link(ob)
for n in ('rimL','rimR'): bpy.data.objects[n].light_linking.receiver_collection=rc

cam=bpy.data.cameras.new('cam'); cam.lens=35; co=bpy.data.objects.new('cam',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(1.95,-9.0,0.9); tgt=Vector((1.6,0,2.0)); co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler()
cam.dof.use_dof=True; cam.dof.focus_distance=8.9; cam.dof.aperture_fstop=5.6
bpy.ops.render.render(write_still=True)
