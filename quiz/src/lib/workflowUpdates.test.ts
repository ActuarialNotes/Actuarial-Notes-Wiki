import { describe, expect, it } from 'vitest'
import { SIGNUP_STORAGE_KEY, isEmailLike, leaveToken, normalizeEmail, readJoinResult, readStoredSignup, writeStoredSignup } from './workflowUpdates'

const TOKEN = '3f2b8c1e-9a4d-4e6f-8b2a-1c3d5e7f9a0b'

function memory(): Storage {
  const m = new Map<string, string>()
  return {
    getItem: k => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
    removeItem: k => void m.delete(k),
    clear: () => m.clear(),
    key: i => [...m.keys()][i] ?? null,
    get length() { return m.size },
  }
}

describe('isEmailLike', () => {
  it('takes an address as the database will, trimmed and in lower case', () => {
    expect(normalizeEmail('  Ada@Example.COM ')).toBe('ada@example.com')
    expect(isEmailLike(' ada@example.com ')).toBe(true)
    expect(isEmailLike('a.b+c@sub.example.ca')).toBe(true)
  })
  it('refuses what the database would', () => {
    for (const bad of ['', 'ada', 'ada@', '@example.com', 'ada@example', 'a da@example.com', `${'a'.repeat(250)}@x.co`]) {
      expect(isEmailLike(bad)).toBe(false)
    }
  })
})

describe('leaveToken', () => {
  it('reads a token off a link, and nothing else', () => {
    expect(leaveToken(TOKEN.toUpperCase())).toBe(TOKEN)
    expect(leaveToken(` ${TOKEN} `)).toBe(TOKEN)
    expect(leaveToken('nope')).toBeNull()
    expect(leaveToken(null)).toBeNull()
  })
})

describe('readJoinResult', () => {
  it('reads the address and a token when one came back', () => {
    expect(readJoinResult({ email: 'ada@example.com', token: TOKEN })).toEqual({ email: 'ada@example.com', token: TOKEN })
    expect(readJoinResult({ email: 'ada@example.com', token: null })).toEqual({ email: 'ada@example.com', token: null })
    expect(readJoinResult({ email: 'ada@example.com', token: 'x' })).toEqual({ email: 'ada@example.com', token: null })
  })
  it('is null for anything without an address', () => {
    expect(readJoinResult(null)).toBeNull()
    expect(readJoinResult('ada@example.com')).toBeNull()
    expect(readJoinResult({ token: TOKEN })).toBeNull()
  })
})

describe('the stored sign-up', () => {
  it('is written, read back and removed', () => {
    const s = memory()
    expect(readStoredSignup(s)).toBeNull()
    writeStoredSignup(s, { email: 'ada@example.com', token: TOKEN })
    expect(readStoredSignup(s)).toEqual({ email: 'ada@example.com', token: TOKEN })
    writeStoredSignup(s, null)
    expect(readStoredSignup(s)).toBeNull()
  })
  it('survives a corrupt value and blocked storage', () => {
    const s = memory()
    s.setItem(SIGNUP_STORAGE_KEY, '{not json')
    expect(readStoredSignup(s)).toBeNull()
    const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') }, removeItem: () => {} }
    expect(readStoredSignup(blocked)).toBeNull()
    expect(() => writeStoredSignup(blocked, { email: 'a@b.co', token: null })).not.toThrow()
  })
})
