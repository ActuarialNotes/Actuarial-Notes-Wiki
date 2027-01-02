import { describe, expect, it, vi } from 'vitest'
import * as server from '../../../supabase/functions/_shared/proPlans.ts'
import * as invoice from '../../../supabase/functions/_shared/invoiceDetails.ts'
import { PRO_PLANS, openingPlan, planEnd, planMonthly, planName, planTerms, planThroughExam, proPlan } from './proPlans'
import { invoiceExamChoices, invoiceExamName } from './invoiceExams'
import { MAX_DETAIL, invoiceAmount, invoiceCovers } from './proInvoices'

vi.mock('@/lib/supabase', () => ({ supabase: {} }))

const at = (y: number, m: number, d: number, h = 15) => new Date(y, m - 1, d, h)

describe('the plans', () => {
  it('charge what the page prints', () => {
    expect(server.PRO_PLANS).toEqual(PRO_PLANS)
  })
  it('cost less a month the longer they are', () => {
    const monthly = PRO_PLANS.map(p => p.cents / p.months)
    expect([...monthly].sort((a, b) => b - a)).toEqual(monthly)
    expect(new Set(monthly).size).toBe(monthly.length)
  })
  it('are printed with what they renew at', () => {
    expect(PRO_PLANS.map(planName)).toEqual(['1 month', '3 months', '6 months', '1 year'])
    expect(planMonthly({ id: 'three_months', months: 3, cents: 2500 })).toBe('$8.33 a month')
    expect(planTerms({ id: 'six_months', months: 6, cents: 4500 })).toBe('$45 today, then every 6 months until you cancel.')
    expect(planTerms({ id: 'year', months: 12, cents: 8500 })).toBe('$85 today, then every year until you cancel.')
  })
  it('end on the month’s last day when the day doesn’t exist', () => {
    expect(planEnd(proPlan('three_months')!, at(2026, 11, 30)).toDateString()).toBe(new Date(2027, 1, 28).toDateString())
  })
})

describe('the plan the page opens on', () => {
  it('is the shortest that runs past the exam', () => {
    expect(planThroughExam('2027-01-20', at(2027, 1, 2))?.id).toBe('month')
    expect(planThroughExam('2027-03-14', at(2027, 1, 2))?.id).toBe('three_months')
    expect(planThroughExam('2027-05-01', at(2027, 1, 2))?.id).toBe('six_months')
  })
  it('doesn’t count a plan that ends on the exam’s own day', () => {
    expect(planThroughExam('2027-04-02', at(2027, 1, 2))?.id).toBe('six_months')
  })
  it('has nothing to say without a date ahead, or with one over a year off', () => {
    expect(planThroughExam(null, at(2027, 1, 2))).toBeNull()
    expect(planThroughExam('2027-01-01', at(2027, 1, 2))).toBeNull()
    expect(planThroughExam('2028-05-01', at(2027, 1, 2))).toBeNull()
  })
  it('is the one asked for first, and 6 months with nothing to go on', () => {
    expect(openingPlan('year', '2027-01-20', at(2027, 1, 2))).toBe('year')
    expect(openingPlan('bogus', null, at(2027, 1, 2))).toBe('six_months')
  })
})

describe('checkout', () => {
  it('sells the month to a page that names no plan, and nothing to one that names a wrong one', () => {
    expect(server.requestedPlan(undefined)?.id).toBe('month')
    expect(server.requestedPlan('year')?.cents).toBe(8500)
    expect(server.requestedPlan('weekly')).toBeNull()
  })
  it('only reuses a Stripe price that charges exactly the plan', () => {
    const plan = server.PRO_PLANS[2]
    const price = { unit_amount: 4500, currency: 'usd', product: 'prod_1', recurring: { interval: 'month', interval_count: 6 } }
    expect(server.priceMatchesPlan(price, plan, 'prod_1', 'usd')).toBe(true)
    expect(server.priceMatchesPlan({ ...price, unit_amount: 4000 }, plan, 'prod_1', 'usd')).toBe(false)
    expect(server.priceMatchesPlan({ ...price, product: 'prod_2' }, plan, 'prod_1', 'usd')).toBe(false)
    expect(server.priceMatchesPlan({ ...price, recurring: { interval: 'month', interval_count: 3 } }, plan, 'prod_1', 'usd')).toBe(false)
  })
})

describe('the exam on an invoice', () => {
  const page = (examId: string, fileName: string) => ({ examId, fileName })
  const p = page('P-1', 'Exam P-1 (SOA).md'), five = page('5', 'Exam 5 (CAS).md'), disc = page('DISC-DA', 'DISC-DA (CAS).md')
  it('is named with its body, as an employer’s form would', () => {
    expect([p, five, disc].map(invoiceExamName)).toEqual(['Exam P (SOA)', 'Exam 5 (CAS)', 'DISC-DA (CAS)'])
  })
  it('lists the reader’s own first and every other once', () => {
    const { own, others } = invoiceExamChoices([five, p, disc, p], [five])
    expect(own).toEqual(['Exam 5 (CAS)'])
    expect([...others].sort()).toEqual(['DISC-DA (CAS)', 'Exam P (SOA)'])
  })
  it('is printed first, as what the materials are for', () => {
    const update = invoice.customerInvoiceUpdate({ exam: 'Exam P (SOA)', name: 'Ada', employer: 'Mutual', reference: '' })
    expect(update.invoice_settings.custom_fields).toEqual([{ name: 'Study materials for', value: 'Exam P (SOA)' }, { name: 'Employer', value: 'Mutual' }])
  })
})

describe('invoice details', () => {
  it('go to Stripe and come back the same', () => {
    const details = invoice.readInvoiceDetails({ exam: 'Exam P (SOA)', name: ' Ada  Lovelace ', employer: 'Analytical Mutual', reference: 'PO 1843' })!
    expect(details).toEqual({ exam: 'Exam P (SOA)', name: 'Ada Lovelace', employer: 'Analytical Mutual', reference: 'PO 1843' })
    const update = invoice.customerInvoiceUpdate(details)
    expect(invoice.detailsOfCustomer({ name: update.name, invoice_settings: update.invoice_settings as never })).toEqual(details)
  })
  it('clear what was there when emptied, and are left alone when not sent', () => {
    expect(invoice.customerInvoiceUpdate({ exam: '', name: '', employer: '', reference: '' })).toEqual({ name: '', invoice_settings: { custom_fields: '' } })
    expect(invoice.readInvoiceDetails(undefined)).toBeNull()
  })
  it('are held to Stripe’s length on both sides', () => {
    expect(invoice.MAX_DETAIL).toBe(MAX_DETAIL)
    expect(invoice.readInvoiceDetails({ employer: 'x'.repeat(500), name: 7 })).toEqual({ exam: '', name: '', employer: 'x'.repeat(140), reference: '' })
  })
  it('print an invoice’s amount and what it covers', () => {
    expect(invoiceAmount({ amount: 4500, currency: 'usd' })).toBe('$45.00')
    expect(invoiceCovers({ periodStart: '2027-01-02T18:00:00Z', periodEnd: '2027-07-02T18:00:00Z' })).toBe('Pro, Jan 2, 2027 to Jul 2, 2027')
    expect(invoiceCovers({ periodStart: null, periodEnd: null })).toBe('Pro')
  })
})
