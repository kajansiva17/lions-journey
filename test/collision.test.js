import { describe, expect, it } from 'vitest'
import { canMoveTo, circleCollision, insideWorld } from '../src/utils/collision'

describe('collision', () => {
  it('detects overlapping circles', () => expect(circleCollision(0,0,1,{x:1.5,z:0,radius:1})).toBe(true))
  it('allows separated circles', () => expect(circleCollision(0,0,1,{x:3,z:0,radius:1})).toBe(false))
  it('enforces world boundary with margin', () => { expect(insideWorld(0,0,1)).toBe(true); expect(insideWorld(47,0,1)).toBe(false) })
  it('rejects obstacle and accepts clear movement', () => { const obs=[{x:2,z:2,radius:2}];expect(canMoveTo(2,2,.8,obs)).toBe(false);expect(canMoveTo(-10,-10,.8,obs)).toBe(true) })
})
