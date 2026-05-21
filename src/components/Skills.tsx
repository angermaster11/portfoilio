import { useRef, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import {
  Brain, Bot, Layers, Cpu, Smile,
  Server, Zap, Code2,
  Globe, FileCode2, Terminal,
  Cloud, Container, GitBranch, Github,
} from 'lucide-react'

import { MotionDiv } from './motion'

type SkillItem = { name: string; icon: React.ComponentType<{ className?: string }> }
type SkillGroup = { title: string; skills: SkillItem[] }

const groups: SkillGroup[] = [
  {
    title: 'AI & ML',
    skills: [
      { name: 'Generative AI', icon: Brain },
      { name: 'Agentic AI', icon: Bot },
      { name: 'Deep Learning', icon: Layers },
      { name: 'Machine Learning', icon: Cpu },
      { name: 'Hugging Face', icon: Smile },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: Server },
      { name: 'FastAPI', icon: Zap },
      { name: 'Python', icon: Code2 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: Globe },
      { name: 'TypeScript', icon: FileCode2 },
      { name: 'JavaScript', icon: Terminal },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS (EC2, S3, Lambda)', icon: Cloud },
      { name: 'Docker', icon: Container },
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: Github },
    ],
  },
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as RefObject<Element>, {
    once: true,
    margin: '-20% 0px',
  })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="skills" className="section-spacing section-padding bg-white">
      <div ref={ref} className="max-w-4xl mx-auto">
        <MotionDiv
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="mt-3 text-3xl sm:text-4xl tracking-tight">
            What I Work With
          </h2>
        </MotionDiv>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {groups.map((group, gi) => (
            <MotionDiv
              key={group.title}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="rounded-2xl border border-line/50 bg-paper p-6"
            >
              <h3 className="text-[15px] font-semibold text-ink/70 tracking-tight">
                {group.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <MotionDiv
                    key={skill.name}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.35, delay: gi * 0.08 + si * 0.04 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  >
                    <div className="skill-badge">
                      <skill.icon className="h-3.5 w-3.5 text-ink/30" />
                      {skill.name}
                    </div>
                  </MotionDiv>
                ))}
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}
