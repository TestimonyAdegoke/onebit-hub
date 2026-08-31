import { useState } from 'react'
import { TiltCard } from '../shared/interactions.tsx'
import { Linkedin, Mail } from 'lucide-react'

export type LeaderInfo = {
  name: string
  role: string
  domain: string
  bio: string
  accent: string
  image?: string
  initials: string
  focusTags: string[]
  socials?: {
    linkedin?: string
    email?: string
  }
}

export function LeaderCard({ leader }: { leader: LeaderInfo }) {
  const [imageError, setImageError] = useState(false)
  const hasImage = Boolean(leader.image) && !imageError

  return (
    <TiltCard
      max={6}
      className="spotlight-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/80 bg-white/90 p-7 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:shadow-card dark:border-white/10 dark:bg-neutral-900/80 dark:hover:border-white/20"
    >
      {/* Subtle top ambient glow line tailored to leader domain */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${leader.accent}, transparent)`,
        }}
      />

      {/* Top Header: Domain Badge & Social Quick-Links */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{
              background: `${leader.accent}15`,
              color: leader.accent,
              border: `1px solid ${leader.accent}30`,
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: leader.accent }} />
            {leader.domain}
          </span>

          <div className="flex items-center gap-1 opacity-60 transition-opacity duration-300 group-hover:opacity-100">
            {leader.socials?.linkedin && (
              <a
                href={leader.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${leader.name} LinkedIn`}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Linkedin size={14} />
              </a>
            )}
            {leader.socials?.email && (
              <a
                href={`mailto:${leader.socials.email}`}
                aria-label={`Email ${leader.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Mail size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Executive Portrait / Monogram + Info */}
        <div className="mt-6 flex items-start gap-4">
          <div className="relative flex-none">
            {hasImage ? (
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-neutral-200/80 shadow-sm dark:border-white/15">
                <img
                  src={leader.image}
                  alt={leader.name}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl"
                  style={{ boxShadow: `inset 0 0 0 1px ${leader.accent}33` }}
                />
              </div>
            ) : (
              <div
                className="relative flex h-16 w-16 items-center justify-center rounded-2xl border font-mono text-lg font-bold tracking-wider text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${leader.accent}, #0B0E1A)`,
                  borderColor: `${leader.accent}50`,
                }}
              >
                {leader.initials}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-40 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:6px_6px]"
                  aria-hidden
                />
              </div>
            )}
            {/* Live domain pulse badge */}
            <span
              className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow dark:bg-neutral-900"
            >
              <span className="h-2 w-2 rounded-full" style={{ background: leader.accent }} />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]" style={{ color: leader.accent }}>
              {leader.role}
            </p>
            <h3 className="mt-1 truncate font-heading text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
              {leader.name}
            </h3>
          </div>
        </div>

        {/* Leadership Bio */}
        <p className="mt-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          {leader.bio}
        </p>
      </div>

      {/* Strategic Focus Tags */}
      <div className="mt-6 pt-5 border-t border-neutral-100 dark:border-white/5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
          Key Focus Areas
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {leader.focusTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-lg border border-neutral-200/60 bg-neutral-50/80 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100 dark:border-white/5 dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:bg-white/[0.08]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  )
}
