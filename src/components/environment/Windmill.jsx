import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export function Windmill() {
  const blades = useRef(); useFrame((_, d) => { if (blades.current) blades.current.rotation.z -= d * .55 })
  return <group position={[30,0,-19]} rotation-y={-.35}>
    <mesh castShadow position-y={4}><cylinderGeometry args={[2.3,3.1,8,8]}/><meshStandardMaterial color="#eee0bd"/></mesh>
    <mesh position-y={8.6}><coneGeometry args={[3,2.5,8]}/><meshStandardMaterial color="#a85a3e"/></mesh>
    <group ref={blades} position={[0,5.4,2.55]}>{[0,1,2,3].map(i=><group key={i} rotation-z={i*Math.PI/2}><mesh position-y={2.8}><boxGeometry args={[.42,5,.18]}/><meshStandardMaterial color="#6b462d"/></mesh><mesh position={[-.55,4,0]}><boxGeometry args={[1.1,2.2,.12]}/><meshStandardMaterial color="#d7bf8b"/></mesh></group>)}</group>
  </group>
}
