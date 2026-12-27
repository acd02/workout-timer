import { buttonGroup } from '@styles/button'
import { useMeasure } from '@uidotdev/usehooks'
import type * as timer from '@zag-js/timer'

import { AnimatedProgress } from './AnimatedProgress'
import type { TimerStatus } from './lib/reducer'
import { formatTwoDigits, msToMinAndSec } from './lib/time'

type Control = 'start' | 'pause' | 'resume'

/** The status in which each button is shown */
const VISIBLE_WHEN: Record<Control, TimerStatus> = {
  start: 'idle',
  pause: 'running',
  resume: 'paused',
}

interface Props {
  api: timer.Api
  controls: Record<Control, () => void>
  status: TimerStatus
  /** Time left in the step */
  currentMs: number
  /** Elapsed fraction of the step, between 0 and 1 */
  progress: number
  /** Changes on every step, so the progress bar starts again from empty */
  stepIndex: number
}

export function MainTimer({
  api,
  controls,
  status,
  currentMs,
  progress,
  stepIndex,
}: Props) {
  const [ref, { width, height }] = useMeasure()
  // zag's `formattedTime` rounds down, which would show 02 as soon as a 3s step starts
  const { minutes, seconds } = msToMinAndSec(currentMs)

  // Keep zag's trigger attributes, but drive visibility from `status`: zag hides every
  // button for a frame while it restarts between steps. Clicks go through `controls`,
  // which drive the timer and update the state.
  const getTriggerProps = (action: Control) => ({
    ...api.getActionTriggerProps({ action }),
    hidden: status !== VISIBLE_WHEN[action],
    onClick: controls[action],
  })

  return (
    <div {...api.getRootProps()}>
      <div ref={ref} className="relative mx-auto aspect-5/1 max-w-[640px]">
        <AnimatedProgress
          key={stepIndex}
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
            className={buttonGroup({ part: 'middle', isActive: status === 'paused' })}
            {...getTriggerProps('resume')}
          >
            RESUME
          </button>
        </div>
      </div>
    </div>
  )
}
