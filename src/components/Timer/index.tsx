import { useWakeLock } from '@hooks/useWakeLock'
import { useMemo, useReducer } from 'react'

import { MainTimer } from './MainTimer'
import { RemainingTimer } from './RemainingTimer'
import { StepInfo } from './StepInfo'
import { createInitialState, selectStepInfo, timerReducer } from './lib/reducer'
import type { Workout } from './lib/types'
import { useStepTimer } from './lib/useStepTimer'

interface Props {
  workout: Workout
}

/**
 * The state is built once from `workout`. Remount with a `key` to switch to another
 * workout.
 */
export function Timer({ workout }: Props) {
  const [state, dispatch] = useReducer(timerReducer, workout, createInitialState)
  // The timer re-renders on every tick, but the state only changes on step changes
  const stepInfo = useMemo(() => selectStepInfo(state), [state])
  const { api, controls, currentMs, remainingMs, progress } = useStepTimer(
    state,
    stepInfo,
    dispatch
  )

  const isDone = state.status === 'done'
  useWakeLock(!isDone)

  if (isDone)
    return <div className="mt-20 h-1/4 animate-bounce text-center text-8xl">🎉</div>

  return (
    <>
      <MainTimer
        api={api}
        controls={controls}
        status={state.status}
        currentMs={currentMs}
        progress={progress}
        stepIndex={state.activeIndex}
      />
      <StepInfo {...stepInfo} />
      <RemainingTimer remainingMs={remainingMs} />
    </>
  )
}
