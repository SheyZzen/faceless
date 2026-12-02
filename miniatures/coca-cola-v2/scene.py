# Blender (bpy) scene: Earth floating in a crystal tumbler of cola, sugar cubes falling.
import bpy, bmesh, math, random, sys, os
from mathutils import Vector
argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
OUT=argv[0] if argv else '/tmp/out.png'; RX=int(argv[1]) if len(argv)>1 else 1280; SAMPLES=int(argv[2]) if len(argv)>2 else 128
MASK=argv[3] if len(argv)>3 else '/tmp/claude-0/geo/landmask.png'
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True
sc.cycles.max_bounces=12; sc.cycles.transmission_bounces=12; sc.cycles.glossy_bounces=8; sc.cycles.diffuse_bounces=3
sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.cycles.blur_glossy=1.0
sc.render.resolution_x=RX; sc.render.resolution_y=RX*9//16; sc.render.film_transparent=False
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'
sc.render.filepath=OUT

def mat(name): m=bpy.data.materials.new(name); m.use_nodes=True; return m
def principled(m): return m.node_tree.nodes['Principled BSDF']
def link(m,a,b): m.node_tree.links.new(a,b)

# --- world: near black
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True
w.node_tree.nodes['Background'].inputs[0].default_value=(0.002,0.0,0.0,1); w.node_tree.nodes['Background'].inputs[1].default_value=1

# --- glass tumbler (tapered, thick base)
R_TOP,R_BOT,HGT,TH=0.62,0.52,1.45,0.022
def lathe(profile,name,seg=128):
    me=bpy.data.meshes.new(name); bm=bmesh.new()
    rings=[]
    for (r,z) in profile:
        ring=[bm.verts.new((r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),z)) for i in range(seg)]; rings.append(ring)
    for a,b in zip(rings,rings[1:]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bm.to_mesh(me); bm.free()
    ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth=True
    return ob
rt=lambda z:R_BOT+(R_TOP-R_BOT)*z/HGT
# outer wall bottom->rim, rim lip, inner wall down to thick base, inner base
prof=[(0.0,0.0),(R_BOT-0.03,0.0),(R_BOT,0.03)]+[(rt(z),z) for z in [0.1,0.4,0.8,1.2,HGT-0.01]]+[(R_TOP-TH*0.5,HGT+0.004),(R_TOP-TH,HGT-0.01)]+[(rt(z)-TH,z) for z in [1.2,0.8,0.4,0.24]]+[(R_BOT-TH-0.03,0.2),(0.0,0.215)]
glass=lathe(prof,'glass')
mg=mat('glass'); p=principled(mg); p.inputs['Base Color'].default_value=(1,1,1,1); p.inputs['Roughness'].default_value=0.0
p.inputs['IOR'].default_value=1.5; p.inputs['Transmission Weight'].default_value=1.0
glass.data.materials.append(mg)

# --- cola liquid (slightly inside glass), surface at LZ
LZ=1.16
lprof=[(0.0,0.216),(R_BOT-TH-0.031,0.201)]+[(rt(z)-TH-0.0015,z) for z in [0.25,0.5,0.75,LZ-0.012]]+[(rt(LZ)-TH-0.02,LZ),(0.0,LZ)]
liq=lathe(lprof,'liquid')
ml=mat('cola'); p=principled(ml); p.inputs['Base Color'].default_value=(0.6,0.25,0.08,1); p.inputs['Roughness'].default_value=0.0
p.inputs['IOR'].default_value=1.34; p.inputs['Transmission Weight'].default_value=1.0
nt=ml.node_tree; va=nt.nodes.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value=(0.35,0.12,0.03,1); va.inputs['Density'].default_value=1.9
link(ml,va.outputs[0],nt.nodes['Material Output'].inputs['Volume'])
liq.data.materials.append(ml)

# --- Earth
ER=0.47
bpy.ops.mesh.primitive_uv_sphere_add(segments=192,ring_count=96,radius=ER,location=(0.0,0.0,LZ+0.2))
earth=bpy.context.object; bpy.ops.object.shade_smooth()
earth.rotation_euler=(math.radians(-18),math.radians(-8),math.radians(-75))
me_=mat('earth'); nt=me_.node_tree; p=principled(me_)
tex=nt.nodes.new('ShaderNodeTexImage'); tex.image=bpy.data.images.load(MASK); tex.image.colorspace_settings.name='Non-Color'; tex.interpolation='Cubic'
mix=nt.nodes.new('ShaderNodeMix'); mix.data_type='RGBA'
mix.inputs['A'].default_value=(0.002,0.04,0.38,1)    # ocean
mix.inputs['B'].default_value=(0.62,0.63,0.65,1)     # land (white)
link(me_,tex.outputs['Color'],mix.inputs['Factor']); link(me_,mix.outputs['Result'],p.inputs['Base Color'])
rmap=nt.nodes.new('ShaderNodeMapRange'); rmap.inputs['To Min'].default_value=0.08; rmap.inputs['To Max'].default_value=0.55
link(me_,tex.outputs['Color'],rmap.inputs['Value']); link(me_,rmap.outputs['Result'],p.inputs['Roughness'])
p.inputs['Coat Weight'].default_value=0.6; p.inputs['Coat Roughness'].default_value=0.03
bump=nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value=0.25; bump.inputs['Distance'].default_value=0.004
link(me_,tex.outputs['Color'],bump.inputs['Height']); link(me_,bump.outputs['Normal'],p.inputs['Normal'])
earth.data.materials.append(me_)

# --- bubbles inside liquid + foam ring around earth & at walls
def spheres(name,pts,material):
    me=bpy.data.meshes.new(name); bm=bmesh.new()
    for (x,y,z,r) in pts:
        bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r,matrix=__import__('mathutils').Matrix.Translation((x,y,z)))
    bm.to_mesh(me); bm.free()
    for pp in me.polygons: pp.use_smooth=True
    ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); ob.data.materials.append(material); return ob
