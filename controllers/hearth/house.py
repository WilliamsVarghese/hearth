"""Shared ENU scene. Centres and dimensions in metres. +Y is north."""
import math

DOCK=(-5.56,-1.96)
BLOCK=(2.5,-2.48,.26,1.46)
BEAMS = [-1.2,-.65,-.32,0,.32,.65,1.2]
PLACES={'Living room':(-3.65,-3.04),'Dining':(.28,-2.12),'Kitchen':(4.52,-2.48),
        'Bedroom':(-3.37,2.49),'Bedroom 2':(1.31,2.56),'Bathroom':(4.43,2.53),
        'Corridor':(-.3,0)}
LABELS={'Bedroom':(-4.1,1.74),'Bedroom 2':(.36,1.75),'Bathroom':(4.79,1.74),
        'Living room':(-3.92,-3.02),'Dining':(.34,-2.55),'Kitchen':(4.56,-2.96),
        'Corridor':(-.2,.03)}
BED=(-5.29,3.52)
BEDSIDE=(-3.94,3.52)
SEAT=(-5.86,-3.81)
SOFA_FRONT=(-5.09,-3.81)
LIMITS=(6.5,5.0)
PATROL=[(-3.74,-2.27),(-3.38,1.85),(1.29,1.83),(4.46,1.83),
        (4.36,-1.92),(-.16,-2.17),(-3.34,-2.17),DOCK]
# Centre, span and axis of open portals. The bathroom has an unbroken west wall.
PORTALS={'Bedroom':(-3.38,1.05,1.44,'x'),'Bedroom 2':(1.3,1.05,1.44,'x'),
         'Bathroom':(4.43,1.05,1.42,'x'),'Living room':(-3.74,-1.05,1.9,'x'),
         'Dining':(.08,-1.05,2.14,'x'),'Kitchen':(4.43,-1.05,1.58,'x'),
         'Lounge arch':(-1.7,-2.48,1.84,'y'),'Kitchen arch':(2.5,-2.48,1.58,'y'),
         'Entrance':(-2.98,-5.1,1.6,'x')}
SCENE,OBSTACLES,BOT,CRATE=[],[],[],[]
HEIGHTS=[]
white,oak,dark,blue='fffaf1','b67b50','263a44','4b8895'
teak,plaster,clay='805039','fcf4e4','b65539'
TEXTURES=('stone','timber','lime','laterite','clay','fabric','tile')

def shape(x,y,z,w,d,h,c,form='box',group=SCENE,tex='',layer='',rotate=0):
    group.append([x,y,z,w,d,h,c,form,tex,layer,rotate])

def footprint(x,y,w,d,h):
    OBSTACLES.append((x,y,w,d))
    HEIGHTS.append(h)

def solid(x,y,w,d,h,c,base=0,tex=''):
    footprint(x,y,w,d,base+h)
    shape(x,y,base+h/2,w,d,h,c,tex=tex)

def room(x,y):
    if y>1.05: return 'Bedroom' if x<-1.85 else 'Bedroom 2' if x<2.8 else 'Bathroom'
    if y<-1.05: return 'Living room' if x<-1.7 else 'Dining' if x<2.5 else 'Kitchen'
    return 'Corridor'

def floor(x0,x1,y0,y1,c,tex):
    shape((x0+x1)/2,(y0+y1)/2,-.036,x1-x0,y1-y0,.072,c,tex=tex)

