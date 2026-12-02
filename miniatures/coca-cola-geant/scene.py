# Piste 2 : verre de soda geant au milieu d'une ville, une foule minuscule fait la queue.
import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix
argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
OUT=argv[0] if argv else '/tmp/out.png'; RX=int(argv[1]) if len(argv)>1 else 640; SAMPLES=int(argv[2]) if len(argv)>2 else 32
random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True
sc.cycles.max_bounces=10; sc.cycles.transmission_bounces=10; sc.cycles.glossy_bounces=4; sc.cycles.diffuse_bounces=2
sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.cycles.blur_glossy=1.0
sc.render.resolution_x=RX; sc.render.resolution_y=RX*9//16
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'
sc.render.filepath=OUT
def mat(n): m=bpy.data.materials.new(n); m.use_nodes=True; return m
def P(m): return m.node_tree.nodes['Principled BSDF']
def L(m,a,b): m.node_tree.links.new(a,b)

# --- sky: dark with red glow near horizon behind the glass
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree
bgn=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ')
nt.links.new(tc.outputs['Generated'],sep.inputs[0])
rp=nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.interpolation='EASE'
rp.color_ramp.elements[0].position=0.0; rp.color_ramp.elements[0].color=(0.35,0.01,0.01,1)
rp.color_ramp.elements[1].position=0.45; rp.color_ramp.elements[1].color=(0.0,0.0,0.002,1)
nt.links.new(sep.outputs['Z'],rp.inputs['Fac']); nt.links.new(rp.outputs['Color'],bgn.inputs['Color']); bgn.inputs['Strength'].default_value=1.0

# --- ground (wet asphalt)
bpy.ops.mesh.primitive_plane_add(size=600,location=(0,100,0)); gr=bpy.context.object
mg=mat('asphalt'); nt=mg.node_tree; p=P(mg); p.inputs['Base Color'].default_value=(0.012,0.011,0.011,1)
nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=0.4; nz.inputs['Detail'].default_value=6
rr=nt.nodes.new('ShaderNodeMapRange'); rr.inputs['To Min'].default_value=0.04; rr.inputs['To Max'].default_value=0.22
L(mg,nz.outputs['Fac'],rr.inputs['Value']); L(mg,rr.outputs['Result'],p.inputs['Roughness'])
gr.data.materials.append(mg)

