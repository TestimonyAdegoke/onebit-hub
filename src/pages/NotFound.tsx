import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import { Button } from '../components/ui/button.tsx'
import { NodeBackdrop } from '../components/shared/NodeBackdrop.tsx'
import { DecodeText } from '../components/shared/DecodeText.tsx'
import { Mark } from '../components/shared/Logo.tsx'

export function NotFoundPage() {
  return (
    <section className="relative -mt-24 flex min-h-screen items-center justify-center overflow-hidden bg-ink-950 px-4 pt-24 text-center">
      <NodeBackdrop className="opacity-90" maxNodes={90} />
      <div
        className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_50%_40%,rgba(90,79,224,0.15),transparent_60%)]"
        aria-hidden
      />
      <div className="relative max-w-md space-y-6">
        <div className="flex justify-center">
          <span className="animate-floaty inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            <Mark size={40} />
          </span>
        </div>
        <p className="font-mono text-7xl font-bold text-white md:text-8xl">
          <span className="grad-text">
            <DecodeText text="404" speed={70} />
          </span>
        </p>
        <h1 className="font-heading text-2xl font-bold text-white md:text-3xl">This bit went missing.</h1>
        <p className="text-white/60">
          The page you're looking for doesn't exist or has moved. Move your cursor — the network's still live.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link to="/" className="inline-flex items-center gap-2">
              <Home size={16} /> Back to Home
            </Link>
          </Button>
          <Button asChild variant="secondary" className="border-white/30 text-white hover:bg-white/10">
            <Link to="/contact" className="inline-flex items-center gap-2">
              <ArrowLeft size={16} /> Contact us
            </Link>
          </Button>
        </div>
        <div className="border-t border-white/10 pt-6">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-white/40">Jump to</p>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            {[
              { to: '/build/projects', label: 'Build' },
              { to: '/learn/individuals', label: 'Learn' },
              { to: '/bridge', label: 'Bridge' },
              { to: '/about', label: 'About' },
            ].map((l, i, arr) => (
              <span key={l.to} className="flex items-center gap-2">
                <Link to={l.to} className="text-indigo-300 transition hover:text-white">
                  {l.label}
                </Link>
                {i < arr.length - 1 && <span className="text-white/20">·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
