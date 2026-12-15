"""Private, loopback-only link between the dashboard and Webots physics."""
import json
import os
import secrets
import socket
import struct
from types import SimpleNamespace
from gateway import bmp


def send(sock, packet, images=(b'', b'')):
    message = json.dumps(packet, allow_nan=False).encode()
    header = struct.pack('!III', len(message), len(images[0]), len(images[1]))
    sock.sendall(header + message + images[0] + images[1])


def read_exact(sock, n):
    data = bytearray()
    while len(data) < n:
        part = sock.recv(n - len(data))
        if not part:
            raise ConnectionError('Physics disconnected')
        data.extend(part)
    return bytes(data)


def receive(sock):
    sizes = struct.unpack('!III', read_exact(sock, 12))
    if sizes[0] > 4096 or max(sizes[1:]) > 256000:
        raise ValueError('Oversized packet')
    return json.loads(read_exact(sock, sizes[0])), [read_exact(sock, n) for n in sizes[1:]]


def run_drive(d):
    """Webots side. A new connection starts at the current dashboard pose."""
    with socket.create_connection(('127.0.0.1', int(os.environ['HEARTH_LINK'])), timeout=4) as sock:
        sock.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
        send(sock, {'token': os.environ['HEARTH_KEY']})
        count = 0
        while True:
            command, _ = receive(sock)
            if command.get('quit'):
                d.robot.simulationQuit(0)
                return
            if 'pose' in command:
                d.reset(command['pose'])
            d.sync(SimpleNamespace(**command['scene']))
            d.drive(*command['speed'])
            if d.robot.step(d.step) == -1:
                return
            count += 1
            images = [bmp(c) for c in d.cameras] if count % 4 == 0 else (b'', b'')
            send(sock, {'pose': d.pose(), 'ranges': [s.getValue() for s in d.ranges],
                        'vision': d.vision(), 'dt': d.step / 1000}, images)


class PhysicsLink:
    """Keep the Brain and HTTP/MQTT sessions alive across renderer failures."""
    def __init__(self):
        self.listener = socket.socket()
        self.listener.bind(('127.0.0.1', 0))
        self.listener.listen(1)
        self.listener.setblocking(False)
        self.token = secrets.token_hex(24)
        self.peer = None
        self.outstanding = False

    def environment(self):
        return dict(os.environ, HEARTH_LINK=str(self.listener.getsockname()[1]), HEARTH_KEY=self.token)

    def step(self, app, reset):
        b = app.brain
        try:
            if self.peer is None:
                try:
                    self.peer, _ = self.listener.accept()
                except BlockingIOError:
                    return False
                self.peer.settimeout(2)
                self.peer.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
                hello, _ = receive(self.peer)
                if hello != {'token': self.token}:
                    raise ValueError('Invalid physics handshake')
                app.engine = 'Webots'
                app.speed = 1
                b.log('Webots connected')
                reset = True
            speed = (0, 0)
            if not reset:
                info, frames = receive(self.peer)
                if frames[0] and frames[1]:
                    app.frames = dict(zip(('/front', '/rear'), frames))
                b.vision = info['vision']
                if not app.paused:
                    speed = b.step(info['dt'], info['pose'], info['ranges'])
            elif self.outstanding:
                receive(self.peer)
            scene = dict(fallen=b.fallen, blocked=b.blocked, place=b.place, person=b.person, rig=b.human.pose, activity=b.human.state)
            packet = dict(scene=scene, speed=speed)
            if reset:
                packet['pose'] = b.pose
            send(self.peer, packet)
            self.outstanding = True
            return True
        except (OSError, ValueError, KeyError, TypeError) as exc:
            print('Physics link closed:', exc, flush=True)
            if self.peer:
                self.peer.close()
            self.peer = None
            self.outstanding = False
            if app.engine == 'Webots':
                b.log('Webots disconnected · Python preview active')
            app.engine = 'Python preview'
            app.frames = {}
            b.vision = 'Unavailable'
            return False

    def close(self):
        if self.peer:
            try:
                send(self.peer, {'quit': True})
            except OSError:
                pass
            self.peer.close()
        self.listener.close()
