import { describe, expect, it } from 'vitest'
import { defaultSave, loadSave, saveGame, validateSave } from '../src/utils/saveGame'

const memoryStorage=(initial={})=>{const data={...initial};return{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v,removeItem:k=>delete data[k]}}
describe('save game',()=>{
  it('creates complete defaults',()=>{const s=defaultSave('Leo');expect(s.playerName).toBe('Leo');expect(s.currentMission).toBe(1);expect(s.statistics.jumps).toBe(0)})
  it('falls back for invalid versions',()=>expect(validateSave({version:99}).version).toBe(1))
  it('repairs missing and invalid fields',()=>{const s=validateSave({version:1,playerName:7,collectedCrystals:['a','a',4],statistics:{jumps:-2},settings:{quality:'ultra'}});expect(s.playerName).toBe('');expect(s.collectedCrystals).toEqual(['a']);expect(s.statistics.jumps).toBe(0);expect(s.settings.quality).toBe('medium')})
  it('handles corrupted JSON safely',()=>{const store=memoryStorage({'lions-journey-save-v1':'{bad'});expect(loadSave(store)).toBe(null)})
  it('round trips save data',()=>{const store=memoryStorage();expect(saveGame(defaultSave('Nala'),store)).toBe(true);expect(loadSave(store).playerName).toBe('Nala')})
})
