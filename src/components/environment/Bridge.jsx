export function Bridge() { return <group position={[-4,.25,-16]}>
  <mesh receiveShadow><boxGeometry args={[10,.45,4.5]}/><meshStandardMaterial color="#8b5b35"/></mesh>
  {[-1.8,1.8].flatMap(z => [-4,-2,0,2,4].map(x=><mesh key={`${x}-${z}`} position={[x,1,z]}><boxGeometry args={[.2,1.6,.2]}/><meshStandardMaterial color="#5c3a25"/></mesh>))}
  {[-1.8,1.8].map(z=><mesh key={z} position={[0,1.65,z]}><boxGeometry args={[10,.18,.18]}/><meshStandardMaterial color="#5c3a25"/></mesh>)}
  </group> }
