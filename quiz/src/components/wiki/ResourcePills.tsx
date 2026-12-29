// The metadata pill: a supporting fact, muted (docs/style-guide.md §3).

export function MetaPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
      {children}
    </span>
  )
}