# --- buildings with lit windows
mb=mat('bldg'); nt=mb.node_tree; p=P(mb); p.inputs['Base Color'].default_value=(0.008,0.008,0.009,1); p.inputs['Roughness'].default_value=0.5
tco=nt.nodes.new('ShaderNodeTexCoord')
sepo=nt.nodes.new('ShaderNodeSeparateXYZ'); L(mb,tco.outputs['Object'],sepo.inputs[0])
addxy=nt.nodes.new('ShaderNodeMath'); addxy.operation='ADD'; L(mb,sepo.outputs['X'],addxy.inputs[0]); L(mb,sepo.outputs['Y'],addxy.inputs[1])
comb=nt.nodes.new('ShaderNodeCombineXYZ'); L(mb,addxy.outputs[0],comb.inputs['X']); L(mb,sepo.outputs['Z'],comb.inputs['Y'])
cell=nt.nodes.new('ShaderNodeVectorMath'); cell.operation='DIVIDE'; cell.inputs[1].default_value=(2.2,1.4,1); L(mb,comb.outputs[0],cell.inputs[0])
fl=nt.nodes.new('ShaderNodeVectorMath'); fl.operation='FLOOR'; L(mb,cell.outputs[0],fl.inputs[0])
fr=nt.nodes.new('ShaderNodeVectorMath'); fr.operation='FRACTION'; L(mb,cell.outputs[0],fr.inputs[0])
wn=nt.nodes.new('ShaderNodeTexWhiteNoise'); wn.noise_dimensions='3D'; L(mb,fl.outputs[0],wn.inputs['Vector'])
lit=nt.nodes.new('ShaderNodeMath'); lit.operation='GREATER_THAN'; lit.inputs[1].default_value=0.87; L(mb,wn.outputs['Value'],lit.inputs[0])
sf=nt.nodes.new('ShaderNodeSeparateXYZ'); L(mb,fr.outputs[0],sf.inputs[0])
mxw=nt.nodes.new('ShaderNodeMath'); mxw.operation='LESS_THAN'; mxw.inputs[1].default_value=0.62; L(mb,sf.outputs['X'],mxw.inputs[0])
myw=nt.nodes.new('ShaderNodeMath'); myw.operation='LESS_THAN'; myw.inputs[1].default_value=0.55; L(mb,sf.outputs['Y'],myw.inputs[0])
m1=nt.nodes.new('ShaderNodeMath'); m1.operation='MULTIPLY'; L(mb,mxw.outputs[0],m1.inputs[0]); L(mb,myw.outputs[0],m1.inputs[1])
m2=nt.nodes.new('ShaderNodeMath'); m2.operation='MULTIPLY'; L(mb,m1.outputs[0],m2.inputs[0]); L(mb,lit.outputs[0],m2.inputs[1])
m3=nt.nodes.new('ShaderNodeMath'); m3.operation='MULTIPLY'; m3.inputs[1].default_value=2.5; L(mb,m2.outputs[0],m3.inputs[0])
L(mb,m3.outputs[0],p.inputs['Emission Strength'])
p.inputs['Emission Color'].default_value=(1.0,0.62,0.32,1)
def bldg(x,y,wx,wy,h):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,h/2)); b=bpy.context.object; b.scale=(wx,wy,h)
    bpy.ops.object.transform_apply(scale=True); b.data.materials.append(mb)
for side in (-1,1):
    y=-40
    while y<240:
        d=random.uniform(14,26); h=random.uniform(25,95)*(1.3 if y>60 else 1)
        x=side*(32+random.uniform(0,6)); bldg(x+side*10,y+d/2,20,d-1.5,h); y+=d
# far skyline behind the glass
for i in range(30):
    bldg(random.uniform(-140,140),random.uniform(190,260),random.uniform(15,30),random.uniform(15,30),random.uniform(40,140))

# --- the giant glass (center of a plaza)
def lathe(profile,name,seg=160):
    me=bpy.data.meshes.new(name); bm=bmesh.new(); rings=[]
    for (r,zz) in profile: rings.append([bm.verts.new((r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),zz)) for i in range(seg)])
    for a,b in zip(rings,rings[1:]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bm.to_mesh(me); bm.free(); ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob)
    for p_ in me.polygons: p_.use_smooth=True
    return ob
GY=95; RT,RB,HG,TH=19.0,15.5,62.0,0.6
rt=lambda zz:RB+(RT-RB)*zz/HG
prof=[(0,0),(RB-0.8,0),(RB,0.8)]+[(rt(z),z) for z in [3,20,40,HG-0.3]]+[(RT-TH*.5,HG+0.1),(RT-TH,HG-0.3)]+[(rt(z)-TH,z) for z in [40,20,3.2]]+[(RB-TH-0.8,2.6),(0,2.8)]
gl=lathe(prof,'glass'); gl.location=(0,GY,0)
mgl=mat('glass'); p=P(mgl); p.inputs['Roughness'].default_value=0; p.inputs['IOR'].default_value=1.5; p.inputs['Transmission Weight'].default_value=1
gl.data.materials.append(mgl)
LZ=50.0
lp=[(0,2.85),(RB-TH-0.85,2.65)]+[(rt(z)-TH-0.05,z) for z in [3.5,20,35,LZ-0.3]]+[(rt(LZ)-TH-0.5,LZ),(0,LZ)]
lq=lathe(lp,'cola'); lq.location=(0,GY,0)
ml=mat('cola'); nt=ml.node_tree; p=P(ml); p.inputs['Base Color'].default_value=(0.6,0.25,0.08,1); p.inputs['Roughness'].default_value=0
p.inputs['IOR'].default_value=1.34; p.inputs['Transmission Weight'].default_value=1
va=nt.nodes.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value=(0.45,0.12,0.03,1); va.inputs['Density'].default_value=0.28
L(ml,va.outputs[0],nt.nodes['Material Output'].inputs['Volume'])
lq.data.materials.append(ml)
# bubbles + foam + condensation (shared sphere meshes)
def spheres(name,pts,m):
    me=bpy.data.meshes.new(name); bm=bmesh.new()
    for (x,y,z,r) in pts: bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r,matrix=Matrix.Translation((x,y,z)))
    bm.to_mesh(me); bm.free()
    for p_ in me.polygons: p_.use_smooth=True
    ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); ob.data.materials.append(m); return ob
