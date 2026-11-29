export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60), secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
