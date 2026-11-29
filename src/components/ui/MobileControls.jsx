import { useRef } from 'react'
import { useGame } from '../../context/GameContext'
export function MobileControls(){const g=useGame(),base=useRef(),drag=useRef(false)
  const move=e=>{if(!drag.current)return;const r=base.current.getBoundingClientRect(),t=e.touches?.[0]||e,x=(t.clientX-r.left-r.width/2)/(r.width/2),y=(t.clientY-r.top-r.height/2)/(r.height/2),len=Math.max(1,Math.hypot(x,y));g.mobileInputRef.current.x=x/len;g.mobileInputRef.current.y=y/len}
  const stop=()=>{drag.current=false;g.mobileInputRef.current.x=0;g.mobileInputRef.current.y=0}
  return <div className="mobile-controls"><div ref={base} className="joystick" onPointerDown={e=>{drag.current=true;e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}><span/></div><div className="mobile-actions"><button onPointerDown={()=>g.mobileInputRef.current.jump=true}>Jump</button><button onPointerDown={()=>g.mobileInputRef.current.roar=true}>Roar</button><button onPointerDown={()=>g.mobileInputRef.current.interact=true}>Use</button><button onClick={()=>g.setPaused(true)}>Ⅱ</button></div></div>}
