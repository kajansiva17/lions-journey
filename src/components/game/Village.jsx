import { House } from '../environment/House'
import { Tree } from '../environment/Tree'
import { Well } from '../environment/Well'
import { Windmill } from '../environment/Windmill'
import { Bridge } from '../environment/Bridge'
import { Decorations } from '../environment/Decorations'

export function Village({ quality }) {
  const trees=[[-28,0,-27],[24,0,30],[-37,0,12],[37,0,8],[-30,0,26],[35,0,-33],[-18,0,35],[19,0,-35]]
  return <>
    <House position={[-16,0,4]} color="#e6b36f" rotation={.45}/><House position={[14,0,7]} color="#e5c889" rotation={-.4}/>
    <House position={[-12,0,18]} color="#d99d76" rotation={2.7}/><House position={[12,0,22]} color="#e9c47d" rotation={-2.8}/>
    <Well/><Windmill/><Bridge/>
    {trees.map((p,i)=><Tree key={i} position={p}/>)}<Tree position={[2,0,-38]} ancient scale={1.15}/>
    <group position={[22,.25,-3]}>{Array.from({length:8},(_,i)=><mesh key={i} position={[(i%4)*2.2,0,Math.floor(i/4)*3]}><boxGeometry args={[1.3,.5,2.3]}/><meshStandardMaterial color={i%2?'#6ea947':'#8bb849'}/></mesh>)}</group>
    {Array.from({length:12},(_,i)=><mesh key={`f${i}`} position={[18+(i%6)*2,.65,-9+Math.floor(i/6)*10]}><boxGeometry args={[.18,1.3,5]}/><meshStandardMaterial color="#805433"/></mesh>)}
    {Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;return <mesh key={`h${i}`} position={[Math.cos(a)*49,-1.5,Math.sin(a)*49]}><coneGeometry args={[8,8,5]}/><meshStandardMaterial color="#658458"/></mesh>})}
    <Decorations quality={quality}/>
  </>
}
