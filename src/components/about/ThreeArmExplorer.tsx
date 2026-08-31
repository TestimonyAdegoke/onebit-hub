import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Boxes, GraduationCap, GitMerge, ArrowRight, ChevronRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { CountUp } from '../shared/CountUp.tsx'

type Arm = {
  index: string
  key: string
  name: string
  tagline: string
  idea: string
  color: string
  icon: LucideIcon
  href: string
  desc: string
  capabilities: string[]
  stat: { value: string; label: string }
}

const ARMS: Arm[] = [
  {
    index: '01',
    key: 'build',
    name: 'Build',
    tagline: 'Enterprise Systems & AI',
    idea: 'Systems',
    color: '#5A4FE0',
    icon: Boxes,
    href: '/build/projects',
    desc: 'We design, engineer, and deploy mission-critical enterprise systems — from real-time data platforms and predictive AI to end-to-end ERP and process automation.',
    capabilities: ['Data & AI Architecture', 'Custom ERP & Workflow', 'Intelligent APIs'],
    stat: { value: '120+', label: 'Enterprise launches' },
  },
  {
    index: '02',
    key: 'learn',
    name: 'Learn',
    tagline: 'Job-Ready Tech Academies',
    idea: 'People',
    color: '#13B97A',
    icon: GraduationCap,
    href: '/learn/individuals',
    desc: 'Cohort-based, case-study-driven tech education for ambitious individuals and high-performing corporate teams. We develop the human capital driving Africa’s digital frontier.',
    capabilities: ['Cohort Academies', 'Corporate Upskilling', 'Live Capstones'],
    stat: { value: '4,500+', label: 'Learners trained' },
  },
  {
    index: '03',
    key: 'bridge',
    name: 'Bridge',
    tagline: 'Talent-to-Industry Platform',
    idea: 'Opportunity',
    color: '#F5A623',
    icon: GitMerge,
    href: '/coming-soon',
    desc: 'We connect vetted, Onebit-trained talent directly to real enterprise roles — accelerating hiring cycles and bridging capable professionals to high-impact work.',
    capabilities: ['Vetted Engineers', 'Rapid Matching', 'Partner Ecosystem'],
    stat: { value: '65+', label: 'Global partner orgs' },
  },
]

/**
 * Professional, multi-card "One hub, three arms" architecture explorer.
 * Responsive: on desktop it acts as an intelligent spring-driven accordion with
 * deliberate collapsed/expanded states; on mobile it provides structured reactive cards.
 */
export function ThreeArmExplorer() {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-4 lg:h-[410px] lg:flex-row">
      {ARMS.map((arm, i) => {
        const isActive = i === active
        const Icon = arm.icon

        return (
          <motion.div
            key={arm.key}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            animate={{
              flexGrow: isActive ? 3 : 1,
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`spotlight-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 cursor-pointer transition-all duration-300 ${
              isActive
                ? 'border-neutral-300/80 bg-white/95 shadow-card dark:border-white/20 dark:bg-neutral-900/90'
                : 'border-neutral-200/70 bg-white/60 hover:border-neutral-300 hover:bg-white/80 dark:border-white/10 dark:bg-neutral-900/40 dark:hover:border-white/15 dark:hover:bg-neutral-900/60'
            }`}
            style={{
              boxShadow: isActive ? `0 0 0 1px ${arm.color}40, 0 16px 40px rgba(18,23,42,0.08)` : undefined,
            }}
          >
            {/* Subtle top ambient indicator */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300"
              style={{
                opacity: isActive ? 1 : 0.4,
                background: `linear-gradient(90deg, transparent, ${arm.color}, transparent)`,
              }}
            />

            {/* Background ambient spotlight */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: isActive ? 0.08 : 0.02,
                background: `radial-gradient(circle at 20% 0%, ${arm.color}, transparent 70%)`,
              }}
            />

            {/* Top Row: Arm Identity Badge & Collapsed Visual Affordance */}
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: `${arm.color}14`,
                    borderColor: `${arm.color}30`,
                    color: arm.color,
                  }}
                >
                  <Icon size={22} />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                      {arm.index}
                    </span>
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
                      style={{ color: arm.color }}
                    >
                      {arm.idea}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    {arm.name}
                  </h3>
                </div>
              </div>

              {/* Collapsed expand hint icon */}
              {!isActive && (
                <span
                  className="hidden lg:flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200/80 bg-neutral-50/80 text-neutral-400 transition-colors group-hover:border-neutral-300 group-hover:text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-400 dark:group-hover:text-white"
                  aria-hidden
                >
                  <ChevronRight size={15} />
                </span>
              )}
            </div>

            {/* Middle Section: Collapsed Tagline vs Expanded Full Narrative */}
            <div className="relative z-10 my-4 min-h-[70px]">
              {isActive ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {arm.desc}
                  </p>

                  {/* Capability Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {arm.capabilities.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-lg border border-neutral-200/70 bg-neutral-100/60 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="hidden lg:block">
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {arm.tagline}
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    Click to explore
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Row: Stat Pill & Premium Action CTA */}
            <div className="relative z-10 pt-4 border-t border-neutral-100 dark:border-white/5 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xl sm:text-2xl font-bold tracking-tight" style={{ color: arm.color }}>
                  <CountUp value={arm.stat.value} />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                  {arm.stat.label}
                </p>
              </div>

              {isActive ? (
                <Link
                  to={arm.href}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: arm.color,
                    color: '#ffffff',
                  }}
                >
                  Explore {arm.name}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : (
                <span className="hidden lg:inline-flex items-center text-xs font-medium text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200">
                  Expand <ArrowRight size={13} className="ml-1 opacity-60 group-hover:opacity-100" />
                </span>
              )}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
