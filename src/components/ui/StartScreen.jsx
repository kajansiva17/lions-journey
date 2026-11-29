import { useState } from 'react'
import { useGame } from '../../context/GameContext'
import { ControlsHelp } from './ControlsHelp'
import { SettingsPanel } from './SettingsPanel'

export function StartScreen() {
  const game=useGame(),[name,setName]=useState(game.save.playerName||''),[error,setError]=useState(''),[modal,setModal]=useState(null)
  const begin=(fresh)=>{if(!name.trim()){setError('Enter a guardian name to begin.');return}if(fresh&&game.hasSave&&!window.confirm('Start a new adventure and replace saved progress?'))return;game.start(name,true)}
  return <main className="start-screen"><div className="sun-disc"/><section className="hero panel"><div className="lion-mark" aria-hidden="true">♌</div><p className="eyebrow">A peaceful guardian tale</p><h1>Lion's Journey</h1><p className="subtitle">A 3D Village Exploration Adventure</p><label htmlFor="player-name">Guardian name</label><input id="player-name" maxLength={24} value={name} onChange={e=>{setName(e.target.value);setError('')}} placeholder="e.g. Aria" autoComplete="nickname"/>{error&&<p className="form-error">{error}</p>}
    <div className="menu-actions">{!game.hasSave&&<button className="primary" onClick={()=>begin(true)}>Start Adventure</button>}{game.hasSave&&<><button className="primary" onClick={()=>game.start(game.save.playerName||name,false)}>Continue Adventure</button><button onClick={()=>begin(true)}>New Game</button></>}<button onClick={()=>setModal('help')}>How to Play</button><button onClick={()=>setModal('settings')}>Settings</button></div>
    {game.hasSave&&<p className="save-note">Saved guardian: {game.save.playerName || 'Unnamed'} · Mission {Math.min(game.save.currentMission,3)}</p>}
  </section><p className="portrait-note">For the best mobile view, rotate to landscape.</p>{modal==='help'&&<ControlsHelp onClose={()=>setModal(null)}/>} {modal==='settings'&&<SettingsPanel onClose={()=>setModal(null)}/>}</main>
}
