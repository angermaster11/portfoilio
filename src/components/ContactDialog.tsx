import { useState } from 'react'
import { Send, Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from './ui/dialog'
import { Button } from './ui/button'

interface ContactDialogProps {
  children: React.ReactNode
}

export function ContactDialog({ children }: ContactDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus('idle')

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setStatus('success')
        setTimeout(() => setIsOpen(false), 2000)
      } else {
        setStatus('error')
      }
    } catch (error) {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open)
      if (!open) setStatus('idle')
    }}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Send me a message</DialogTitle>
          <DialogDescription>
            I'll get back to you as soon as possible.
          </DialogDescription>
        </DialogHeader>

        {status === 'success' ? (
          <div className="py-10 text-center text-emerald-600">
            <p className="text-lg font-medium">Message sent successfully!</p>
            <p className="text-sm mt-2 opacity-80">Thank you for reaching out.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-[13px] font-medium text-ink/70">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="rounded-xl border border-line/60 bg-paper px-4 py-2.5 text-sm transition-colors focus:border-ink/20 focus:outline-none"
                placeholder="John Doe"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[13px] font-medium text-ink/70">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-xl border border-line/60 bg-paper px-4 py-2.5 text-sm transition-colors focus:border-ink/20 focus:outline-none"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-[13px] font-medium text-ink/70">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="rounded-xl border border-line/60 bg-paper px-4 py-2.5 text-sm transition-colors focus:border-ink/20 focus:outline-none resize-none"
                placeholder="Hi Arju, I'd like to talk about..."
              />
            </div>

            {status === 'error' && (
              <p className="text-sm text-red-500">
                Failed to send message. Please try again.
              </p>
            )}

            <Button type="submit" disabled={isSubmitting} className="mt-2 w-full gap-2">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Message
                </>
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
