import { FiltersPanel } from '@/app/components/forms/filters-panel'
import { NewsletterForm } from '@/app/components/forms/newsletter-form'
import { Card } from '@/app/components/card'

export default function FormsPage() {
  return (
    <div className="card-row">
      <Card
        label="DOM State Preservation"
        title="Filters"
        desc="Expand sections and adjust filters. Navigate away and come back. State is preserved."
      >
        <FiltersPanel />
      </Card>
      <Card
        label="Reset on Hide"
        title="Newsletter"
        desc="Submit the form, then navigate away. Form resets when you return."
      >
        <NewsletterForm />
      </Card>
    </div>
  )
}
