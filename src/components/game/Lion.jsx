import { forwardRef, useImperativeHandle, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export const Lion = forwardRef(function Lion({ stateRef }, forwardedRef) {
  const root = useRef(), body = useRef(), head = useRef(), jaw = useRef(), tail = useRef(), legs = useRef([])
  useImperativeHandle(forwardedRef, () => root.current)
  useFrame(({ clock }) => {
    const state = stateRef.current, t = clock.elapsedTime
    if (!root.current) return
    const moving = state.moving, speed = state.running ? 11 : 7
    const stride = moving && !state.airborne ? Math.sin(t * speed) * .65 : 0
    legs.current.forEach((leg,i) => { if (leg) leg.rotation.x = stride * (i%2 ? -1 : 1) })
    body.current.position.y = moving && !state.airborne ? Math.abs(Math.sin(t*speed))* .08 : Math.sin(t*1.8)*.025
    tail.current.rotation.z = Math.sin(t * (moving ? 4 : 2)) * .25
    head.current.rotation.x = state.roaring ? -.22 + Math.sin(t*15)*.025 : 0
    jaw.current.rotation.x = state.roaring ? .55 : .08
  })
  return <group ref={root}>
    <group ref={body}>
      <mesh castShadow position={[0,1.25,0]} scale={[1.05,.8,1.7]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color="#d89b42"/></mesh>
      <group ref={head} position={[0,1.75,-1.45]}>
        <mesh castShadow><dodecahedronGeometry args={[1.05,1]}/><meshStandardMaterial color="#78442d"/></mesh>
        <mesh castShadow position={[0,-.05,-.38]} scale={[.72,.7,.65]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color="#daa04c"/></mesh>
        {[-.55,.55].map(x=><mesh key={`ear${x}`} position={[x,.65,0]} rotation-z={x*.5}><coneGeometry args={[.28,.55,5]}/><meshStandardMaterial color="#cb8a3e"/></mesh>)}
        {[-.3,.3].map(x=><group key={`eye${x}`}><mesh position={[x,.18,-.92]}><sphereGeometry args={[.1,8,6]}/><meshStandardMaterial color="#17100b"/></mesh><mesh position={[x+.03,.21,-1]}><sphereGeometry args={[.025,6,4]}/><meshBasicMaterial color="white"/></mesh></group>)}
        <mesh position={[0,-.04,-1.07]} rotation-x={-.2}><sphereGeometry args={[.16,7,5]}/><meshStandardMaterial color="#2b1714"/></mesh>
        <group ref={jaw} position={[0,-.3,-.93]}><mesh scale={[.38,.18,.3]}><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color="#f0c47e"/></mesh><mesh position={[0,-.08,-.25]}><boxGeometry args={[.34,.035,.15]}/><meshStandardMaterial color="#52222a"/></mesh></group>
      </group>
      {[[.62,.65,-.85],[-.62,.65,-.85],[.62,.65,.95],[-.62,.65,.95]].map((p,i)=><group key={i} position={p} ref={el=>legs.current[i]=el}>
        <mesh castShadow position-y={-.45}><cylinderGeometry args={[.22,.28,.95,7]}/><meshStandardMaterial color="#d89b42"/></mesh>
        <mesh castShadow position={[0,-.92,-.12]} scale={[.38,.2,.48]}><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color="#e4ad59"/></mesh>
      </group>)}
      <group ref={tail} position={[0,1.5,1.55]} rotation-x={.7}><mesh position-y={.85}><cylinderGeometry args={[.1,.14,1.8,7]}/><meshStandardMaterial color="#c98436"/></mesh><mesh position={[0,1.75,0]}><sphereGeometry args={[.25,7,5]}/><meshStandardMaterial color="#74402b"/></mesh></group>
    </group>
  </group>
})
