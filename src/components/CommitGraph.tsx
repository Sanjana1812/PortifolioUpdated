import { learningLab } from '../../data/portfolio.js'

/** Lavender (#8a84b0) ramp — editorial heatmap, no extra hues */
const LAVENDER_LEVELS = [
  'rgba(138, 132, 176, 0.14)',
  'rgba(138, 132, 176, 0.32)',
  'rgba(138, 132, 176, 0.50)',
  'rgba(138, 132, 176, 0.70)',
  'rgba(138, 132, 176, 0.92)',
]

type CommitGraphProps = {
  weeks?: number[][]
}

/**
 * GitHub-style grid: columns = weeks, rows = days (0–6).
 * Intensities 0–4 map to lavender-only shades.
 */
export function CommitGraph({ weeks = learningLab.heatmapWeeks }: CommitGraphProps) {
  const dayIndices = [0, 1, 2, 3, 4, 5, 6]

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-0">
        <div className="flex flex-col gap-1">
          {dayIndices.map((day) => (
            <div key={day} className="flex gap-1">
              {weeks.map((week, wi) => {
                const level = week[day] ?? 0
                const clamped = Math.min(4, Math.max(0, level))
                const fill = LAVENDER_LEVELS[clamped]
                return (
                  <div
                    key={`${wi}-${day}`}
                    className="size-3 shrink-0 rounded-[2px] ring-1 ring-[rgba(138,132,176,0.12)] md:size-3.5"
                    style={{ backgroundColor: fill }}
                    title={`week ${wi + 1} · intensity ${clamped}`}
                  />
                )
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 font-mono text-[9px] text-[#f3eee3]/45">
          <span>{learningLab.heatmapLegendLess}</span>
          <div className="flex gap-0.5">
            {LAVENDER_LEVELS.map((fill, i) => (
              <div
                key={i}
                className="size-3 rounded-[2px] ring-1 ring-[rgba(138,132,176,0.12)]"
                style={{ backgroundColor: fill }}
              />
            ))}
          </div>
          <span>{learningLab.heatmapLegendMore}</span>
        </div>
      </div>
    </div>
  )
}
