export type FeaturedProject = {
  slug: 'aura' | 'attendos' | 'montessa' | 'lumina'
  name: string
  tagline: string
  category: string
  accent: string
  summary: string
  features: string[]
  liveUrl: string
  metrics: { label: string; value: string }[]
  tour: { x: number; y: number; label: string }[]
}

/**
 * Flagship products Onebit has shipped and running — featured on the Build page
 * with a live in-browser demo mockup styled in each product's real theme.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'aura',
    name: 'Aura',
    tagline: 'Where masterpieces are perfected.',
    category: 'Music collaboration',
    accent: '#F97316',
    summary:
      'A high-fidelity collaboration sandbox for unreleased music — immersive frequency-reactive visualizers, precision timestamped feedback, and instant mobile sync for top-tier producers.',
    features: [
      'Frequency-reactive visualizer engine',
      'Timestamped studio feedback',
      'Real-time collaborator sync',
      'Private, invite-only sessions',
    ],
    liveUrl: 'https://aura.onebithub.com',
    metrics: [
      { label: 'Producers', value: '500+' },
      { label: 'Sync latency', value: '<80ms' },
      { label: 'Visualizers', value: '6' },
    ],
    tour: [
      { x: 50, y: 42, label: 'Frequency-reactive visualizer engine' },
      { x: 40, y: 62, label: 'Timestamped studio feedback on the timeline' },
      { x: 20, y: 78, label: 'Real-time collaborators, live' },
      { x: 82, y: 78, label: 'Switch between visual modes' },
    ],
  },
  {
    slug: 'attendos',
    name: 'AttendOS',
    tagline: 'Attendance, without ambiguity.',
    category: 'Attendance platform',
    accent: '#FB6514',
    summary:
      'One platform for QR check-ins, geo-verified presence, kiosk mode, and recurring events — real-time, auditable and effortless for any organization.',
    features: [
      'QR & badge check-in',
      'Geo-verified presence',
      'Kiosk mode for events',
      'Auditable real-time logs',
    ],
    liveUrl: 'https://attendance-os.vercel.app',
    metrics: [
      { label: 'People tracked', value: '50K+' },
      { label: 'Organizations', value: '2,000+' },
      { label: 'Uptime', value: '99.9%' },
    ],
    tour: [
      { x: 50, y: 30, label: 'QR, geo, kiosk & recurring modes' },
      { x: 50, y: 48, label: 'Live present / late / absent counts' },
      { x: 50, y: 72, label: 'Auditable, real-time check-in log' },
    ],
  },
  {
    slug: 'montessa',
    name: 'Montessa',
    tagline: 'Run your whole school from one portal.',
    category: 'School management',
    accent: '#7C3AED',
    summary:
      'A complete school management platform — students, classes, attendance, results, fees and revenue analytics, plus a course catalog and built-in site builder, all in one admin portal.',
    features: [
      'Student & staff management',
      'Attendance & results tracking',
      'Fees & revenue analytics',
      'Course catalog & site builder',
    ],
    liveUrl: 'https://montessa.vercel.app',
    metrics: [
      { label: 'Modules', value: '16' },
      { label: 'Setup', value: 'Days' },
      { label: 'Admin', value: 'All-in-one' },
    ],
    tour: [
      { x: 13, y: 45, label: 'Full admin navigation — 16 modules' },
      { x: 56, y: 32, label: 'Live school metrics at a glance' },
      { x: 56, y: 82, label: 'Built-in site builder & more' },
    ],
  },
  {
    slug: 'lumina',
    name: 'Lumina Reader',
    tagline: 'Read anything. Understand everything.',
    category: 'AI reader',
    accent: '#0EA5E9',
    summary:
      'An AI reading companion that turns dense documents into clarity — instant summaries, plain-language explanations, and answers to your questions, generated as you read.',
    features: [
      'AI summaries & key takeaways',
      'Ask-the-document Q&A',
      'Highlight-to-explain',
      'Read-aloud & focus mode',
    ],
    liveUrl: 'https://lumina-reader-khaki.vercel.app',
    metrics: [
      { label: 'Summaries', value: 'Instant' },
      { label: 'Q&A', value: 'Ask anything' },
      { label: 'Read-aloud', value: 'Built-in' },
    ],
    tour: [
      { x: 32, y: 45, label: 'Read with highlight-to-explain' },
      { x: 78, y: 34, label: 'AI summary & key takeaways' },
      { x: 78, y: 78, label: 'Ask the document anything' },
    ],
  },
]
