// The way across between the Study Guides tab's two pages — the exam ladder
// (`/wiki`) and the Resources shelf (`/wiki/resources`). Both are in Learn, and
// the navigation lists neither, so each page carries a row leading to the other:
// an icon, the page's name, how many entries it holds and a chevron
// (`ui/ListPanel.tsx`). Study Guides' home draws it inside its group of guide
// rows (`StudyGuidesPageListRow`).

import { IconTile } from '@/components/ui/IconTile'
import { GraduationCap, LibraryBig } from 'lucide-react'
import { ListRow } from '@/components/ui/ListPanel'
import { RESOURCES_ROUTE, type StudyGuidesSection } from '@/lib/wikiRoutes'

const PAGES: Record<StudyGuidesSection, { to: string; title: string; Icon: typeof GraduationCap }> = {
  exams: { to: '/wiki', title: 'Study Guides', Icon: GraduationCap },
  resources: { to: RESOURCES_ROUTE, title: 'Resources', Icon: LibraryBig },
}

/** The row opening the Study Guides page `page`, with how many entries it holds. */
export function StudyGuidesPageListRow({ page, count }: { page: StudyGuidesSection; count?: number }) {
  const { to, title, Icon } = PAGES[page]
  return (
    <ListRow
      to={to}
      data-testid={`study-guides-link-${page}`}
      icon
      leading={<IconTile icon={Icon} tone="soft" size="sm" />}
      title={title}
      trailing={count ? <span className="text-[15px] tabular-nums">{count}</span> : undefined}
    />
  )
}
