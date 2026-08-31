import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Boxes,
  GraduationCap,
  GitMerge,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Check,
  CalendarCheck,
  FileText,
  PhoneCall,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '../components/ui/button.tsx'
import { contactChannels } from '../data/siteContent.ts'
import { useToast } from '../components/shared/Toast.tsx'
import { NodeBackdrop } from '../components/shared/NodeBackdrop.tsx'
import { submitLead } from '../lib/formConfig.ts'

type Interest = { key: string; label: string; icon: LucideIcon; accent: string; blurb: string }
const INTERESTS: Interest[] = [
  { key: 'build', label: 'Build a system', icon: Boxes, accent: '#5A4FE0', blurb: 'Enterprise software, AI & automation.' },
  { key: 'learn', label: 'Train a team', icon: GraduationCap, accent: '#13B97A', blurb: 'Cohort academies & corporate upskilling.' },
  { key: 'bridge', label: 'Hire talent', icon: GitMerge, accent: '#F5A623', blurb: 'Vetted, Onebit-trained professionals.' },
  { key: 'general', label: 'Something else', icon: MessageSquare, accent: '#64748B', blurb: 'Partnerships & general inquiries.' },
]

const PROJECT_NAMES: Record<string, string> = {
  aura: 'Aura',
  attendos: 'AttendOS',
  montessa: 'Montessa',
  lumina: 'Lumina Reader',
}

const NEXT_STEPS = [
  { icon: FileText, title: 'We review your note', meta: 'Within 24 hours' },
  { icon: PhoneCall, title: 'Discovery call', meta: '30 min, no pressure' },
  { icon: CalendarCheck, title: 'Tailored proposal', meta: 'Scope, timeline & team' },
]

