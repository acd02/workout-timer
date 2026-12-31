import type { WorkoutEntry } from '../types'

export default {
  name: 'Just A Minute',
  program: 'lean',
  hidden: true,
  workout: {
    blocks: [
      {
        equipment: '1/4 LB',
        steps: [
          { minutes: 1, seconds: 0, label: 'Alternate Foot - 1/4 LB' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Curtsy Squats' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Alternate Foot' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Lateral Lunges' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Alternate Foot' },
        ],
      },
      {
        equipment: '1/2 LB',
        steps: [
          { minutes: 0, seconds: 45, label: 'Change Ropes ➡️ 1/2 LB' },
          { minutes: 1, seconds: 0, label: 'Boxer Step' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Glute Bridges' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Boxer Step' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Donkey Kick' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Boxer Step' },
        ],
      },
      {
        equipment: '1/4 LB',
        steps: [
          { minutes: 0, seconds: 45, label: 'Change Ropes ➡️ 1/4 LB' },
          { minutes: 1, seconds: 0, label: 'High Knee Off Step' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Side-to-Side Squats' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'High Knee Off Step' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Sumo Squats' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'High Knee Off Step' },
        ],
      },
      {
        equipment: '1/2 LB',
        steps: [
          { minutes: 0, seconds: 45, label: 'Change Ropes ➡️ 1/2 LB' },
          { minutes: 1, seconds: 0, label: 'Jump Rope Off Step' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Walk-Out Push-ups' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Jump Rope Off Step' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Speed Skaters' },
          { minutes: 0, seconds: 20, label: 'Rest' },
          { minutes: 1, seconds: 0, label: 'Jump Rope Off Step' },
        ],
      },
    ],
  },
} satisfies WorkoutEntry
