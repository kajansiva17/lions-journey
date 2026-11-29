import { useCallback, useRef } from 'react'

export function useAudio(enabled) {
  const context = useRef(null)
  return useCallback((kind = 'click') => {
    if (!enabled) return
    try {
      context.current ||= new (window.AudioContext || window.webkitAudioContext)()
      const ctx = context.current, osc = ctx.createOscillator(), gain = ctx.createGain()
      const frequencies = { crystal: 760, roar: 95, jump: 330, landmark: 520, click: 260 }
      osc.type = kind === 'roar' ? 'sawtooth' : 'sine'; osc.frequency.value = frequencies[kind] || 260
      gain.gain.setValueAtTime(kind === 'roar' ? .1 : .045, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + (kind === 'roar' ? .65 : .18))
      osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + (kind === 'roar' ? .65 : .18))
    } catch { /* audio is optional */ }
  }, [enabled])
}
