import { useGame } from '../../context/GameContext'
import { Modal } from './Modal'
export function SettingsPanel({ onClose }) { const {save,updateSettings}=useGame();return <Modal title="Settings" onClose={onClose}>
  <label className="setting-row">Sound <button className="switch" aria-pressed={save.settings.soundEnabled} onClick={()=>updateSettings({soundEnabled:!save.settings.soundEnabled})}>{save.settings.soundEnabled?'On':'Off'}</button></label>
  <label className="setting-row">Graphics <select value={save.settings.quality} onChange={e=>updateSettings({quality:e.target.value})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
  <label className="setting-row">Reduced motion <button className="switch" aria-pressed={save.settings.reducedMotion} onClick={()=>updateSettings({reducedMotion:!save.settings.reducedMotion})}>{save.settings.reducedMotion?'On':'Off'}</button></label>
  </Modal> }
