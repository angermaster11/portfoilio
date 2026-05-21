import { useRef, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react'

import { MotionDiv } from './motion'

const links = [
  { icon: Mail, label: 'Email', value: 'angermaster11@gmail.com', href: 'mailto:angermaster11@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 99348 19627', href: 'tel:+919934819627' },
  { icon: Linkedin, label: 'LinkedIn', value: 'arju-srivastava', href: 'https://linkedin.com/in/arju-srivastava-62a552403/', external: true },
  { icon: Github, label: 'GitHub', value: 'angermaster11', href: 'https://github.com/angermaster11', external: true },
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as RefObject<Element>, {
    once: true,
    margin: '-15% 0px',
  })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="contact" className="section-spacing section-padding bg-white">
      <MotionDiv
        ref={ref}
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="section-label">Contact</p>
        <h2 className="mt-3 text-3xl sm:text-4xl tracking-tight">
          Let&apos;s Build Something
        </h2>
        <p className="mt-4 text-[15px] text-ink/35 max-w-md mx-auto">
          Open to internships, collaborations, and interesting ideas.
        </p>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 text-left">
          {links.map((link, index) => (
            <MotionDiv
              key={link.label}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <a
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-line/50 bg-paper p-4 transition-all duration-300 hover:border-line hover:shadow-card"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white">
                  <link.icon className="h-4 w-4 text-ink/30 group-hover:text-ink/60 transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-ink/30 uppercase tracking-widest">{link.label}</p>
                  <p className="mt-0.5 text-[14px] font-medium text-ink/60 group-hover:text-ink transition-colors truncate">
                    {link.value}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink/15 transition-all group-hover:text-ink/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MotionDiv>
          ))}
        </div>
      </MotionDiv>
    </section>
  )
}
