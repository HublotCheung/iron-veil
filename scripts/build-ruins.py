"""IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
Reproducible recipe used through Blender MCP for V7's three architectural assets.
Run: Blender --background --python scripts/build-ruins.py
"""
import bpy
import json
import math
from pathlib import Path

root = Path(__file__).resolve().parents[1]
scene = bpy.data.scenes.new("IRON VEIL V7 · Hublot Cheung")
scene["copyright"] = "© 2026 Hublot Cheung · 非商业交流学习 · 侵权必究"
materials = []
for color in ["#112536", "#243d4c", "#3c5a62", "#68807d", "#a48e70", "#ccad7a"]:
    material = bpy.data.materials.new("V7 " + color)
    material.diffuse_color = tuple(int(color[i:i+2], 16)/255 for i in (1, 3, 5)) + (1,)
    materials.append(material)


def box(name, x, y, z, w, d, h, color=1, angle=0):
    vertices = []
    for dx, dy, dz in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),
                       (-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:
        xx, zz = dx*w/2, dz*h/2
        vertices.append((x+xx*math.cos(angle)-zz*math.sin(angle),
                         y+dy*d/2, z+xx*math.sin(angle)+zz*math.cos(angle)))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], [(0,3,2,1),(0,1,5,4),(1,2,6,5),
                                    (2,3,7,6),(3,0,4,7),(4,5,6,7)])
    mesh.update()
    ob = bpy.data.objects.new(name, mesh)
    ob.data.materials.append(materials[color])
    scene.collection.objects.link(ob)
    ob["asset"] = name.split("/")[0]


for side in [-1, 1]:
    x = side*6
    box("causeway/pier", x,0,4.5,2.4,3,9)
    box("causeway/crown", x,0,9,3.3,3.2,1,2)
    box("causeway/foot", x,0,.5,3.4,3.8,1,0)
    for z in [2,4,6,8]:
        box("causeway/armor", x,-1.7,z,2.1,.25,.2,3)
    box("causeway/buttress", x+side*2,0,3.8,1,2,8,1,side*.22)
    for j in range(4):
        box("causeway/cable", x+side*j*.3,0,11+j*.1,.1,.1,4,3)
box("causeway/deck", 0,0,10,17,3,1.2,2)
for x in [-7,-5,-3,-1,1,3,5,7]:
    box("causeway/railing", x,-1.5,11,.14,.15,1.5,3)
    box("causeway/underbrace", x,0,8.3,.2,1,2.5,1,.6)
box("causeway/rail", 0,-1.5,11.5,17,.15,.12,3)
for x in [-3,3]:
    box("foundry/tank", x,0,7,4,4,14)
    box("foundry/face", x,-2.1,7,3.7,.2,11,2)
    for z in [2,4,6,8,10,12]:
        box("foundry/band", x,-2.3,z,4,.2,.15,3)
    box("foundry/stack", x+.5,.5,17,1.6,2,9,0)
    box("foundry/cap", x+.5,.5,21,2.1,2.5,.5,2)
    for z in [15,17,19]:
        box("foundry/stack-band", x+.5,-.6,z,1.7,.2,.2,4)
box("foundry/catwalk", 0,-3,10,11,2,.5,2)
for x in range(-5,6):
    box("foundry/rail-post", x,-4,10.9,.12,.12,1.5,3)
box("foundry/rail", 0,-4,11.6,11,.12,.12,3)
for x in [-4.5,4.5]:
    box("foundry/pipe", x,-2.5,6,.4,.4,12,4)
box("terminus/base", 0,0,2,10,5,4,0)
box("terminus/spire", 0,0,10,4,3,18)
box("terminus/core", 0,-1.7,10,1,.3,12,3)
for side in [-1,1]:
    box("terminus/fin", side*3,0,11,1,2,14,2,side*-.17)
    box("terminus/outrigger", side*5,0,6,1.2,2,12,1,side*-.3)
    for z in [5,9,13,17]:
        box("terminus/band", side*1.5,-2,z,1,.3,.3,4)
box("terminus/aerial", 0,0,22,.15,.15,7,3)
box("terminus/beacon", 0,0,25,.45,.45,.35,5)

assets = {}
for ob in scene.objects:
    faces = assets.setdefault(ob["asset"], [])
    base = ob.data.materials[0].diffuse_color[:3]
    for polygon in ob.data.polygons:
        if polygon.normal.y > .5:
            continue
        points, depth = [], 0
        for i in polygon.vertices:
            v = ob.data.vertices[i].co
            points.append([round((v.x+v.y*.26)*12), round((-v.z-v.y*.12)*12)])
            depth += v.y
        shade = .66 if polygon.normal.x > .5 else 1.18 if polygon.normal.z > .5 else 1
        color = "#" + "".join(f"{max(0,min(255,round(c*shade*255))):02x}" for c in base)
        faces.append((depth/len(polygon.vertices), color, points))
for key, faces in assets.items():
    faces.sort(reverse=True)
    assets[key] = [[color, points] for _, color, points in faces]
bpy.context.window.scene = scene
bpy.ops.wm.save_as_mainfile(filepath=str(root/"assets/environment/ruins-v7.blend"),
                           copy=True, compress=False)
print("WORLD_DATA=" + json.dumps(assets, separators=(",", ":")))
print("V7 authored objects:", len(scene.objects))
