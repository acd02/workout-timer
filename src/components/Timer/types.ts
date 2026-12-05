export type Step = { minutes: number; seconds: number; label: string }

export type FlatStep = Step & {
  equipment?: string
}

export type Workout = {
  prefixedStep?: Omit<Step, 'label'>
  blocks: Block[]
}

export type Block = {
  equipment: string
  steps: Step[]
}
