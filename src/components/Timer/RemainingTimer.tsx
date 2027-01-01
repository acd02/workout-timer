import { formatTwoDigits, msToMinAndSec } from './lib/time'

interface Props {
  remainingMs: number
}

export function RemainingTimer({ remainingMs }: Props) {
  const { minutes, seconds } = msToMinAndSec(remainingMs)

  return (
    <div className="relative mx-auto max-w-[640px]">
      <div className="flex justify-evenly rounded-md p-4 text-2xl tabular-nums md:text-6xl">
        {minutes >= 1 ? (
          <div>
            ~{formatTwoDigits(minutes)} <span className="text-sm">min</span>
          </div>
        ) : (
          <div>
            ~{formatTwoDigits(seconds)} <span className="text-sm">sec</span>
          </div>
        )}
      </div>
    </div>
  )
}
