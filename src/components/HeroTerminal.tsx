import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { heroTerminal } from '../../data/portfolio.js'

/**
 * Fake code editor + character-at-a-time typing. Speed: heroTerminal.typingSpeedMs.
 * Framer drives the window chrome subtle fade-in; typing is controlled with React state
 * so you can pause/resume later without fighting motion keyframes.
 */
export function HeroTerminal() {
  const fullText = useMemo(
    () => heroTerminal.codeLines.join('\n'),
    [],
  )
  const [charCount, setCharCount] = useState(0)

  useEffect(() => {
    if (charCount >= fullText.length) return
    const id = window.setTimeout(() => {
      setCharCount((c) => c + 1)
    }, heroTerminal.typingSpeedMs)
    return () => window.clearTimeout(id)
  }, [charCount, fullText.length])

  const visible = fullText.slice(0, charCount)
  const done = charCount >= fullText.length

  return (
    <motion.div
      className="border border-[rgba(243,238,227,0.15)] bg-[#211f1f]/90 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-2 border-b border-[rgba(243,238,227,0.1)] px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#f3eee3]/25" />
        <span className="size-2.5 rounded-full bg-[#f3eee3]/15" />
        <span className="size-2.5 rounded-full bg-[#f3eee3]/10" />
        <span className="ml-2 font-mono text-[10px] text-[#f3eee3]/50">
          {heroTerminal.windowTitle}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-[#f3eee3] md:text-base md:leading-relaxed">
        <code>
          {visible}
          <motion.span
            className="ml-0.5 inline-block h-[1.15em] w-px translate-y-px bg-[#8a84b0] align-[-0.12em]"
            animate={{ opacity: done ? 0 : [1, 0.25, 1] }}
            transition={{
              duration: 0.85,
              repeat: done ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            aria-hidden
          />
        </code>
      </pre>
    </motion.div>
  )
}
