import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Four tiled planes form a hipped roof. The floor-plan view removes it.
function roof(parent,map){
  const clay=new T.MeshStandardMaterial({color:0xba4b27,map,side:T.DoubleSide})
  const trim=new T.MeshStandardMaterial({color:0x592f20})
  const ridge=new T.MeshStandardMaterial({color:0xb5522b})
  function beam(a,b,r,m){
    const start=new T.Vector3(...a),end=new T.Vector3(...b),vec=end.clone().sub(start)
    const o=new T.Mesh(new T.CylinderGeometry(r,r,vec.length(),10),m)
    o.position.copy(start).lerp(end,.5)
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vec.normalize())
    o.castShadow=true;parent.add(o)
  }
  function face(pts){
    const g=new T.BufferGeometry().setFromPoints(pts.map(p=>new T.Vector3(...p)))
    const base=new T.Vector3(...pts[0]),dir=new T.Vector3(...pts[1]).sub(base).normalize()
    const uv=pts.flatMap(p=>{const v=new T.Vector3(...p).sub(base);return [v.dot(dir)/2.14,v.z/.98]})
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(pts.length===4?[0,1,2,0,2,3]:[0,1,2]);g.computeVertexNormals()
    const o=new T.Mesh(g,clay)
    o.castShadow=o.receiveShadow=true;parent.add(o)
    beam(pts[0],pts[1],.105,trim)
    beam(pts[1],pts[2],.09,ridge)
  }
  const a=[-7.16,-5.65,2.88],b=[7.16,-5.65,2.88],c=[7.16,5.65,2.88],d=[-7.16,5.65,2.88]
  const l=[-2.4,0,5.07],r=[2.4,0,5.07]
  face([a,b,r,l]);face([b,c,r]);face([c,d,l,r]);face([d,a,l])
  beam(l,r,.13,ridge)
  // Extended gable over the sit-out, with a timber fascia.
  const u=[-6.37,-7.28,2.72],v=[-.32,-7.28,2.72],w=[-3.345,-7.28,3.97]
  const back=p=>[p[0],-3.1,p[2]]
  face([back(u),u,w,back(w)]);face([v,back(v),back(w),w]);beam(w,back(w),.1,ridge)
  beam(u,v,.095,trim);beam(u,w,.1,trim);beam(v,w,.1,trim)
  for(let i=-8;i<=8;i++)beam([w[0]+i*.32,-7.27,2.74],[w[0]+i*.32,-7.27,3.95-Math.abs(i)*.132],.042,trim)
}

