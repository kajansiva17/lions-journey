import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export function Tree({ position, scale = 1, ancient = false }) {
  const crown = useRef()
  useFrame(({ clock }) => { if (crown.current) crown.current.rotation.z = Math.sin(clock.elapsedTime * .7 + position[0]) * .025 })
  return <group position={position} scale={scale}>
    <mesh castShadow position-y={ancient ? 2.8 : 1.6}><cylinderGeometry args={[ancient ? .9 : .45, ancient ? 1.35 : .65, ancient ? 5.8 : 3.3, 7]}/><meshStandardMaterial color={ancient ? '#6b4325' : '#765033'}/></mesh>
    <group ref={crown} position-y={ancient ? 6 : 3.8}>
      <mesh castShadow><dodecahedronGeometry args={[ancient ? 3.8 : 2.1,0]}/><meshStandardMaterial color={ancient ? '#3d8b51' : '#4f9c55'} emissive={ancient ? '#77d071' : '#000'} emissiveIntensity={ancient ? .08 : 0}/></mesh>
      {ancient && <><mesh position={[-2.7,-.2,0]}><dodecahedronGeometry args={[2.2,0]}/><meshStandardMaterial color="#4c9c56"/></mesh><mesh position={[2.7,-.1,.2]}><dodecahedronGeometry args={[2.1,0]}/><meshStandardMaterial color="#4c9c56"/></mesh></>}
    </group>
  </group>
}
