// A practice area's colour on a workflow's page (style guide §14.2, §14.3):
// the icon tile a step, a tool or an area is drawn with, in its area's hue.
// Only a workflow's own pages draw it. A tool's page takes none of the look.

import type { LucideIcon } from 'lucide-react'
import { IconTile, type IconTileProps } from '@/components/ui/IconTile'
import { FAMILY, familyStyle } from '@/lib/familyColor'
import { AREA_LOOK, stepArea } from '@/lib/workflowLibrary'
import type { PracticeArea, ToolSpec } from '@/lib/tools'
import type { WorkflowStep } from '@/lib/workflow'
import { AREA_ICON, stepIcon, toolIcon } from './toolIcons'

/** The inline style that gives an element, and what is in it, a practice area's colour. Goes with the `FAMILY` class. */
export const areaStyle = (area: PracticeArea) => familyStyle(AREA_LOOK[area].hue)

/** An icon on its area's colour. Decorative: the name beside it says what the thing is. */
export function AreaTile({ area, icon, tone = 'soft', size = 'sm', className }: { area: PracticeArea; icon?: LucideIcon } & Pick<IconTileProps, 'tone' | 'size' | 'className'>) {
  return (
    <span className={`${FAMILY} contents`} style={areaStyle(area)}>
      <IconTile icon={icon ?? AREA_ICON[area]} tone={tone} size={size} className={className} />
    </span>
  )
}

/** A step's tile: its tool's icon, or its kind's. */
export function StepTile({ step, ...props }: { step: Pick<WorkflowStep, 'kind' | 'ref'> } & Pick<IconTileProps, 'tone' | 'size' | 'className'>) {
  return <AreaTile area={stepArea(step)} icon={stepIcon(step)} {...props} />
}

/** A tool's tile, for a row that offers it. */
export function ToolTile({ tool, ...props }: { tool: Pick<ToolSpec, 'id' | 'area'> } & Pick<IconTileProps, 'tone' | 'size' | 'className'>) {
  return <AreaTile area={tool.area} icon={toolIcon(tool)} {...props} />
}
