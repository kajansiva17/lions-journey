import { MISSIONS } from '../../data/missions'
import { useGame } from '../../context/GameContext'
export function HUD(){const g=useGame(),m=MISSIONS[Math.min(g.save.currentMission,3)-1];return <>
  <header className="hud top"><div className="player-chip"><span className="dot"/> {g.save.playerName}</div><div className="hud-actions"><button onClick={()=>g.updateSettings({soundEnabled:!g.save.settings.soundEnabled})} aria-label="Toggle sound">{g.save.settings.soundEnabled?'♪':'⊘'}</button><button onClick={()=>g.setPaused(true)} aria-label="Pause">Ⅱ</button></div></header>
  <section className="mission-card"><span className="mission-label">MISSION {Math.min(g.save.currentMission,3)} OF 3</span><strong>{g.save.currentMission===4?'Free Exploration':m.title}</strong><p>{g.save.currentMission===4?'The village is safe. Explore at your leisure.':m.objective}</p><div className="progress-row"><span>◆ {g.save.collectedCrystals.length}/10</span><span>⌖ {g.save.visitedLandmarks.length}/3</span></div></section>
  {g.treeZone&&g.save.currentMission===3&&<div className="interaction-prompt">The ancient tree is listening · Press <kbd>R</kbd> to roar</div>}
  <div className="desktop-hint">WASD move · Shift run · Space jump · R roar · drag camera</div>
  </>}
