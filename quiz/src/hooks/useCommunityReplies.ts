import { useEffect, useState } from 'react'
import { parseReplies, repliesUrl, type RepliesAnswer } from '@/lib/community/replies'

export type RepliesState = RepliesAnswer & { status: 'loading' | 'ready' }

/**
 * A post's top replies, fetched when its popup opens (`/api/community-replies`).
 * Nothing is fetched for a post with no comments: there is nothing to read.
 */
export function useCommunityReplies(postId: string, comments: number): RepliesState {
  const [state, setState] = useState<RepliesState>(() =>
    comments > 0 ? { replies: [], unavailable: false, status: 'loading' } : { replies: [], unavailable: false, status: 'ready' },
  )
  useEffect(() => {
    if (comments <= 0) return
    const controller = new AbortController()
    fetch(repliesUrl(postId), { signal: controller.signal })
      .then(r => (r.ok ? r.json() : null))
      .then(json => setState({ ...parseReplies(json, postId), status: 'ready' }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ replies: [], unavailable: true, status: 'ready' })
      })
    return () => controller.abort()
  }, [postId, comments])
  return state
}
