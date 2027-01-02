// What a reader can have printed on their invoice for an employer to pay them
// back: on Upgrade before paying, and in Settings' Invoices for the next ones.

import { useId } from 'react'
import { MAX_DETAIL, type InvoiceDetails } from '@/lib/proInvoices'

const FIELD = 'h-12 w-full rounded-[14px] border-[1.5px] border-border bg-ground px-3.5 text-base text-foreground placeholder:text-foreground/60 focus-visible:border-foreground focus-visible:outline-none disabled:opacity-50'

const FIELDS: { key: keyof InvoiceDetails; label: string; autoComplete: string; placeholder?: string }[] = [
  { key: 'name', label: 'Your name', autoComplete: 'name' },
  { key: 'employer', label: 'Employer', autoComplete: 'organization' },
  { key: 'reference', label: 'Reference (optional)', autoComplete: 'off', placeholder: 'Cost centre or PO number' },
]

export function InvoiceFields({ value, onChange, disabled }: {
  value: InvoiceDetails
  onChange: (next: InvoiceDetails) => void
  disabled?: boolean
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-3.5">
      {FIELDS.map(({ key, label, autoComplete, placeholder }) => (
        <div key={key} className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-${key}`} className="text-[15px] font-semibold">{label}</label>
          <input
            id={`${id}-${key}`}
            value={value[key]}
            onChange={e => onChange({ ...value, [key]: e.target.value })}
            autoComplete={autoComplete}
            placeholder={placeholder}
            maxLength={MAX_DETAIL}
            disabled={disabled}
            className={FIELD}
          />
        </div>
      ))}
    </div>
  )
}
