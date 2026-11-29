import { useState } from 'react'
import { useGame } from '../../context/GameContext'
import { ControlsHelp } from './ControlsHelp'
import { SettingsPanel } from './SettingsPanel'
import { Modal } from './Modal'
export function PauseMenu(){const g=useGame(),[sub,setSub]=useState(null);if(sub==='help')return <ControlsHelp onClose={()=>setSub(null)}/>;if(sub==='settings')return <SettingsPanel onClose={()=>setSub(null)}/>;return <Modal title="Adventure Paused"><div className="stack"><button className="primary" onClick={()=>g.setPaused(false)}>Resume</button><button onClick={()=>setSub('help')}>How to Play</button><button onClick={()=>setSub('settings')}>Sound & Graphics</button><button onClick={()=>{g.resetCameraRef.current();g.setPaused(false)}}>Reset Camera</button><button onClick={()=>{if(window.confirm('Restart this adventure?'))g.restart()}}>Restart Adventure</button><button onClick={g.returnMenu}>Return to Main Menu</button></div></Modal>}
