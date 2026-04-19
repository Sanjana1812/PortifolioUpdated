import { motion } from 'framer-motion'
import type { PortfolioProject } from '../../data/portfolio.js'

type TechnicalCardProps = {
  project: PortfolioProject
}

function ArchitectureLivePanel({ caption }: { caption: string }) {
  return (
    <div className="mt-3 flex min-h-[220px] flex-1 flex-col items-center justify-center gap-6 border border-dashed border-[rgba(243,238,227,0.18)] bg-[#1a1818]/80 px-4 py-8">
      <motion.div
        className="flex items-center justify-center"
        animate={{
          scale: [1, 1.07, 1],
          opacity: [0.88, 1, 0.88],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          filter: 'drop-shadow(0 0 12px rgba(138, 132, 176, 0.35))',
        }}
      >
        <svg
          width="72"
          height="72"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <title>Live database</title>
          <ellipse
            cx="32"
            cy="14"
            rx="22"
            ry="7"
            stroke="#8a84b0"
            strokeWidth="2"
          />
          <path
            d="M10 14v12c0 4 9.8 8 22 8s22-4 22-8V14"
            stroke="#8a84b0"
            strokeWidth="2"
          />
          <path
            d="M10 30v12c0 4 9.8 8 22 8s22-4 22-8V30"
            stroke="#8a84b0"
            strokeWidth="2"
          />
          <path
            d="M10 46v6c0 4 9.8 8 22 8s22-4 22-8v-6"
            stroke="#8a84b0"
            strokeWidth="2"
          />
        </svg>
      </motion.div>
      <p className="max-w-sm text-center font-mono text-xs leading-relaxed text-[#f3eee3]/50">
        {caption}
      </p>
      <span className="font-mono text-[9px] font-medium tracking-[0.28em] text-[#8a84b0]">
        LIVE · POSTGRESQL
      </span>
    </div>
  )
}

/**
 * Bold editorial project block: huge serif title, monospace body, live architecture pulse, code-style table chips.
 */
export function TechnicalCard({ project }: TechnicalCardProps) {
  return (
    <article
      id={project.id}
      className="border border-[rgba(243,238,227,0.12)] bg-[#211f1f]/40"
    >
      <header className="border-b border-[rgba(243,238,227,0.1)] px-4 py-6 md:px-6 md:py-8">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[95%] font-serif text-6xl font-bold leading-[0.92] tracking-[-0.03em] text-[#f3eee3] sm:text-7xl md:text-8xl">
            {project.name}
          </h2>
          <span className="shrink-0 font-mono text-[10px] font-medium tracking-[0.22em] text-[#8a84b0]">
            Status: {project.statusLabel}
          </span>
        </div>
      </header>

      <div className="grid gap-0 md:grid-cols-2">
        <div className="space-y-4 border-[rgba(243,238,227,0.08)] p-4 md:border-r md:p-6">
          {project.description.map((p) => (
            <p
              key={p}
              className="font-mono text-sm leading-relaxed text-[#f3eee3] md:text-[15px] md:leading-[1.75]"
            >
              {p}
            </p>
          ))}
        </div>
        <div className="flex min-h-[220px] flex-col border-t border-[rgba(243,238,227,0.08)] p-4 md:border-t-0 md:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3eee3]/45">
            System architecture
          </p>
          <ArchitectureLivePanel caption={project.architecturePlaceholder} />
        </div>
      </div>

      <footer className="border-t border-[rgba(243,238,227,0.1)] px-4 py-4 md:px-6 md:py-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3eee3]/45">
          PostgreSQL tables
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tables.map((t) => (
            <li key={t}>
              <span className="inline-block rounded border border-[rgba(243,238,227,0.18)] bg-[#1a1818]/90 px-2.5 py-1 font-mono text-[11px] text-[#f3eee3] transition-[box-shadow] duration-200 hover:border-[rgba(138,132,176,0.45)] hover:shadow-[0_0_14px_rgba(138,132,176,0.35)] md:text-xs">
                {t}
              </span>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  )
}
