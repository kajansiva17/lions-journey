import { describe, expect, it } from 'vitest'
import { collectCrystal, completeRoar, deriveMission, visitLandmark } from '../src/data/missions'
import { defaultSave } from '../src/utils/saveGame'

describe('missions',()=>{
  it('collects crystals and prevents duplicates',()=>{const a=collectCrystal(defaultSave(),'one'),b=collectCrystal(a,'one');expect(a.collectedCrystals).toEqual(['one']);expect(b).toBe(a)})
  it('unlocks mission two at ten crystals',()=>{let s=defaultSave();for(let i=0;i<10;i++)s=collectCrystal(s,`c${i}`);expect(s.currentMission).toBe(2);expect(s.completedMissions).toContain(1)})
  it('only records landmarks after mission one',()=>expect(visitLandmark(defaultSave(),'well').visitedLandmarks).toHaveLength(0))
  it('records unique landmarks and advances',()=>{let s={...defaultSave(),currentMission:2,completedMissions:[1]};s=visitLandmark(s,'well');s=visitLandmark(s,'well');s=visitLandmark(s,'mill');s=visitLandmark(s,'bridge');expect(s.visitedLandmarks).toHaveLength(3);expect(s.currentMission).toBe(3)})
  it('requires both mission three and tree zone for final completion',()=>{const ready={...defaultSave(),currentMission:3};expect(completeRoar(ready,false).currentMission).toBe(3);expect(completeRoar({...ready,currentMission:2},true).currentMission).toBe(2);expect(completeRoar(ready,true).currentMission).toBe(4)})
  it('derives progress from objectives',()=>expect(deriveMission({...defaultSave(),collectedCrystals:Array(10).fill('x'),visitedLandmarks:['a','b','c'],completedMissions:[1,2,3]})).toBe(4))
})
