import { getTotalDurationSeconds } from '@components/Timer/lib/time'
import { sortBy } from 'es-toolkit'

import type { Program, WorkoutEntry } from './types'

const modules = import.meta.glob<WorkoutEntry>('./workouts/*.ts', {
  eager: true,
  import: 'default',
})

const PROGRAM_ORDER: Program[] = ['custom', 'lean', 'strong', 'mixed']

const entries = sortBy(
  Object.entries(modules)
    .filter(([, entry]) => !entry.hidden)
    .map(([path, entry]) => ({
      id: path.replace(/^\.\/workouts\/|\.ts$/g, ''),
      ...entry,
      durationMinutes: Math.round(getTotalDurationSeconds(entry.workout.blocks, 0) / 60),
    })),
  [entry => PROGRAM_ORDER.indexOf(entry.program), 'durationMinutes', 'name']
)

export const workoutsById = new Map(entries.map(entry => [entry.id, entry]))

export const selectData = entries.map(entry => ({
  label: [
    entry.name,
    `${entry.durationMinutes}min`,
    entry.program !== 'custom' && entry.program,
    entry.gear,
  ]
    .filter(Boolean)
    .join(' - '),
  value: entry.id,
}))
