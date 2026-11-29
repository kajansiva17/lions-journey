export const MISSIONS = [
  { id: 1, title: 'Guardian Crystals', objective: 'Collect 10 magical crystals' },
  { id: 2, title: 'Village Explorer', objective: 'Visit the well, windmill, and bridge' },
  { id: 3, title: "Guardian's Roar", objective: 'Roar beside the ancient guardian tree' }
]

export function deriveMission(save) {
  if (save.collectedCrystals.length < 10) return 1
  if (save.visitedLandmarks.length < 3) return 2
  if (!save.completedMissions.includes(3)) return 3
  return 4
}

export function collectCrystal(save, id) {
  if (save.currentMission !== 1 || save.collectedCrystals.includes(id)) return save
  const collectedCrystals = [...save.collectedCrystals, id]
  const done = collectedCrystals.length === 10
  return { ...save, collectedCrystals, currentMission: done ? 2 : 1,
    completedMissions: done ? [...new Set([...save.completedMissions, 1])] : save.completedMissions }
}

export function visitLandmark(save, id) {
  if (save.currentMission < 2 || save.visitedLandmarks.includes(id)) return save
  const visitedLandmarks = [...save.visitedLandmarks, id]
  const done = visitedLandmarks.length === 3
  return { ...save, visitedLandmarks, currentMission: done ? 3 : save.currentMission,
    completedMissions: done ? [...new Set([...save.completedMissions, 2])] : save.completedMissions }
}

export function completeRoar(save, insideTreeZone) {
  if (!insideTreeZone || save.currentMission !== 3) return save
  return { ...save, currentMission: 4, completedMissions: [...new Set([...save.completedMissions, 3])] }
}
