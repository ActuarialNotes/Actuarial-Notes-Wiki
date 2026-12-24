import { ClipboardList, Code2, Database, ListChecks, Users, type LucideIcon } from 'lucide-react'
import { ProjectViewNav } from '@/components/project/ProjectViewNav'
import { TEAM_VIEW_LABEL, teamViewsFor, type TeamView } from '@/lib/teamProjects'

const VIEW_ICON: Record<TeamView, LucideIcon> = {
  brief: ClipboardList,
  tasks: ListChecks,
  data: Database,
  code: Code2,
  team: Users,
}

/** A team project's views, in the row every project has (`ProjectViewNav`). */
export function TeamViewNav({ value, onChange, canEdit }: {
  value: TeamView
  onChange: (view: TeamView) => void
  canEdit: boolean
}) {
  const items = teamViewsFor(canEdit).map(view => ({ value: view, label: TEAM_VIEW_LABEL[view], icon: VIEW_ICON[view] }))
  return <ProjectViewNav items={items} value={value} onChange={onChange} testId="team-view-nav" />
}
