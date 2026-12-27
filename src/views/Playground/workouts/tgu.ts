import type { WorkoutEntry } from '../types'

export default {
  name: 'TGU',
  program: 'custom',
  gear: 'KB',
  workout: {
    prefixedStep: { minutes: 0, seconds: 10 },
    blocks: [
      {
        equipment: '20kg KB',
        steps: [
          { minutes: 1, seconds: 0, label: 'TGU - 20kg KB' },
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