mbub=mat('bub'); p=P(mbub); p.inputs['Transmission Weight'].default_value=1; p.inputs['IOR'].default_value=1/1.34; p.inputs['Roughness'].default_value=0
pts=[]
for i in range(1200):
    z=random.uniform(3.5,LZ-0.5); r=(rt(z)-TH-1)*math.sqrt(random.random()); a=random.uniform(0,2*math.pi)
    pts.append((r*math.cos(a),GY+r*math.sin(a),z,random.choice([0.08,0.12,0.18,0.25,0.35])))
spheres('bubbles',pts,mbub)
mf=mat('foam'); p=P(mf); p.inputs['Base Color'].default_value=(0.8,0.6,0.45,1); p.inputs['Roughness'].default_value=0.3; p.inputs['Subsurface Weight'].default_value=0.4
fp=[]
for i in range(2500):
    a=random.uniform(0,2*math.pi); r=(rt(LZ)-TH-0.6)*math.sqrt(random.uniform(0.75,1)) if random.random()<.7 else (rt(LZ)-TH-0.6)*math.sqrt(random.random())
    fp.append((r*math.cos(a),GY+r*math.sin(a),LZ+0.05,random.uniform(0.15,0.45)))
spheres('foam',fp,mf)
md=mat('drop'); p=P(md); p.inputs['Transmission Weight'].default_value=1; p.inputs['IOR'].default_value=1.33; p.inputs['Roughness'].default_value=0
dp=[]
for i in range(2500):
    z=random.uniform(2,LZ+2); a=random.uniform(math.pi*1.1,math.pi*1.9); r=rt(z)+0.02
    dp.append((r*math.cos(a),GY+r*math.sin(a),z,random.choice([0.1,0.16,0.25,0.4])))
spheres('drops',dp,md)
# giant straw (red)
bpy.ops.mesh.primitive_cylinder_add(radius=1.1,depth=78,location=(6,GY+3,40),rotation=(math.radians(-8),math.radians(14),0)); st=bpy.context.object
sol=st.modifiers.new('s','SOLIDIFY'); sol.thickness=0.15
mst=mat('straw'); p=P(mst); p.inputs['Base Color'].default_value=(0.8,0.02,0.02,1); p.inputs['Roughness'].default_value=0.25; p.inputs['Coat Weight'].default_value=0.6
st.data.materials.append(mst); bpy.ops.object.shade_smooth()
# a light inside/behind the glass to make the cola glow
def area(n,loc,tgt,size,e,col,sy=None,spread=None):
    l=bpy.data.lights.new(n,'AREA'); l.energy=e; l.color=col; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    if spread: l.spread=math.radians(spread)
    o=bpy.data.objects.new(n,l); sc.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
