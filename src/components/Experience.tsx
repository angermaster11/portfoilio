import { useRef, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Briefcase, Building2, BarChart3 } from 'lucide-react'

import { MotionDiv } from './motion'

const experiences = [
  {
    role: 'Backend Developer Intern',
    company: 'MecFinders Pvt. Ltd.',
    icon: Briefcase,
    meta: 'Startup · Sep 2025 – Present',
    location: 'Remote',
    summary:
      'Joined early-stage startup MecFinders and independently handled the entire backend from scratch. Built using Node.js — designed the architecture, APIs, and managed deployment.',
  },
  {
    role: 'Head of Tech Cell',
    company: 'CSED Club · GLA University',
    icon: Building2,
    meta: 'Sep 2024 – Dec 2025 · 1 yr 4 mos',
    location: 'Mathura, UP',
    summary:
      'Led the Tech Cell at CSED Club GLAU, fostering a passion for AIML and IoT among students. Managed club activities, ensuring a collaborative environment for learning and innovation.',
  },
  {
    role: 'Data Analyst Micro Internship',
    company: 'SkillCred',
    icon: BarChart3,
    meta: 'Jun 2024 – Jul 2024 · 2 months',
    location: 'Remote',
    summary:
      'Worked on a real-world D2C e-commerce analytics case benchmarking fulfilment centre costs. Gained skills in warehousing analytics and business data interpretation.',
    skills: ['Data Analysis', 'Microsoft Excel'],
  },
]

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as RefObject<Element>, {
    once: true,
    margin: '-15% 0px',
  })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="experience" className="section-spacing section-padding bg-white">
      <div ref={ref} className="max-w-3xl mx-auto">
        <MotionDiv
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Experience</p>
          <h2 className="mt-3 text-3xl sm:text-4xl tracking-tight">
            Where I&apos;ve Worked
          </h2>
        </MotionDiv>

        <div className="relative mt-12 ml-4">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />

          <div className="space-y-10">
            {experiences.map((item, index) => (
              <MotionDiv
                key={item.role}
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-10"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-ink/15 bg-paper">
                  <div className="h-[5px] w-[5px] rounded-full bg-ink/30" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-paper">
                    <item.icon className="h-4 w-4 text-ink/35" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[16px] font-semibold text-ink tracking-tight">{item.role}</h3>
                    <p className="mt-0.5 text-[13px] font-medium text-ink/45">{item.company}</p>
                    <p className="mt-1 text-[12px] text-ink/30">{item.meta} · {item.location}</p>
                    <p className="mt-3 text-[14px] leading-[1.7] text-ink/45">{item.summary}</p>
                    {item.skills && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.skills.map((s) => (
                          <span key={s} className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-[11px] text-ink/35">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
