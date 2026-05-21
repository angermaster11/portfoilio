import { useRef, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { MapPin, GraduationCap, Cpu } from 'lucide-react'

import { MotionDiv } from './motion'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as RefObject<Element>, {
    once: true,
    margin: '-20% 0px',
  })
  const shouldReduceMotion = useReducedMotion()

  const initial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
  const animate = isInView ? { opacity: 1, y: 0 } : initial

  return (
    <section id="about" className="section-spacing section-padding">
      <div ref={ref} className="max-w-4xl mx-auto">
        <MotionDiv
          initial={initial}
          animate={animate}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="section-label">About</p>
          <h2 className="mt-3 text-3xl sm:text-4xl tracking-tight">
            Arju Srivastava
          </h2>
        </MotionDiv>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <MotionDiv
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <p className="text-base leading-[1.8] text-ink/55">
              I&apos;m a developer obsessed with Agentic AI and building systems that
              go beyond demos. From CLI tools that deploy apps with one sentence to
              AI companions that remember your study notes — I love turning ideas
              into things people actually use.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] text-ink/55 shadow-subtle">
                <GraduationCap className="h-3.5 w-3.5 text-ink/30" /> GLA University
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] text-ink/55 shadow-subtle">
                <MapPin className="h-3.5 w-3.5 text-ink/30" /> Mathura, UP
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] text-ink/55 shadow-subtle">
                <Cpu className="h-3.5 w-3.5 text-ink/30" /> AIML &amp; IoT
              </span>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="card-clean rounded-2xl p-8"
          >
            <p className="section-label">Snapshot</p>
            <h3 className="mt-3 text-xl tracking-tight text-ink">
              Pre-Final Year · 2023–Present
            </h3>
            <div className="mt-6 space-y-3 text-[14px] text-ink/45 leading-relaxed">
              <p>Building agentic tools for infra &amp; education.</p>
              <p>Focused on language-driven deployments and memory-first AI.</p>
              <p>Based in Mathura, collaborating across India.</p>
            </div>
            {/* Mini stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: '10+', l: 'Projects' },
                { v: '8+', l: 'Tech Stacks' },
                { v: 'AI/ML', l: 'Focus' },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <p className="text-2xl font-semibold text-ink font-sans tracking-tight">{s.v}</p>
                  <p className="text-[11px] text-ink/30 mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  )
}
