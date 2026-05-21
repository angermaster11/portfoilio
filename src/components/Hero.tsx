import { motion, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, ArrowDown, Download } from 'lucide-react'
import { ContactDialog } from './ContactDialog'

const PROFILE_PHOTO =
  'https://media.licdn.com/dms/image/v2/D5603AQH8t5X_ebgtxA/profile-displayphoto-scale_400_400/B56Z416ikUGsAg-/0/1779021003204?e=1781136000&v=beta&t=V4e-ooUt_rDH2HWX4HBKXFcXCveCZ_4dYBbnNshyBDs'

const heroItems = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 bg-grid-dot bg-[length:24px_24px] opacity-40" />

      {/* Content — centered */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: shouldReduceMotion
              ? { duration: 0.2 }
              : { staggerChildren: 0.1, delayChildren: 0.15 },
          },
        }}
        className="relative text-center px-6 max-w-2xl mx-auto"
      >
        {/* Profile photo */}
        <motion.div variants={heroItems} className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-ink/10 to-transparent" />
            <img
              src={PROFILE_PHOTO}
              alt="Arju Srivastava"
              className="relative h-32 w-32 rounded-full object-cover border-[3px] border-white shadow-lift"
            />
          </div>
        </motion.div>

        {/* Status pill */}
        <motion.div variants={heroItems} className="mt-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-medium text-ink/50 shadow-subtle">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Open to opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={heroItems}
          className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-serif tracking-tight text-ink leading-[1.1]"
        >
          Arju Srivastava
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={heroItems}
          className="mt-3 text-lg font-medium text-ink/40"
        >
          AI &amp; IIoT Developer
        </motion.p>

        {/* Description */}
        <motion.p
          variants={heroItems}
          className="mt-5 text-[15px] text-ink/40 leading-relaxed max-w-md mx-auto"
        >
          Specializing in agentic AI, cloud infrastructure, and building
          intelligent systems that solve real-world problems.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={heroItems} className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center rounded-full bg-ink text-white text-sm font-medium px-7 py-3 transition-all hover:bg-ink/85 hover:shadow-lift active:scale-[0.97]"
          >
            View Projects
          </a>
          <ContactDialog>
            <button className="inline-flex items-center gap-2 rounded-full border border-line text-ink/55 text-sm font-medium px-7 py-3 transition-all hover:border-ink/20 hover:text-ink active:scale-[0.97]">
              <Download className="h-3.5 w-3.5" /> Contact Me
            </button>
          </ContactDialog>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={heroItems}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <a
            href="https://github.com/angermaster11"
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink/35 transition-all hover:border-ink/20 hover:text-ink hover:shadow-subtle"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/arju-srivastava-62a552403/"
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink/35 transition-all hover:border-ink/20 hover:text-ink hover:shadow-subtle"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ink/20"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
