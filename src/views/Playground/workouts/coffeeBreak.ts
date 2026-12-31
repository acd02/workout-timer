import type { WorkoutEntry } from '../types'

export default {
  name: 'Coffee break',
  program: 'custom',
  workout: {
    prefixedStep: { minutes: 0, seconds: 5 },
    blocks: [
      {
        equipment: '1 LB',
        steps: [
          { minutes: 0, seconds: 15, label: 'Freestyle Jump - 1 LB' },
          { minutes: 0, seconds: 15, label: 'Freestyle Jump' },
          { minutes: 0, seconds: 15, label: 'Freestyle Jump' },
          { minutes: 0, seconds: 15, label: 'Freestyle Jump' },
          { minutes: 0, seconds: 15, label: 'Freestyle Jump' },
          { minutes: 0, seconds: 15, label: 'Freestyle Jump' },
        ],
      },
    ],
  },
} satisfies WorkoutEntry
