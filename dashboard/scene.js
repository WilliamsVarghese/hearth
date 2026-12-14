import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'

export function createScene(host,layout) {
  const scene=new T.Scene(), renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  host.append(renderer.domElement)
  const camera=new T.OrthographicCamera(-6,6,5,-5,.1,80)
  camera.up.set(0,0,1)
  const control=new OrbitControls(camera,renderer.domElement)
  control.enablePan=false
  control.maxPolarAngle=1.22
  control.minZoom=.8; control.maxZoom=3.5
  control.zoomSpeed=.7
  scene.add(new T.HemisphereLight(0xfff8ed,0xc9e1f2,1.82))
  const sun=new T.DirectionalLight(0xfff1dd,2.02)
  sun.position.set(-4,-6,12)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:30})
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.normalBias=.014
  sun.shadow.bias=-.0002
  scene.add(sun)
  const mat=new Map()
  function model(parts) {
    const group=new T.Group()
    for(const [x,y,z,w,d,h,c,type] of parts){
      if(!mat.has(c))mat.set(c,new T.MeshStandardMaterial({color:'#'+c,roughness:.82}))
      const r=Math.min(.065,w*.13,d*.13,h*.25)
      let geom=type==='cyl'?new T.CylinderGeometry(w/2,w/2,h,28).rotateX(Math.PI/2):
        type==='ball'?new T.SphereGeometry(w/2,24,16):
        r>.008?new RoundedBoxGeometry(w,d,h,2,r):new T.BoxGeometry(w,d,h)
      const obj=new T.Mesh(geom,mat.get(c))
      obj.position.set(x,y,z)
      obj.castShadow=h>.045
      obj.receiveShadow=true
      group.add(obj)
    }
    scene.add(group)
    return group
  }
  model(layout.home)
  const robot=model(layout.bot),resident=model(layout.person),block=model(layout.crate)
  block.position.set(0,-2,0)
  const shadow=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.13}))
  shadow.position.z=-.24; shadow.receiveShadow=true; scene.add(shadow)
  const ring=new T.Mesh(new T.RingGeometry(.37,.44,56),new T.MeshBasicMaterial({color:0x008974,side:T.DoubleSide}))
  ring.position.z=.041;robot.add(ring)
  const path=new T.Line(new T.BufferGeometry(),new T.LineDashedMaterial({color:0x087567,dashSize:.138,gapSize:.093}))
  scene.add(path)
  const labels=[]
  function label(text,x,y,z,cls=''){
    const tag=document.createElement('span')
    tag.className='maplabel '+cls
    tag.textContent=text
    host.append(tag)
    const pos=new T.Vector3(x,y,z)
    labels.push({tag,pos})
    return {tag,pos}
  }
  label('Bedroom',-2.54,1.15,.17)
  label('Bathroom',2.48,1.2,.17)
  label('Living room',-2.68,-.95,.23)
  label('Kitchen',1.42,-1.3,.19)
  const pin=label('H1',0,0,1.2,'pin')
  let W,H,state,top=false,dirty=true,raf
  function resize(){
    W=host.clientWidth; H=host.clientHeight
    const ratio=W/H
    let hh=Math.max((top?4.65:4.83),(top?5.75:6.5)/ratio)
    Object.assign(camera,{left:-hh*ratio,right:hh*ratio,top:hh,bottom:-hh})
    camera.updateProjectionMatrix()
    renderer.setSize(W,H)
    dirty=true
  }
  function setView(t){
    top=t
    camera.position.set(...(top?[0,-.001,18]:[4.9,-14.5,17]))
    control.target.set(0,0,.36)
    camera.zoom=1;control.update();resize()
  }
  setView(false)
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  control.addEventListener('change',()=>dirty=true)
  function draw(){
    raf=requestAnimationFrame(draw)
    if(!state)return
    let [x,y,a]=state.pose
    if(Math.hypot(robot.position.x-x,robot.position.y-y)>.002 || Math.abs(robot.rotation.z-a)>.002){
      robot.position.lerp(new T.Vector3(x,y,.01),.32)
      robot.rotation.z+=.32*Math.atan2(Math.sin(a-robot.rotation.z),Math.cos(a-robot.rotation.z))
      if(Math.abs(robot.rotation.z-a)>6.27)robot.rotation.z=a
      dirty=true
    }
    if(!dirty)return
    dirty=false
    pin.pos.set(robot.position.x,robot.position.y,1.2)
    renderer.render(scene,camera)
    for(const {tag,pos} of labels){
      const v=pos.clone().project(camera)
      tag.style.left=(v.x+1)*W/2+'px'
      tag.style.top=(1-v.y)*H/2+'px'
      tag.hidden=tag!==pin.tag && (camera.zoom>1.55 || pos.distanceTo(pin.pos)<1.47)
    }
  }
  draw()
  return {
    setView,
    zoom(k){camera.zoom=T.MathUtils.clamp(camera.zoom*k,.8,3.5);camera.updateProjectionMatrix();dirty=true},
    apply(s){
      if(!state||Math.hypot(s.pose[0]-state.pose[0],s.pose[1]-state.pose[1])>1)
        robot.position.set(s.pose[0],s.pose[1],.01)
      if(state && JSON.stringify([s.pose.map(n=>n.toFixed(3)),s.fallen,s.blocked,s.path,s.person])===
        JSON.stringify([state.pose.map(n=>n.toFixed(3)),state.fallen,state.blocked,state.path,state.person]))return
      state=s
      const [x,y]=s.person
      resident.position.set(x,y-(s.fallen?.87:0),s.fallen?.323:.02)
      resident.rotation.x=s.fallen?-Math.PI/2:0
      block.visible=s.blocked
      path.geometry.dispose()
      path.geometry=new T.BufferGeometry().setFromPoints([s.pose,...s.path].map(([x,y])=>new T.Vector3(x,y,.049)))
      path.computeLineDistances()
      dirty=true
    },
    dispose(){cancelAnimationFrame(raf);observer.disconnect();control.dispose();renderer.dispose();host.replaceChildren()}
  }
}
