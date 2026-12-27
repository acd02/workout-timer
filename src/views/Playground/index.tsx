import { Select } from '@components/Select'
import { Timer } from '@components/Timer'
import { buttonGroup } from '@styles/button'
import { SubmitEvent, useState } from 'react'

import { selectData, workoutsById } from './catalog'

function Playground() {
  const [selectedWorkout, setSelectedWorkout] = useState<string>()
  const [step, setStep] = useState<'selection' | 'workout'>('selection')
  const selectedEntry = selectedWorkout ? workoutsById.get(selectedWorkout) : undefined

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep('workout')
  }

  const getContent = () => {
    switch (true) {
      case step === 'selection':
        return (
          <div className="grid min-h-dvh place-items-center">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-y-4">
                <Select
                  name="workout"
                  label="Select a workout:"
                  onValueChange={setSelectedWorkout}
                  data={selectData}
                />
                <button
                  disabled={!selectedWorkout}
                  className={buttonGroup({ part: 'middle' })}
                  type="submit"
                >
                  let's go
                </button>
              </div>
            </form>
          </div>
        )

      case step === 'workout' && !!selectedEntry:
        return (
          <div className="flex flex-col gap-y-10 px-2 py-8">
            <Timer key={selectedWorkout} workout={selectedEntry.workout} />
          </div>
        )

      default:
        return null
    }
  }

  return <div className="min-h-dvh dark:bg-gray-900 dark:text-white">{getContent()}</div>
}

export { Playground }
