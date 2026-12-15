"""Articulated resident shared by Webots, preview, local monitoring and MQTT."""
from math import asin, pi, cos, sin, dist, atan2, hypot, acos
from house import shape, PLACES, SEAT, BED, SOFA_FRONT, BEDSIDE, room
from navigation import clear, plan

# Nested transforms keep the hands and feet attached through every transition.
# Offsets in the parent frame, local +X forward. All hinges rotate around Y.
RIG={}
def joint(name,parent,xyz):
    RIG[name]=dict(parent=parent,offset=xyz,parts=[])
    def part(*args):
        shape(*args,group=RIG[name]['parts'])
    return part

skin,hair,shirt,pants,shoe='bc764d','d6d5cf','bd4942','344f62','342e2e'
pelvis=joint('hips',None,(0,0,0))
pelvis(0,0,.015,.227,.337,.181,pants)
body=joint('chest','hips',(0,0,.04))
body(0,0,.205,.247,.376,.437,shirt)
body(.13,0,.261,.025,.052,.331,'f6cd90')
for z in [.144,.226,.308]: body(.155,0,z,.022,.022,.022,'9b5635','ball')
body(0,0,.46,.136,.136,.126,skin,'cyl')
head=joint('head','chest',(0,0,.496))
head(.006,0,.111,.295,.295,.295,skin,'ball')
head(-.041,0,.18,.292,.292,.292,hair,'ball')
head(-.16,0,.169,.142,.142,.142,'bcc0bb','ball')
head(.15,0,.087,.048,.048,.048,skin,'ball')
head(.138,0,.132,.025,.175,.015,shoe)
head(.145,0,.049,.015,.068,.012,'844339')
for s,k in [(1,'L'),(-1,'R')]:
    head(.136,s*.065,.131,.025,.102,.07,shoe)
    head(.151,s*.065,.131,.01,.081,.048,'aed2cc')
    head(.002,s*.14,.113,.052,.052,.052,skin,'ball')
    arm=joint('arm'+k,'chest',(0,s*.231,.368))
    arm(0,0,0,.135,.135,.135,shirt,'ball')
    arm(0,0,-.131,.13,.13,.262,shirt,'cyl')
    fore=joint('elbow'+k,'arm'+k,(0,0,-.26))
    fore(0,0,0,.122,.122,.122,shirt,'ball')
    fore(0,0,-.064,.113,.113,.127,shirt,'cyl')
    fore(0,0,-.18,.094,.094,.11,skin,'cyl')
    fore(0,0,-.249,.105,.105,.105,skin,'ball')
    if s==1: fore(0,0,-.198,.11,.11,.039,'163e41','cyl')
    thigh=joint('thigh'+k,'hips',(0,.094*s,0))
    thigh(0,0,0,.158,.158,.158,pants,'ball')
    thigh(0,0,-.195,.156,.156,.39,pants,'cyl')
    shin=joint('knee'+k,'thigh'+k,(0,0,-.39))
    shin(0,0,0,.157,.157,.157,pants,'ball')
    shin(0,0,-.195,.119,.119,.39,pants,'cyl')
    foot=joint('ankle'+k,'knee'+k,(0,0,-.39))
    foot(.046,0,-.023,.224,.128,.108,shoe)

ROOM_ACTIONS={'walk:'+name:name for name in PLACES}
CONTROLS={'walk','sit','stand','sleep','wake','routine','manual','idle'}|set(ROOM_ACTIONS)

def mix(a,b,k): return a+(b-a)*k
def ease(t):
    p=max(0,min(1,t))
    return p*p*(3-2*p)
def delta(a,b): return (b-a+pi)%(2*pi)-pi

