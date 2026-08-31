import type { ReactNode } from 'react'
import { AuraMockup } from './mockups/AuraMockup.tsx'
import { AttendMockup } from './mockups/AttendMockup.tsx'
import { MontessaMockup } from './mockups/MontessaMockup.tsx'
import { LuminaMockup } from './mockups/LuminaMockup.tsx'

/** Shared map of project slug → demo mockup (used by the Build page and Home). */
export const PROJECT_MOCKUPS: Record<string, { node: ReactNode; tone: 'light' | 'dark' }> = {
  aura: { node: <AuraMockup />, tone: 'dark' },
  attendos: { node: <AttendMockup />, tone: 'light' },
  montessa: { node: <MontessaMockup />, tone: 'light' },
  lumina: { node: <LuminaMockup />, tone: 'light' },
}
