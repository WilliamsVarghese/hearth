"""Configuration-space planning and short range safety control."""
from math import cos, sin, dist, atan2, hypot, pi, inf
from heapq import heappush, heappop
from house import BEAMS, LIMITS, OBSTACLES
from functools import lru_cache

def hit(p, direction, rect, margin=0):
    """First intersection of a ray with an optionally inflated rectangle."""
    t0,t1 = 0,inf
    for a,b,c,w in zip(p,direction,rect,rect[2:]):
        r = w/2+margin
        if abs(b)<1e-9:
            if abs(a-c)>r:
                return inf
        else:
            u,v=(c-r-a)/b,(c+r-a)/b
            t0=max(t0,min(u,v))
            t1=min(t1,max(u,v))
            if t1<t0:
                return inf
    return t0

def scan(pose,obs):
    x,y,a=pose
    result=[]
    for offset in BEAMS:
        vector=cos(a+offset),sin(a+offset)
        # Reject boxes outside the finite 2 m beam before slab intersection.
        nearest=2.24
        dx,dy=vector
        ex,ey=x+dx*2.24,y+dy*2.24
        x0,x1=min(x,ex),max(x,ex)
        y0,y1=min(y,ey),max(y,ey)
        for box in obs:
            u,v,w,h=box
            if u+w*.5<x0 or u-w*.5>x1 or v+h*.5<y0 or v-h*.5>y1: continue
            nearest=min(nearest,hit((x,y),vector,box))
        result.append(max(0,min(2,nearest-.24)))
    return result

def clear(p,q,obs,pad=.34):
    vec=q[0]-p[0],q[1]-p[1]
    return all(hit(p,vec,o,pad)>1 for o in obs)

@lru_cache(maxsize=12)
def inflated(rects):
    invalid=set()
    for x,y,w,h in rects:
        for i in range(round((x-w/2-.36)*10),round((x+w/2+.36)*10)+1):
            for j in range(round((y-h/2-.36)*10),round((y+h/2+.36)*10)+1):
                invalid.add((i,j))
    return invalid


def plan(p,q,obs,reachable=None):
    """A* on a 10 cm grid followed by visibility shortcuts."""
    if clear(p,q,obs):
        return [q]
    def grid(t): return tuple(round(a*10) for a in t)
    def point(t): return tuple(a/10 for a in t)
    base=len(OBSTACLES) if obs[:len(OBSTACLES)]==OBSTACLES else 0
    invalid=inflated(tuple(obs[:base])) | inflated(tuple(obs[base:]))
    start,goal=grid(p),grid(q)
    if goal in invalid or (reachable and goal not in reachable): return []
    frontier=[(0,0,start)]
    parent,cost={start:None},{start:0}
    while frontier:
        _,g,u=heappop(frontier)
        if u==goal:
            path=[q]
            while parent[u] is not None:
                u=parent[u]
                if u!=start: path.append(point(u))
            path.append(p)
            result=[]
            i=len(path)-1
            while i>0:
                # Find a visible prefix using a logarithmic number of segment tests.
                j,lo=i-1,0
                while lo<j:
                    k=(lo+j)//2
                    if clear(path[i],path[k],obs): j=k
                    else: lo=k+1
                if not clear(path[i],path[j],obs,.265):
                    return []
                result.append(path[j])
                i=j
            return result
        if g>cost[u]: continue
        x,y=u
        for dx,dy in ((1,0),(0,1),(-1,0),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            v=x+dx,y+dy
            if abs(v[0])>LIMITS[0]*10 or abs(v[1])>LIMITS[1]*10 or v in invalid: continue
            if dx*dy and ((x+dx,y) in invalid or (x,y+dy) in invalid): continue
            n=g+hypot(dx,dy)
            if n<cost.get(v,inf):
                cost[v],parent[v]=n,u
                heappush(frontier,(n+dist(v,goal),n,v))
    # Only an exhausted search proves which cells cannot be reached. The caller
    # may reuse this component for alternative goals with the same start and map.
    if reachable is not None:
        reachable.update(parent)
    return []

def turn(angle):
    error=(angle+pi)%(2*pi)-pi
    return max(-1.8,min(1.8,4*error))

def steer(pose,point,ranges):
    x,y,theta=pose
    dx,dy=point[0]-x,point[1]-y
    w=turn(atan2(dy,dx)-theta)
    v=min(.55,2.3*hypot(dx,dy))*max(0,1-abs(w)/1.5)
    # Brake for a fresh range return even when the global map is clear.
    limit=max(0,(min(ranges[2:5])-.085)*1.6)
    return min(v,limit),w
