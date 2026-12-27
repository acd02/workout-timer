import type { Workout } from '@components/Timer/lib/types'

export type Program = 'custom' | 'lean' | 'strong' | 'mixed'

export interface WorkoutEntry {
  name: string
  program: Program
  /** Gear to have at hand, shown in the picker, e.g. 'KB' */
  gear?: string
  workout: Workout
  /** Not listed in the workout picker */
  hidden?: boolean
}
