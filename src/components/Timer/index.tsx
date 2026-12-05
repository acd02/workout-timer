import { useEffect } from 'react'
import { useSnapshot } from 'valtio'

import { MainTimer } from './MainTimer'
import { RemainingTimer } from './RemainingTimer'
import { StepInfo } from './StepInfo'
import { PREFIXED_STEP, SUFFIXED_STEP } from './constants'
import { actions, state } from './store'
import { Workout } from './types'

interface Props {
  workout: Workout
}

export function Timer({ workout }: Props) {
  const { blocks, prefixedStep: customPrefixedStep } = workout
  const snap = useSnapshot(state)

  if (!snap.isStoreInitialized) {
    const flatSteps = blocks.flatMap(block =>
      block.steps.map(step => ({ ...step, equipment: block.equipment }))
    )

    const prefixedStep = {
      seconds: customPrefixedStep?.seconds || PREFIXED_STEP.seconds,
      minutes: customPrefixedStep?.minutes || PREFIXED_STEP.minutes,
      label: PREFIXED_STEP.label,
      equipment: PREFIXED_STEP.equipment,
    }

    const allSteps = [prefixedStep, ...flatSteps, SUFFIXED_STEP]
    actions.initializeStore({
      allSteps,
      blocks,
      prefixedStepDuration: {
        minutes: prefixedStep.minutes,
        seconds: prefixedStep.seconds,
      },
    })
  }

  useEffect(function toggleWakeLock() {
    let wakeLock: WakeLockSentinel | null = null

    const startWakeLock = async () => {
      try {
        wakeLock = await navigator.wakeLock.request('screen')
      } catch (_err) {
        const err = _err as Error
        console.error(`${err.name}, ${err.message}`)
      }
    }

    startWakeLock()

    return () => {
      wakeLock?.release()
    }
  }, [])

  return (
    <>
      <MainTimer />
      <StepInfo />
      <RemainingTimer />
    </>
  )
}
