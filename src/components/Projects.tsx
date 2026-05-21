import { useMemo, useRef, type RefObject } from 'react'
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

import { Button } from './ui/button'
import { MotionDiv } from './motion'

type Project = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  highlight: string
  githubUrl: string
  deployUrl: string
}

const projects: Project[] = [
  {
    title: 'ORBLISS',
    subtitle: 'AI-Powered Cloud Deployment CLI',
    description:
      'Deploy apps to the cloud using plain English. ORBLISS uses AI agents to auto-generate Dockerfiles, CI/CD pipelines, and handle deployment debugging — all from your terminal.',
    tags: ['AI Agents', 'DevOps', 'CLI', 'Docker', 'Cloud Infra', 'LangChain'],
    highlight: 'One of the few student projects in AI infrastructure automation.',
    githubUrl: 'https://github.com/angermaster11',
    deployUrl: 'https://example.com',
  },
  {
    title: 'AI REVISER',
    subtitle: 'Personalized AI Revision Companion',
    description:
      'An AI study companion that remembers your notes, adapts to how you learn, and quizzes you using spaced repetition. Features Graph RAG, voice AI, and Notion integration.',
    tags: ['Graph RAG', 'Voice AI', 'LangGraph', 'Long-Term Memory', 'Notion API'],
    highlight: 'Actual AI product thinking — not a tutorial clone.',
    githubUrl: 'https://github.com/angermaster11',
    deployUrl: 'https://example.com',
  },
  {
    title: 'COSMO AI',
    subtitle: 'University Management AI Platform',
    description:
      'Role-based AI assistant for campus management — attendance, scheduling, notices, student records through natural conversation. WebRTC voice mode and multi-agent orchestration.',
    tags: ['LangGraph', 'FastAPI', 'RAG', 'WebRTC', 'Voice AI', 'Supabase'],
    highlight: 'Multi-agent orchestration for a campus-scale AI assistant.',
    githubUrl: 'https://github.com/angermaster11/COSMO_AI_v2',
    deployUrl: 'https://example.com',
  },
]

type ProjectCardProps = {
  project: Project
  index: number
  isInView: boolean
}

function ProjectCard({ project, index, isInView }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion() ?? false
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    rotateX.set(((y - rect.height / 2) / rect.height) * -3)
    rotateY.set(((x - rect.width / 2) / rect.width) * 3)
  }

  const onLeave = () => { rotateX.set(0); rotateY.set(0) }

  return (
    <MotionDiv
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
    >
      <MotionDiv
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        className="card-clean rounded-2xl overflow-hidden group"
      >
        <div className="p-8 sm:p-10">
          {/* Header row */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-[13px] font-mono text-ink/25">
              0{index + 1}
            </span>
            <div className="h-px flex-1 bg-line/50" />
          </div>

          <p className="mt-5 section-label">{project.subtitle}</p>
          <h3 className="mt-2 text-2xl sm:text-3xl tracking-tight text-ink">{project.title}</h3>
          <p className="mt-4 text-[14px] leading-[1.8] text-ink/45 max-w-xl">{project.description}</p>

          <p className="mt-4 text-[13px] italic text-ink/30 border-l-2 border-line pl-3">
            {project.highlight}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line/50 bg-paper px-2.5 py-1 text-[11px] text-ink/40"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="sm">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="gap-2"
              >
                <Github className="h-3.5 w-3.5" /> Source
              </a>
            </Button>
            <Button asChild size="sm" variant="outline" className="group/btn">
              <a
                href={project.deployUrl}
                target="_blank"
                rel="noreferrer"
                className="gap-2"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Demo
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </Button>
          </div>
        </div>
      </MotionDiv>
    </MotionDiv>
  )
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as RefObject<Element>, {
    once: true,
    margin: '-10% 0px',
  })
  const shouldReduceMotion = useReducedMotion() ?? false
  const displayedProjects = useMemo(() => projects, [])

  return (
    <section id="projects" className="section-spacing section-padding">
      <div ref={ref} className="max-w-4xl mx-auto">
        <p className="section-label">Projects</p>
        <h2 className="mt-3 text-3xl sm:text-4xl tracking-tight">
          Things I&apos;ve Built
        </h2>
        <p className="mt-3 text-[15px] text-ink/35">
          Real products with real AI — not tutorial clones.
        </p>

        <div className="mt-12 grid gap-8">
          {displayedProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView || shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
