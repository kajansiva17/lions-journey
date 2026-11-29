import { useCallback, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, SoftShadows } from '@react-three/drei'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'
import { useKeyboardControls } from '../../hooks/useKeyboardControls'
import { CRYSTALS } from '../../data/crystals'
import { LANDMARKS, ANCIENT_TREE } from '../../data/landmarks'
import { COLLIDERS } from '../../data/collisionObjects'
import { canMoveTo } from '../../utils/collision'
import { GRAVITY, JUMP_SPEED, LION_RADIUS, RUN_SPEED, SPAWN, TURN_SPEED, WALK_SPEED } from '../../utils/constants'
import { Terrain } from './Terrain'
import { Village } from './Village'
import { Lion } from './Lion'
import { Crystal } from './Crystal'
import { FollowCamera } from './FollowCamera'

export function GameScene() {
  const game=useGame(), lion=useRef(), state=useRef({moving:false,running:false,airborne:false,roaring:false,vy:0})
  const roarUntil=useRef(0), stats=useRef({distance:0,time:0,sync:0}), pulse=useRef(), initialized=useRef(false)
  const jump=useCallback(()=>{if(game.paused||!lion.current||state.current.airborne)return;state.current.airborne=true;state.current.vy=JUMP_SPEED;game.updateStats(s=>({jumps:s.jumps+1}))},[game.paused,game.updateStats])
  const roar=useCallback(()=>{if(game.paused)return;state.current.roaring=true;roarUntil.current=performance.now()+900;game.roar()},[game.paused,game.roar])
  const interact=useCallback(()=>game.notify(game.treeZone&&game.save.currentMission===3?'The tree awaits your guardian roar':'There is nothing to interact with here'),[game])
  const keys=useKeyboardControls({onJump:jump,onRoar:roar,onInteract:interact,onPause:()=>game.setPaused(p=>!p)})
  useFrame(({clock},delta)=>{
    if(!lion.current){return} if(!initialized.current){lion.current.position.set(...SPAWN);lion.current.rotation.y=Math.PI;initialized.current=true}
    if(game.paused)return; delta=Math.min(delta,.05); const k=keys.current,m=game.mobileInputRef.current,s=state.current
    if(m.jump){m.jump=false;jump()} if(m.roar){m.roar=false;roar()} if(m.interact){m.interact=false;interact()}
    const forward=(k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)-m.y
    const turn=(k.KeyA||k.ArrowLeft?1:0)-(k.KeyD||k.ArrowRight?1:0)-m.x
    lion.current.rotation.y+=turn*TURN_SPEED*delta; s.running=Boolean(k.ShiftLeft||k.ShiftRight)||Math.abs(m.y)>.82; s.moving=Math.abs(forward)>.05
    if(s.moving){const speed=(s.running?RUN_SPEED:WALK_SPEED)*(forward<0?.65:1), dist=speed*delta*Math.sign(forward);const nx=lion.current.position.x-Math.sin(lion.current.rotation.y)*dist,nz=lion.current.position.z-Math.cos(lion.current.rotation.y)*dist
      if(canMoveTo(nx,nz,LION_RADIUS,COLLIDERS)){lion.current.position.x=nx;lion.current.position.z=nz;stats.current.distance+=Math.abs(dist)}}
    if(s.airborne){s.vy-=GRAVITY*delta;lion.current.position.y+=s.vy*delta;if(lion.current.position.y<=0){lion.current.position.y=0;s.vy=0;s.airborne=false}}
    if(s.roaring&&performance.now()>roarUntil.current)s.roaring=false
    const p=lion.current.position
    if(game.save.currentMission===1) CRYSTALS.forEach(c=>{if(!game.save.collectedCrystals.includes(c.id)&&Math.hypot(p.x-c.position[0],p.z-c.position[2])<1.5)game.collect(c.id)})
    if(game.save.currentMission>=2) LANDMARKS.forEach(l=>{if(!game.save.visitedLandmarks.includes(l.id)&&Math.hypot(p.x-l.position[0],p.z-l.position[2])<l.radius)game.visit(l.id,l.name)})
    const inTree=Math.hypot(p.x-ANCIENT_TREE.position[0],p.z-ANCIENT_TREE.position[2])<ANCIENT_TREE.radius;if(inTree!==game.treeZone)game.setTreeZone(inTree)
    if(pulse.current){const active=game.save.currentMission===4; pulse.current.visible=active; if(active){const v=1+(clock.elapsedTime%1.5)*5;pulse.current.scale.set(v,v,v);pulse.current.material.opacity=.28*(1-(clock.elapsedTime%1.5)/1.5)}}
    stats.current.time+=delta;stats.current.sync+=delta;if(stats.current.sync>5){const distance=stats.current.distance,time=stats.current.time;stats.current.distance=0;stats.current.time=0;stats.current.sync=0;game.updateStats(st=>({distanceWalked:st.distanceWalked+distance,playTime:st.playTime+time}))}
  })
  const quality=game.save.settings.quality
  return <>
    <color attach="background" args={['#8fc9de']}/><fog attach="fog" args={['#a9d1c7',35,92]}/>
    <ambientLight intensity={1.1}/><hemisphereLight args={['#c9edff','#5f7044',1.6]}/><directionalLight castShadow={quality!=='low'} position={[18,30,15]} intensity={2.1} shadow-mapSize={[quality==='high'?2048:1024,quality==='high'?2048:1024]}/>
    {quality!=='low'&&<SoftShadows size={18} samples={quality==='high'?16:8} focus={.25}/>}<Environment preset="park" environmentIntensity={.25}/>
    <Terrain/><Village quality={quality}/>
    {CRYSTALS.map((c,i)=>!game.save.collectedCrystals.includes(c.id)&&<Crystal key={c.id} {...c} index={i}/>)}
    <mesh ref={pulse} position={[2,.15,-38]} rotation-x={-Math.PI/2} visible={false}><ringGeometry args={[.9,1.1,32]}/><meshBasicMaterial color="#9fffb2" transparent opacity={.3} side={THREE.DoubleSide}/></mesh>
    <Lion ref={lion} stateRef={state}/><FollowCamera target={lion}/>
  </>
}
