import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="section-padding py-8 border-t border-line/40">
      <div className="flex flex-col items-center justify-between gap-4 text-[13px] text-ink/30 sm:flex-row">
        <span>
          Designed &amp; Built by{' '}
          <span className="text-ink/50 font-medium">Arju Srivastava</span>
          {' '}· 2025
        </span>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/angermaster11"
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line/50 bg-white transition-all hover:border-line hover:shadow-subtle hover:text-ink/60"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://linkedin.com/in/arju-srivastava-62a552403/"
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line/50 bg-white transition-all hover:border-line hover:shadow-subtle hover:text-ink/60"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
