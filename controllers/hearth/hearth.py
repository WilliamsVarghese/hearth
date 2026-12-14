"""Webots simulator adapter."""
import math, os
from controller import Supervisor
from house import BEAMS

class Drive:
    def __init__(self):
        self.robot = r = Supervisor()
        self.node = r.getSelf()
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


    def reset(self,pose=(-4.3,-2,0)):
        self.drive(0,0)
        self.node.getField('translation').setSFVec3f([pose[0],pose[1],.002])
        self.node.getField('rotation').setSFRotation([0,0,1,pose[2]])
        self.node.resetPhysics()
        self.last=None

    def sync(self,b):
        key=(b.fallen,b.blocked,b.place)
        if key==self.last: return
        self.last=key
        x,y=b.person
        person=self.robot.getFromDef('RESIDENT')
        person.getField('translation').setSFVec3f([x,y-.87,.323] if b.fallen else [x,y,0])
        person.getField('rotation').setSFRotation([1,0,0,-math.pi/2 if b.fallen else 0])
        self.robot.getFromDef('BARRIER').getField('translation').setSFVec3f([0,-2,0 if b.blocked else -2])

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
        nearest=2
        frames=0
        while d.robot.step(d.step)!=-1:
            d.advance(b)
            nearest=min(nearest,*b.ranges)
            if b.t>.16: seen.add(b.vision)
            if d.cameras[0].getImage() and d.cameras[1].getImage(): frames+=1
            if (not b.events and not b.jobs) or b.t>150: break
        state=b.state()
        results[case]={k:state[k] for k in ('t','travel','completed','plans','status','pose','history')}
        results[case].update(seconds=round(time.perf_counter()-start,3),min_range=round(nearest,3),
                             vision=sorted(seen),steps_with_images=frames)
        print('RESULT',case,state['status'],state['t'],state['pose'],sorted(seen),flush=True)
        Path(os.environ.get('HEARTH_REPORT','webots-report.json')).write_text(json.dumps(results,indent=2))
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

