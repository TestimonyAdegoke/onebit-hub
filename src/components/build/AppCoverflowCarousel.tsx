import { useState, useEffect, type CSSProperties, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpRight, Play, ExternalLink } from 'lucide-react'
import type { FeaturedProject } from '../../data/featuredProjects.ts'
import { ProjectPoster } from './ProjectPoster.tsx'

export const APP_THEMES: Record<string, { bg: string; glow: string; accent: string; border: string }> = {
  aura: {
    bg: '#140904',
    glow: 'rgba(249, 115, 22, 0.30)',
    accent: '#F97316',
    border: 'rgba(249, 115, 22, 0.45)',
  },
  attendos: {
    bg: '#150802',
    glow: 'rgba(251, 101, 20, 0.30)',
    accent: '#FB6514',
    border: 'rgba(251, 101, 20, 0.45)',
  },
  montessa: {
    bg: '#0E061A',
    glow: 'rgba(124, 58, 237, 0.32)',
    accent: '#7C3AED',
    border: 'rgba(124, 58, 237, 0.45)',
  },
  lumina: {
    bg: '#020C17',
    glow: 'rgba(14, 165, 233, 0.30)',
    accent: '#0EA5E9',
    border: 'rgba(14, 165, 233, 0.45)',
  },
}

interface AppCoverflowCarouselProps {
  projects: FeaturedProject[]
  mockups: Record<string, { node: ReactNode }>
  onOpenApp: (project: FeaturedProject) => void
  onActiveAppChange?: (project: FeaturedProject) => void
}

