// The Credential Path page's `%%credit-checker%%` line: one row that opens
// Your path at its credential, where each credential shows how much of it the
// reader has and Help me choose suggests one (`stores/yourPath.ts`).

import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { useYourPath } from '@/stores/yourPath'

export default function CreditCheckerRow() {
  const show = useYourPath(s => s.show)
  return (
    <ListPanel className="not-prose my-6">
      <ListRow
        title="Choose your credential"
        subtitle="See how much of each one you’ve done, including retired exams"
        onClick={() => show({ kind: 'credential' })}
        data-testid="open-credit-checker"
      />
    </ListPanel>
  )
}
