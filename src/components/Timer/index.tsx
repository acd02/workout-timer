import { useWakeLock } from '@hooks/useWakeLock'
import { normalizeProps, useMachine } from '@zag-js/react'
import * as timer from '@zag-js/timer'
import { useEffectEvent, useId, useLayoutEffect } from 'react'

import { MainTimer } from './MainTimer'
import { RemainingTimer } from './RemainingTimer'
import { StepInfo } from './StepInfo'
import { playCompletionSound } from './lib/completionSound'
import * as workoutMachine from './lib/machine'
import { getStepMs } from './lib/time'
import type { Workout } from './lib/types'

// Short ticks keep the progress bar smooth without animating it,
// and pausing loses at most one tick
const TICK_MS = 100

interface Props {
  workout: Workout
}

/**
 * The workout is read once. Remount with a `key` to switch to another workout.
 */
export function Timer({ workout }: Props) {
  const id = useId()

  const workoutService = useMachine(workoutMachine.machine, {
    id,
    workout,
    onStatusChange({ status }) {
      switch (status) {
        case 'running':
          if (timerApi.paused) return timerApi.resume()
          return timerApi.start()

        default:
          return timerApi.pause()
      }
    },
    onStepComplete: playCompletionSound,
  })
  const workoutApi = workoutMachine.connect(workoutService, normalizeProps)

  const stepMs = workoutApi.activeStep ? getStepMs(workoutApi.activeStep) : 0

  const timerService = useMachine(timer.machine, {
    id,
    countdown: true,
    autoStart: false,
    interval: TICK_MS,
    startMs: stepMs,
    onComplete: workoutApi.completeStep,
  })
  const timerApi = timer.connect(timerService, normalizeProps)
  // Raw count behind `timerApi.time`
  const currentMs = timerService.context.get('currentMs')

  // zag restarts on its own when `startMs` changes, but not when two consecutive steps
  // share the same duration, so restart explicitly on every step change. A layout
  // effect, so the new step is never painted with the previous step's last second.
  const restartStep = useEffectEvent(() => {
    if (workoutApi.status === 'running') timerApi.restart()
  })

  useLayoutEffect(() => {
    restartStep()
  }, [workoutApi.activeIndex])

  const isDone = workoutApi.status === 'done'
  useWakeLock(!isDone)

  if (isDone)
    return <div className="mt-20 h-1/4 animate-bounce text-center text-8xl">🎉</div>

  return (
    <>
      <MainTimer
        timerApi={timerApi}
        workoutApi={workoutApi}
        currentMs={currentMs}
        progress={stepMs > 0 ? (stepMs - currentMs) / stepMs : 1}
      />
      <StepInfo {...workoutApi} />
      <RemainingTimer remainingMs={workoutApi.upcomingStepsMs + currentMs} />
    </>
  )
}
