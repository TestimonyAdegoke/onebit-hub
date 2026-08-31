import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Volume2, Send } from 'lucide-react'

const C = '#0EA5E9'

/** In-browser preview of Lumina Reader — an AI reader with summary + ask panel. */
export function LuminaMockup() {
  const reduce = useReducedMotion()
  return (
    <div className="grid gap-3 bg-[#f8fafc] p-4 text-neutral-800 md:grid-cols-[1.4fr_1fr]">
      {/* Reader pane */}
      <div className="rounded-xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-neutral-900">The State of African Fintech · 2026</p>
          <span className="flex h-6 w-6 items-center justify-center rounded-md" style={{ background: `${C}1a`, color: C }}>
            <Volume2 size={13} />
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {[100, 96, 88].map((w, i) => (
            <span key={i} className="block h-2 rounded-full bg-neutral-100" style={{ width: `${w}%` }} />
          ))}
          {/* highlighted passage */}
          <span className="block rounded-md px-1 py-1.5" style={{ background: `${C}14` }}>
            <span className="block h-2 rounded-full" style={{ width: '92%', background: `${C}55` }} />
            <span className="mt-1.5 block h-2 rounded-full" style={{ width: '70%', background: `${C}55` }} />
          </span>
          {[94, 84, 90, 60].map((w, i) => (
            <span key={i} className="block h-2 rounded-full bg-neutral-100" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>

      {/* AI panel */}
      <div className="flex flex-col rounded-xl border p-3" style={{ borderColor: `${C}40`, background: `${C}08` }}>
        <p className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: C }}>
          <Sparkles size={13} /> Lumina Reader summary
        </p>
        <div className="mt-2 space-y-1.5">
          {['Mobile money now leads adoption', 'Cross-border rails are the 2026 story', 'Regulation is the key unlock'].map((t, i) => (
            <motion.div
              key={t}
              initial={reduce ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.35, duration: 0.4, repeat: reduce ? 0 : Infinity, repeatType: 'reverse', repeatDelay: 3 }}
              className="flex items-start gap-1.5 text-[11px] text-neutral-700"
            >
              <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full" style={{ background: C }} />
              {t}
            </motion.div>
          ))}
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5">
            <span className="flex-1 text-[11px] text-neutral-400">Ask the document…</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: C }}>
              <Send size={11} />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