shape(0,0,-.20,13.56,10.56,.256,'88604a',tex='laterite')
floor(-6.68,-1.85,1.05,5.18,'e2b587','timber')
floor(-1.85,2.8,1.05,5.18,'e6be96','timber')
floor(2.8,6.68,1.05,5.18,'a8d4cf','tile')
floor(-6.68,6.68,-1.05,1.05,'f2e6cb','stone')
floor(-6.68,-1.7,-5.18,-1.05,'f8e4c8','stone')
floor(-1.7,2.5,-5.18,-1.05,'efc99e','tile')
floor(2.5,6.68,-5.18,-1.05,'c7cec1','tile')
for y in [-.77,.77]: shape(0,y,.003,12.97,.052,.006,teak)
# Split the walls at each window and door, including a full-height header.
def wall(axis,fixed,start,end,openings=()):
    def part(a,b,lo,hi,color,tex='',layer='',width=.16,offset=0,collision=False):
        if b-a<.00001: return
        u=(a+b)/2
        rect=(u,fixed+offset,b-a,width) if axis=='x' else (fixed+offset,u,width,b-a)
        x,y,w,d=rect
        shape(x,y,(hi+lo)/2,w,d,hi-lo,color,tex=tex,layer=layer)
        if collision: footprint(*rect,hi)
    def span(a,b,top=2.84):
        cut=min(.79,top)
        part(a,b,0,cut,plaster,'lime','',collision=True)
        part(a,b,cut,top,plaster,'lime','upper')
        for side in [-1,1]:
            part(a,b,.01,.105,teak,'timber','',.012,.086*side)
    cursor=start
    for centre,width,kind in openings:
        a,b=centre-width/2,centre+width/2
        assert cursor<=a<b<=end
        span(cursor,a)
        part(a,b,2.24,2.84,plaster,'lime','upper')
        if kind=='window':
            span(a,b,.86)
            part(a,b,.86,.94,teak,'timber','',.225)
            part(a,b,.94,2.17,'9cd2d2','','glass',.026)
            for fraction in (0,.33,.67,1):
                u=a+fraction*width
                part(u-.028,u+.028,.94,2.17,teak,'timber','frame',.096)
            for z in (1.48,2.17): part(a,b,z,z+.07,teak,'timber','frame',.097)
        else:
            # Timber reveal and recessed sliding panel, parked alongside opening.
            for u in [a,b]:
                part(u-.035,u+.035,0,.89,teak,'timber','',.19)
                part(u-.035,u+.035,.89,2.17,teak,'timber','upper',.19)
            part(a,b,2.17,2.24,teak,'timber','upper',.19)
            if kind in ('door','entry'):
                sign=1 if kind=='door' else -1
                leaf=width/2-.035
                part(a-leaf,a-.04,.02,2.15,'ad7244','timber','upper',.052,sign*.12)
                part(b+.04,b+leaf,.02,2.15,'ad7244','timber','upper',.052,sign*.12)
                part(a-.21,a-.16,.84,1.12,'edbd68','','upper',.026,sign*.16)
        cursor=b
    span(cursor,end)

def gap(name,kind='arch'):
    x,y,w,axis=PORTALS[name]
    return (x if axis=='x' else y,w,kind)

wall('x',5.1,-6.68,6.68,[(-3.97,1.58,'window'),(.51,1.64,'window'),(5.72,1.14,'window')])
wall('x',-5.1,-6.68,6.68,[(-5.41,1.48,'window'),gap('Entrance','entry'),(.23,2.08,'window'),(4.65,1.7,'window')])
wall('y',-6.6,-5.02,5.02,[(-3.68,1.44,'window'),(.18,1.23,'window'),(2.53,1.3,'window')])
wall('y',6.6,-5.02,5.02,[(-2.7,1.56,'window'),(3.53,1.32,'window')])
for left,right,n in [(-6.52,-1.93,'Bedroom'),(-1.77,2.72,'Bedroom 2'),(2.88,6.52,'Bathroom')]:
    wall('x',1.05,left,right,[gap(n,'door')])
for x in [-1.85,2.8]: wall('y',x,.97,5.02)
for left,right,n in [(-6.52,-1.78,'Living room'),(-1.62,2.42,'Dining'),(2.58,6.52,'Kitchen')]:
    wall('x',-1.05,left,right,[gap(n)])
for x,n in [(-1.7,'Lounge arch'),(2.5,'Kitchen arch')]: wall('y',x,-5.02,-.97,[gap(n)])

# Kerala sit-out with red oxide paving, laterite piers, brass bands and tiled eaves.
shape(-3.26,-5.96,-.15,5.48,1.56,.30,'be6548',tex='laterite')
shape(-2.98,-6.97,-.19,2.62,.46,.16,'b17b57',tex='stone')
for x in [-5.67,-1.04]:
    footprint(x,-6.48,.32,.32,2.49)
    shape(x,-6.48,.24,.32,.32,.48,clay,tex='laterite')
    shape(x,-6.48,1.45,.205,.205,1.94,teak,tex='timber')
    for z in [.53,2.35]: shape(x,-6.48,z,.25,.25,.063,'e7b25b')
    shape(x,-6.48,2.46,.40,.4,.10,teak)
