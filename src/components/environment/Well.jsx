export function Well() { return <group position={[0,0,2]}>
  <mesh receiveShadow position-y={.7}><cylinderGeometry args={[1.9,2.1,1.4,12]}/><meshStandardMaterial color="#8b8f83"/></mesh>
  <mesh position-y={1.15}><cylinderGeometry args={[1.35,1.35,.2,20]}/><meshStandardMaterial color="#273c42"/></mesh>
  {[-1.65,1.65].map(x=><mesh key={x} position={[x,2.25,0]}><boxGeometry args={[.18,3.2,.18]}/><meshStandardMaterial color="#69462d"/></mesh>)}
  <mesh position-y={3.7} rotation-y={Math.PI/4}><coneGeometry args={[2.7,1.2,4]}/><meshStandardMaterial color="#b05d3e"/></mesh>
  <mesh position-y={2.3} rotation-z={Math.PI/2}><cylinderGeometry args={[.15,.15,3.4,8]}/><meshStandardMaterial color="#6c4228"/></mesh>
  </group> }
