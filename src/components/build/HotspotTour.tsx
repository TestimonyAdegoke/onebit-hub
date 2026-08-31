import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

type Step = { x: number; y: number; label: string }

/**
 * Numbered pulsing hotspots overlaid on a demo mockup. Auto-advances through the
 * steps (pauses on hover), and each marker is clickable. The active step shows a
 * caption bubble. Render inside a `relative` container over the mockup.
 */
export function HotspotTour({ steps, accent }: { steps: Step[]; accent: string }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce || steps.length < 2) return
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 2600)
    return () => clearInterval(t)
  }, [paused, reduce, steps.length])

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {steps.map((s, i) => {
        const isActive = i === active
        return (
          <div key={i} className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            {/* ping */}
            {!reduce && isActive && (
              <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full" style={{ background: `${accent}66` }} />
            )}
            {/* marker */}
            <button
              onClick={() => {
                setActive(i)
                setPaused(true)
              }}
              aria-label={s.label}
              className="relative flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-ink-950 shadow-lg ring-2 ring-white/70 transition-transform hover:scale-110"
              style={{ background: isActive ? accent : '#ffffffcc', color: isActive ? '#0B0E1A' : '#334155' }}
            >
              {i + 1}
            </button>

            {/* caption */}
            <AnimatePresence>
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-8 z-10 w-max max-w-[200px] -translate-x-1/2 rounded-lg border border-white/10 bg-ink-900/95 px-2.5 py-1.5 text-center text-[11px] font-medium text-white shadow-xl backdrop-blur"
                >
                  {s.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        )
      })}

      {/* progress dots */}
      <div className="pointer-events-auto absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-ink-950/50 px-2 py-1 backdrop-blur">
        {steps.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setActive(i)
              setPaused(true)
            }}
            aria-label={`Step ${i + 1}`}
            className="h-1.5 rounded-full transition-all"
            style={{ width: i === active ? 16 : 6, background: i === active ? accent : 'rgba(255,255,255,0.4)' }}
          />
        ))}
      </div>
    </div>
  )
}