export function AppCoverflowCarousel({
  projects,
  mockups,
  onOpenApp,
  onActiveAppChange,
}: AppCoverflowCarouselProps) {
  const count = projects.length
  const [active, setActive] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const activeProject = projects[active]
  const currentTheme = APP_THEMES[activeProject?.slug] ?? APP_THEMES.aura

  // Continuous looping auto-advance; pauses ONLY when a user interacts with a card/controls.
  useEffect(() => {
    if (count <= 1 || isPaused) return
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % count)
    }, 2000)
    return () => clearInterval(interval)
  }, [isPaused, count])

  // Notify parent on active project change
  useEffect(() => {
    if (activeProject && onActiveAppChange) {
      onActiveAppChange(activeProject)
    }
  }, [active, activeProject, onActiveAppChange])

  const go = (dir: number) => setActive((prev) => (prev + dir + count) % count)

  // Signed circular offset
  const getOffset = (index: number) => {
    let offset = index - active
    if (offset > count / 2) offset -= count
    if (offset < -count / 2) offset += count
    return offset
  }

  const cardStyle = (offset: number): CSSProperties => {
    const dir = offset > 0 ? 1 : -1
    const abs = Math.abs(offset)
    if (abs === 0) {
      return {
        transform: 'translate(-50%, -50%) scale(1)',
        opacity: 1,
        zIndex: 30,
        pointerEvents: 'auto',
      }
    }
    if (abs === 1) {
      return {
        transform: `translate(-50%, -50%) translateX(${dir * 68}%) translateY(26px) rotate(${dir * 7}deg) scale(0.85)`,
        opacity: 0.5,
        zIndex: 20,
        pointerEvents: 'auto',
      }
    }
    if (abs === 2) {
      return {
        transform: `translate(-50%, -50%) translateX(${dir * 128}%) translateY(52px) rotate(${dir * 12}deg) scale(0.70)`,
        opacity: 0.25,
        zIndex: 10,
        pointerEvents: 'auto',
      }
    }
    return {
      transform: `translate(-50%, -50%) translateX(${dir * 160}%) scale(0.6)`,
      opacity: 0,
      zIndex: 0,
      pointerEvents: 'none',
    }
  }

  return (
    <div className="relative w-full">
      {/* Dynamic ambient spotlight glowing in the active app's theme color */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] transition-all duration-700 ease-out"
        style={{
          background: currentTheme.glow,
        }}
      />

      {/* 3D Coverflow Container */}
      <div className="relative mx-auto h-[530px] max-w-5xl">
        {projects.map((project, index) => {
          const offset = getOffset(index)
          const isActive = offset === 0
          const theme = APP_THEMES[project.slug] ?? APP_THEMES.aura
          const isHoveringThis = hoveredCard === index

          return (
            <article
              key={project.slug}
              onClick={() => !isActive && setActive(index)}
              onMouseEnter={() => {
                setHoveredCard(index)
                setIsPaused(true)
              }}
              onMouseLeave={() => {
                setHoveredCard(null)
                setIsPaused(false)
              }}
              onTouchStart={() => {
                setHoveredCard(index)
                setIsPaused(true)
              }}
              onTouchEnd={() => {
                setHoveredCard(null)
                setIsPaused(false)
              }}
              aria-hidden={!isActive}
              className={`absolute left-1/2 top-1/2 flex h-[480px] w-[320px] sm:w-[420px] md:w-[470px] flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isActive
                  ? 'bg-ink-950/95 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.8)] cursor-default'
                  : 'cursor-pointer border-white/10 bg-ink-950/80 shadow-2xl hover:border-white/20'
              }`}
              style={{
                ...cardStyle(offset),
                borderColor: isActive ? theme.border : undefined,
                boxShadow: isActive
                  ? `0 25px 80px -15px ${theme.glow}, 0 0 0 1px ${theme.border}`
                  : undefined,
              }}
            >
              {/* Top ambient highlight line */}
              {isActive && (
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
                  }}
                />
              )}

              {/* Top Section: App Poster / Interactive Mockup Preview */}
              <div className="relative h-56 flex-none overflow-hidden border-b border-white/10 bg-ink-950">
                <ProjectPoster project={project} />

                {/* On hover when active, mount live mockup preview */}
                {isActive && isHoveringThis && (
                  <div className="absolute inset-0 overflow-hidden bg-ink-950 transition-opacity duration-300">
                    {mockups[project.slug]?.node}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink-950/90 to-transparent" />
                  </div>
                )}

                {/* Badge trigger */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpenApp(project)
                  }}
                  className="absolute right-3.5 top-3.5 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-lg backdrop-blur-md transition-all hover:scale-105"
                  style={{
                    background: `${theme.accent}cc`,
                  }}
                >
                  <Play size={10} fill="currentColor" />
                  <span>Launch Demo</span>
                </button>
              </div>

              {/* Middle Section: App Details & Description */}
              <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: theme.accent }}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-white/50">
                      Product #{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-white md:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-xs md:text-sm leading-relaxed text-white/70 line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                {/* Metrics & Action Bar */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="grid grid-cols-3 gap-2">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-mono text-sm sm:text-base font-bold text-white">
                          {metric.value}
                        </p>
                        <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/50">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {isActive && (
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenApp(project)}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5"
                        style={{
                          background: theme.accent,
                        }}
                      >
                        Explore Full Architecture
                        <ArrowUpRight size={14} />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors"
                        >
                          <span>Live site</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Navigation Controls: Arrows & Segmented Indicator Bars */}
      <div
        className="mt-6 flex items-center justify-center gap-5"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous application"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white/20"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Segmented App Progress Indicator */}
        <div className="flex items-center gap-2.5">
          {projects.map((project, index) => {
            const isActive = index === active
            const theme = APP_THEMES[project.slug] ?? APP_THEMES.aura
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`View ${project.name}`}
                className="group relative flex items-center gap-2 rounded-full py-1 text-left transition-all"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-8' : 'w-2 bg-white/25 hover:bg-white/40'
                  }`}
                  style={{
                    background: isActive ? theme.accent : undefined,
                  }}
                />
                {isActive && (
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-wider"
                    style={{ color: theme.accent }}
                  >
                    {project.name}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next application"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white/20"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
