import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { ProExtension } from '@/lib/proExtension'

/**
 * The account's Pro extensions (docs/pro-extensions.md), newest first, and a
 * way to dismiss one's notice. A database without the table yet reads as none.
 */
export function useProExtensions(userId: string | null): {
  rows: ProExtension[]
  markSeen: (id: string) => void
} {
  const [rows, setRows] = useState<ProExtension[]>([])

  useEffect(() => {
    if (!userId) { setRows([]); return }
    let cancelled = false
    supabase
      .from('pro_extensions')
      .select('id, new_end, through_date, exam_id, sitting_start, sitting_end, note, created_at, seen_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(5)
      .then(({ data, error }: { data: unknown[] | null; error: { message: string } | null }) => {
        if (cancelled) return
        if (error) {
          console.warn('useProExtensions:', error.message)
          setRows([])
          return
        }
        setRows((data ?? []) as ProExtension[])
      })
    return () => { cancelled = true }
  }, [userId])

  const markSeen = useCallback((id: string) => {
    const at = new Date().toISOString()
    setRows(prev => prev.map(r => (r.id === id ? { ...r, seen_at: at } : r)))
    void supabase.rpc('mark_pro_extension_seen', { p_id: id }).then(({ error }: { error: { message: string } | null }) => {
      if (error) console.warn('mark_pro_extension_seen:', error.message)
    })
  }, [])

  return { rows, markSeen }
}
