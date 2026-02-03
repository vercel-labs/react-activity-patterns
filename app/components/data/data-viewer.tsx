import { ListView } from '@/app/components/data/list-view'
import { TableView } from '@/app/components/data/table-view'
import { ActivityTabs } from '@/app/components/activity-tabs'

const tabs = [
  { id: 'list', label: 'List View', content: <ListView /> },
  { id: 'table', label: 'Table View', content: <TableView /> },
]

/**
 * Data Viewer - Tabs & Navigation Pattern
 *
 * This component demonstrates preserving state across view switches:
 * - List view maintains scroll position and selected items
 * - Table view maintains scroll position and sort order
 * - Both views stay mounted, just hidden/shown via Activity
 */
export function DataViewer() {
  return (
    <ActivityTabs tabs={tabs} variant="tabs" label="Product view options" />
  )
}
