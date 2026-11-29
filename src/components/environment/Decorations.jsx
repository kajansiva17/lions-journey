import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

export function Decorations({ quality }) {
  const butterflies = useRef()
  useFrame(({ clock }) => { if (butterflies.current) butterflies.current.children.forEach((b,i) => { b.position.y = 2 + Math.sin(clock.elapsedTime*2+i)*.5; b.position.x += Math.sin(clock.elapsedTime+i)*.001 }) })
  const flowers = quality === 'low' ? 14 : 34
  return <>
    {Array.from({length:flowers},(_,i)=>{ const a=i*2.399, r=12+(i%9)*3.4; return <group key={i} position={[Math.cos(a)*r,0,Math.sin(a)*r]}><mesh position-y={.25}><cylinderGeometry args={[.025,.035,.5,5]}/><meshStandardMaterial color="#3b7c3e"/></mesh><mesh position-y={.55}><sphereGeometry args={[.12,6,4]}/><meshStandardMaterial color={i%3===0?'#ffd65c':i%3===1?'#ef7d9b':'#eee7ff'}/></mesh></group>})}
    <group ref={butterflies}>{Array.from({length:quality==='high'?8:4},(_,i)=><mesh key={i} position={[-10+i*4,2,i%2?8:-4]} rotation={[0,i,0]}><planeGeometry args={[.35,.18]}/><meshBasicMaterial color={i%2?'#f4a3d1':'#f5df5f'} side={2}/></mesh>)}</group>
  </>
}
