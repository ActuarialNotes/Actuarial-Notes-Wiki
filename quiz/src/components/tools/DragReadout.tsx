/** The number over the finger that covers its box while it is dragged (`useValueDrag`). */
export function DragReadout({ text }: { text: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute bottom-full right-0 z-20 mb-2 whitespace-nowrap rounded-[10px] bg-foreground px-3 py-1.5 text-[20px] font-bold leading-tight tabular-nums text-ground" data-testid="drag-readout">
      {text}
    </span>
  )
}