shape(-3.35,-6.48,2.59,5.32,.19,.16,teak,layer='upper')
shape(-3.35,-6.02,2.93,5.74,2.16,.135,'c05b38',tex='clay',layer='upper',rotate=.31)
shape(-4.95,-6.37,.24,.94,.35,.48,'b36549',tex='laterite')
shape(-4.95,-6.37,.52,1.02,.42,.08,teak,tex='timber')
footprint(-4.95,-6.37,1.02,.42,.56)
# Open-plan interior. The two bedrooms use the same carpentry in different finishes.
def bedroom(x,quilt,wardrobe):
    shape(x,3.31,.01,2.17,2.78,.02,'d6a171',tex='fabric')
    footprint(x,3.4975,1.74,2.265,.542)
    footprint(x,4.69,1.74,.12,1.02)
    shape(x,3.5,.14,1.69,2.24,.28,teak,tex='timber')
    shape(x,4.69,.53,1.74,.12,.98,teak,tex='timber')
    shape(x,3.50,.375,1.66,2.24,.19,white)
    shape(x,3.17,.495,1.67,1.52,.05,quilt,tex='fabric')
    shape(x,2.64,.531,1.67,.28,.022,'f1d5a4',tex='fabric')
    for u in [-.41,.41]: shape(x+u,4.22,.546,.704,.46,.152,white,tex='fabric')
    solid(x+1.23,4.37,.6,.64,.48,oak,tex='timber')
    shape(x+1.23,4.37,.65,.056,.056,.34,teak,'cyl')
    shape(x+1.23,4.37,.9,.36,.36,.28,'ffd494','cyl')
    solid(wardrobe,4.52,1.05,.72,2.04,'a57051',tex='timber')
    for off in [-.26,.26]:
        shape(wardrobe+off,4.14,1.03,.49,.04,1.93,'ca9568',tex='timber')
        shape(wardrobe+off*.3,4.105,1.07,.034,.03,.31,'efc664')
bedroom(BED[0],'408a81',-2.56)
bedroom(-.59,'c46a51',2.)
# Wet room. Shower tray, half screen, floating vanity, WC and grab rail.
solid(5.82,4.23,1.27,1.37,.065,'e3f1ea',tex='tile')
shape(5.82,4.23,.074,.15,.15,.018,dark,'cyl')
shape(5.18,4.28,.986,.05,1.28,1.84,'92cfce',layer='glass')
shape(6.39,4.52,1.37,.055,.055,1.3,dark,'cyl')
shape(6.22,4.52,2.02,.37,.06,.06,dark)
shape(6.06,4.52,2,.27,.27,.04,blue,'cyl')
solid(3.91,4.51,1.55,.71,.83,'55837d',tex='timber')
shape(3.91,4.51,.87,1.63,.77,.08,white)
shape(3.91,4.51,.92,.81,.48,.04,'9fced1')
shape(3.91,4.94,1.56,1.13,.06,.87,'8eb3bf')
shape(3.91,4.79,1.015,.066,.067,.21,dark)
solid(5.96,2.03,.93,.61,.36,white)
shape(6.31,2.03,.58,.23,.62,.44,white)
shape(5.77,2.03,.4,.56,.56,.08,'dce7e4','cyl')
shape(6.41,2.21,.94,.06,1.03,.06,'ba9957')
shape(4.47,3.27,.009,1.31,.68,.018,'4f9c99',tex='fabric')
# Lounge: east-facing sofa with an unoccupied centre cushion.
solid(-5.99,-3.81,.86,2.23,.305,'2c665f')
shape(-6.35,-3.81,.64,.14,2.21,.67,'316f68',tex='fabric')
for i in [-1,0,1]:
    shape(-5.92,-3.81+i*.65,.37,.713,.636,.13,'4b8b80',tex='fabric')
    shape(-6.203,-3.81+i*.65,.666,.15,.631,.44,'498378',tex='fabric')
