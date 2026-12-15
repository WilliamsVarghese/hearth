"""Geometry, joint motion and care at a changing location."""
import sys
import unittest
from itertools import combinations, groupby
from math import cos, sin, dist
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'controllers/hearth'))
from brain import Brain, CONFIG
from house import DOCK, OBSTACLES, PLACES, PORTALS, BED, SEAT, room
from navigation import clear
from resident import RIG, Resident

def parts(pose):
    """Resolve the Webots transform hierarchy and vertical extent of each part."""
    x, y, z, yaw = pose['root']
    out = {}
    for name, node in RIG.items():
        px, py, pz, theta = out.get(node['parent'], (0, 0, z, 0))
        u, v, h = node['offset']
        a, b = cos(theta), sin(theta)
        px, py, pz = px+u*a+h*b, py+v, pz+h*a-u*b
        theta += pose['joints'].get(name, 0)
        out[name] = (px, py, pz, theta)
        a, b = cos(theta), sin(theta)
        for u, v, h, w, d, r, _, kind, *_ in node['parts']:
            i, j = px+u*a+h*b, py+v
            zc = pz+h*a-u*b
            extent = w/2 if kind == 'ball' else abs(r*a)/2+abs(w*b)/2
            yield name, x+i*cos(yaw)-j*sin(yaw), y+i*sin(yaw)+j*cos(yaw), zc-extent


class HouseTests(unittest.TestCase):
    def test_static_footprints_and_openings(self):
        for a, b in combinations(OBSTACLES, 2):
            self.assertTrue(any(abs(a[i]-b[i]) >= (a[i+2]+b[i+2])/2-1e-7
                                for i in (0, 1)), (a, b))
        for name, (x, y, span, axis) in PORTALS.items():
            dx, dy = (0, .22) if axis == 'x' else (.22, 0)
            self.assertGreater(span-.07, 1.3)
            self.assertTrue(clear((x-dx,y-dy),(x+dx,y+dy),OBSTACLES,.31),name)

    def test_bathroom_has_one_entrance(self):
        def free(x,y):
            return clear((x,y),(x,y),OBSTACLES,0)
        gaps = [free(x/100,1.05) for x in range(280,661)]
        self.assertEqual(sum(opening for opening,_ in groupby(gaps)),1)
        self.assertFalse(any(free(x,y/100) for x in (2.8,6.6) for y in range(105,511)))
        self.assertFalse(any(free(x/100,5.1) for x in range(280,661)))


class ResidentTests(unittest.TestCase):
    def setUp(self):
        self.h = Resident('Living room',CONFIG['human'])

    def advance(self,end):
        for _ in range(1400):
            self.h.tick(.032,OBSTACLES,DOCK)
            for name,x,y,z in parts(self.h.pose):
                self.assertGreaterEqual(z,-.001,(self.h.state,name))
                if abs(x-BED[0])<=.83 and abs(y-3.5)<=1.12:
                    self.assertGreaterEqual(z,.469,(self.h.state,name,x,y))
            if self.h.state == end:
                return
        self.fail((self.h.state,end))

    def test_daily_routine_and_gait(self):
        self.h.command('routine')
        seen, rooms, strides = set(), set(), []
        for _ in range(4700):
            self.h.tick(.032,OBSTACLES,DOCK)
            seen.add(self.h.state)
            rooms.add(room(*self.h.center))
            if self.h.walking:
                self.assertTrue(clear(self.h.center,self.h.center,OBSTACLES,.285))
                j = self.h.pose['joints']
                strides.append(j['armL']-j['armR'])
                if abs(strides[-1])>.4:
                    # A bent swing knee changes thigh angle before the foot passes.
                    # Compare forward ankle position with the opposite arm swing.
                    def forward(side):
                        hip = j['thigh'+side]
                        return -.39*(sin(hip)+sin(hip+j['knee'+side]))
                    self.assertGreater(strides[-1]*(forward('L')-forward('R')),0)
        self.assertGreater(max(strides),.55)
        self.assertLess(min(strides),-.55)
        self.assertEqual(rooms,set(PLACES))
        self.assertTrue({'IDLE','WALKING','SITTING','STANDING_UP','LYING_DOWN',
                         'SLEEPING','WAKING'}.issubset(seen))
        self.h.command('stand')
        self.assertFalse(self.h.auto)

    def test_supported_transfers(self):
        self.h.command('sit')
        self.advance('SITTING')
        self.assertEqual(self.h.center,SEAT)
        self.h.command('stand')
        self.advance('IDLE')
        self.h.command('sleep')
        self.advance('SLEEPING')
        self.assertEqual(self.h.center,BED)
        self.assertFalse(self.h.monitor())
        self.h.command('wake')
        self.advance('IDLE')

    def test_fall_from_seat_and_posture_monitor(self):
        self.h.command('sit')
        self.advance('SITTING')
        self.h.fall(OBSTACLES,DOCK)
        self.advance('FALLEN')
        self.h.signal = False
        self.assertTrue(self.h.monitor())
        self.assertFalse(self.h.monitor())
        self.h.recover()
        self.advance('IDLE')
        self.assertFalse(self.h.monitor())

    def test_call_after_relocation(self):
        b = Brain('Home watch')
        b.events = []
        b.event('walk:Bedroom 2')
        for _ in range(850):
            b.preview()
            if b.place == 'Bedroom 2' and b.human.state=='IDLE':
                break
        self.assertEqual(b.place,'Bedroom 2')
        b.event('assist')
        for _ in range(30):
            b.preview()
        self.assertEqual(b.human.state,'REQUESTING_HELP')
        self.assertLess(b.human.pose['joints']['armL'],-1.8)
        for _ in range(1200):
            b.preview()
            if b.completed:
                break
        self.assertEqual(b.completed,1)
        self.assertLess(dist(b.pose[:2],b.person),1.95)
        self.assertEqual(b.human.state,'IDLE')
