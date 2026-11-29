import { useEffect, useRef } from 'react'

const blocked = new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight','KeyR','KeyE','Escape'])
export function useKeyboardControls({ onJump, onRoar, onPause, onInteract }) {
  const keys = useRef({})
  useEffect(() => {
    const down = (event) => {
      if (blocked.has(event.code)) event.preventDefault()
      if (!event.repeat) {
        if (event.code === 'Space') onJump?.()
        if (event.code === 'KeyR') onRoar?.()
        if (event.code === 'KeyE') onInteract?.()
        if (event.code === 'Escape') onPause?.()
      }
      keys.current[event.code] = true
    }
    const up = (event) => { keys.current[event.code] = false }
    window.addEventListener('keydown', down, { passive: false }); window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
  }, [onJump, onRoar, onPause, onInteract])
  return keys
}