class Resident:
    def __init__(self,place,settings,automatic=False):
        self.settings=settings
        self.pos=PLACES[place]
        self.yaw=pi if self.pos[0]>0 else 0.
        self.state='IDLE'
        self.intent=None
        self.after=None
        self.goal=None
        self.route=[]
        self.time=self.age=self.phase=self.retry=0.
        self.auto=automatic
        self.cycle=0
        self.wait=settings['initial_delay']
        self.walking=False
        self.fall_yaw=self.yaw
        self.rise=None
        self.seat=None
        self.alarm=False
        self.signal=False
        self.alarm_sent=False
        self.waiting=False
        self.pose=self.articulate()

    def enter(self,state):
        self.state,self.age=state,0.
        self.walking=self.waiting=False

    def command(self,action,manual=True):
        if action in ('manual','routine'):
            self.auto=action=='routine'
            if self.auto: self.wait=0
            return
        if self.alarm or self.state=='RECOVERING' or self.after=='slip': return
        if manual: self.auto=False
        if self.state in ('SITTING','SLEEPING','SITTING_DOWN','LYING_DOWN','STANDING_UP','WAKING'):
            self.after=action
            if self.state=='SITTING': self.enter('STANDING_UP')
            elif self.state=='SLEEPING': self.enter('WAKING')
            return
        self.intent=None
        self.route=[]
        self.goal=None
        self.retry=0.
        if action in ('idle','stand','wake'):
            self.enter('IDLE')
        elif action=='help':
            self.enter('REQUESTING_HELP')
        else:
            self.intent=action
            if action=='walk':
                seq=self.settings['walk_order']
                here=room(*self.pos)
                action='walk:'+seq[(seq.index(here)+1)%len(seq) if here in seq else 0]
            if action=='sleep': self.goal=BEDSIDE
            elif action=='sit': self.goal=SOFA_FRONT
            else: self.goal=PLACES[ROOM_ACTIONS[action]]
            self.enter('WALKING')

    def fall(self,obs,robot):
        if self.alarm or self.state=='RECOVERING': return
        self.auto=False
        if self.seat is not None:
            # Finish a supported transfer before slipping on the clear floor.
            self.command('slip')
            return
        self.route=[]
        self.after=self.intent=self.goal=None
        angles=[pi/2,-pi/2,0,pi,self.yaw]+[i*pi/4 for i in range(8)]
        x,y=self.pos
        def safe(a):
            ends=[(x+s*.77*cos(a),y+s*.77*sin(a)) for s in (-1,1)]
            return clear(*ends,obs,.29) and clear(*ends,[(*robot,.56,.56)],.36)
        self.fall_yaw=next((a for a in angles if safe(a)),None)
        self.compact=self.fall_yaw is None
        if self.compact:
            # Confined space: buckle into a tucked side fall.
            self.fall_yaw=next((a for a in angles if clear((x,y),(x-.49*cos(a),y-.49*sin(a)),
                                 obs+[(*robot,.54,.54)],.28)),self.yaw)
        self.start_yaw=self.yaw
        self.alarm=True
        self.alarm_sent=False
        self.signal=True
        self.enter('FALLING')

    def monitor(self):
        # Wearable slip event and a separate hip-height / torso tilt check.
        low=self.pose['root'][2]<.31 and abs(self.pose['joints']['chest'])>.68
        if self.alarm_sent or self.state=='RECOVERING' or not (self.signal or low):
            return False
        self.signal=False
        self.alarm_sent=True
        return True

    def recover(self):
        self.alarm=False
        self.enter('RECOVERING')

    def help_done(self):
        if self.state=='REQUESTING_HELP':
            self.enter('IDLE')

    @property
    def center(self):
        return tuple(self.pose['root'][:2])

    def bounds(self):
        x,y=self.center
        if self.state in ('FALLING','FALLEN','RECOVERING'):
            a=self.fall_yaw
            l=.54 if self.compact else .92
            return (x,y,2*l*abs(cos(a))+.59*abs(sin(a)),2*l*abs(sin(a))+.59*abs(cos(a)))
        if self.seat=='bed': return (x,y,.63,1.8)
        if self.seat=='sofa': return (x+.15,y,.89,.63)
        return (x,y,.66,.66)

    def walk(self,dt,obs,robot):
        self.walking=False
        if dist(self.pos,self.goal)<.027:
            self.pos=self.goal
            if self.intent in ('sit','sleep'):
                self.yaw+=max(-dt*2,min(dt*2,delta(self.yaw,0)))
                if abs(delta(self.yaw,0))>.015: return
                self.yaw=0.
                self.seat='sofa' if self.intent=='sit' else 'bed'
                self.enter('SITTING_DOWN' if self.seat=='sofa' else 'LYING_DOWN')
            else: self.enter('IDLE')
            self.intent=self.goal=None
            self.route=[]
            return
        self.retry-=dt
        if self.route and not clear(self.pos,self.route[0],obs,.29):
            self.route=[]
        if not self.route:
            if self.retry>0: return
            self.route=plan(self.pos,self.goal,obs+[(*robot,1.09,1.09)])
            if not self.route: self.route=plan(self.pos,self.goal,obs)
            self.retry=.65
            if not self.route:
                self.waiting=True
                return
        while len(self.route)>1 and dist(self.pos,self.route[0])<.033:
            self.route.pop(0)
        px,py=self.pos
        u,v=self.route[0]
        heading=atan2(v-py,u-px)
        diff=delta(self.yaw,heading)
        self.yaw+=max(-dt*2.65,min(dt*2.65,diff))
        if abs(diff)>.2: return
        step=min(dt*self.settings['speed'],dist(self.pos,(u,v)))
        candidate=px+step*cos(heading),py+step*sin(heading)
        if dist(candidate,robot)<.97 and dist(candidate,robot)<dist(self.pos,robot):
            self.waiting=True
            self.route=[]
            return
        self.waiting=False
        self.pos=candidate
        self.walking=True
        self.phase+=step*2*pi/.84

    def tick(self,dt,obs,robot,busy=False):
        self.time+=dt
        self.age+=dt
        state=self.state
        if state=='WALKING':
            self.walk(dt,obs,robot)
        elif state=='FALLING' and self.age>=1.05:
            self.yaw=self.fall_yaw
            self.start_yaw=self.yaw
            self.enter('FALLEN')
        elif state=='RECOVERING' and self.age>=2.6: self.enter('IDLE')
        elif state=='SITTING_DOWN' and self.age>=1.4: self.enter('SITTING')
        elif state=='LYING_DOWN' and self.age>=3.7: self.enter('SLEEPING')
        elif (state=='STANDING_UP' and self.age>=1.4) or (state=='WAKING' and self.age>=3.7):
            self.seat=None
            self.enter('IDLE')
        if self.after and self.state in ('IDLE','SITTING','SLEEPING'):
            action,self.after=self.after,None
            if self.state=='IDLE' and action=='slip': self.fall(obs,robot)
            else: self.command(action,False)
        if self.auto and not busy and self.state in ('IDLE','SITTING','SLEEPING'):
            self.wait-=dt
            if self.wait<=0:
                schedule=self.settings['routine']
                action,self.wait=schedule[self.cycle%len(schedule)]
                self.cycle+=1
                self.command(action,False)
        self.pose=self.articulate()

    def articulate(self):
        t=self.time
        x,y=self.pos
        yaw=self.yaw
        z=.85
        lean=.047+.017*sin(t*2.12)
        tilt=.035*sin(t*1.2)
        sit=lie=fall=raise_legs=0.
        phase=self.phase
        gait=1. if self.walking else 0.
        if self.seat:
            bed=self.seat=='bed'
            duration=3.7 if bed else 1.4
            transfer=self.age if self.state in ('SITTING_DOWN','LYING_DOWN') else duration
            if self.state in ('WAKING','STANDING_UP'): transfer=duration-self.age
            # Step back, sit on the edge, lift both shins and pivot onto the bed.
            raise_legs=ease((transfer-1.4)/.8) if bed else 0.
            lie=ease((transfer-2.2)/1.5) if bed else 0.
            edge=BED[0]+.69 if bed else SEAT[0]
            if transfer<.46:
                gait=.17
                phase=2*pi*transfer/.46
            step=ease(transfer/.46)
            sit=ease((transfer-.46)/.94)
            x=mix(mix(x,edge+.383,step),edge,sit)
            x=mix(x,BED[0],lie)
            z=mix(z,.62 if bed else .53,sit)+.095*raise_legs
            z=mix(z,.627,lie)
            yaw=-pi/2*lie
            lean+=.41*sin(pi*sit)
        if self.state in ('FALLING','FALLEN','RECOVERING'):
            fall=ease(self.age/1.05) if self.state=='FALLING' else 1.
            if self.state=='RECOVERING': fall=1-ease(self.age/2.6)
            yaw=self.start_yaw+delta(self.start_yaw,self.fall_yaw)*min(1,fall*3)
            z=mix(.85,.176,fall)-.079*sin(pi*fall)
            lean+=.43*sin(pi*fall)
        if gait: z=.816-.018*cos(2*phase)
        recline=lie+fall
        tuck=fall if getattr(self,'compact',False) else 0.
        angles={'chest':lean*(1-recline)-pi/2*recline+.73*tuck+.13*lie,'head':tilt+.23*lie+.12*fall}
        for sign,k in [(1,'L'),(-1,'R')]:
            p=phase+(0 if sign==1 else pi)
            # Two-link sagittal IK. Stance foot travels backwards as the hip advances.
            reach=.21*2/pi*asin(cos(p))*gait if gait else 0.
            lift=.103*max(0,-sin(p))**1.35*gait
            drop=z-.078-lift
            knee=2*acos(min(1,hypot(drop,reach)/.78))
            hip=-atan2(reach,drop)-knee/2
            hip=mix(hip,-1.412,sit)
            knee=mix(knee,1.412,sit)
            hip=mix(hip,-1.635,raise_legs)
            knee=mix(knee,.08,raise_legs)
            if fall:
                # Solve to a ground-constrained ankle target during the collapse.
                reach=.765*fall-.45*tuck
                drop=z-.08-.055*fall
                knee=2*acos(min(1,hypot(drop,reach)/.78))
                hip=-atan2(reach,drop)-knee/2
            angles['thigh'+k]=hip
            angles['knee'+k]=knee
            angles['ankle'+k]=-(hip+knee)*(1-raise_legs-fall)
            arm=.035+.34*cos(p)*gait-.65*sit*(1-lie)-1.25*sin(fall*pi)+.023*sin(t*1.4+sign)
            elbow=-.24-.12*gait-.56*sit*(1-lie)
            if self.state=='REQUESTING_HELP' and k=='L':
                wave=ease(self.age/.5)
                arm=mix(arm,-2.32+.19*sin(4.6*t),wave)
                elbow=mix(elbow,-.75+.31*cos(4.6*t),wave)
            angles['arm'+k]=arm
            angles['elbow'+k]=elbow
        return dict(root=[round(v,5) for v in (x,y,z,yaw)],
                    joints={k:round(v,5) for k,v in angles.items()})