export function createScene(host,layout) {
  const scene=new T.Scene(), renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  host.append(renderer.domElement)
  const camera=new T.OrthographicCamera(-8,8,6,-6,.1,80)
  const pov=new T.PerspectiveCamera(63,1,.045,55)
  camera.up.set(0,0,1);pov.up.set(0,0,1)
  const control=new OrbitControls(camera,renderer.domElement)
  control.enablePan=false
  control.maxPolarAngle=1.47
  control.minZoom=.75;control.maxZoom=3.6
  control.zoomSpeed=.7
  scene.add(new T.HemisphereLight(0xfffaf0,0xbfd8e8,1.74))
  const sun=new T.DirectionalLight(0xffefda,2.15)
  sun.position.set(-5,-7,13)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:34})
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias=.018;sun.shadow.bias=-.0003
  scene.add(sun)
  let dirty=true,raf,mode='3D',state,W,H
  const textures=new Map(),mats=new Map()
  function texture(name){
    if(!textures.has(name)){
      const map=new T.TextureLoader().load('/'+name+'.png',()=>dirty=true)
      map.wrapS=map.wrapT=T.RepeatWrapping
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      textures.set(name,map)
    }
    return textures.get(name)
  }
  // Bake colour and local transform into static geometry, then batch by finish.
  function model(parts,parent=scene){
    const group=new T.Group(), batches=new Map()
    for(const [x,y,z,w,d,h,c,type,tex,layer,tilt] of parts){
      const key=(tex||'plain')+(layer==='glass'?'Glass':'')
      if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({
        vertexColors:true,roughness:tex==='stone'?.43:.81,map:tex?texture(tex):null,
        transparent:layer==='glass',opacity:layer==='glass'?.37:1,depthWrite:layer!=='glass'}))
      const radius=Math.min(.066,w*.136,d*.136,h*.26)
      let g=type==='cyl'?new T.CylinderGeometry(w/2,w/2,h,16).rotateX(Math.PI/2):
        type==='ball'?new T.SphereGeometry(w/2,14,10):
        radius>.009&&tex!=='lime'&&layer!=='upper'?new RoundedBoxGeometry(w,d,h,1,radius):new T.BoxGeometry(w,d,h)
      if(g.index)g=g.toNonIndexed()
      const n=g.attributes.position.count, colors=new Float32Array(n*3),color=new T.Color('#'+c)
      const uv=g.attributes.uv
      for(let i=0;i<n;i++){
        color.toArray(colors,i*3)
        if(tex&&Math.max(w,d)>2)uv.setXY(i,uv.getX(i)*Math.max(1,w/2.55),uv.getY(i)*Math.max(1,d/2.55))
      }
      g.setAttribute('color',new T.BufferAttribute(colors,3))
      g.rotateX(tilt||0).translate(x,y,z)
      if(!batches.has(key))batches.set(key,[])
      batches.get(key).push(g)
    }
    for(const [key,geoms] of batches){
      const mesh=new T.Mesh(mergeGeometries(geoms),mats.get(key))
      mesh.castShadow=!key.endsWith('Glass')
      mesh.receiveShadow=true
      group.add(mesh)
      for(const g of geoms)g.dispose()
    }
    parent.add(group)
    return group
  }
  model(layout.home.filter(p=>!p[9]))
  const upper=model(layout.home.filter(p=>p[9]==='upper'))
  const frames=model(layout.home.filter(p=>p[9]==='frame'||p[9]==='glass'))
  const shell=new T.Group()
  scene.add(shell)
  roof(shell,texture('clay'))
  const ceiling=new T.Mesh(new T.BoxGeometry(13.32,10.32,.08),new T.MeshBasicMaterial({color:0xf1e9dc}))
  ceiling.position.z=2.88;scene.add(ceiling)
  const garden=[]
  function add(x,y,z,w,d,h,c,type='box',tex=''){garden.push([x,y,z,w,d,h,c,type,tex])}
  add(0,0,-.43,20,18,.2,'8ba677','box','lime')
  for(let i=0;i<4;i++)add(-2.98,-7.42-.43*i,-.289,2.27,.355,.08,'d1be9a','box','stone')
  for(let i=0;i<13;i++){
    const x=1.1+i*.51
    add(x,-5.84,.02,.53,.53,.53,i%2?'508245':'6e993c','ball')
  }
  for(const [x,y] of [[-8,2],[8.12,2],[7.98,-5.2],[-7.93,-4.64]]){
    add(x,y,1.74,.245,.245,4.16,'947150','cyl')
    for(let j=0;j<11;j++){
      const a=j*2.399
      const leaf=new T.Mesh(new T.SphereGeometry(1,9,6),new T.MeshStandardMaterial({color:j%2?0x407748:0x668e38}))
      leaf.scale.set(1.35,.286,.089)
      leaf.rotation.order='ZYX';leaf.rotation.set(0,.29-.09*j,a)
      leaf.position.set(x+Math.cos(a)*1.01,y+Math.sin(a)*1.01,3.53+j*.091)
      leaf.castShadow=true;shell.add(leaf)
    }
  }
  model(garden,shell)
  const robot=model(layout.bot),resident=new T.Group(),block=model(layout.crate)
  scene.add(resident)
  const joints={}
  for(const [name,node] of Object.entries(layout.rig)){
    const part=model(node.parts,node.parent?joints[node.parent]:resident)
    part.position.set(...node.offset)
    joints[name]=part
  }
  block.position.set(...layout.barrier.slice(0,2),0)
  const shadow=new T.Mesh(new T.PlaneGeometry(50,50),new T.ShadowMaterial({opacity:.17}))
  shadow.position.z=-.55;shadow.receiveShadow=true;scene.add(shadow)
  function ring(parent,r,color){
    const m=new T.Mesh(new T.RingGeometry(r,r+.063,48),new T.MeshBasicMaterial({color,side:T.DoubleSide}))
    m.position.z=.042;parent.add(m)
    return m
  }
  ring(robot,.361,0x058371)
  const marker=ring(resident,.39,0xcb6157)
  function trail(color){
    const line=new T.Line(new T.BufferGeometry(),new T.LineDashedMaterial({color,dashSize:.16,gapSize:.095}))
    scene.add(line)
    return line
  }
  const path=trail(0x067066),walk=trail(0xbc5542)
  function route(line,start,points){
    line.geometry.dispose()
    line.geometry=new T.BufferGeometry().setFromPoints([start,...points].map(([x,y])=>new T.Vector3(x,y,.056)))
    line.computeLineDistances()
  }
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
  for(const [name,[x,y]] of Object.entries(layout.labels))label(name,x,y,.17)
  const pin=label('H1',0,0,1.2,'pin')
  function resize(){
    W=host.clientWidth;H=host.clientHeight
    const ratio=W/Math.max(1,H)
    const [height,width]=({'Top':[6.52,7.38],'House':[6.28,10.93],'Resident':[1.8,2.55]})[mode]||[6.32,8.55]
    const hh=Math.max(height,width/ratio)
    Object.assign(camera,{left:-hh*ratio,right:hh*ratio,top:hh,bottom:-hh})
    camera.updateProjectionMatrix()
    pov.aspect=ratio;pov.updateProjectionMatrix()
    renderer.setSize(W,H);dirty=true
  }
  function setView(m){
    mode=m
    const povMode=m==='Robot'
    control.enabled=!povMode
    upper.visible=m==='House'||povMode
    frames.visible=upper.visible||m==='3D'
    shell.visible=m==='House'
    ceiling.visible=povMode
    robot.visible=!povMode
    scene.background=povMode?new T.Color(0xb6dcec):null
    camera.position.set(...(m==='Top'?[0,-.661,20]:m==='House'?[8,-23,10]:m==='Resident'?[2.8,-5,6.6]:[3,-16,18]))
    control.target.set(0,-.66,m==='House'?1.3:.38)
    camera.zoom=1;control.update();resize()
  }
  setView('3D')
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  control.addEventListener('change',()=>dirty=true)
  function follow(p){
    camera.position.add(p.clone().sub(control.target))
    control.target.copy(p)
    control.update()
  }
  function draw(){
    raf=requestAnimationFrame(draw)
    if(!state||mode==='Cameras'||document.hidden)return
    const [x,y,a]=state.pose,[rx,ry,z,angle]=state.rig.root
    function ease(obj,key,target,wrap=false){
      const diff=target-obj[key],d=wrap?Math.atan2(Math.sin(diff),Math.cos(diff)):diff
      if(Math.abs(d)>.0007){
        obj[key]+=d*(Math.abs(d)>2.9?1:.38);dirty=true
      }
    }
    ease(robot.position,'x',x);ease(robot.position,'y',y);ease(robot.rotation,'z',a,true)
    ease(resident.position,'x',rx);ease(resident.position,'y',ry)
    ease(resident.rotation,'z',angle,true);ease(joints.hips.position,'z',z)
    for(const [key,v] of Object.entries(state.rig.joints))ease(joints[key].rotation,'y',v)
    if(!dirty)return
    const body=resident.position,eye=robot.position
    if(mode==='Resident')follow(new T.Vector3(body.x,body.y,.78))
    if(mode==='Robot'){
      const dx=Math.cos(robot.rotation.z),dy=Math.sin(robot.rotation.z)
      pov.position.set(eye.x+.218*dx,eye.y+.218*dy,.8)
      pov.lookAt(eye.x+dx,eye.y+dy,.71)
    }
    pin.pos.set(eye.x,eye.y,1.18)
    renderer.render(scene,mode==='Robot'?pov:camera)
    for(const {tag,pos} of labels){
      const v=pos.clone().project(camera)
      tag.style.left=(v.x+1)*W/2+'px'
      tag.style.top=(1-v.y)*H/2+'px'
      tag.hidden=!['3D','Top'].includes(mode)||tag!==pin.tag&&(camera.zoom>1.55||pos.distanceTo(pin.pos)<1.47||pos.distanceTo(body)<.96)
    }
    dirty=false
  }
  draw()
  return {
    setView,
    zoom(k){camera.zoom=T.MathUtils.clamp(camera.zoom*k,.75,3.6);camera.updateProjectionMatrix();dirty=true},
    apply(s){
      if(!state||state.t>s.t){
        robot.position.set(s.pose[0],s.pose[1],.01)
        resident.position.set(...s.person,0)
        resident.rotation.z=s.rig.root[3]
        robot.rotation.z=s.pose[2]
        joints.hips.position.z=s.rig.root[2]
      }
      if(state?.t===s.t&&state.blocked===s.blocked&&state.fallen===s.fallen)return
      state=s
      marker.material.color.setHex(s.fallen?0xea3525:0xcb6157)
      block.visible=s.blocked
      route(path,s.pose,s.path);route(walk,s.person,s.humanPath)
      dirty=true
    },
    dispose(){cancelAnimationFrame(raf);observer.disconnect();control.dispose()
      scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
      for(const m of textures.values())m.dispose()
      renderer.dispose();host.replaceChildren()}
  }
}