area('behind',(0,GY+45,25),(0,GY,25),40,2.5e6,(1,0.35,0.12))
area('rimL',(-60,GY+30,60),(0,GY,30),6,1.2e6,(1,0.95,0.9),sy=80)
area('rimR',(60,GY+30,60),(0,GY,30),6,1.6e6,(1,0.2,0.15),sy=80)
area('key',(-40,GY-80,90),(0,GY,30),20,2.5e5,(0.75,0.82,1.0),spread=30)
# plaza spot pool under the glass
sp=bpy.data.lights.new('pool','SPOT'); sp.energy=8e5; sp.color=(1,0.25,0.1); sp.spot_size=math.radians(50); sp.spot_blend=1; sp.shadow_soft_size=3
so=bpy.data.objects.new('pool',sp); sc.collection.objects.link(so); so.location=(0,GY-20,70); so.rotation_euler=(Vector((0,GY-15,0))-so.location).to_track_quat('-Z','Y').to_euler()

rc=bpy.data.collections.new('hero')
for ob in list(sc.collection.objects):
    if ob.type=='MESH' and ob.name in ('glass','cola','bubbles','foam','drops') or ob.name.startswith('Cylinder'): rc.objects.link(ob)
for n in ('rimL','rimR','behind','key'): bpy.data.objects[n].light_linking.receiver_collection=rc
area('streetback',(0,GY-22,10),(0,-25,0),30,3e5,(1,0.45,0.2))
# --- crowd: simple human silhouettes, queues converging toward the glass
pm=bpy.data.meshes.new('person'); bm=bmesh.new()
bmesh.ops.create_icosphere(bm,subdivisions=2,radius=0.12,matrix=Matrix.Translation((0,0,1.62)))
bmesh.ops.create_cone(bm,cap_ends=True,segments=10,radius1=0.17,radius2=0.22,depth=0.62,matrix=Matrix.Translation((0,0,1.18))@Matrix.Diagonal((1,0.6,1,1)))
for sx in (-0.09,0.09): bmesh.ops.create_cone(bm,cap_ends=True,segments=8,radius1=0.07,radius2=0.08,depth=0.88,matrix=Matrix.Translation((sx,0,0.44)))
for sx in (-0.25,0.25): bmesh.ops.create_cone(bm,cap_ends=True,segments=8,radius1=0.05,radius2=0.06,depth=0.6,matrix=Matrix.Translation((sx,0,1.12))@Matrix.Rotation(sx*0.4,4,'Y'))
bm.to_mesh(pm); bm.free()
mp=mat('people'); p=P(mp); p.inputs['Base Color'].default_value=(0.03,0.025,0.025,1); p.inputs['Roughness'].default_value=0.7
pm.materials.append(mp)
count=0
for lane in range(-6,7):
    x0=lane*2.4
    y=-14+random.uniform(0,1.5)
    while y<GY-RB-3:
        t=(y+14)/(GY-RB-3+14)
        x=x0*(1-0.55*t)+random.gauss(0,0.35)
        o=bpy.data.objects.new('p',pm); sc.collection.objects.link(o)
        o.location=(x,y,0); o.rotation_euler=(0,0,math.radians(random.uniform(-20,20))); s_=random.uniform(0.9,1.08); o.scale=(s_,s_,s_)
        y+=random.uniform(0.75,1.3); count+=1
# a semicircle of people already at the base
for i in range(260):
    a=random.uniform(math.pi*1.05,math.pi*1.95); r=RB+random.uniform(1,9)
    o=bpy.data.objects.new('p',pm); sc.collection.objects.link(o); o.location=(r*math.cos(a),GY+r*math.sin(a),0)
    o.rotation_euler=(0,0,a+math.pi/2+random.uniform(-.4,.4))

sb=bpy.data.collections.new('street'); sb.objects.link(bpy.data.objects['Plane'])
for ob in sc.collection.objects:
    if ob.name.startswith('p') and ob.data==pm: sb.objects.link(ob)
for n in ('streetback','pool'): bpy.data.objects[n].light_linking.receiver_collection=sb
cam=bpy.data.cameras.new('cam'); cam.lens=26; co=bpy.data.objects.new('cam',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(-8,-34,7.5); tgt=Vector((16,GY,27)); co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler()
cam.dof.use_dof=True; cam.dof.focus_distance=110; cam.dof.aperture_fstop=8
bpy.ops.render.render(write_still=True)
