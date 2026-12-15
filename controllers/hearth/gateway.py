"""Loopback dashboard, MQTT relay and simulation controls."""
import asyncio, json, os, threading, time, queue, struct, webbrowser
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from collections import deque
from brain import Brain,ROOT,CONFIG,ACTIONS
from house import SCENE,BOT,CRATE,BEAMS,BLOCK,LABELS,PLACES,TEXTURES
from resident import RIG

TOPIC='hearth/home/'
ASSETS=ROOT/'dashboard'/'dist'
STATIC={'/':('index.html','text/html'),'/app.js':('app.js','text/javascript'),
        '/style.css':('style.css','text/css')}
for name in TEXTURES:
    STATIC[f'/{name}.png']=(ROOT/'worlds'/'materials'/f'{name}.png','image/png')
LAYOUT=dict(home=SCENE,rig=RIG,bot=BOT,crate=CRATE,angles=BEAMS,
            barrier=BLOCK,labels=LABELS,rooms=list(PLACES),
            cases=list(CONFIG['scenarios']))

def broker(port,ready,stop):
    async def run():
        from amqtt.broker import Broker
        server=Broker({'listeners':{'default':{'type':'tcp','bind':f'127.0.0.1:{port}'}},
                       'plugins':{'amqtt.plugins.authentication.AnonymousAuthPlugin':
                                  {'allow_anonymous':True}}})
        await server.start()
        ready.set()
        while not stop.is_set(): await asyncio.sleep(.2)
        await server.shutdown()
    try:
        asyncio.run(run())
    except Exception as exc:
        print('Embedded MQTT unavailable:',exc)
        ready.set()

class Relay:
    def __init__(self,inbox):
        self.client=None
        self.stop=threading.Event()
        self.buffer=deque(maxlen=256)
        self.last=0
        self.offline=False
        self.received=0
        self.token=os.urandom(8).hex()
        if os.getenv('HEARTH_MQTT')=='off': return
        try:
            import paho.mqtt.client as mqtt
        except ImportError:
            print('Local mode. Install requirements.txt to use MQTT.')
            return
        port=int(os.getenv('HEARTH_MQTT_PORT','18883'))
        if os.getenv('HEARTH_MQTT')!='external':
            ready=threading.Event()
            threading.Thread(target=broker,args=(port,ready,self.stop),daemon=True).start()
            ready.wait(4)
        client=self.client=mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
        def connected(c,userdata,flags,reason,properties):
            if not reason.is_failure:
                c.subscribe([(TOPIC+'command',1),(TOPIC+'state',0)])
        def incoming(c,userdata,msg):
            if self.offline or len(msg.payload)>65536: return
            try:
                data=json.loads(msg.payload)
                if not isinstance(data,dict): return
                if msg.topic==TOPIC+'state':
                    if data.get('session')==self.token: self.received=time.monotonic()
                elif not msg.retain and isinstance(data.get('action'),str) and data['action'] in ACTIONS:
                    inbox.put_nowait(data['action'])
            except (ValueError,queue.Full): pass
        client.on_connect=connected
        client.on_message=incoming
        client.reconnect_delay_set(1,5)
        client.max_queued_messages_set(300)
        client.connect_async('127.0.0.1',port,keepalive=15)
        client.loop_start()

    def publish(self,s):
        self.offline=s['offline']
        c=self.client
        if c is None: return 'Local only'
        for e in reversed(s['history']):
            if e['id']>self.last:
                self.buffer.append(dict(e,session=self.token,scenario=s['scenario']))
                self.last=e['id']
        if self.offline: return 'Internet down'
        if not c.is_connected(): return 'Reconnecting'
        while self.buffer:
            event=self.buffer[0]
            topic='alert' if event['kind']=='fall' and event['text'].startswith('Fall alert') else 'event'
            if c.publish(TOPIC+topic,json.dumps(event),qos=1).rc: break
            self.buffer.popleft()
        c.publish(TOPIC+'state',json.dumps(dict(s,session=self.token)),retain=False)
        return 'Connected' if time.monotonic()-self.received<3 else 'Connecting'

    def close(self):
        if self.client:
            self.client.disconnect()
            self.client.loop_stop()
        self.stop.set()

