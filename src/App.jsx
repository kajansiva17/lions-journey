import { GameProvider, useGame } from './context/GameContext'
import { GameCanvas } from './components/game/GameCanvas'
import { StartScreen } from './components/ui/StartScreen'
import { HUD } from './components/ui/HUD'
import { PauseMenu } from './components/ui/PauseMenu'
import { MobileControls } from './components/ui/MobileControls'
import { CompletionScreen } from './components/ui/CompletionScreen'
import { ErrorBoundary } from './components/ui/ErrorFallback'

function supportsWebGL(){try{const c=document.createElement('canvas');return Boolean(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch{return false}}
function Game(){const g=useGame();if(g.screen==='menu')return <StartScreen/>;if(g.screen==='complete')return <CompletionScreen/>;return <main className="game-shell"><GameCanvas/><HUD/><MobileControls/>{g.notification&&<div className={`notification ${g.notification.tone}`}>{g.notification.message}</div>}{g.paused&&<PauseMenu/>}</main>}
export default function App(){if(!supportsWebGL())return <main className="error-screen"><section className="panel"><h1>WebGL is unavailable</h1><p>Lion's Journey needs WebGL. Enable hardware acceleration or open it in a current Chrome, Edge, Firefox, or Safari browser.</p></section></main>;return <ErrorBoundary><GameProvider><Game/></GameProvider></ErrorBoundary>}
