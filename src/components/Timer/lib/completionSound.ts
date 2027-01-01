/**
 * Plays through the Web Audio API rather than an `<audio>` element: iOS Safari only
 * lets an element play outside a user gesture in unreliable ways (a muted "unlock" play
 * doesn't count, since muted media never needs a gesture), whereas an `AudioContext`
 * resumed once from a gesture can then play buffers at any time, e.g. from a timer.
 * The context starts suspended until `unlockCompletionSound` resumes it
 */
const context = new AudioContext()

/**
 * Web Audio alone follows the iPhone's silent switch. The `playback` session type
 * (Safari 16.4+) plays regardless, like a media app, but pauses other audio (music)
 */
const { audioSession } = window.navigator as { audioSession?: { type: string } }
if (audioSession) audioSession.type = 'playback'

const buffer = fetch('/completion.mp3')
  .then(res => res.arrayBuffer())
  .then(data => context.decodeAudioData(data))
  .catch((err: unknown) => {
    console.warn('Could not load completion sound', err)
    return undefined
  })

/**
 * Call synchronously from a click handler (START, RESUME) so iOS allows the sound to
 * play at the end of each step. Calling it again is harmless and re-wakes a context iOS
 * suspended or interrupted in the meantime (screen lock, phone call, backgrounding...)
 */
export function unlockCompletionSound() {
  // Older iOS versions only unlock once a source has actually started in the gesture
  const silent = context.createBufferSource()
  silent.buffer = context.createBuffer(1, 1, context.sampleRate)
  silent.connect(context.destination)
  silent.start()

  if (context.state !== 'running') context.resume().catch(() => {})
}

export async function playCompletionSound() {
  // Recovers from an iOS "interrupted" state. Not awaited: outside a gesture iOS can
  // leave the promise pending forever, and a started source plays once it's running
  if (context.state !== 'running') context.resume().catch(() => {})

  const audio = await buffer
  if (!audio) return

  const source = context.createBufferSource()
  source.buffer = audio
  source.connect(context.destination)
  source.start()
}