mb=mat('bubble'); p=principled(mb); p.inputs['Transmission Weight'].default_value=1; p.inputs['IOR'].default_value=1.0/1.34; p.inputs['Roughness'].default_value=0
pts=[]
for i in range(900):
    z=random.uniform(0.25,LZ-0.03); rr=(rt(z)-TH-0.03)*math.sqrt(random.random()); a=random.uniform(0,2*math.pi)
    x,y=rr*math.cos(a),rr*math.sin(a)
    if (Vector((x,y,z))-earth.location).length<ER+0.01: continue
    pts.append((x,y,z,random.choice([0.003,0.004,0.006,0.008,0.012])*random.uniform(.7,1.3)))
# streams
for s in range(7):
    a=random.uniform(0,2*math.pi); rr=random.uniform(0.1,0.4); x0,y0=rr*math.cos(a),rr*math.sin(a)
    z=0.24
    while z<LZ-0.03:
        if (Vector((x0,y0,z))-earth.location).length>ER+0.01: pts.append((x0+random.uniform(-.004,.004),y0,z,0.004+0.006*(z/LZ)))
        z+=random.uniform(0.025,0.05)
spheres('bubbles',pts,mb)
mf=mat('foam'); p=principled(mf); p.inputs['Base Color'].default_value=(0.75,0.55,0.4,1); p.inputs['Roughness'].default_value=0.15
p.inputs['Transmission Weight'].default_value=0.6; p.inputs['Subsurface Weight'].default_value=0.3
fpts=[]
cr=math.sqrt(max(ER**2-(LZ-earth.location.z)**2,0))
for i in range(700):
    a=random.uniform(0,2*math.pi); r=cr+abs(random.gauss(0,0.012))
    fpts.append((r*math.cos(a),r*math.sin(a),LZ+0.002,random.uniform(0.003,0.011)))
for i in range(500):
    a=random.uniform(0,2*math.pi); r=rt(LZ)-TH-0.02-abs(random.gauss(0,0.01))
    fpts.append((r*math.cos(a),r*math.sin(a),LZ+0.002,random.uniform(0.003,0.009)))
spheres('foam',fpts,mf)

