export function Terrain() { return <>
  <mesh receiveShadow rotation-x={-Math.PI/2}><circleGeometry args={[50,64]}/><meshStandardMaterial color="#74a85d"/></mesh>
  <mesh receiveShadow rotation-x={-Math.PI/2} position={[0,.015,6]}><planeGeometry args={[7,82]}/><meshStandardMaterial color="#b78d5c"/></mesh>
  <mesh receiveShadow rotation-x={-Math.PI/2} position={[0,.02,2]}><circleGeometry args={[11,32]}/><meshStandardMaterial color="#c29b67"/></mesh>
  <mesh receiveShadow rotation-x={-Math.PI/2} position={[4,.035,-19]}><planeGeometry args={[90,6]}/><meshStandardMaterial color="#67aeba" transparent opacity={.88}/></mesh>
  <mesh receiveShadow rotation-x={-Math.PI/2} position={[-29,.04,5]}><circleGeometry args={[7,32]}/><meshStandardMaterial color="#5ea4b6" transparent opacity={.9}/></mesh>
  </> }
