interface Props {
  /** Elapsed fraction, between 0 and 1 */
  progress: number
  width: number | null
  height: number | null
}

// api.getAreaProps() div: rounded-2xl
const CARD_RADIUS = 16 // rounded-2xl
const STROKE_WIDTH = 10
const RADIUS = CARD_RADIUS - STROKE_WIDTH / 2

export function AnimatedProgress({ progress, width, height }: Props) {
  if (width === null || height === null) return null

  const inset = STROKE_WIDTH / 2 // inset so the stroke isn't clipped
  const right = width - inset
  const bottom = height - inset
  const cornerRadius = Math.max(
    0,
    Math.min(RADIUS, (width - STROKE_WIDTH) / 2, (height - STROKE_WIDTH) / 2)
  )
  const arc = `A ${cornerRadius} ${cornerRadius} 0 0 1`

  const d = `
  M ${width / 2} ${inset}
  H ${right - cornerRadius} ${arc} ${right} ${inset + cornerRadius}
  V ${bottom - cornerRadius} ${arc} ${right - cornerRadius} ${bottom}
  H ${inset + cornerRadius} ${arc} ${inset} ${bottom - cornerRadius}
  V ${inset + cornerRadius} ${arc} ${inset + cornerRadius} ${inset}
  H ${width / 2}
`

  return (
    <svg
      aria-hidden={true}
      className="pointer-events-none absolute inset-0 size-full"
      viewBox={`0 0 ${width} ${height}`}
    >
      <path d={d} fill="none" className="stroke-gray-200" strokeWidth={STROKE_WIDTH} />
      <path
        d={d}
        fill="none"
        className="stroke-green-500 transition-[stroke-dashoffset] duration-100 ease-linear motion-reduce:transition-none"
        strokeWidth={STROKE_WIDTH}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - Math.min(1, Math.max(0, progress))}
      />
    </svg>
  )
}
