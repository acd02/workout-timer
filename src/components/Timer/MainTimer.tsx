import { buttonGroup } from '@styles/button'
import { useMeasure } from '@uidotdev/usehooks'
import { mergeProps } from '@zag-js/react'
import type * as timer from '@zag-js/timer'

import { AnimatedProgress } from './AnimatedProgress'
import { unlockCompletionSound } from './lib/completionSound'
import type { WorkoutAction, WorkoutApi } from './lib/machine'
import { formatTwoDigits, msToMinAndSec } from './lib/time'

interface Props {
  timerApi: timer.Api
  workoutApi: WorkoutApi
  /** Time left in the step */
  currentMs: number
  /** Elapsed fraction of the step, between 0 and 1 */
  progress: number
}

export function MainTimer({ timerApi: api, workoutApi, currentMs, progress }: Props) {
  const [ref, { width, height }] = useMeasure()
  // zag's `formattedTime` rounds down, which would show 02 as soon as a 3s step starts
  const { minutes, seconds } = msToMinAndSec(currentMs)

  const getTriggerProps = (action: WorkoutAction) => {
    const triggerProps = {
      ...api.getActionTriggerProps({ action }),
      ...workoutApi.getActionTriggerProps({ action }),
    }

    if (action === 'start')
      return mergeProps<Partial<typeof triggerProps>>(triggerProps, {
        onClick: unlockCompletionSound,
      })

    return triggerProps
  }

  return (
    <div {...api.getRootProps()}>
      <div ref={ref} className="relative mx-auto aspect-5/1 max-w-[640px]">
        <AnimatedProgress
          key={workoutApi.activeIndex}
          width={width}
          height={height}
          progress={progress}
        />

        <div
          className="flex justify-evenly rounded-2xl p-4 text-8xl tabular-nums"
          {...api.getAreaProps()}
        >
          <div {...api.getItemProps({ type: 'minutes' })}>
            {formatTwoDigits(minutes)} <span className="text-sm">min</span>
          </div>
          <div {...api.getSeparatorProps()}>:</div>
          <div {...api.getItemProps({ type: 'seconds' })}>
            {formatTwoDigits(seconds)} <span className="text-sm">sec</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 w-fit">
        <div className={buttonGroup({ part: 'wrapper' })} {...api.getControlProps()}>
          <button
            className={buttonGroup({ part: 'middle' })}
            {...getTriggerProps('start')}
          >
            START
          </button>
          <button
            className={buttonGroup({ part: 'middle' })}
            {...getTriggerProps('pause')}
          >
            PAUSE
          </button>
          <button
            className={buttonGroup({
              part: 'middle',
              isActive: workoutApi.status === 'paused',
            })}
            {...getTriggerProps('resume')}
          >
            RESUME
          </button>
        </div>
      </div>
    </div>
  )
}
