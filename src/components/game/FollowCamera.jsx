import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { clamp } from '../../utils/gameMath'
import { useGame } from '../../context/GameContext'

export function FollowCamera({ target }) {
  const { camera, gl } = useThree(), { resetCameraRef, mobileInputRef, save } = useGame()
  const orbit=useRef({yaw:0,pitch:.32,distance:10,drag:false,x:0,y:0}), desired=new THREE.Vector3(), look=new THREE.Vector3()
  useEffect(()=>{ resetCameraRef.current=()=>{orbit.current.yaw=0;orbit.current.pitch=.32;orbit.current.distance=10} },[resetCameraRef])
  useEffect(()=>{
    const el=gl.domElement, o=orbit.current
    const down=e=>{o.drag=true;o.x=e.clientX;o.y=e.clientY}; const up=()=>o.drag=false
    const move=e=>{if(!o.drag)return;o.yaw-=(e.clientX-o.x)*.006;o.pitch=clamp(o.pitch+(e.clientY-o.y)*.004,.08,.85);o.x=e.clientX;o.y=e.clientY}
    const wheel=e=>{e.preventDefault();o.distance=clamp(o.distance+e.deltaY*.012,6,15)}
    el.addEventListener('pointerdown',down); window.addEventListener('pointerup',up); window.addEventListener('pointermove',move); el.addEventListener('wheel',wheel,{passive:false})
    return()=>{el.removeEventListener('pointerdown',down);window.removeEventListener('pointerup',up);window.removeEventListener('pointermove',move);el.removeEventListener('wheel',wheel)}
  },[gl])
  useFrame((_,delta)=>{
    if(!target.current)return; const o=orbit.current, m=mobileInputRef.current
    if(Math.abs(m.cameraX)+Math.abs(m.cameraY)>.01){o.yaw-=m.cameraX*delta*1.5;o.pitch=clamp(o.pitch+m.cameraY*delta,.08,.85)}
    const p=target.current.position, angle=target.current.rotation.y+o.yaw
    desired.set(p.x+Math.sin(angle)*o.distance*Math.cos(o.pitch),Math.max(2,p.y+3+Math.sin(o.pitch)*o.distance),p.z+Math.cos(angle)*o.distance*Math.cos(o.pitch))
    const factor=save.settings.reducedMotion?1:1-Math.pow(.002,delta); camera.position.lerp(desired,factor); look.set(p.x,p.y+1.25,p.z);camera.lookAt(look)
  })
  return null
}