for i in [-1,1]:
    shape(-5.96,-3.81+i*1.04,.47,.78,.145,.33,'326e61')
    shape(-5.99,-3.81+i*.72,.62,.23,.39,.37,'faaf5e',tex='fabric')
shape(-4.52,-3.72,.009,2.6,2.17,.018,'b76545',tex='fabric')
shape(-4.52,-3.72,.022,2.4,1.97,.009,'f2ca85',tex='fabric')
solid(-2.07,-4.04,.46,1.54,.42,teak,tex='timber')
shape(-2.04,-4.04,.94,.084,1.45,.86,dark)
shape(-2.088,-4.04,.94,.015,1.32,.73,'3d6676')
# Charging pedestal with contact bars, beacon and a flush guidance pad.
solid(-6.26,-1.96,.36,1.05,.74,dark)
shape(-6.06,-1.96,.53,.04,.74,.12,'53e5be')
shape(DOCK[0],DOCK[1],.008,.99,1.02,.016,'457671')
for s in [-1,1]:
    shape(-6.03,-1.96+s*.17,.23,.10,.07,.18,'efbf6a')
    shape(-5.59,-1.96+s*.43,.021,.78,.032,.01,'80e6c4')
# Dining furniture, individual chairs and brass place settings.
footprint(.3,-3.99,1.85,.86,.79)
shape(.3,-3.99,.76,1.85,.86,.08,oak,tex='timber')
for x in [-.42,1.02]:
    for y in [-4.29,-3.69]: shape(x,y,.36,.095,.095,.72,teak)
for x in [-.2,.8]:
    for sign in [-1,1]:
        y=-3.99+sign*.70
        solid(x,y,.46,.43,.425,teak,tex='timber')
        shape(x,y+sign*.18,.678,.46,.07,.51,oak,tex='timber')
        shape(x,-3.99+sign*.235,.815,.284,.284,.03,'ffefce','cyl')
shape(.30,-3.99,.88,.24,.24,.16,'d59b45','cyl')
# Kitchen counters and cooktop leave both routes open.
solid(6.04,-3.02,.8,3.66,.86,'628b80')
shape(6.04,-3.02,.9,.85,3.68,.08,white,tex='stone')
solid(4.68,-4.53,1.82,.72,.86,'518477')
shape(4.68,-4.53,.9,1.83,.78,.08,white,tex='stone')
shape(4.68,-4.53,.955,.88,.51,.03,'8cabb2')
for y in [-2.68,-2.26]:
    for x in [5.87,6.21]: shape(x,y,.955,.27,.27,.03,dark,'cyl')
for y in [-4.31,-3.57,-2.83,-2.09,-1.35]: shape(5.612,y,.66,.05,.32,.05,dark)
solid(3.18,-4.44,.89,.83,1.83,'adbcc0')
shape(3.18,-4,1.16,.87,.05,.035,dark)
shape(2.96,-3.98,.77,.05,.06,.44,dark)
for x,y in [(-6.1,.36),(-5.96,1.6),(2.04,-4.59),(6.12,.15),(-1.57,-6.04)]:
    footprint(x,y,.56,.56,1.03)
    shape(x,y,.22,.44,.44,.44,clay,'cyl')
    for i in range(6):
        shape(x+.13*math.sin(i*1.05),y+.13*math.cos(i*1.05),.51+i*.073,.309,.309,.309,
              ['356746','639650','568644'][i%3],'ball')

def bot(*a): shape(*a,group=BOT)
bot(0,0,.147,.46,.46,.18,dark,'cyl')
bot(0,0,.238,.464,.464,.048,'36dbb9','cyl')
bot(0,0,.32,.43,.43,.13,white,'cyl')
bot(0,0,.53,.16,.16,.35,blue,'cyl')
bot(0,0,.782,.31,.41,.29,white)
bot(.159,0,.798,.028,.354,.19,'162c40')
for s in [-1,1]: bot(.18,.087*s,.8,.055,.055,.055,'57f6dd','ball')
bot(0,0,.947,.13,.13,.05,'24d2a0','cyl')

shape(0,0,.375,BLOCK[2],BLOCK[3],.75,'dc7944',group=CRATE)
for z in [.18,.56]: shape(0,0,z,.28,1.47,.087,'ffda75',group=CRATE)
