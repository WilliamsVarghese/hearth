"""Deterministic task policy shared by Webots and the kinematic preview."""
from pathlib import Path
from math import atan2, dist, cos, sin
import json
from house import PLACES, BLOCK, OBSTACLES, DOCK, room
from navigation import plan, scan, steer, turn
ROOT=Path(__file__).resolve().parents[2]
CONFIG=json.loads((ROOT/'scenarios.json').read_text())
JOBS={'fall':'Fall response','charge':'Return to dock','assist':'Assistance request',
      'medicine':'Medicine reminder','patrol':'Home patrol'}
ACTIONS=set(JOBS)|{'block','clear','offline','online','low','ack'}
PATROL=[(-1.45,-2),(-2.48,.77),(-1.35,2),(1.55,2),(1.52,-2),DOCK]

class Brain:
    def __init__(self,scenario=None,config=CONFIG):
        self.config=config
        self.scenario=scenario or config['default']
        case=config['scenarios'][self.scenario]
        self.events=sorted(case['events'],key=lambda e:e[0])
        self.place=case['resident']
        self.person=PLACES[self.place]
        self.pose=(*DOCK,0.)
        self.t=0.
        self.battery=config['battery']
        self.active=None
        self.jobs=set()
        self.path=[]
        self.history=[]
        self.offline=self.blocked=self.fallen=self.acked=False
        self.status='On standby'
        self.detected=[]
        self.index=self.num=self.completed=self.plans=0
        self.travel=self.alarm_time=self.stall=0.
        self.arrived=None
        self.ranges=[2]*7
        self.vision='Unavailable'
        self.log('System ready','system')
        self.log('Resident in '+self.place.lower(),'person')

    def log(self,text,kind='system'):
        self.num+=1
        self.history.insert(0,dict(id=self.num,at=round(self.t,2),text=text,kind=kind))
        del self.history[100:]

    def obstacles(self):
        x,y=self.person
        return OBSTACLES+([BLOCK] if self.blocked else [])+[(x,y,.42,1.82 if self.fallen else .65)]

    def event(self,name):
        if name=='fall':
            if self.fallen: return
            self.fallen=True
            self.acked=False
            self.alarm_time=self.t
            self.log('Fall alert in '+self.place.lower(),'fall')
            self.jobs.add('fall')
        elif name=='ack' and self.fallen and not self.acked:
            self.acked=True
            self.log('Alert acknowledged','check')
        elif name in JOBS and name not in self.jobs:
            self.jobs.add(name)
            self.log(JOBS[name]+' queued',name)
        elif name in ('offline','online'):
            self.offline=name=='offline'
            self.log('Internet lost · local control' if self.offline else 'Internet restored','wifi')
        elif name in ('block','clear'):
            if name=='block' and abs(self.pose[0])<.65 and abs(self.pose[1]+2)<1.2:
                self.log('Doorway occupied · block skipped','block')
                return
            self.blocked=name=='block'
            self.path=[]
            self.log('Kitchen doorway blocked' if self.blocked else 'Kitchen doorway clear','block')
        elif name=='low':
            self.battery=min(self.battery,self.config['low_threshold']-3)
            self.log('Low battery detected','charge')
        elif name not in ACTIONS:
            raise ValueError('Unknown event '+str(name))

    def target(self):
        if self.active=='charge': return DOCK
        if self.active=='patrol': return PATROL[self.index]
        x,y=self.person
        return (x+1 if self.place=="Bedroom" else x-1,y)

    def select(self):
        if self.battery<=self.config['low_threshold']:
            self.jobs.add('charge')
        # Hard priority tiers, with the active task retained for resumption.
        chosen=next((j for j in JOBS if j in self.jobs),None)
        if chosen!=self.active:
            if self.active in self.jobs:
                self.log(JOBS[self.active]+' paused',self.active)
            self.active=chosen
            self.arrived=None
            self.path=[]
            self.stall=0
            if chosen:
                self.log(JOBS[chosen]+' started',chosen)
        return chosen

    def finish(self):
        j=self.active
        if j=='patrol':
            self.index=(self.index+1)%len(PATROL)
            if self.index:
                self.path=[]
                self.arrived=None
                return
        if j=='fall':
            self.fallen=False
            self.acked=False
        self.log({'fall':'Fall drill complete','assist':'Assistance delivered',
                  'charge':'Battery recharged','medicine':'Reminder delivered',
                  'patrol':'Patrol complete'}[j],'check')
        self.completed+=1
        self.jobs.remove(j)
        self.active=self.arrived=None
        self.status='On standby'
        self.path=[]

    def serve(self,dt):
        if self.arrived is None:
            self.arrived=self.t
            self.path=[]
            if self.active!='patrol':
                self.log('At charging dock' if self.active=='charge' else 'Reached resident',self.active)
        if self.active=='charge':
            self.status='Charging'
            self.battery=min(100,self.battery+self.config['charge_per_second']*dt)
            if self.battery>=self.config['charge_target']: self.finish()
        elif self.active=='patrol':
            self.finish()
        else:
            x,y,a=self.pose
            w=turn(atan2(self.person[1]-y,self.person[0]-x)-a)
            self.status={'fall':'With resident','medicine':'Giving reminder','assist':'Assisting resident'}[self.active]
            if self.active=='fall' and not self.acked:
                self.status='Awaiting acknowledgement'
            elif self.t-self.arrived>=3 and abs(w)<.16:
                self.finish()
            return 0,w
        return 0,0

    def step(self,dt,pose=None,ranges=None):
        self.t+=dt
        if pose is not None:
            self.travel+=dist(self.pose[:2],pose[:2])
            self.pose=pose
        while self.events and self.events[0][0]<=self.t:
            self.event(self.events.pop(0)[1])
        self.ranges=ranges if ranges is not None else scan(self.pose,self.obstacles())
        if self.status!='Charging':
            self.battery=max(0,self.battery-dt*self.config['drain_per_second']*(1 if self.active else .18))
        j=self.select()
        if not j:
            self.status='On standby'
            return 0,0
        p=self.pose[:2]
        goal=self.target()
        if dist(p,goal)<.1 or self.arrived is not None:
            return self.serve(dt)
        if self.battery<=0:
            self.status='Battery empty'
            return 0,0
        if not self.path:
            if self.status=='No route' and self.t<self.retry: return 0,0
            self.plans+=1
            self.detected=[(ts,box) for ts,box in self.detected if self.t-ts<14]
            self.path=plan(p,goal,self.obstacles()+[box for ts,box in self.detected])
            if not self.path:
                if self.status!='No route': self.log('Route unavailable · retrying','block')
                self.status='No route'
                self.retry=self.t+2
                return 0,0
            if self.blocked: self.log('Route recalculated','block')
        while len(self.path)>1 and dist(p,self.path[0])<.082:
            self.path.pop(0)
        self.status=JOBS[j]
        v,w=steer(self.pose,self.path[0],self.ranges)
        if ranges is not None and abs(w)<.5 and .3<ranges[3]<.62:
            # Add an unexpected reading to the map before entering braking distance.
            if scan(self.pose,self.obstacles())[3]-ranges[3]>.18:
                x,y,a=self.pose
                r=ranges[3]+.34
                obstacle=(x+r*cos(a),y+r*sin(a),.24,.34)
                if all(dist(box[:2],obstacle[:2])>.16 for ts,box in self.detected):
                    self.detected.append((self.t,obstacle))
                    self.log('New obstacle · planning detour','block')
                    self.path=[]
                    return 0,0
        if v<.006 and abs(w)<.05:
            self.stall+=dt
            self.status='Obstacle detected'
            if self.stall>1.5:
                self.path=[]
                self.stall=0
        else:
            self.stall=0
        return v,w

    def preview(self,dt=.032):
        v,w=self.step(dt)
        x,y,a=self.pose
        self.pose=(x+v*dt*cos(a+w*dt/2),y+v*dt*sin(a+w*dt/2),a+w*dt)
        self.travel+=v*dt

    def state(self):
        return dict(t=round(self.t,2),scenario=self.scenario,pose=self.pose,room=room(*self.pose[:2]),
            resident=self.place,person=self.person,battery=round(self.battery,2),status=self.status,
            active=self.active,queue=[JOBS[j] for j in JOBS if j in self.jobs and j!=self.active],
            path=self.path,blocked=self.blocked,offline=self.offline,fallen=self.fallen,acked=self.acked,
            alarm_time=self.alarm_time,history=self.history[:60],travel=round(self.travel,2),
            completed=self.completed,plans=self.plans,ranges=self.ranges,vision=self.vision)
