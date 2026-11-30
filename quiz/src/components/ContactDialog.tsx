import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  { value: 'bug', label: 'Bug report' },
  { value: 'feature', label: 'Feature request' },
  { value: 'billing', label: 'Billing question' },
  { value: 'content', label: 'Content / exam question' },
  { value: 'general', label: 'General question' },
]

// Outlined fields on the ground (style guide §13.1).
const fieldClass =
  'flex w-full rounded-[14px] border border-border bg-ground px-3.5 py-2.5 text-[16px] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50'

interface ContactDialogProps {
  onClose: () => void
}

export function ContactDialog({ onClose }: ContactDialogProps) {
  const [category, setCategory] = useState('general')
  const [message, setMessage] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const categoryLabel = CATEGORIES.find(c => c.value === category)?.label ?? category
    const subject = encodeURIComponent(`[${categoryLabel}] Actuarial Notes`)
    const body = encodeURIComponent(message)
    const a = document.createElement('a')
    a.href = `mailto:jordan@actuarialnotes.com?subject=${subject}&body=${body}`
    a.click()
    onClose()
  }

  return (
    <Popup onClose={onClose} labelledBy="contact-dialog-title">
      <div>
        <PopupTitle id="contact-dialog-title">Contact us</PopupTitle>
        <p className="mt-1 text-[15px]">
          Your message goes to jordan@actuarialnotes.com, and we'll reply by email.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="contact-category" className="text-[15px] font-semibold">Category</Label>
          <select
            id="contact-category"
            value={category}
            onChange={e => setCategory(e.target.value)}
            className={fieldClass}
          >
            {CATEGORIES.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-message" className="text-[15px] font-semibold">Message</Label>
          <textarea
            id="contact-message"
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Describe your issue or question…"
            rows={5}
            required
            className={cn(fieldClass, 'resize-none h-auto')}
          />
        </div>
        <div className="flex flex-col gap-2.5">
          <Button type="submit" size="main" className="w-full" disabled={!message.trim()}>
            Send message
          </Button>
          <Button type="button" variant="edge" size="lg" className="w-full text-[17px]" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Popup>
  )
}