# --- condensation droplets on outer glass wall (below liquid level mostly)
md=mat('drop'); p=principled(md); p.inputs['Transmission Weight'].default_value=1; p.inputs['IOR'].default_value=1.33; p.inputs['Roughness'].default_value=0
dpts=[]
for i in range(1500):
    z=random.uniform(0.05,LZ+0.05) if random.random()<.85 else random.uniform(LZ,HGT-0.05)
    a=random.uniform(0,2*math.pi); r=rt(z)+0.0005; rad=random.choice([0.0025,0.004,0.006,0.009])*random.uniform(.6,1.2)
    dpts.append((r*math.cos(a),r*math.sin(a),z,rad))
dr=spheres('drops',dpts,md); dr.scale=(1,1,1)

# --- sugar cubes falling above glass
ms=mat('sugar'); nt=ms.node_tree; p=principled(ms); p.inputs['Base Color'].default_value=(0.95,0.94,0.92,1); p.inputs['Roughness'].default_value=0.55
p.inputs['Subsurface Weight'].default_value=0.4; p.inputs['Subsurface Radius'].default_value=(0.02,0.02,0.02)
nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=900; nz.inputs['Detail'].default_value=2
bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=0.6; link(ms,nz.outputs['Fac'],bp.inputs['Height']); link(ms,bp.outputs['Normal'],p.inputs['Normal'])
for (x,y,z,s,rot) in [(0.5,-0.15,LZ+0.55,0.15,(25,40,10)),(0.2,-0.3,LZ+0.98,0.13,(-30,15,55)),(0.85,0.05,LZ+1.2,0.12,(40,-20,30)),(0.42,-0.33,LZ+0.1,0.14,(10,60,-15))]:
    bpy.ops.mesh.primitive_cube_add(size=s,location=(x,y,z),rotation=[math.radians(v) for v in rot])
    cb=bpy.context.object; bv=cb.modifiers.new('b','BEVEL'); bv.width=s*0.06; bv.segments=3
    cb.data.materials.append(ms)

# --- splash droplets where the lowest cube hits (cola drops)
mc=ml
spts=[]
for i in range(40):
    a=random.uniform(-math.pi,0)*0.6-0.3; h=random.uniform(0.02,0.3)
    spts.append((0.42+random.gauss(0,0.06),-0.33+random.gauss(0,0.05),LZ+h*random.uniform(.2,1),random.uniform(0.006,0.018)))
spheres('splash',spts,ml)

# --- seamless studio cove: dark glossy, with a red glow painted behind the glass
me=bpy.data.meshes.new('cove'); bm=bmesh.new()
prof=[(y,0.0) for y in [-12,-6,-2,0,2,3.5]]
CR=2.5
for i in range(1,13):
    t=i/12*math.pi/2; prof.append((3.5+CR*math.sin(t),CR-CR*math.cos(t)))
prof+= [(6.0,z) for z in [4,8,14]]
rows=[]
for (y,z) in prof:
    rows.append([bm.verts.new((x,y,z)) for x in (-20,0,20)])
for r0,r1 in zip(rows,rows[1:]):
    for i in range(2): bm.faces.new((r0[i],r0[i+1],r1[i+1],r1[i]))
