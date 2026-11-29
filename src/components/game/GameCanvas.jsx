import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { useGame } from '../../context/GameContext'
import { GameScene } from './GameScene'
import { LoadingScreen } from '../ui/LoadingScreen'

export function GameCanvas() {
  const [loading,setLoading]=useState(true)
  const { save }=useGame(); const dpr=save.settings.quality==='low'?[.6,1]:save.settings.quality==='high'?[1,2]:[.8,1.5]
  return <>{loading&&<LoadingScreen/>}<Canvas onCreated={()=>requestAnimationFrame(()=>setLoading(false))} shadows={save.settings.quality!=='low'} dpr={dpr} camera={{fov:52,near:.1,far:150,position:[0,7,45]}} gl={{antialias:save.settings.quality!=='low',powerPreference:'high-performance'}}>
    <Suspense fallback={null}><GameScene/></Suspense>
  </Canvas></>
}
