import { SAVE_KEY } from './constants'

export const defaultSave = (playerName = '') => ({
  version: 1, playerName, currentMission: 1, collectedCrystals: [], visitedLandmarks: [], completedMissions: [],
  statistics: { distanceWalked: 0, playTime: 0, jumps: 0, roars: 0 },
  settings: { soundEnabled: true, quality: 'medium', reducedMotion: false }
})

const uniqueStrings = (value) => Array.isArray(value) ? [...new Set(value.filter((x) => typeof x === 'string'))] : []
export function validateSave(value) {
  const base = defaultSave()
  if (!value || typeof value !== 'object' || value.version !== 1) return base
  const stats = value.statistics || {}, settings = value.settings || {}
  return {
    ...base, playerName: typeof value.playerName === 'string' ? value.playerName.slice(0, 24) : '',
    currentMission: [1, 2, 3, 4].includes(value.currentMission) ? value.currentMission : 1,
    collectedCrystals: uniqueStrings(value.collectedCrystals), visitedLandmarks: uniqueStrings(value.visitedLandmarks),
    completedMissions: Array.isArray(value.completedMissions) ? [...new Set(value.completedMissions.filter((x) => [1,2,3].includes(x)))] : [],
    statistics: {
      distanceWalked: Number.isFinite(stats.distanceWalked) ? Math.max(0, stats.distanceWalked) : 0,
      playTime: Number.isFinite(stats.playTime) ? Math.max(0, stats.playTime) : 0,
      jumps: Number.isFinite(stats.jumps) ? Math.max(0, Math.floor(stats.jumps)) : 0,
      roars: Number.isFinite(stats.roars) ? Math.max(0, Math.floor(stats.roars)) : 0
    },
    settings: {
      soundEnabled: typeof settings.soundEnabled === 'boolean' ? settings.soundEnabled : true,
      quality: ['low','medium','high'].includes(settings.quality) ? settings.quality : 'medium',
      reducedMotion: Boolean(settings.reducedMotion)
    }
  }
}
export function loadSave(storage = globalThis.localStorage) {
  try { const raw = storage?.getItem(SAVE_KEY); return raw ? validateSave(JSON.parse(raw)) : null } catch { return null }
}
export function saveGame(data, storage = globalThis.localStorage) {
  try { storage?.setItem(SAVE_KEY, JSON.stringify(validateSave(data))); return true } catch { return false }
}
export function clearSave(storage = globalThis.localStorage) { try { storage?.removeItem(SAVE_KEY); return true } catch { return false } }
