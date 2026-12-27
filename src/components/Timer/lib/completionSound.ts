const sound = new Audio('/completion.mp3')

/**
 * Mobile browsers (iOS Safari especially) block `play()` unless it runs inside a user
 * gesture, but once an element has played from one, later plays are allowed.
 * Call this synchronously from a click handler (START) so the sound can then play at
 * the end of each step
 */
export function unlockCompletionSound() {
  sound.muted = true
  sound
    .play()
    .then(() => {
      // Don't interrupt a real playback that started while unlocking
      if (!sound.muted) return
      sound.pause()
      sound.currentTime = 0
    })
    .catch(() => {})
    .finally(() => {
      sound.muted = false
    })
}

export function playCompletionSound() {
  sound.muted = false
  sound.currentTime = 0
  sound.play().catch((err: unknown) => {
    console.warn('Could not play completion sound', err)
  })
}
