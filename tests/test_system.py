import unittest,sys,os,json,time,threading,socket
from pathlib import Path
from urllib.request import Request,urlopen
from unittest.mock import patch
from importlib.util import find_spec
ROOT=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(ROOT/'controllers/hearth'),str(ROOT/'tools')]
from brain import Brain,CONFIG
from house import DOCK,OBSTACLES,BLOCK,PLACES
from navigation import plan,clear,steer
from build_world import build

class RobotTests(unittest.TestCase):
    def test_world_matches_source(self):
        self.assertEqual(build(),(ROOT/'worlds/Home.wbt').read_text())

    def test_routes_to_all_rooms(self):
        for place,(x,y) in PLACES.items():
            goal=(x+1 if place=="Bedroom" else x-1,y)
            for barrier in ([],[BLOCK]):
                obs=OBSTACLES+barrier+[(x,y,.42,1.82)]
                route=plan(DOCK,goal,obs)
                self.assertTrue(route,(goal,barrier))
                self.assertEqual(route[-1],goal)
                for u,v in zip([DOCK]+route,route):
                    self.assertTrue(clear(u,v,obs,.26))

    def test_preemption_and_resume(self):
        b=Brain('Fall during reminder')
        for i in range(100): b.preview()
        self.assertEqual(b.active,'fall')
        self.assertIn('medicine',b.jobs)
        for i in range(700): b.preview()
        self.assertEqual(b.completed,2)
        logs=[e['text'] for e in reversed(b.history)]
        self.assertLess(logs.index('Fall drill complete'),logs.index('Reminder delivered'))

    def test_unacknowledged_alert_holds(self):
        b=Brain('Basic drive')
        b.event('low')
        b.event('fall')
        for i in range(550): b.preview()
        self.assertTrue(b.fallen)
        self.assertEqual(b.status,'Awaiting acknowledgement')
        b.event('ack')
        for i in range(5): b.preview()
        self.assertEqual(b.active,'charge')
        self.assertIn('assist',b.jobs)

    def test_range_override(self):
        self.assertEqual(steer((0,0,0),(1,0),[2,2,2,.04,2,2,2])[0],0)
        b=Brain('Basic drive')
        self.assertEqual(b.step(.032,(*DOCK,0),[2,2,2,.5,2,2,2]),(0,0))
        self.assertTrue(b.detected)
        b.step(.032,(*DOCK,0),[2]*7)
        self.assertGreater(len(b.path),1)

    def test_offline_local_alarm(self):
        b=Brain('Offline emergency')
        for i in range(80): b.preview()
        self.assertTrue(b.offline and b.fallen)
        self.assertEqual(b.active,'fall')

    def test_blocking_occupied_door_refused(self):
        b=Brain()
        b.pose=(0,-2,0)
        b.event('block')
        self.assertFalse(b.blocked)

    def test_scheduled_cases(self):
        for name,expected in zip(CONFIG['scenarios'],(1,1,2,1,2,2,4),strict=True):
            with self.subTest(case=name):
                b=Brain(name)
                for i in range(5000):
                    b.preview()
                    if not b.jobs and not b.events: break
                self.assertEqual(b.completed,expected)
                self.assertFalse(b.jobs or b.fallen or b.offline)
                self.assertGreater(b.battery,0)

class Integration(unittest.TestCase):
    def test_physics_disconnect_preserves_alert_and_dashboard(self):
        from gateway import Session
        from link import PhysicsLink, send, receive
        with patch.dict(os.environ,HEARTH_BROWSER='0',HEARTH_PORT='0',HEARTH_MQTT='off'):
            app=Session('Python preview','Basic drive')
        link=PhysicsLink()
        try:
            app.brain.event('fall')
            app.brain.preview()
            with socket.create_connection(link.listener.getsockname(),timeout=2) as client:
                send(client,{'token':link.token})
                self.assertTrue(link.step(app,False))
                command,_=receive(client)
                self.assertTrue(command['scene']['fallen'])
                send(client,{'pose':command['pose'],'dt':.032,'ranges':[2]*7,'vision':'Horizontal'},
                     (b'front',b'rear'))
                self.assertTrue(link.step(app,False))
                receive(client)
                self.assertEqual(app.engine,'Webots')
                self.assertEqual(app.frames['/front'],b'front')
            original_time=app.brain.t
            self.assertFalse(link.step(app,False))
            app.brain.preview()
            app.last=0
            app.publish()
            with urlopen(app.url+'/state',timeout=2) as response:
                state=json.load(response)
            self.assertTrue(state['fallen'])
            self.assertEqual(state['active'],'fall')
            self.assertEqual(state['scenario'],'Basic drive')
            self.assertGreater(state['t'],original_time)
            self.assertEqual(state['engine'],'Python preview')
            self.assertEqual(app.frames,{})
            with urlopen(Request(app.url+'/command',data=b'{"action":"ack"}',
                                 headers={'Content-Type':'application/json'}),timeout=2) as response:
                self.assertEqual(response.status,200)
            app.inputs()
            self.assertTrue(app.brain.acked)
        finally:
            link.close()
            app.close()

    @unittest.skipUnless(find_spec('paho') and find_spec('amqtt'),'Install requirements.txt for MQTT test')
    def test_mqtt_and_http(self):
        import paho.mqtt.client as mqtt
        from gateway import Session,TOPIC
        with socket.socket() as sock:
            sock.bind(('127.0.0.1',0))
            port=sock.getsockname()[1]
        with patch.dict(os.environ,HEARTH_BROWSER='0',HEARTH_PORT='0',HEARTH_MQTT='embedded',
                        HEARTH_MQTT_PORT=str(port)):
            app=Session('Test','Home watch')
        sub=mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
        alerts=[]
        sub.on_message=lambda c,u,m: alerts.append(json.loads(m.payload))
        def wait(check):
            for _ in range(120):
                app.inputs()
                app.publish()
                if check(): return True
                time.sleep(.04)
            return False
        try:
            self.assertTrue(wait(lambda:json.loads(app.snapshot)['mqtt']=='Connected'))
            sub.connect('127.0.0.1',port)
            sub.loop_start()
            sub.subscribe(TOPIC+'alert',1)
            sub.publish(TOPIC+'command','{"action":"medicine"}',qos=1)
            self.assertTrue(wait(lambda:'medicine' in app.brain.jobs))
            def post(action):
                with urlopen(Request(app.url+'/command',data=json.dumps({'action':action}).encode(),
                             headers={'Content-Type':'application/json'}),timeout=3) as response:
                    self.assertEqual(response.status,200)
                app.inputs()
                app.publish()
            post('offline')
            post('fall')
            with urlopen(app.url+'/state',timeout=3) as response:
                state=json.load(response)
            self.assertTrue(state['offline'] and state['fallen'])
            self.assertGreater(state['buffered'],0)
            time.sleep(.25)
            self.assertFalse(alerts)
            post('online')
            self.assertTrue(wait(lambda:len(alerts)>0))
            self.assertIn('Fall alert',alerts[0]['text'])
            self.assertFalse(app.relay.buffer)
        finally:
            sub.disconnect()
            sub.loop_stop()
            app.close()
            time.sleep(.3)

if __name__=='__main__': unittest.main()