def bmp(camera):
    w,h=camera.getWidth(),camera.getHeight()
    data=camera.getImage()
    if not data: return b''
    return struct.pack('<2sIHHIIiiHHIIiiII',b'BM',54+len(data),0,0,54,40,w,-h,1,32,0,len(data),0,0,0,0)+data

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass

    def reply(self,content,mime='application/json',code=200):
        self.send_response(code)
        self.send_header('Content-Type',mime)
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(content)))
        self.end_headers()
        try: self.wfile.write(content)
        except ConnectionError: pass

    def do_GET(self):
        app=self.server.app
        key=self.path.split('?')[0]
        if key in STATIC:
            path,mime=STATIC[key]
            self.reply((ASSETS/path).read_bytes(),mime)
        elif key=='/layout': self.reply(json.dumps(LAYOUT).encode())
        elif key=='/state': self.reply(app.snapshot)
        elif key in app.frames: self.reply(app.frames[key],'image/bmp')
        else: self.send_error(404)

    def do_POST(self):
        app=self.server.app
        origin=self.headers.get('Origin',app.url)
        if self.path!='/command' or origin!=app.url or self.headers.get_content_type()!='application/json':
            self.send_error(403)
            return
        try:
            length=int(self.headers.get('Content-Length','0'))
            if not 0<length<=512: raise ValueError
            action=json.loads(self.rfile.read(length))['action']
            if not isinstance(action,str) or action not in ACTIONS|set(LAYOUT['cases'])|{'pause','resume','1x','2x','4x'}:
                raise ValueError
            app.inbox.put_nowait(action)
            self.reply(b'{}')
        except (KeyError,ValueError,TypeError,queue.Full): self.send_error(400)

class Session:
    def __init__(self,engine,scenario=None):
        self.engine=engine
        self.brain=Brain(scenario or os.getenv('HEARTH_SCENARIO'))
        self.paused=False
        self.speed=1
        self.frames={}
        self.inbox=queue.Queue(128)
        self.last=0
        self.http=ThreadingHTTPServer(('127.0.0.1',int(os.getenv('HEARTH_PORT','8765'))),Handler)
        self.http.app=self
        self.url='http://127.0.0.1:'+str(self.http.server_port)
        self.relay=Relay(self.inbox)
        self.publish()
        threading.Thread(target=self.http.serve_forever,daemon=True).start()
        print('Hearth dashboard',self.url,flush=True)
        if os.getenv('HEARTH_BROWSER','1')=='1': webbrowser.open(self.url)

    def inputs(self):
        reset=False
        while not self.inbox.empty():
            key=self.inbox.get()
            if key in LAYOUT['cases']:
                self.brain=Brain(key)
                self.relay.last=0
                self.relay.token=os.urandom(8).hex()
                self.paused=False
                reset=True
            elif key in ('pause','resume'): self.paused=key=='pause'
            elif key in ('1x','2x','4x'): self.speed=int(key[0])
            else: self.brain.event(key)
            self.last=0
        return reset

    def publish(self,cameras=None):
        now=time.monotonic()
        if now-self.last<.12: return
        self.last=now
        s=self.brain.state()
        s.update(engine=self.engine,paused=self.paused,speed=self.speed)
        s['mqtt']=self.relay.publish(s)
        s['buffered']=len(self.relay.buffer)
        self.snapshot=json.dumps(s).encode()
        if cameras: self.frames={k:bmp(c) for k,c in zip(('/front','/rear'),cameras)}

    def close(self):
        self.http.shutdown()
        self.http.server_close()
        self.relay.close()
