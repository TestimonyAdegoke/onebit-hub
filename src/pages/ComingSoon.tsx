import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Boxes, GraduationCap, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/button.tsx'
import { TiltCard, Reveal, Magnetic } from '../components/shared/interactions.tsx'
import { HeroConstellation } from '../components/shared/HeroConstellation.tsx'

export function ComingSoonPage() {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'talent' | 'company'>('talent')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setSubmitted(true)
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden space-y-20 py-8">
      {/* 3D constellation backdrop. `isolate` on the wrapper creates a stacking
          context so this z-0 layer always paints above the page background — a
          negative z-index falls behind it once the route-transition transform
          is cleared, which made the constellation vanish after load. */}
      <HeroConstellation className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70 dark:opacity-90" />

      {/* Atmospheric Ambient Glow Orbs */}
      <div className="animate-floaty pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-primary/15 blur-3xl" />
      <div className="animate-floaty pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl [animation-delay:3s]" />
      <div className="animate-floaty pointer-events-none absolute left-1/3 bottom-10 h-96 w-96 rounded-full bg-brand-teal/15 blur-3xl [animation-delay:5s]" />

      {/* Hero Section */}
      <section className="container relative z-10 text-center max-w-3xl space-y-6">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400 shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500"></span>
            </span>
            Bridge Platform · In Private Development
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-5xl lg:text-6xl">
            Connecting talent to industry is <span className="grad-text">coming soon</span>.
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            We are engineering our talent-to-industry matching engine to connect vetted African tech talent with premier employers. In the meantime, explore how you can engage directly with our two active pillars.
          </p>
        </Reveal>
      </section>

      {/* Two Active Arms: Learn & Build Showcase */}
      <section className="container relative z-10">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="eyebrow">Active Ecosystem Arms</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-neutral-900 dark:text-white md:text-3xl">
            Explore what Onebit is delivering today.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Learn Arm Card */}
          <Reveal>
            <TiltCard
              max={6}
              className="spotlight-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/80 bg-white/90 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/40 hover:shadow-card dark:border-white/10 dark:bg-neutral-900/80"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'linear-gradient(90deg, transparent, #13B97A, transparent)' }}
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Onebit Learn · Active
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 transition-transform duration-300 group-hover:scale-105">
                    <GraduationCap size={22} />
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-bold text-neutral-900 dark:text-white">
                  Upskill &amp; Become Job-Ready
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  Join intensive, case-study-driven academies with live capstone projects and industry mentorship. Our top graduates will receive priority placement as soon as Bridge goes live.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Data Analytics & AI', 'Software Engineering', 'Cloud & DevOps', 'Corporate Upskilling'].map((track) => (
                    <span
                      key={track}
                      className="inline-flex items-center rounded-lg border border-neutral-200/60 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100 dark:border-white/5 dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:bg-white/[0.08]"
                    >
                      {track}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-white/5">
                <Magnetic strength={0.2}>
                  <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm">
                    <Link to="/learn/individuals" className="inline-flex items-center justify-center gap-2">
                      Explore Learn Programs <ArrowRight size={16} />
                    </Link>
                  </Button>
                </Magnetic>
              </div>
            </TiltCard>
          </Reveal>

          {/* Build Arm Card */}
          <Reveal delay={0.1}>
            <TiltCard
              max={6}
              className="spotlight-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/80 bg-white/90 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/40 hover:shadow-card dark:border-white/10 dark:bg-neutral-900/80"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'linear-gradient(90deg, transparent, #5A4FE0, transparent)' }}
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    Onebit Build · Active
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-500 transition-transform duration-300 group-hover:scale-105">
                    <Boxes size={22} />
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-bold text-neutral-900 dark:text-white">
                  Deploy Intelligent Enterprise Systems
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  Looking for enterprise data platforms, predictive AI, custom ERP, or process automation? Explore the products we've already shipped and partner with our engineering teams to build your own.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Aura', 'AttendOS', 'Montessa', 'Lumina Reader'].map((proj) => (
                    <span
                      key={proj}
                      className="inline-flex items-center rounded-lg border border-neutral-200/60 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100 dark:border-white/5 dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:bg-white/[0.08]"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-white/5">
                <Magnetic strength={0.2}>
                  <Button asChild className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm">
                    <Link to="/build/projects" className="inline-flex items-center justify-center gap-2">
                      Explore Build Products &amp; Demos <ArrowRight size={16} />
                    </Link>
                  </Button>
                </Magnetic>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* Early Access Notification Module */}
      <section className="container relative z-10 max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-white/90 p-8 text-center shadow-soft backdrop-blur-sm dark:border-white/10 dark:bg-neutral-900/80 sm:p-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(var(--indigo-500)_1px,transparent_1px)] [background-size:24px_24px]"
            aria-hidden
          />

          <div className="relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              <Sparkles size={13} />
              Early Access List
            </span>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
              Get notified when Bridge launches
            </h3>

            <p className="mx-auto max-w-lg text-sm text-neutral-600 dark:text-neutral-300">
              Be among the first vetted professionals or hiring partners invited to the private beta.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-4 text-emerald-600 dark:text-emerald-400"
              >
                <CheckCircle2 size={20} />
                <span className="font-medium text-sm">
                  You're on the priority notification list! We'll reach out as soon as Bridge opens.
                </span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Role Switcher */}
                <div className="inline-flex rounded-xl border border-neutral-200 bg-neutral-100/80 p-1 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
                  <button
                    type="button"
                    onClick={() => setRole('talent')}
                    className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${
                      role === 'talent'
                        ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white'
                        : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    I am Tech Talent
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('company')}
                    className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${
                      role === 'company'
                        ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white'
                        : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    I am an Employer
                  </button>
                </div>

                {/* Email Form */}
                <div className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work or personal email"
                    className="flex-1 rounded-xl border border-neutral-200 bg-white/90 px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-neutral-800/90 dark:text-white backdrop-blur-sm"
                  />
                  <Magnetic strength={0.15}>
                    <Button type="submit" className="whitespace-nowrap">
                      Join Waitlist
                    </Button>
                  </Magnetic>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
