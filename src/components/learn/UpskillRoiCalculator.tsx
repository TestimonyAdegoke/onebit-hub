import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { Calculator, ArrowRight } from 'lucide-react'
import { CountUp } from '../shared/CountUp.tsx'

const SKILLS = ['Data', 'Automation', 'Delivery', 'AI'] as const

/**
 * Corporate upskilling ROI calculator — set team size and tracks-per-person and
 * watch projected capability uplift, hours saved and annual value update live,
 * with a before/after capability chart.
 */
export function UpskillRoiCalculator() {
  const [team, setTeam] = useState(40)
  const [tracks, setTracks] = useState(2)

  const { upliftPct, hoursSaved, annualValue, readyWeeks, chart } = useMemo(() => {
    const uplift = Math.min(92, 28 + tracks * 13)
    const hours = team * tracks * 46
    const value = (hours * 4500) / 1_000_000 // ₦m
    const before = [46, 52, 58, 38]
    return {
      upliftPct: uplift,
      hoursSaved: hours,
      annualValue: value,
      readyWeeks: 4 + tracks * 2,
      chart: SKILLS.map((s, i) => ({
        skill: s,
        Before: before[i],
        After: Math.min(98, before[i] + Math.round(uplift * 0.55)),
      })),
    }
  }, [team, tracks])

  return (
    <div className="grid gap-6 rounded-3xl border border-neutral-900/10 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-neutral-900/80 md:p-8 lg:grid-cols-[1fr_1.2fr]">
      {/* Inputs */}
      <div>
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">
          <Calculator size={13} /> ROI calculator
        </p>
        <h3 className="mt-2 font-heading text-2xl font-bold text-neutral-900 dark:text-white">
          What upskilling returns.
        </h3>

        <label className="mt-6 block space-y-2">
          <span className="flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-300">
            <span>Team size</span>
            <span className="font-mono font-semibold text-neutral-900 dark:text-white">{team}</span>
          </span>
          <input type="range" min={5} max={300} step={5} value={team} onChange={(e) => setTeam(Number(e.target.value))} className="w-full accent-indigo-500" />
        </label>

        <label className="mt-5 block space-y-2">
          <span className="flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-300">
            <span>Tracks per person</span>
            <span className="font-mono font-semibold text-neutral-900 dark:text-white">{tracks}</span>
          </span>
          <input type="range" min={1} max={5} step={1} value={tracks} onChange={(e) => setTracks(Number(e.target.value))} className="w-full accent-indigo-500" />
        </label>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Kpi value={`${upliftPct}%`} label="Capability uplift" color="#13B97A" />
          <Kpi value={`${readyWeeks}w`} label="To job-ready" color="#5A4FE0" />
          <Kpi value={`${hoursSaved.toLocaleString()}`} label="Hours saved / yr" color="#5A4FE0" />
          <Kpi value={`₦${annualValue.toFixed(1)}m`} label="Est. annual value" color="#F5A623" />
        </div>

        <Link
          to="/learn/corporate-proposal"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 py-3 text-sm font-semibold text-ink-950 transition hover:bg-gold-400"
        >
          Request a tailored proposal <ArrowRight size={16} />
        </Link>
      </div>

      {/* Chart */}
      <div className="rounded-2xl border border-neutral-900/10 bg-neutral-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="mb-2 text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Team capability · before vs after</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid stroke="rgba(100,116,139,0.15)" vertical={false} />
              <XAxis dataKey="skill" fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#12172A', border: 'none', borderRadius: 12, fontSize: 12, color: '#fff' }} cursor={{ fill: 'rgba(100,116,139,0.08)' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Before" radius={[4, 4, 0, 0]}>
                {chart.map((c) => (
                  <Cell key={`b-${c.skill}`} fill="#CBD3E1" />
                ))}
              </Bar>
              <Bar dataKey="After" radius={[4, 4, 0, 0]}>
                {chart.map((c) => (
                  <Cell key={`a-${c.skill}`} fill="#13B97A" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function Kpi({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="rounded-2xl border border-neutral-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
      <p className="font-mono text-xl font-bold" style={{ color }}>
        <CountUp value={value} duration={800} />
      </p>
      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{label}</p>
    </div>
  )
}
