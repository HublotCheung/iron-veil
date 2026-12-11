"""IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
Blender MCP authoring: isolated scene → editable .blend + orthographic polygon data.
"""
import bpy
import json
from pathlib import Path
from mathutils import Vector
root = Path(__file__).resolve().parents[1] if "__file__" in globals() else Path.cwd()
scene = bpy.data.scenes.new("IRON VEIL Relay · Hublot Cheung")
scene["copyright"] = "© 2026 Hublot Cheung · 非商业交流学习 · 侵权必究"
palette = ["#233338", "#3e5659", "#688082", "#a6b8a4", "#9c6949", "#ebc382"]
materials = []
for color in palette:
    mat = bpy.data.materials.new("IV " + color)
    mat.diffuse_color = tuple(int(color[i:i+2], 16)/255 for i in (1, 3, 5)) + (1,)
    materials.append(mat)

def box(name, pos, size, color=1):
    x, y, z = pos
    w, d, h = (v/2 for v in size)
    verts = [(x+dx*w,y+dy*d,z+dz*h) for dx,dy,dz in
             [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], [(0,3,2,1),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)])
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(materials[color])
    scene.collection.objects.link(obj)
    return obj

for side in [-1, 1]:
    x = side * 5
    box("Foundation", (x,0,.3),(3,2.8,.6),0)
    box("Armored pier",(x,0,4),(2.1,1.8,7.4),1)
    box("Front armor",(x,-1,4),(1.8,.3,6.8),2)
    box("Copper conduit",(x+side*.7,-1.25,4),(.18,.2,6),4)
    box("Service lamp",(x,-1.3,6.9),(.8,.2,.25),5)
    for z in [1.2,2.6,4.2,5.7]:
        box("Rivet band",(x,-1.25,z),(1.7,.15,.13),3)
    box("Aerial",(x,0,9),(.12,.12,2.8),2)
    box("Aerial lamp",(x,0,10.4),(.3,.3,.2),5)
box("Lintel",(0,0,8),(12,2.1,1.6),1)
box("Lintel front",(0,-1.2,8.2),(11,.3,.6),2)
box("Signal core",(0,-1.5,8.2),(2.8,.4,.9),0)
for x in [-.8,0,.8]:
    box("Signal bars",(x,-1.8,8.2),(.35,.2,.45),5)
for x in range(-4,5,2):
    box("Hanging strut",(x,0,6.9),(.22,.5,1.1),4)
box("Central shutter",(0,.5,3.7),(7.6,.35,7),0)
for z in range(1,7):
    box("Shutter rib",(0,.25,z),(7.5,.2,.18),1)

# Export the authored mesh faces as a 2D production asset. View looks along +Y
# with a small oblique X/Z offset to show thickness, sorted back-to-front.
faces = []
for obj in scene.objects:
    base = obj.data.materials[0].diffuse_color[:3]
    for poly in obj.data.polygons:
        if poly.normal.y > .5:
            continue
        points = []
        depth = 0
        for i in poly.vertices:
            v = obj.data.vertices[i].co
            points.append([round((v.x+v.y*.22)*22),round((-v.z-v.y*.12)*22)])
            depth += v.y
        shade = .66 if poly.normal.x > .5 else 1.13 if poly.normal.z > .5 else 1
        rgb = "#"+"".join(f"{max(0,min(255,round(c*shade*255))):02x}" for c in base)
        faces.append((depth/len(poly.vertices),rgb,points))
faces.sort(reverse=True)
bpy.context.window.scene = scene
bpy.ops.wm.save_as_mainfile(
    filepath=str(root / "assets/environment/relay.blend"),
    copy=True, compress=False)
print("RELAY_DATA="+json.dumps([[c,p] for _,c,p in faces],separators=(",",":")))
print(json.dumps({"scene":scene.name,"objects":len(scene.objects),"faces":len(faces)}))
