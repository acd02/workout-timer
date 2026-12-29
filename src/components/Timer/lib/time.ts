import type { Block, Step } from './types'

/**
 * Duration of a step in milliseconds, the unit zag's timer works in. Seconds may go
 * past 59.
 *
 * @example
 * getStepMs({ minutes: 1, seconds: 30 }) // 90_000
 * getStepMs({ minutes: 0, seconds: 90 }) // 90_000
 */
export function getStepMs({ minutes, seconds }: Pick<Step, 'minutes' | 'seconds'>) {
  return (minutes * 60 + seconds) * 1000
}

/**
 * Splits a duration in milliseconds into whole minutes and seconds, rounding up like a
 * countdown display. Minutes don't wrap at 60.
 *
 * @example
 * msToMinAndSec(2_900) // { minutes: 0, seconds: 3 }
 */
export function msToMinAndSec(ms: number) {
  const totalSeconds = Math.ceil(Math.max(0, ms) / 1000)
  return { minutes: Math.floor(totalSeconds / 60), seconds: totalSeconds % 60 }
}

// Created once: as building an Intl formatter is costly
const twoDigitsFormat = new Intl.NumberFormat(undefined, {
  minimumIntegerDigits: 2,
  useGrouping: false,
})

/**
 * Formats a number with at least two digits, for clock-style minutes and seconds.
 * Larger numbers are kept whole, without a thousands separator. Digits follow the
 * browser's locale.
 *
 * @example
 * formatTwoDigits(3) // "03"
 * formatTwoDigits(42) // "42"
 */
export const formatTwoDigits = (value: number) => twoDigitsFormat.format(value)

/**
 * Total duration of a workout in seconds: every step of every block, plus the prefixed
 * step ("Getting Ready"), passed separately since it's not part of the blocks.
 *
 * @example
 * const blocks = [{ equipment: 'Kettlebell', steps: [
 *   { minutes: 0, seconds: 30, label: 'Cleans' },
 *   { minutes: 1, seconds: 30, label: 'Rest' },
 * ] }]
 * getTotalDurationSeconds(blocks, 10) // 130
 */
export function getTotalDurationSeconds(
  exercises: Block[],
  prefixedStepDurationSeconds: number
): number {
  const totalSeconds = exercises.reduce((acc, block) => {
    const blockSeconds = block.steps.reduce(
      (stepAcc, step) => stepAcc + step.minutes * 60 + step.seconds,
      0
    )
    return acc + blockSeconds
  }, 0)

  return totalSeconds + prefixedStepDurationSeconds
}

/**
 * Formats a step's duration in parentheses, for the "next" step label. Seconds are
 * padded to two digits, and minutes are left out under a minute. Seconds aren't
 * normalized: pass them below 60.
 *
 * @example
 * formatNextDuration({ minutes: 0, seconds: 5 }) // "(05s)"
 * formatNextDuration({ minutes: 1, seconds: 30 }) // "(1:30s)"
 */
export function formatNextDuration({
  minutes,
  seconds,
}: {
  minutes: number
  seconds: number
}) {
  const formattedSeconds = formatTwoDigits(seconds)
  return minutes < 1 ? `(${formattedSeconds}s)` : `(${minutes}:${formattedSeconds}s)`
}
