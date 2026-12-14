"""Shared ENU scene. Dimensions and centres in metres, colours in sRGB."""
import math

DOCK = (-4.3, -2)
PLACES = {"Living room": (-2.35,-2), "Kitchen": (3.05,-2),
          "Bathroom": (2.6,2), "Bedroom": (-2.35,2)}
BLOCK = (0,-2,.36,1.52)
BEAMS = [-1.2,-.65,-.32,0,.32,.65,1.2]
SCENE, OBSTACLES, PERSON, BOT, CRATE = [], [], [], [], []
white, oak, dark, blue = 'fffaf1','bb835a','263a44','4b8895'

def shape(x,y,z,w,d,h,c,form='box',group=SCENE):
    group.append([x,y,z,w,d,h,c,form])

def solid(x,y,w,d,h,c,base=0):
    OBSTACLES.append((x,y,w,d))
    shape(x,y,base+h/2,w,d,h,c)

# Cutaway walls, four connected rooms and open doorways.
shape(0,0,-.105,10.2,8.2,.2,'aa8569')
for x,y,w,d in [(0,4,10.12,.12),(0,-4,10.12,.12),(-5,0,.12,8),(5,0,.12,8),
                 (0,0,.12,2.5),(0,3.625,.12,.75),(0,-3.625,.12,.75),
                 (0,0,3.5,.12),(-4.125,0,1.75,.12),(4.125,0,1.75,.12)]:
    h = 1.1 if y==4 else .66
    solid(x,y,w,d,h,'e8ddc9')
    shape(x,y,h+.022,w+.012,d+.012,.044,'fffdf4')
for x,y,c in [(-2.5,2,'efceaa'),(-2.5,-2,'f0d4b3'),(2.5,2,'b9d9d9'),(2.5,-2,'e4dac1')]:
    shape(x,y,-.006,5,4,.012,c)
    for i in range(1,8):
        shape(x,y-2+i*.5,.001,4.94,.012,.002,'cfba9f' if x<0 else 'fbf6ea')
    if x>0:
        for i in range(1,10):
            shape(x-2.5+i*.5,y,.001,.012,3.94,.002,'fbf6ea')
# Bedroom
shape(-3.45,2.4,.009,2.65,2.78,.012,'d69e87')
solid(-3.85,2.62,1.66,2.33,.34,oak)
shape(-3.85,3.77,.57,1.74,.12,.95,oak)
shape(-3.85,2.58,.44,1.63,2.26,.24,white)
shape(-3.85,2.28,.575,1.66,1.68,.12,'719f99')
shape(-3.85,1.8,.65,1.67,.35,.045,'bcd9c7')
for x in [-4.24,-3.48]: shape(x,3.37,.64,.69,.42,.16,white)
solid(-2.48,3.47,.66,.66,.53,oak)
shape(-2.48,3.47,.71,.07,.07,.36,dark,'cyl')
shape(-2.48,3.47,.9,.39,.39,.32,'ffd786','cyl')
solid(-1.05,3.55,1.4,.64,1.26,'c69769')
for x in [-1.37,-.73]:
    shape(x,3.2,.68,.61,.05,1.1,'ebc89f')
    shape(x,3.16,.68,.06,.05,.16,dark)
# Bathroom
solid(3.94,3.26,1.78,1.04,.49,white)
shape(3.94,3.26,.492,1.5,.81,.04,'68bcca')
shape(4.63,3.26,.63,.1,.1,.29,dark,'cyl')
solid(1.36,3.45,1.56,.75,.83,'739c9c')
shape(1.36,3.45,.86,1.63,.8,.11,white)
shape(1.36,3.45,.92,.87,.57,.05,'a0c5ca')
shape(1.36,3.85,1.4,1.08,.06,.84,'82adba')
shape(1.36,3.72,1.01,.05,.07,.22,dark)
solid(4.36,1.12,.88,.64,.36,white)
shape(4.7,1.12,.61,.27,.67,.66,white)
shape(4.17,1.12,.4,.58,.58,.095,'d7e6e5','cyl')
shape(2.6,2,.009,1.32,1.08,.01,'78afb9')
# Living room
shape(-2.59,-2.58,.009,3.15,2.4,.012,'e7b262')
shape(-2.59,-2.58,.016,2.95,2.21,.009,'f6d48f')
solid(-3,-3.38,2.8,.97,.36,'3d7075')
shape(-3,-3.76,.65,2.8,.21,.78,'487c80')
for x in [-4.28,-1.72]: shape(x,-3.38,.54,.26,.9,.36,'487c80')
for x in [-3.75,-3,-2.25]:
    shape(x,-3.32,.43,.72,.69,.19,'75aba8')
    shape(x,-3.57,.71,.72,.25,.56,'669993')
