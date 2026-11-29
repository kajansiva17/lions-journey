export function House({ position, color = '#e5b873', rotation = 0 }) {
  return <group position={position} rotation-y={rotation}>
    <mesh castShadow receiveShadow position-y={1.5}><boxGeometry args={[5,3,5]}/><meshStandardMaterial color={color}/></mesh>
    <mesh castShadow position-y={3.55} rotation-y={Math.PI/4}><coneGeometry args={[4.4,2.3,4]}/><meshStandardMaterial color="#9b5035"/></mesh>
    <mesh position={[0,1.1,2.51]}><boxGeometry args={[1.15,2.2,.12]}/><meshStandardMaterial color="#593927"/></mesh>
    {[-1.45,1.45].map((x)=><mesh key={x} position={[x,1.8,2.58]}><boxGeometry args={[.8,.8,.1]}/><meshStandardMaterial color="#a9e7ef" emissive="#6ab8c7" emissiveIntensity={.15}/></mesh>)}
  </group>
}
