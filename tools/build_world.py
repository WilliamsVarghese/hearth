"""Generate a self-contained Webots world using only built-in nodes."""
from pathlib import Path
import sys
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'controllers/hearth'))
from house import SCENE, BOT, PERSON, CRATE, OBSTACLES, BEAMS, DOCK, math

def models(items):
    lines = []
    for x,y,z,w,d,h,c,form in items:
        rgb = ' '.join(f'{b/255:.4f}' for b in bytes.fromhex(c))
        geo = {'box':f'Box {{ size {w} {d} {h} }}','cyl':f'Cylinder {{ radius {w/2} height {h} }}',
               'ball':f'Sphere {{ radius {w/2} }}'}[form]
        lines.append(f'Pose {{ translation {x} {y} {z} children [ Shape {{ appearance PBRAppearance {{ baseColor {rgb} metalness 0 roughness 0.72 }} geometry {geo} }} ] }}')
    return '\n'.join(lines)

def collider(x,y,w,d,h=.65,z=None):
    return f'Pose {{ translation {x} {y} {z if z is not None else h/2} children [ Box {{ size {w} {d} {h} }} ] }}'

def wheel(side,y):
    return f'''HingeJoint {{
      jointParameters HingeJointParameters {{ axis 0 1 0 anchor 0 {y} 0.09 }}
      device [ RotationalMotor {{ name "{side}" maxVelocity 12 maxTorque 3 acceleration 28 }} ]
      endPoint Solid {{
        translation 0 {y} 0.09
        rotation 1 0 0 1.57079633
        name "{side} tyre"
        children [ Shape {{
          appearance PBRAppearance {{ baseColor 0.08 0.12 0.15 metalness 0 }}
          geometry Cylinder {{ radius 0.09 height 0.045 }}
        }} ]
        boundingObject Cylinder {{ radius 0.09 height 0.045 }}
        physics Physics {{ density -1 mass 0.21 }}
      }}
    }}'''

def build():
    sensors = '\n'.join(f'DistanceSensor {{ name "range{i}" translation {.24*math.cos(a)} {.24*math.sin(a)} 0.23 rotation 0 0 1 {a} lookupTable [ 0 0 0, 2 2 0 ] }}' for i,a in enumerate(BEAMS))
    bounds = '\n'.join(collider(*o) for o in OBSTACLES)
    return f'''#VRML_SIM R2025a utf8
WorldInfo {{
  basicTimeStep 32
  contactProperties [
    ContactProperties {{ material1 "glider" material2 "floor" coulombFriction [ 0.015 ] }}
  ]
}}
Viewpoint {{
  orientation -0.4322 0.4322 0.7915 1.801
  position 0 -8.8 13.6
  fieldOfView 0.87
}}
Background {{ skyColor [ 0.82 0.88 0.90 ] }}
DirectionalLight {{ direction -0.5 0.4 -1 intensity 1.45 ambientIntensity 0.8 castShadows TRUE }}
DirectionalLight {{ direction 0.6 -0.4 -1 intensity 0.65 }}
Solid {{
  name "Home"
  contactMaterial "floor"
  children [ {models(SCENE)} ]
  boundingObject Group {{ children [
    {collider(0,0,10.2,8.2,.2,-.1)}
    {bounds}
  ] }}
}}
DEF RESIDENT Solid {{
  translation 3.05 -2 0
  name "Resident"
  recognitionColors [ 0.8 0.2 0.3 ]
  children [ {models(PERSON)} ]
  boundingObject {collider(0,0,.36,.61,1.74)}
}}
DEF BARRIER Solid {{
  translation 0 -2 -2
  name "Movable barrier"
  children [ {models(CRATE)} ]
  boundingObject {collider(0,0,.36,1.52,.75)}
}}
DEF HEARTH Robot {{
  translation {DOCK[0]} {DOCK[1]} 0.002
  name "Hearth"
  supervisor TRUE
  controller "hearth"
  contactMaterial "glider"
  children [
    {models(BOT)}
    {wheel("left",.203)}
    {wheel("right",-.203)}
    {sensors}
    Camera {{ name "front" translation 0.218 0 0.8 rotation 0 1 0 0.26 width 240 height 160 fieldOfView 1.65 recognition Recognition {{ maxRange 4 }} }}
    Camera {{ name "rear" translation -0.18 0 0.8 rotation 0 0 1 3.14159265 width 160 height 120 fieldOfView 1.45 }}
  ]
  boundingObject Group {{ children [
    Pose {{ translation 0 0 0.21 children [ Cylinder {{ radius 0.229 height 0.29 }} ] }}
    {collider(0,0,.3,.39,.28,.78)}
    Pose {{ translation 0.18 0 0.034 children [ Sphere {{ radius 0.033 }} ] }}
    Pose {{ translation -0.18 0 0.034 children [ Sphere {{ radius 0.033 }} ] }}
  ] }}
  physics Physics {{ density -1 mass 5 centerOfMass [ 0 0 0.16 ] }}
}}
'''

if __name__ == '__main__':
    (ROOT/'worlds/Home.wbt').write_text(build(),encoding='utf8')
