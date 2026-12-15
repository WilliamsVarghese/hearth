import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Activity,HouseHeart,Wifi,WifiOff,MapPin,RotateCcw,Play,Pause,Plus,Minus,Scan,Route,
   Pill,HandHeart,Construction,BatteryLow,TriangleAlert,Check,ShieldCheck,Clock3,Bot,
   Armchair,BedDouble,Sun,PersonStanding,CircleCheck,UserRound,ChevronDown,Radio,Video,Box,Footprints,PlugZap,ArrowUpRight,X} from 'lucide-react'
import {createScene} from './scene'

const send=action=>fetch('/command',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action})})
const clock=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t%60)].map(n=>('0'+n).slice(-2)).join(':')
const icons={system:Activity,person:UserRound,fall:TriangleAlert,charge:PlugZap,assist:HandHeart,medicine:Pill,patrol:Route,wifi:Wifi,block:Construction,check:CircleCheck}
const events=[
  ['fall','Fall',TriangleAlert,'#ca4b43','#fce9e6'],
  ['medicine','Medicine',Pill,'#7862b5','#f0ebfd'],
  ['assist','Assistance',HandHeart,'#2671b3','#e5f2fe'],
  ['block','Block path',Construction,'#b17020','#fff1d8'],
  ['offline','Internet loss',WifiOff,'#526779','#ebeff5'],
  ['low','Low battery',BatteryLow,'#bf602e','#ffecdf']
]
function IconButton({label,icon:Icon,onClick}){
  return <button className="square" aria-label={label} title={label} onClick={onClick}><Icon size={18}/></button>
}
function MapView({s,layout,stale}){
  const host=useRef(),scene=useRef()
  const [mode,set]=useState('3D'),[fallback,fail]=useState(false)
  useEffect(()=>{if(s.engine!=='Webots'&&mode==='Cameras')set('3D')},[s.engine,mode])
  useEffect(()=>{
    try{scene.current=createScene(host.current,layout)}
    catch(e){console.warn('WebGL unavailable',e);fail(true)}
    return ()=>scene.current?.dispose()
  },[])
  useEffect(()=>scene.current?.apply(s),[s])
  const change=m=>{set(m);scene.current?.setView(m)}
  return <section className="panel map">
    <div className="maphead"><h2><span className="live" style={{background:s.paused||stale?"#d99139":""}}/>Live floor plan</h2>
      <div className="tabs">{(fallback?['Plan']:['3D','Top','Resident','Robot','House']).concat(s.engine==='Webots'?['Cameras']:[]).map(m=>
        <button key={m} className={m===mode?'selected':''} onClick={()=>change(m)}>{m}</button>)}</div>
    </div>
    <div className="stage">
      <div ref={host} className="scene" aria-label="Interactive model of the home"/>
      {fallback&&<svg className="flat" viewBox="-7.35 -5.55 14.7 13">
        {layout.home.filter(p=>!p[9]).map(([x,y,z,w,d,h,c],i)=><rect key={i} x={x-w/2} y={-y-d/2} width={w} height={d} fill={'#'+c}/>)}
        {s.blocked&&<rect x={layout.barrier[0]-layout.barrier[2]/2} y={-layout.barrier[1]-layout.barrier[3]/2} width={layout.barrier[2]} height={layout.barrier[3]} fill="#c57140"/>}
        <polyline points={[s.pose,...s.path].map(p=>p[0]+','+-p[1]).join(' ')} fill="none" stroke="#027d73" strokeWidth=".04" strokeDasharray=".14 .08"/>
        <circle cx={s.pose[0]} cy={-s.pose[1]} r=".27" fill="#087469" stroke="white" strokeWidth=".05"/>
        <ellipse cx={s.person[0]} cy={-s.person[1]} rx=".22" ry={s.fallen?.84:.25} fill="#cf5757"/>
      </svg>}
      {mode==='Cameras'?<div className="feeds">{['front','rear'].map(k=><div key={k}><img src={'/'+k+'?t='+Math.floor(s.t*3)}/><small>{k} camera</small></div>)}</div>:
      !fallback&&mode!=='Robot'&&<div className="tools"><IconButton label="Zoom in" icon={Plus} onClick={()=>scene.current.zoom(1.2)}/><IconButton label="Zoom out" icon={Minus} onClick={()=>scene.current.zoom(1/1.2)}/><IconButton label="Reset view" icon={Scan} onClick={()=>change(mode)}/></div>}
    </div>
    <div className="mapfoot"><span><i/>H1 robot</span><span><i/>Resident</span><span><b/>Planned route</span>
      <small>{mode==='Cameras'?s.vision:mode==='Robot'?'Rendered H1 view':mode==='Resident'?s.activity.toLowerCase().replaceAll('_',' '):fallback?'2D fallback':'Drag to orbit'}</small></div>
  </section>
}
function ResidentPanel({s,layout}) {
  const [room,pick]=useState('Bedroom')
  const disabled=s.fallen||s.activity==='RECOVERING'||s.active==='assist'
  const action=[['sit','Sit',Armchair],['stand','Stand',PersonStanding],['sleep','Sleep',BedDouble],['wake','Wake',Sun]]
  return <section className="panel resident">
    <div className="row"><div className="badge"><UserRound size={20}/></div><div><h2>Resident</h2>
      <small aria-live="polite">{s.waiting?'Waiting for space':s.activity.toLowerCase().replaceAll('_',' ')} · {s.resident}</small></div>
      <button className={'automatic '+(s.automatic?'on':'')} aria-pressed={s.automatic} disabled={disabled}
        onClick={()=>send(s.automatic?'manual':'routine')}><span/>Routine</button></div>
    <div className="walk"><select aria-label="Walking destination" value={room} disabled={disabled} onChange={e=>pick(e.target.value)}>
      {layout.rooms.map(k=><option key={k}>{k}</option>)}</select>
      <button disabled={disabled} onClick={()=>send('walk:'+room)}><Footprints size={16}/>Walk</button>
    </div>
    <div className="motions">{action.map(([key,text,Icon])=><button disabled={disabled} key={key} onClick={()=>send(key)}><Icon size={17}/>{text}</button>)}</div>
    <div className="rescue"><button disabled={s.fallen||s.activity==='RECOVERING'} onClick={()=>send('fall')}><TriangleAlert size={15}/>Fall</button>
      <button disabled={disabled} onClick={()=>send('assist')}><HandHeart size={16}/>Request help</button></div>
  </section>
}
function Dashboard({s,layout,stale}){
  const [expanded,expand]=useState(false)
  const [detail,setDetail]=useState(false)
  const live=s.mqtt==='Connected'&&!s.offline&&!stale
  const Link=live?Wifi:WifiOff
  return <>
    <header><nav>
      <div className="logo"><HouseHeart size={24} strokeWidth={2.2}/></div>
      <strong>MediCare AI</strong><div className="divider"/><span>Caregiver dashboard</span>
      <div className="grow"/>
      <div className="source"><Box size={16}/>{s.engine}</div>
      <div className={'mqtt '+(!live?'down':'')}><Link size={16}/>{stale?'Disconnected':s.offline?'Internet down':s.mqtt==='Local only'?'Local only':'MQTT '+s.mqtt.toLowerCase()}</div>
    </nav></header>
    <main>
      <div className="bar">
        <h1>Home overview</h1>
        <div className="controls">
          <span className="clock"><Clock3 size={16}/>{clock(s.t)}</span>
          <label><select aria-label="Simulation scenario" value={s.scenario} onChange={e=>send(e.target.value)}>{layout.cases.map(k=><option key={k}>{k}</option>)}</select><ChevronDown size={16}/></label>
          {s.engine!=='Webots'&&<button className="speed" onClick={()=>send((s.speed===4?1:s.speed*2)+'x')}>{s.speed}×</button>}
          <button className="reset" title="Reset simulation" onClick={()=>send(s.scenario)}><RotateCcw size={16}/>Reset</button>
          <button className="primary" onClick={()=>send(s.paused?'resume':'pause')}>{s.paused?<Play/>:<Pause/>}{s.paused?'Resume':'Pause'}</button>
        </div>
      </div>
      {stale&&<div className="notice">Controller unavailable. Showing the last received state.</div>}
      {s.offline&&<div className="notice">Internet failure simulated. Local controls remain available. {s.buffered} MQTT events buffered.</div>}
      <div className="grid">
        <div className="left">
          <MapView s={s} layout={layout} stale={stale}/>
          <section className="panel actions">
            <h2>Trigger an event</h2>
            <div>{events.map(([key,text,Icon,color,background])=>{
              const toggle=key==='block'&&s.blocked?'clear':key==='offline'&&s.offline?'online':key
              return <button key={key} disabled={key==='fall'&&(s.fallen||s.activity==='RECOVERING')} onClick={()=>send(toggle)}>
                <i style={{color,background}}><Icon size={20}/></i>{toggle==='clear'?'Clear path':toggle==='online'?'Reconnect':text}</button>
            })}</div>
          </section>
        </div>
        <aside>
          <section className="robot">
            <div className="row"><div className="avatar"><Bot size={26}/></div>
              <div><h2>Hearth H1</h2><div className="task">{s.paused?'Paused':s.status}</div></div>
              <div className="grow"/>
              {!s.active&&!s.paused&&!stale&&<button className="patrol" onClick={()=>send('patrol')}>Start patrol</button>}
              <button className="details" onClick={()=>setDetail(!detail)} aria-label="Toggle telemetry" title="Toggle telemetry">{detail?<X/>:<Activity/>}</button>
            </div>
            <div className="stats"><div><small>Location</small><strong><MapPin/>{s.room}</strong></div>
              <div><small>Battery</small><strong><span className="battery"><i style={{width:s.battery+'%',background:s.battery<21?'#ffa97b':''}}/></span>{Math.round(s.battery)}%</strong></div>
            </div>
            {s.queue.length>0&&<p>Waiting · {s.queue.join(', ')}</p>}
            {detail&&<div className="metrics">Position ({s.pose.slice(0,2).map(n=>n.toFixed(2)).join(', ')}) m<br/>Distance traveled {s.travel.toFixed(1)} m · {s.plans} plans<br/>Nearest sensor {Math.min(...s.ranges).toFixed(2)} m<br/>Resident in {s.resident.toLowerCase()} · {s.completed} tasks done{s.engine==='Webots'&&<><br/>Front camera · {s.vision}</>}</div>}
          </section>
          <section className={'panel alerts '+(s.fallen?'alarm':'')}>
            {s.fallen?<><TriangleAlert/><div><h2>Fall in {s.resident.toLowerCase()}</h2>
              <span>{s.acked?'Acknowledged · drill active':'Emergency · '+clock(s.alarm_time)}</span></div>
              {!s.acked&&<button onClick={()=>send('ack')}>Acknowledge</button>}</>:
            <><div className="shield"><ShieldCheck size={23}/></div><div><h2>Emergency alerts</h2><span>{stale?'Status unavailable':'No active alerts'}</span></div></>}
          </section>
          <ResidentPanel s={s} layout={layout}/>
          <section className={'panel history '+(expanded?'full':'')}>
            <div className="row"><h2>Activity history</h2><button onClick={()=>expand(!expanded)}>{expanded?'Show less':'View all'}<ArrowUpRight size={14}/></button></div>
            <div className="entries">{s.history.map(e=>{
              const I=icons[e.kind]||Activity
              return <div key={s.scenario+e.id} className={'entry '+e.kind}><i><I size={16}/></i><span>{e.text}</span><time>{clock(e.at)}</time></div>
            })}</div>
          </section>
        </aside>
      </div>
      <footer>Simulation only · No real emergency services are contacted</footer>
    </main>
  </>
}
function App(){
  const [s,update]=useState(),[layout,load]=useState(),[stale,flag]=useState(false)
  useEffect(()=>{
    let have=false,closed=false
    async function poll(){
      try{
        if(!have){load(await (await fetch('/layout')).json());have=true}
        update(await (await fetch('/state',{signal:AbortSignal.timeout(2500)})).json())
        flag(false)
      }catch{flag(true)}
      if(!closed)setTimeout(poll,145)
    }
    poll();return ()=>{closed=true}
  },[])
  return s&&layout?<Dashboard {...{s,layout,stale}}/>:<main>{stale?'Waiting for controller…':'Connecting to Hearth…'}</main>
}
createRoot(document.getElementById('root')).render(<App/>)
