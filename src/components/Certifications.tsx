import { useRef, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Award, Maximize2 } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog'
import { MotionDiv } from './motion'

const certificateImage =
  'https://media.licdn.com/dms/image/v2/D562DAQHFqoggIgddSQ/profile-treasury-image-shrink_1280_1280/B56Z46Vw5jJcAY-/0/1779095244631?e=1779998400&v=beta&t=G2F4B3fXxKRykFkZlDN-wT-zaT8Ddb--PL9rm9zjOxo'
const skillCredImage =
  'https://media.licdn.com/dms/image/v2/D562DAQESTXXqgIR14A/profile-treasury-image-shrink_1280_1280/B56Z46arVgHUAY-/0/1779096532592?e=1779998400&v=beta&t=6MgTeDtSFHbde32YMut8K2DMFNo1nc7AFwaxxgJ4GCY'

const certs = [
  {
    title: 'Python in Machine Learning',
    issuer: 'Coding Blocks',
    date: 'August 2025',
    image: certificateImage,
  },
  {
    title: 'Data Analyst Micro Experience',
    issuer: 'SkillCred',
    date: 'Jul 2024',
    description:
      "Completed a real-world D2C analytics project through SkillCred's industry program.",
    image: skillCredImage,
  },
]

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as RefObject<Element>, {
    once: true,
    margin: '-15% 0px',
  })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="certifications" className="section-spacing section-padding">
      <div ref={ref} className="max-w-4xl mx-auto">
        <MotionDiv
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Certifications</p>
          <h2 className="mt-3 text-3xl sm:text-4xl tracking-tight">
            Credentials
          </h2>
        </MotionDiv>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {certs.map((cert, index) => (
            <MotionDiv
              key={cert.title}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-clean rounded-2xl p-6 group"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-paper">
                  <Award className="h-4 w-4 text-ink/35" />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-ink tracking-tight">
                    {cert.title}
                  </h3>
                  <p className="text-[12px] text-ink/35">{cert.issuer} · {cert.date}</p>
                </div>
              </div>

              {cert.description && (
                <p className="mt-4 text-[13px] text-ink/40 leading-relaxed">{cert.description}</p>
              )}

              <Dialog>
                <DialogTrigger asChild>
                  <button className="mt-5 relative w-full overflow-hidden rounded-xl border border-line/40 bg-paper p-1 group/img">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="h-40 w-full rounded-lg object-cover transition-transform duration-500 group-hover/img:scale-[1.02]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-white/60 rounded-xl">
                      <Maximize2 className="h-5 w-5 text-ink/50" />
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle>{cert.title}</DialogTitle>
                  </DialogHeader>
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    className="w-full rounded-2xl object-cover"
                  />
                </DialogContent>
              </Dialog>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}
