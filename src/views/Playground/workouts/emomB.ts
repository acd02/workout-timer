import type { WorkoutEntry } from '../types'

export default {
  name: 'EMOM B',
  program: 'custom',
  gear: 'Resistance bands',
  workout: {
    prefixedStep: { minutes: 0, seconds: 10 },
    blocks: [
      {
        equipment: 'Resistance bands',
        steps: [
          { minutes: 1, seconds: 0, label: 'EMOM B - Resistance bands' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
          { minutes: 1, seconds: 0, label: 'EMOM B' },
        ],
      },
    ],
  },
} satisfies WorkoutEntry
