import type { WorkoutEntry } from '../types'

export default {
  name: 'TGU',
  program: 'custom',
  hidden: true,
  gear: 'KB',
  workout: {
    prefixedStep: { minutes: 0, seconds: 10 },
    blocks: [
      {
        equipment: 'KB',
        steps: [
          { minutes: 1, seconds: 0, label: 'TGU - KB' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
          { minutes: 1, seconds: 0, label: 'TGU' },
        ],
      },
    ],
  },
} satisfies WorkoutEntry
