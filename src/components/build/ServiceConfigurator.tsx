import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Database, Workflow, Code2, Cloud, Smartphone, Compass, ArrowRight, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Mark } from '../shared/Logo.tsx'

type Service = { key: string; label: string; icon: LucideIcon; weeks: number; accent: string }

const SERVICES: Service[] = [
  { key: 'data', label: 'Data & AI', icon: Database, weeks: 6, accent: '#5A4FE0' },
  { key: 'erp', label: 'ERP & Automation', icon: Workflow, weeks: 5, accent: '#13B97A' },
  { key: 'saas', label: 'Custom software', icon: Code2, weeks: 8, accent: '#5A4FE0' },
  { key: 'cloud', label: 'Cloud & DevOps', icon: Cloud, weeks: 4, accent: '#F5A623' },
  { key: 'mobile', label: 'Mobile app', icon: Smartphone, weeks: 5, accent: '#13B97A' },
  { key: 'advisory', label: 'Advisory', icon: Compass, weeks: 2, accent: '#F5A623' },
]

/**
 * Pick services and a "solution blueprint" assembles — selected modules orbit a
 * central Onebit hub (connected nodes) while scope, timeline and team estimates
 * update live. Drives toward a pre-filled build request.
 */
export function ServiceConfigurator() {
  const [picked, setPicked] = useState<string[]>(['data', 'cloud'])

  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))

  const selected = useMemo(() => SERVICES.filter((s) => picked.includes(s.key)), [picked])

  const { weeks, team, phases } = useMemo(() => {
    if (!selected.length) return { weeks: 0, team: 0, phases: 0 }
    const maxW = Math.max(...selected.map((s) => s.weeks))
    return {
      weeks: Math.round(maxW + (selected.length - 1) * 1.5),
      team: 3 + selected.length,
      phases: selected.length >= 3 ? 4 : 3,
    }
  }, [selected])

  // node ring positions
  const cx = 150
  const cy = 115
  const R = 78

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      {/* Service palette */}
      <div>
        <p className="mb-3 text-sm font-medium text-neutral-700 dark:text-neutral-200">Pick what you need</p>
        <div className="grid grid-cols-2 gap-3">
          {SERVICES.map((s) => {
            const on = picked.includes(s.key)
            const Icon = s.icon
            return (
              <button
                key={s.key}
                onClick={() => toggle(s.key)}
                className="flex items-center gap-3 rounded-2xl border p-3 text-left transition"
                style={{ borderColor: on ? s.accent : 'rgba(0,0,0,0.08)', background: on ? `${s.accent}0f` : 'transparent' }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: `${s.accent}1f`, color: s.accent }}>
                  <Icon size={17} />
                </span>
                <span className="flex-1 text-sm font-semibold text-neutral-900 dark:text-white">{s.label}</span>
                {on && <Check size={15} style={{ color: s.accent }} />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Blueprint */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-950 p-6 text-white">
        <div
          className="pointer-events-none absolute inset-0 text-white/[0.05] [background-image:radial-gradient(currentColor_1.1px,transparent_1.1px)] [background-size:24px_24px]"
          aria-hidden
        />
        <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">Your solution blueprint</p>

        <div className="relative mt-2 flex justify-center">
          <svg viewBox="0 0 300 230" className="w-full max-w-sm">
            {selected.map((s, i) => {
              const a = (i / Math.max(1, selected.length)) * Math.PI * 2 - Math.PI / 2
              const x = cx + R * Math.cos(a)
              const y = cy + R * Math.sin(a)
              return <line key={`l-${s.key}`} x1={cx} y1={cy} x2={x} y2={y} stroke={`${s.accent}80`} strokeWidth={1.5} strokeDasharray="3 2" />
            })}
            {/* hub */}
            <circle cx={cx} cy={cy} r={26} fill="#12172A" stroke="rgba(255,255,255,0.15)" />
            <g transform={`translate(${cx - 14}, ${cy - 14})`}>
              <foreignObject width="28" height="28">
                <Mark size={28} />
              </foreignObject>
            </g>
            {selected.map((s, i) => {
              const a = (i / Math.max(1, selected.length)) * Math.PI * 2 - Math.PI / 2
              const x = cx + R * Math.cos(a)
              const y = cy + R * Math.sin(a)
              return (
                <motion.g key={s.key} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: i * 0.05 }} style={{ transformOrigin: `${x}px ${y}px` }}>
                  <circle cx={x} cy={y} r={16} fill={s.accent} />
                  <text x={x} y={y + 30} textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.7)" fontFamily="'JetBrains Mono', monospace">
                    {s.label}
                  </text>
                </motion.g>
              )
            })}
          </svg>
        </div>

        {/* metrics */}
        <div className="relative mt-2 grid grid-cols-3 gap-3">
          <Metric value={selected.length ? `~${weeks}w` : '—'} label="Est. timeline" />
          <Metric value={selected.length ? String(team) : '—'} label="Team size" />
          <Metric value={selected.length ? String(phases) : '—'} label="Phases" />
        </div>

        <Link
          to="/contact?interest=build"
          className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 py-3 text-sm font-semibold text-ink-950 transition hover:bg-gold-400"
        >
          Request this scope <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center">
      <p className="font-mono text-xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/50">{label}</p>
    </div>
  )
}