bm.to_mesh(me); bm.free()
for p_ in me.polygons: p_.use_smooth=True
cv=bpy.data.objects.new('cove',me); sc.collection.objects.link(cv)
sub=cv.modifiers.new('s','SUBSURF'); sub.levels=2; sub.render_levels=2
mcv=mat('cove'); nt=mcv.node_tree; p=principled(mcv)
p.inputs['Base Color'].default_value=(0.014,0.012,0.012,1); p.inputs['Roughness'].default_value=0.4; p.inputs['Specular IOR Level'].default_value=0.12
geo=nt.nodes.new('ShaderNodeNewGeometry')
vm=nt.nodes.new('ShaderNodeVectorMath'); vm.operation='SUBTRACT'; vm.inputs[1].default_value=(0.2,6.0,0.55)
link(mcv,geo.outputs['Position'],vm.inputs[0])
sc_=nt.nodes.new('ShaderNodeVectorMath'); sc_.operation='MULTIPLY'; sc_.inputs[1].default_value=(1/2.8,1/1.6,1/1.7)
link(mcv,vm.outputs[0],sc_.inputs[0])
ln=nt.nodes.new('ShaderNodeVectorMath'); ln.operation='LENGTH'; link(mcv,sc_.outputs[0],ln.inputs[0])
rp=nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.interpolation='EASE'
rp.color_ramp.elements[0].position=0.0; rp.color_ramp.elements[0].color=(1.0,0.03,0.035,1)
rp.color_ramp.elements[1].position=1.0; rp.color_ramp.elements[1].color=(0,0,0,1)
e=rp.color_ramp.elements.new(0.5); e.color=(0.28,0.0,0.008,1)
link(mcv,ln.outputs['Value'],rp.inputs['Fac'])
link(mcv,rp.outputs['Color'],p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value=0.0
sep=nt.nodes.new('ShaderNodeSeparateXYZ'); link(mcv,geo.outputs['Position'],sep.inputs[0])
mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=0.0; mr.inputs['From Max'].default_value=1.2
link(mcv,sep.outputs['Z'],mr.inputs['Value'])
mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs['A'].default_value=(0.002,0.0015,0.0015,1); mx.inputs['B'].default_value=(0.02,0.017,0.017,1)
link(mcv,mr.outputs['Result'],mx.inputs['Factor']); link(mcv,mx.outputs['Result'],p.inputs['Base Color'])
p.inputs['Roughness'].default_value=0.28; p.inputs['Specular IOR Level'].default_value=0.3
cv.data.materials.append(mcv)

# --- lights
def area(name,loc,rot,size,energy,color,shape='RECTANGLE',sy=None):
    l=bpy.data.lights.new(name,'AREA'); l.energy=energy; l.color=color; l.shape=shape; l.size=size; 
    if sy: l.size_y=sy
    o=bpy.data.objects.new(name,l); sc.collection.objects.link(o); o.location=loc
    d=Vector((0,0,1.3))-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); return o
k=area('key',(-3.2,-1.2,5.2),None,2.0,600,(1,0.96,0.92)); k.data.spread=math.radians(40)
area('fill',(1.2,-5.5,2.6),None,2.0,60,(1,0.95,0.95))
area('rimL',(-2.4,1.6,2.2),None,0.25,450,(1,1,1),'RECTANGLE',3.0)
area('rimR',(2.2,1.8,2.2),None,0.25,600,(1,0.25,0.2),'RECTANGLE',3.0)
area('top',(0,0.3,4.5),None,1.2,250,(1,0.9,0.85))
area('back',(0,2.2,0.9),None,1.0,350,(1,0.35,0.15))

# red spot on backdrop (natural pool of light behind the glass)
sl=bpy.data.lights.new('glow','SPOT'); sl.energy=20000; sl.color=(1,0.04,0.03); sl.spot_size=math.radians(58); sl.spot_blend=1.0; sl.shadow_soft_size=0.6
so=bpy.data.objects.new('glow',sl); sc.collection.objects.link(so); so.location=(0.3,1.8,0.25)
so.rotation_euler=(Vector((0.4,6.0,1.6))-so.location).to_track_quat('-Z','Y').to_euler()
for nm in ('fill','top','key','back','glow'):
    bpy.data.objects[nm].visible_glossy = False
# rim lights only light the hero objects (not the floor): light linking
rc=bpy.data.collections.new('hero')
for ob in sc.collection.objects:
    if ob.type=='MESH' and ob.name!='cove': rc.objects.link(ob)
for nm in ('rimL','rimR'):
    bpy.data.objects[nm].light_linking.receiver_collection=rc
# --- camera
cam=bpy.data.cameras.new('cam'); cam.lens=58; co=bpy.data.objects.new('cam',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(1.55,-6.8,2.35); tgt=Vector((1.05,0,1.02)); co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler()
cam.dof.use_dof=True; cam.dof.focus_object=earth; cam.dof.aperture_fstop=4.0
bpy.ops.render.render(write_still=True)