for x in [-3.88,-2.12]: shape(x,-3.37,.69,.4,.21,.38,'ffd282')
solid(-3.96,-.47,1.64,.56,.46,oak)
shape(-3.96,-.43,.93,1.43,.13,.86,dark)
shape(-3.96,-.503,.93,1.32,.03,.74,'426078')
solid(-1.08,-.53,1.1,.64,.46,oak)
for i in range(3): shape(-1.17,-.55,.49+i*.05,.38,.27,.047,[blue,white,'c76741'][i])
# Kitchen
solid(4.52,-2.31,.72,2.96,.86,'6f9590')
shape(4.52,-2.31,.9,.8,3,.08,white)
solid(3.12,-3.52,2.1,.65,.86,'6f9590')
shape(3.12,-3.52,.9,2.15,.73,.08,white)
shape(3.13,-3.52,.95,.92,.51,.035,'8cabb2')
for y in [-2.7,-2.28]:
    for x in [4.34,4.67]: shape(x,y,.95,.27,.27,.04,dark,'cyl')
for y in [-3.3,-2.65,-2,-1.35]: shape(4.12,y,.66,.05,.32,.05,dark)
solid(1.38,-3.44,.89,.83,1.72,'adbcc0')
shape(1.38,-3.01,1.16,.87,.05,.035,dark)
shape(1.06,-3,.8,.05,.06,.44,dark)
solid(.96,-.63,1.1,.76,.81,oak)
shape(.96,-.63,.86,1.17,.83,.12,'e9b479')
for i in range(3): shape(.8+i*.17,-.64,1,.16,.16,.16,['df6541','9cac4e','f3ab39'][i],'ball')
for x,y in [(-4.5,.63),(-.61,-3.53),(4.53,-.43)]:
    OBSTACLES.append((x,y,.48,.48))
    shape(x,y,.23,.44,.44,.46,'d08057','cyl')
    for i in range(5):
        shape(x+.13*math.sin(i*1.26),y+.13*math.cos(i*1.26),.64+i*.045,.29,.29,.29,
              ['599462','80ae66'][i%2],'ball')
shape(-4.75,-2,.23,.32,.87,.46,dark)
shape(-4.58,-2,.32,.035,.55,.07,'45e5b2')
OBSTACLES.append((-4.85,-2,.2,.87))
# Human facing west, grey hair, glasses, cardigan and slippers.
def human(*a): shape(*a,group=PERSON)
skin='bd8059'
for s in [-1,1]:
    human(-.056,.106*s,.065,.26,.16,.13,dark)
    human(0,.106*s,.43,.165,.165,.7,'455369','cyl')
    human(-.015,.256*s,1.075,.135,.135,.49,'bb515a','cyl')
    human(-.015,.256*s,.795,.139,.139,.139,skin,'ball')
human(0,0,1.023,.31,.43,.61,'ca6363')
human(-.16,0,1.15,.076,.08,.31,'f5dac7')
human(0,0,1.345,.15,.15,.16,skin,'cyl')
human(0,0,1.53,.34,.34,.34,skin,'ball')
human(.04,0,1.609,.319,.319,.319,'e1dcd9','ball')
human(.184,0,1.573,.18,.18,.18,'c6c4c2','ball')
for s in [-1,1]:
    human(-.154,.069*s,1.54,.037,.115,.079,dark)
    human(-.176,.069*s,1.54,.013,.082,.049,'97baba')
human(-.176,0,1.49,.056,.056,.056,skin,'ball')

def bot(*a): shape(*a,group=BOT)
bot(0,0,.147,.46,.46,.18,dark,'cyl')
bot(0,0,.238,.464,.464,.048,'36dbb9','cyl')
bot(0,0,.32,.43,.43,.13,white,'cyl')
bot(0,0,.53,.16,.16,.35,blue,'cyl')
bot(0,0,.782,.31,.41,.29,white)
bot(.159,0,.798,.028,.354,.19,'162c40')
for s in [-1,1]: bot(.18,.087*s,.8,.055,.055,.055,'57f6dd','ball')
bot(0,0,.947,.13,.13,.05,'24d2a0','cyl')
shape(0,0,.375,.36,1.52,.75,'dc7944',group=CRATE)
for z in [.18,.56]: shape(0,0,z,.38,1.53,.087,'ffda75',group=CRATE)

def room(x,y):
    return ('Bedroom' if x<0 else 'Bathroom') if y>0 else ('Living room' if x<0 else 'Kitchen')
