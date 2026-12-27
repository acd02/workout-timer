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
