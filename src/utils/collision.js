import { WORLD_RADIUS } from './constants'

export const distance2D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const insideWorld = (x, z, margin = 0) => Math.hypot(x, z) <= WORLD_RADIUS - margin
export const circleCollision = (x, z, radius, obstacle) => Math.hypot(x - obstacle.x, z - obstacle.z) < radius + obstacle.radius
export function canMoveTo(x, z, radius, obstacles) {
  return insideWorld(x, z, radius) && !obstacles.some((o) => circleCollision(x, z, radius, o))
}
