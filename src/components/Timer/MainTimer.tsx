import { button } from '@styles/button'
import { useMeasure } from '@uidotdev/usehooks'
import type * as timer from '@zag-js/timer'

import { AnimatedProgress } from './AnimatedProgress'
import { unlockCompletionSound } from './lib/completionSound'
import type { WorkoutApi, WorkoutStatus } from './lib/machine'
import { formatTwoDigits, msToMinAndSec } from './lib/time'

/** The workout status in which each trigger is shown */
const VISIBLE_WHEN = {
  start: 'idle',
  pause: 'running',
  resume: 'paused',
} as const satisfies Partial<Record<timer.TimerAction, WorkoutStatus>>

/** The timer actions the workout handles: there's no reset or restart button */
type Action = keyof typeof VISIBLE_WHEN

interface Props {
  timerApi: timer.Api
  workoutApi: WorkoutApi
  /** Time left in the step */
  currentMs: number
}

export function MainTimer({ timerApi: api, workoutApi, currentMs }: Props) {
  const [ref, { width, height }] = useMeasure()
  // zag's `formattedTime` rounds down, which would show 02 as soon as a 3s step starts
  const { minutes, seconds } = msToMinAndSec(currentMs)

  // Keeps the timer's attributes, but the buttons drive the workout, which then drives
  // the timer: `hidden` and `onClick` are replaced, not merged
  const getTriggerProps = (action: Action) => ({
    ...api.getActionTriggerProps({ action }),
    hidden: workoutApi.status !== VISIBLE_WHEN[action],
    onClick() {
      if (action === 'start') unlockCompletionSound()
      workoutApi[action]()
    },
  })

  return (
    <div {...api.getRootProps()}>
      <div ref={ref} className="relative mx-auto aspect-5/1 max-w-[640px]">
        <AnimatedProgress
          key={workoutApi.activeIndex}
          width={width}
          height={height}
          // zag's `progressPercent` is the fraction left when counting down
          progress={1 - api.progressPercent}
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
        <div {...api.getControlProps()}>
          <button className={button()} {...getTriggerProps('start')}>
            START
          </button>
          <button className={button()} {...getTriggerProps('pause')}>
            PAUSE
          </button>
          <button
            className={button({ isActive: workoutApi.status === 'paused' })}
            {...getTriggerProps('resume')}
          >
            RESUME
          </button>
        </div>
      </div>
    </div>
  )
}
