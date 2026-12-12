// The Credential Path page's `%%credit-checker%%` line: one row that opens the
// credit checker over the page (`stores/creditChecker.ts`).

import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { useCreditChecker } from '@/stores/creditChecker'

export default function CreditCheckerRow() {
  const show = useCreditChecker(s => s.show)
  return (
    <ListPanel className="not-prose my-6">
      <ListRow
        title="Find your route to a credential"
        subtitle="A few questions, retired exams counted"
        onClick={show}
        data-testid="open-credit-checker"
      />
    </ListPanel>
  )
}
