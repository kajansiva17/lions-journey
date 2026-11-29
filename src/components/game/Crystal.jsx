import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export function Crystal({ position, index }) {
  const ref=useRef(); useFrame(({clock})=>{if(ref.current){ref.current.rotation.y+=.025;ref.current.position.y=position[1]+Math.sin(clock.elapsedTime*2+index)*.25}})
  return <group ref={ref} position={position}><mesh castShadow><octahedronGeometry args={[.48,0]}/><meshStandardMaterial color="#70f4ff" emissive="#2dd9ff" emissiveIntensity={1.7} roughness={.25}/></mesh><pointLight color="#65eaff" intensity={1.2} distance={4}/></group>
}
