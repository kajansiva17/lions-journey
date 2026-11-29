import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { collectCrystal, completeRoar, visitLandmark } from '../data/missions'
import { clearSave, defaultSave, loadSave, saveGame } from '../utils/saveGame'
import { useAudio } from '../hooks/useAudio'

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [screen, setScreen] = useState('menu')
  const [save, setSave] = useState(() => loadSave() || defaultSave())
  const [hasSave, setHasSave] = useState(() => Boolean(loadSave()))
  const [paused, setPaused] = useState(false)
  const [panel, setPanel] = useState(null)
  const [notification, setNotification] = useState(null)
  const [treeZone, setTreeZone] = useState(false)
  const resetCameraRef = useRef(() => {})
  const mobileInputRef = useRef({ x: 0, y: 0, jump: false, roar: false, interact: false, cameraX: 0, cameraY: 0 })
  const notifyTimer = useRef()
  const playSound = useAudio(save.settings.soundEnabled)

  const notify = useCallback((message, tone = 'gold') => {
    clearTimeout(notifyTimer.current); setNotification({ message, tone, id: Date.now() })
    notifyTimer.current = setTimeout(() => setNotification(null), 2600)
  }, [])

  const commit = useCallback((updater) => setSave((old) => {
    const next = typeof updater === 'function' ? updater(old) : updater
    saveGame(next); setHasSave(true); return next
  }), [])

  const start = useCallback((name, fresh = false) => {
    const next = fresh ? defaultSave(name.trim()) : { ...save, playerName: name.trim() || save.playerName }
    saveGame(next); setSave(next); setHasSave(true); setScreen('game'); setPaused(false); setPanel(null)
  }, [save])

  const restart = useCallback(() => {
    const next = defaultSave(save.playerName); saveGame(next); setSave(next); setScreen('game'); setPaused(false); setPanel(null)
  }, [save.playerName])

  const collect = useCallback((id) => commit((old) => {
    const next = collectCrystal(old, id)
    if (next !== old) { playSound('crystal'); notify(next.currentMission === 2 ? 'Mission complete · Village Explorer unlocked!' : `Crystal found · ${next.collectedCrystals.length}/10`) }
    return next
  }), [commit, notify, playSound])

  const visit = useCallback((id, name) => commit((old) => {
    const next = visitLandmark(old, id)
    if (next !== old) { playSound('landmark'); notify(next.currentMission === 3 ? "Mission complete · Guardian's Roar unlocked!" : `${name} discovered`) }
    return next
  }), [commit, notify, playSound])

  const roar = useCallback(() => {
    playSound('roar')
    commit((old) => {
      const counted = { ...old, statistics: { ...old.statistics, roars: old.statistics.roars + 1 } }
      const next = completeRoar(counted, treeZone)
      if (next.currentMission === 4 && old.currentMission === 3) { notify('Village Protected!', 'green'); setTimeout(() => setScreen('complete'), 1200) }
      else if (old.currentMission === 3 && !treeZone) notify('The ancient tree is too far away', 'red')
      return next
    })
  }, [commit, notify, treeZone, playSound])

  const updateStats = useCallback((delta) => commit((old) => ({ ...old, statistics: { ...old.statistics, ...delta(old.statistics) } })), [commit])
  const updateSettings = useCallback((values) => commit((old) => ({ ...old, settings: { ...old.settings, ...values } })), [commit])
  const returnMenu = useCallback(() => { setScreen('menu'); setPaused(false); setPanel(null) }, [])
  const erase = useCallback(() => { clearSave(); setSave(defaultSave()); setHasSave(false); setScreen('menu'); setPaused(false) }, [])
  useEffect(() => () => clearTimeout(notifyTimer.current), [])

  const value = useMemo(() => ({ screen, setScreen, save, hasSave, paused, setPaused, panel, setPanel, notification,
    treeZone, setTreeZone, resetCameraRef, mobileInputRef, notify, start, restart, collect, visit, roar, updateStats, updateSettings, returnMenu, erase }),
    [screen, save, hasSave, paused, panel, notification, treeZone, notify, start, restart, collect, visit, roar, updateStats, updateSettings, returnMenu, erase])
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export const useGame = () => useContext(GameContext)