export function ContactPage() {
  const { toast } = useToast()
  const [params] = useSearchParams()
  const project = params.get('project')
  const projectName = project ? PROJECT_NAMES[project] : null
  const interestParam = params.get('interest')
  const initialInterest =
    interestParam && ['build', 'learn', 'bridge', 'general'].includes(interestParam)
      ? interestParam
      : project
        ? 'build'
        : ''

  const [step, setStep] = useState(1)
  const [interest, setInterest] = useState<string>(initialInterest)
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const activeInterest = useMemo(() => INTERESTS.find((i) => i.key === interest), [interest])

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    const ok = await submitLead({
      form: 'contact',
      interest: activeInterest?.label,
      project: projectName ?? '',
      name: form.name,
      email: form.email,
      company: form.company,
      message: form.message,
    })
    setSending(false)
    if (ok) {
      setSubmitted(true)
      toast({
        variant: 'success',
        title: 'Request received',
        description: `Thanks ${form.name || 'there'} — we'll be in touch within 24 hours.`,
      })
    } else {
      toast({
        variant: 'warning',
        title: "Couldn't send just now",
        description: 'Please email us directly at admin@onebithub.com.',
      })
    }
  }

  return (
    <div className="space-y-16">
      {/* Hero with node backdrop */}
      <section className="relative overflow-hidden">
        <NodeBackdrop className="opacity-60" maxNodes={50} />
        <div className="container relative py-4">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white md:text-5xl">
            Let's build your next <span className="grad-text">intelligent system.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-600 dark:text-neutral-300">
            Tell us what you're working on. Two quick steps and we'll route you to the right team.
          </p>
        </div>
      </section>

      <section className="container">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* Form / success */}
          <div className="rounded-3xl border border-neutral-900/10 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-neutral-900/80 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <Check size={30} strokeWidth={3} />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-bold text-neutral-900 dark:text-white">
                  You're in good hands.
                </h2>
                <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
                  We've received your request{activeInterest ? ` about ${activeInterest.label.toLowerCase()}` : ''}. Here's what
                  happens next.
                </p>
                <ol className="mt-8 grid w-full max-w-md gap-3 text-left">
                  {NEXT_STEPS.map((s, i) => {
                    const Icon = s.icon
                    return (
                      <li key={s.title} className="flex items-center gap-3 rounded-2xl border border-neutral-900/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/10 font-mono text-sm font-bold text-indigo-600 dark:text-indigo-300">
                          {i + 1}
                        </span>
                        <Icon size={16} className="text-neutral-400" />
                        <div>
                          <p className="text-sm font-semibold text-neutral-900 dark:text-white">{s.title}</p>
                          <p className="text-xs text-neutral-500">{s.meta}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            ) : (
              <form onSubmit={submit}>
                {/* Stepper */}
                <div className="mb-6 flex items-center gap-3">
                  {[1, 2].map((s) => (
                    <div key={s} className="flex flex-1 items-center gap-3">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold transition ${
                          step >= s ? 'bg-indigo-500 text-white' : 'bg-neutral-200 text-neutral-500 dark:bg-white/10'
                        }`}
                      >
                        {s}
                      </span>
                      <span className={`text-sm font-medium ${step >= s ? 'text-neutral-900 dark:text-white' : 'text-neutral-400'}`}>
                        {s === 1 ? 'What you need' : 'Your details'}
                      </span>
                      {s === 1 && <span className="h-px flex-1 bg-neutral-200 dark:bg-white/10" />}
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="s1"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                    >
                      {projectName && (
                        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
                          Re: {projectName} demo
                        </p>
                      )}
                      <p className="mb-3 text-sm font-medium text-neutral-700 dark:text-neutral-200">What brings you to Onebit?</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {INTERESTS.map((it) => {
                          const Icon = it.icon
                          const on = interest === it.key
                          return (
                            <button
                              type="button"
                              key={it.key}
                              onClick={() => setInterest(it.key)}
                              className="flex items-start gap-3 rounded-2xl border p-4 text-left transition"
                              style={{
                                borderColor: on ? it.accent : 'rgba(0,0,0,0.08)',
                                background: on ? `${it.accent}0f` : 'transparent',
                              }}
                            >
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: `${it.accent}1f`, color: it.accent }}>
                                <Icon size={17} />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-neutral-900 dark:text-white">{it.label}</span>
                                <span className="block text-xs text-neutral-500 dark:text-neutral-400">{it.blurb}</span>
                              </span>
                            </button>
                          )
                        })}
                      </div>
                      <div className="mt-6 flex justify-end">
                        <Button type="button" disabled={!interest} onClick={() => setStep(2)}>
                          Continue <ArrowRight size={16} />
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="s2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="grid gap-4 md:grid-cols-2">
                        <Field label="Full name" id="name" required value={form.name} onChange={(v) => update('name', v)} placeholder="Ada Lovelace" />
                        <Field label="Email" id="email" type="email" required value={form.email} onChange={(v) => update('email', v)} placeholder="you@company.com" />
                      </div>
                      <Field label="Company" id="company" value={form.company} onChange={(v) => update('company', v)} placeholder="Onebit Labs" />
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-200" htmlFor="message">
                          Tell us more
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => update('message', e.target.value)}
                          className="w-full rounded-2xl border border-neutral-900/10 bg-white/80 px-4 py-3 text-sm text-neutral-900 outline-none ring-indigo-500/20 focus:ring-2 dark:border-white/10 dark:bg-neutral-900/70 dark:text-white"
                          placeholder="Goals, timelines, success metrics…"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Button type="button" variant="ghost" onClick={() => setStep(1)}>
                          <ArrowLeft size={16} /> Back
                        </Button>
                        <Button type="submit" disabled={sending}>
                          {sending ? 'Sending…' : 'Send request'} <ArrowRight size={16} />
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </div>

          {/* Live summary + contact */}
          <div className="space-y-6">
            <article className="rounded-3xl border border-neutral-900/10 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-neutral-900/80">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">Your request</p>
              <dl className="mt-4 space-y-3 text-sm">
                <Row label="Interest" value={activeInterest?.label} accent={activeInterest?.accent} />
                {projectName && <Row label="Project" value={projectName} />}
                <Row label="Name" value={form.name} />
                <Row label="Company" value={form.company} />
              </dl>
            </article>
            <article className="rounded-3xl border border-neutral-900/10 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-neutral-900/80">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">Reach us directly</p>
              <div className="mt-4 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                <p>{contactChannels.email}</p>
                <p>{contactChannels.phone}</p>
                <p>{contactChannels.address}</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

function Field({
  label,
  id,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string
  id: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-neutral-700 dark:text-neutral-200" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-neutral-900/10 bg-white/80 px-4 py-3 text-sm text-neutral-900 outline-none ring-indigo-500/20 focus:ring-2 dark:border-white/10 dark:bg-neutral-900/70 dark:text-white"
      />
    </div>
  )
}

function Row({ label, value, accent }: { label: string; value?: string; accent?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-2 last:border-0 dark:border-white/5">
      <dt className="text-neutral-400">{label}</dt>
      <dd className="font-medium" style={{ color: accent ?? undefined }}>
        {value || <span className="text-neutral-300 dark:text-neutral-600">—</span>}
      </dd>
    </div>
  )
}
