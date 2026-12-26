import { describe, expect, it } from 'vitest'
import { TRACKS } from '../data/tracks'
import { relevantCredentials } from './relevantCredentials'

const CREDENTIALS = ['ASA', 'FSA', 'ACAS', 'FCAS', 'ACIA', 'FCIA'].map(k => TRACKS.find(t => t.key === k)!)
const keys = (ts: { key: string }[]) => ts.map(t => t.key)

describe('relevantCredentials', () => {
  it('shows only the SOA credentials to a reader studying Exam PA', () => {
    const { shown, hidden } = relevantCredentials(CREDENTIALS, ['PA'], 'DEFAULT')
    expect(keys(shown)).toEqual(['ASA', 'FSA'])
    expect(keys(hidden)).toEqual(['ACAS', 'FCAS', 'ACIA', 'FCIA'])
  })

  it('shows both societies for Exam P, which both require', () => {
    expect(keys(relevantCredentials(CREDENTIALS, ['P'], null).shown)).toEqual(['ASA', 'FSA', 'ACAS', 'FCAS'])
  })

  it('shows the CAS credentials for Exam 5', () => {
    expect(keys(relevantCredentials(CREDENTIALS, ['CAS-5'], null).shown)).toEqual(['ACAS', 'FCAS'])
  })

  it('adds the credential chosen on Your path', () => {
    expect(keys(relevantCredentials(CREDENTIALS, ['PA'], 'ACIA').shown)).toEqual(['ASA', 'FSA', 'ACIA'])
  })

  it('shows every credential to a reader with no exams', () => {
    const { shown, hidden } = relevantCredentials(CREDENTIALS, [], 'DEFAULT')
    expect(shown).toHaveLength(6)
    expect(hidden).toHaveLength(0)
  })
})
