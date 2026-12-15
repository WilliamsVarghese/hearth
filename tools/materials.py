"""Small repeatable albedo maps, shared by the Webots and browser materials."""
from math import sin, pi
import random
import zlib
import struct

def chunk(tag,data):
    return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data))

def texture(name,sz=256):
    rng=random.Random(42)
    pixels=bytearray()
    for j in range(sz):
        pixels.append(0)
        y=j/sz
        for i in range(sz):
            x=i/sz
            noise=rng.uniform(-1,1)
            if name=='timber':
                grain=sin(2*pi*(52*y+.49*sin(6*pi*x+4*sin(10*pi*y))))
                v=217+grain*9+noise*8+11*sin(15*int(y*8))
                if j%32==0 or (i+(j//32)*57)%256==0: v=166
            elif name=='lime':
                v=245+noise*8+2*sin(12*pi*x)*sin(10*pi*y)
            elif name=='laterite':
                v=221+noise*21+11*sin(int(y*10)*15+int((x*5+int(10*y)*.5)%5))
                if j%32==0 or (i+(j//32)*24)%64==0: v=157
            elif name=='fabric':
                v=232+noise*7+7*((i+j)%2)
            elif name=='clay':
                v=195+44*sin(pi*(i%16)/16)+noise*7
                if j%32<2: v=130
            else:
                wave=sin(8*pi*x+6*pi*y+1.8*sin(6*pi*y)+.15*noise)
                v=244+noise*6-18*max(0,wave)**12 if name=='stone' else 242+noise*6
                if i%64==0 or j%64==0: v=201 if name=='stone' else 183
            pixels.append(max(0,min(255,int(v))))
    header=struct.pack('>IIBBBBB',sz,sz,8,0,0,0,0)
    return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',header)+chunk(b'IDAT',zlib.compress(bytes(pixels),9))+chunk(b'IEND',b'')
