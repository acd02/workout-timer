import type { WorkoutApi } from './lib/machine'
import { formatNextDuration } from './lib/time'

type Props = Pick<WorkoutApi, 'activeStep' | 'nextStep' | 'currentRound' | 'totalRounds'>

export function StepInfo({ activeStep, nextStep, currentRound, totalRounds }: Props) {
  if (!activeStep) return null

  return (
    <div className="mt-4 grid gap-y-8 text-center">
      <p className="animate-pulse text-3xl text-green-500 md:text-8xl">
        {activeStep.label}
      </p>
      {activeStep.equipment && (
        <p className="text-5xl text-green-400">{activeStep.equipment}</p>
      )}
      <p className="text-3xl md:text-8xl">
        next: {nextStep?.label ?? 'Done'}{' '}
        {nextStep && (
          <span className="text-2xl md:text-6xl">
            {formatNextDuration({
              minutes: nextStep.minutes,
              seconds: nextStep.seconds,
            })}
          </span>
        )}
      </p>
      <p className="text-4xl">
        Round {currentRound} of {totalRounds}
      </p>
    </div>
  )
}
