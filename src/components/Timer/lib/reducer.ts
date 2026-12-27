import { PREFIXED_STEP } from './constants'
import { getStepMs } from './time'
import type { FlatStep, Workout } from './types'

export type TimerStatus = 'idle' | 'running' | 'paused' | 'done'

export interface TimerState {
  steps: FlatStep[]
  hasPrefixedStep: boolean
  activeIndex: number
  status: TimerStatus
}

export type TimerAction =
  | { type: 'start' }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'completeStep' }

export function createInitialState(workout: Workout): TimerState {
  const { minutes, seconds } = workout.prefixedStep ?? PREFIXED_STEP
  const prefixedStep: FlatStep = { minutes, seconds, label: PREFIXED_STEP.label }
  const hasPrefixedStep = getStepMs(prefixedStep) > 0

  const workoutSteps = workout.blocks.flatMap(block =>
    block.steps.map(step => ({ ...step, equipment: block.equipment }))
  )

  return {
    steps: hasPrefixedStep ? [prefixedStep, ...workoutSteps] : workoutSteps,
    hasPrefixedStep,
    activeIndex: 0,
    status: 'idle',
  }
}

export function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case 'start':
      return state.status === 'idle' ? { ...state, status: 'running' } : state
    case 'pause':
      return state.status === 'running' ? { ...state, status: 'paused' } : state
    case 'resume':
      return state.status === 'paused' ? { ...state, status: 'running' } : state
    case 'completeStep':
      if (state.status !== 'running') return state
      if (state.activeIndex >= state.steps.length - 1) return { ...state, status: 'done' }
      return { ...state, activeIndex: state.activeIndex + 1 }
  }
}

export function selectStepInfo({ steps, hasPrefixedStep, activeIndex }: TimerState) {
  return {
    activeStep: steps[activeIndex],
    nextStep: steps[activeIndex + 1],
    /** 1-based round of the active step, 0 while "Getting Ready" */
    currentRound: activeIndex + (hasPrefixedStep ? 0 : 1),
    /** Workout steps, not counting "Getting Ready" */
    totalRounds: steps.length - (hasPrefixedStep ? 1 : 0),
    /** Total duration of the steps after the active one */
    upcomingStepsMs: steps
      .slice(activeIndex + 1)
      .reduce((acc, step) => acc + getStepMs(step), 0),
  }
}

export type StepInfo = ReturnType<typeof selectStepInfo>
