"""Webots simulator adapter."""
import math, os
from controller import Supervisor
from house import BEAMS, BLOCK, DOCK
from resident import RIG

class Drive:
    def __init__(self):
        self.robot = r = Supervisor()
        self.node = r.getSelf()
        person = r.getFromDef('RESIDENT')
        self.base = person.getField('translation')
        self.yaw = person.getField('rotation')
        self.pelvis = r.getFromDef('J_hips').getField('translation')
        self.angles = {k:r.getFromDef('J_'+k).getField('rotation') for k in RIG if k!='hips'}
        self.hull = r.getFromDef('HULL').getField('translation')
        self.extent = r.getFromDef('EXTENT').getField('size')
        self.barrier = r.getFromDef('BARRIER').getField('translation')
        self.last = None
        self.step = int(r.getBasicTimeStep())
        self.motors = [r.getDevice(n) for n in ('left','right')]
        for m in self.motors:
            m.setPosition(float('inf'))
            m.setVelocity(0)
        self.ranges = [r.getDevice(f'range{i}') for i in range(len(BEAMS))]
        for s in self.ranges:
            s.enable(self.step)
        self.cameras = [r.getDevice(n) for n in ('front','rear')]
        for c in self.cameras:
            c.enable(4*self.step)
        self.cameras[0].recognitionEnable(4*self.step)

    def pose(self):
        rot = self.node.getOrientation()
        return (*self.node.getPosition()[:2],math.atan2(rot[3],rot[0]))

    def drive(self,v,w):
        for motor,sign in zip(self.motors,(-1,1)):
            motor.setVelocity((v+sign*.203*w)/.09)


    def reset(self,pose=(*DOCK,0)):
        self.drive(0,0)
        self.node.getField('translation').setSFVec3f([pose[0],pose[1],.002])
        self.node.getField('rotation').setSFRotation([0,0,1,pose[2]])
        self.node.resetPhysics()
        self.last=None

    def sync(self,b):
        pose=b.human.pose if hasattr(b,'human') else b.rig
        activity=b.human.state if hasattr(b,'human') else b.activity
        x,y,z,yaw=pose['root']
        self.base.setSFVec3f([x,y,0])
        self.yaw.setSFRotation([0,0,1,yaw])
        self.pelvis.setSFVec3f([0,0,z])
        for name,value in pose['joints'].items():
            self.angles[name].setSFRotation([0,1,0,value])
        tucked=activity in ('FALLEN','FALLING','RECOVERING') and abs(pose['joints']['chest'])<1.0
        key=(activity,b.blocked,b.fallen,tucked)
        if self.last==key: return
        self.last=key
        if activity in ('FALLEN','FALLING','RECOVERING'):
            size,centre=[.98 if tucked else 1.78,.59,.46],[0,0,.23]
        elif activity in ('SLEEPING','LYING_DOWN','WAKING'):
            size,centre=[1.77,.59,.4],[0,0,.78]
        elif activity in ('SITTING','SITTING_DOWN','STANDING_UP'):
            size,centre=[.78,.59,.91],[.16,0,.91]
        else:
            size,centre=[.46,.59,1.67],[0,0,.835]
        self.hull.setSFVec3f(centre)
        self.extent.setSFVec3f(size)
        self.barrier.setSFVec3f([*BLOCK[:2],0 if b.blocked else -2])

    def advance(self,b):
        self.drive(*b.step(self.step/1000,self.pose(),[s.getValue() for s in self.ranges]))
        self.sync(b)
        b.vision=self.vision()

    def vision(self):
        for obj in self.cameras[0].getRecognitionObjects():
            w,h=obj.getSizeOnImage()
            if min(w,h)<12:
                return 'Uncertain'
            return 'Horizontal' if w>1.4*h else 'Upright' if h>1.3*w else 'Uncertain'
        return 'Out of view'

def evaluate(d):
    import json, time
    from pathlib import Path
    from brain import Brain,CONFIG
    results={}
    for case in CONFIG['scenarios']:
        b=Brain(case)
        d.reset()
        d.sync(b)
        start=time.perf_counter()
        seen=set()
        activities=set()
        nearest=2
        person_min=wall_min=100
        frames=0
        while d.robot.step(d.step)!=-1:
            d.advance(b)
            activities.add(b.human.state)
            px,py=b.pose[:2]
            person_min=min(person_min,math.dist((px,py),b.person))
            for x,y,w,h in b.fixed():
                wall_min=min(wall_min,math.hypot(max(0,abs(px-x)-w/2),max(0,abs(py-y)-h/2)))
            nearest=min(nearest,*b.ranges)
            if b.t>.16: seen.add(b.vision)
            if d.cameras[0].getImage() and d.cameras[1].getImage(): frames+=1
            if (not b.events and not b.jobs and (not b.human.auto or b.t>=145)) or b.t>155: break
        state=b.state()
        results[case]={k:state[k] for k in ('t','travel','completed','plans','status','pose','history')}
        results[case].update(seconds=round(time.perf_counter()-start,3),min_range=round(nearest,3),
                             vision=sorted(seen),steps_with_images=frames,
                             activities=sorted(activities),min_person=round(person_min,3),
                             min_static=round(wall_min,3))
        print('RESULT',case,state['status'],state['t'],state['pose'],sorted(seen),flush=True)
        Path(os.environ.get('HEARTH_REPORT','webots-report.json')).write_text(json.dumps(results,indent=2),newline='\n')
    d.robot.simulationQuit(0 if all(r['status']=='On standby' for r in results.values()) else 1)

def main():
    d=Drive()
    if os.environ.get('HEARTH_TEST')=='1':
        evaluate(d)
        return
    if os.environ.get('HEARTH_LINK'):
        from link import run_drive
        run_drive(d)
        return
    from gateway import Session
    app=Session('Webots')
    d.reset()
    d.sync(app.brain)
    try:
        while d.robot.step(d.step)!=-1:
            if app.inputs():
                d.reset()
                d.sync(app.brain)
                continue
            if not app.paused:
                d.advance(app.brain)
            else:
                d.drive(0,0)
            app.publish(d.cameras)
    finally:
        app.close()

if __name__=='__main__':
    main()

