import { describe, expect, it } from 'vitest'
import { parseResourceTopics, RESOURCE_TOPICS } from './resourceTopics'

describe('parseResourceTopics', () => {
  it('reads the topics a page names, in the list’s order', () => {
    expect(parseResourceTopics('Artificial intelligence, Climate change')).toEqual(['Climate change', 'Artificial intelligence'])
    expect(parseResourceTopics(' Climate change ')).toEqual(['Climate change'])
  })

  it('files a page under nothing when it names no topic, or one off the list', () => {
    expect(parseResourceTopics(undefined)).toEqual([])
    expect(parseResourceTopics('')).toEqual([])
    expect(parseResourceTopics('Cyber')).toEqual([])
  })

  it('names each topic once', () => {
    expect(new Set(RESOURCE_TOPICS).size).toBe(RESOURCE_TOPICS.length)
  })
})
