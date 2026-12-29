import { type Service, createMachine, memo } from '@zag-js/core'
import type { NormalizeProps, PropTypes } from '@zag-js/types'

import { PREFIXED_STEP } from './constants'
import { getStepMs } from './time'
import type { FlatStep, Workout } from './types'

/* -----------------------------------------------------------------------------
 * Schema
 * -------------------------------------------------------------------------- */

export type WorkoutStatus = 'idle' | 'running' | 'paused' | 'done'

export type WorkoutAction = 'start' | 'pause' | 'resume'

export interface WorkoutProps {
  id: string
  workout: Workout
  /** Fired on every status change, including back to `running` after a pause */
  onStatusChange?: (details: { status: WorkoutStatus }) => void
  /** Fired when a step's countdown is over, last step included */
  onStepComplete?: (details: { index: number }) => void
}

interface WorkoutSchema {
  state: WorkoutStatus
  props: WorkoutProps
  context: { activeIndex: number }
  computed: {
    steps: FlatStep[]
    hasPrefixedStep: boolean
    activeStep: FlatStep | undefined
    nextStep: FlatStep | undefined
    /** 1-based round of the active step, 0 while "Getting Ready" */
    currentRound: number
    /** Workout steps, not counting "Getting Ready" */
    totalRounds: number
    /** Total duration of the steps after the active one */
    upcomingStepsMs: number
  }
  event:
    | { type: 'START' }
    | { type: 'PAUSE' }
    | { type: 'RESUME' }
    | { type: 'STEP_ELAPSED' }
  action:
    | 'goToNextStep'
    | 'invokeOnStatusChange'
    | 'invokeOnStepComplete'
  guard: 'isLastStep'
}

export type WorkoutService = Service<WorkoutSchema>

/* -----------------------------------------------------------------------------
 * Machine
 * -------------------------------------------------------------------------- */

function flattenSteps(workout: Workout) {
  const { minutes, seconds } = workout.prefixedStep ?? PREFIXED_STEP
  const prefixedStep: FlatStep = { minutes, seconds, label: PREFIXED_STEP.label }
  const hasPrefixedStep = getStepMs(prefixedStep) > 0

  const workoutSteps = workout.blocks.flatMap(block =>
    block.steps.map(step => ({ ...step, equipment: block.equipment }))
  )

  return {
    steps: hasPrefixedStep ? [prefixedStep, ...workoutSteps] : workoutSteps,
    hasPrefixedStep,
  }
}

const getFlatWorkout = memo(
  ({ prop }: { prop: WorkoutService['prop'] }) => [prop('workout')],
  ([workout]) => flattenSteps(workout)
)

export const machine = createMachine<WorkoutSchema>({
  initialState() {
    return 'idle'
  },

  context({ bindable }) {
    return {
      activeIndex: bindable<number>(() => ({ defaultValue: 0 })),
    }
  },

  computed: {
    steps: params => getFlatWorkout(params).steps,
    hasPrefixedStep: params => getFlatWorkout(params).hasPrefixedStep,
    activeStep: ({ context, computed }) => computed('steps')[context.get('activeIndex')],
    nextStep: ({ context, computed }) =>
      computed('steps')[context.get('activeIndex') + 1],
    currentRound: ({ context, computed }) =>
      context.get('activeIndex') + (computed('hasPrefixedStep') ? 0 : 1),
    totalRounds: ({ computed }) =>
      computed('steps').length - (computed('hasPrefixedStep') ? 1 : 0),
    upcomingStepsMs: ({ context, computed }) =>
      computed('steps')
        .slice(context.get('activeIndex') + 1)
        .reduce((acc, step) => acc + getStepMs(step), 0),
  },

  states: {
    idle: {
      on: { START: { target: 'running' } },
    },
    running: {
      entry: ['invokeOnStatusChange'],
      on: {
        PAUSE: { target: 'paused' },
        STEP_ELAPSED: [
          { guard: 'isLastStep', target: 'done', actions: ['invokeOnStepComplete'] },
          { actions: ['invokeOnStepComplete', 'goToNextStep'] },
        ],
      },
    },
    paused: {
      entry: ['invokeOnStatusChange'],
      on: { RESUME: { target: 'running' } },
    },
    done: {
      entry: ['invokeOnStatusChange'],
    },
  },

  implementations: {
    guards: {
      isLastStep: ({ context, computed }) =>
        context.get('activeIndex') >= computed('steps').length - 1,
    },
    actions: {
      goToNextStep({ context }) {
        context.set('activeIndex', prev => prev + 1)
      },
      invokeOnStatusChange({ state, prop }) {
        prop('onStatusChange')?.({ status: state.get() })
      },
      invokeOnStepComplete({ context, prop }) {
        prop('onStepComplete')?.({ index: context.get('activeIndex') })
      },
    },
  },
})

/* -----------------------------------------------------------------------------
 * Connect
 * -------------------------------------------------------------------------- */

/** The status in which each trigger is shown */
const VISIBLE_WHEN: Record<WorkoutAction, WorkoutStatus> = {
  start: 'idle',
  pause: 'running',
  resume: 'paused',
}

export function connect<T extends PropTypes>(
  service: WorkoutService,
  normalize: NormalizeProps<T>
) {
  const { state, send, context, computed } = service
  const status = state.get()

  return {
    status,
    activeIndex: context.get('activeIndex'),
    activeStep: computed('activeStep'),
    nextStep: computed('nextStep'),
    currentRound: computed('currentRound'),
    totalRounds: computed('totalRounds'),
    upcomingStepsMs: computed('upcomingStepsMs'),
    completeStep: () => send({ type: 'STEP_ELAPSED' }),
    /**
     * Only `hidden` and `onClick`: spread over the timer's `getActionTriggerProps` to
     * keep its attributes
     */
    getActionTriggerProps({ action }: { action: WorkoutAction }) {
      return normalize.button({
        hidden: status !== VISIBLE_WHEN[action],
        onClick(event) {
          if (event.defaultPrevented) return
          send({ type: action.toUpperCase() as Uppercase<WorkoutAction> })
        },
      })
    },
  }
}

export type WorkoutApi = ReturnType<typeof connect>
