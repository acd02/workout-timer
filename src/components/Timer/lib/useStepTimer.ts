import { normalizeProps, useMachine } from '@zag-js/react'
import * as timer from '@zag-js/timer'
import {
  type ActionDispatch,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
} from 'react'

import { playCompletionSound, unlockCompletionSound } from './completionSound'
import type { StepInfo, TimerAction, TimerState } from './reducer'
import { getStepMs } from './time'

// Short ticks keep the progress bar smooth without animating it, and pausing loses at
// most one tick (zag drops the part of a tick already elapsed)
const TICK_MS = 100

export function useStepTimer(
  state: TimerState,
  { activeStep, upcomingStepsMs }: StepInfo,
  dispatch: ActionDispatch<[TimerAction]>
) {
  const stepMs = activeStep ? getStepMs(activeStep) : 0

  const service = useMachine(timer.machine, {
    id: useId(),
    countdown: true,
    autoStart: false,
    interval: TICK_MS,
    startMs: stepMs,
  })

  const api = timer.connect(service, normalizeProps)
  // Raw count behind `api.time`, which only exposes it split into days/hours/…
  const currentMs = service.context.get('currentMs')

  // zag's `onComplete` only fires on the tick *after* reaching 0 (and `onTick` never
  // reports 0), which would make every step last one extra second. Finish the step as
  // soon as the countdown renders 0 instead.
  const finishStepIfElapsed = useEffectEvent(() => {
    if (state.status !== 'running' || !api.running || currentMs > 0) return
    playCompletionSound()
    dispatch({ type: 'completeStep' })
  })

  useEffect(() => {
    finishStepIfElapsed()
  }, [currentMs])

  // zag restarts on its own when `startMs` changes, but not when two consecutive
  // steps share the same duration, so restart explicitly on every step change.
  // we use useLayoutEffect, so the new step is never painted
  // with the previous step's 00:00.
  const restartStep = useEffectEvent(() => {
    if (state.status === 'running') api.restart()
  })

  useLayoutEffect(() => {
    restartStep()
  }, [state.activeIndex])

  // The countdown is still running at 0 after the last step: stop it
  const stopTimer = useEffectEvent(() => api.pause())

  useEffect(() => {
    if (state.status === 'done') stopTimer()
  }, [state.status])

  const controls = {
    start: () => {
      unlockCompletionSound()
      api.start()
      dispatch({ type: 'start' })
    },
    pause: () => {
      api.pause()
      dispatch({ type: 'pause' })
    },
    resume: () => {
      api.resume()
      dispatch({ type: 'resume' })
    },
  }

  const remainingMs = upcomingStepsMs + currentMs

  const progress = stepMs > 0 ? (stepMs - currentMs) / stepMs : 1

  return { api, controls, currentMs, remainingMs, progress }
}
