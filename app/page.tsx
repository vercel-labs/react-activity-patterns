import { Suspense } from 'react'
import { ActivityTabs } from '@/app/components/activity-tabs'
import { ErrorBoundary } from '@/app/components/error-boundary'
import { DataProvider } from '@/app/context'
import { getProducts, getReviews } from '@/app/data'
import { FiltersPanel } from '@/app/components/forms/filters-panel'
import { NewsletterForm } from '@/app/components/forms/newsletter-form'
import { LiveTimer } from '@/app/components/side-effects/live-timer'
import { DataViewer } from '@/app/components/data/data-viewer'
import { ProductReviews } from '@/app/components/data/product-reviews'
import { VideoPlayer } from '@/app/components/side-effects/video-player'
import { ProductsSkeleton } from '@/app/components/data/products-skeleton'
import { Card } from '@/app/components/card'

function DataError() {
  return <p className="text-muted">Failed to load data.</p>
}

const tabs = [
  {
    id: 'data',
    label: 'Data',
    content: (
      <div className="card-row">
        <Card
          label="Tabs & Navigation"
          title="Products"
          desc="Switch views, select items, scroll. State persists across tab switches."
        >
          <ErrorBoundary fallback={<DataError />}>
            <Suspense fallback={<ProductsSkeleton />}>
              <DataViewer />
            </Suspense>
          </ErrorBoundary>
        </Card>
        <Card
          label="Prerendering Hidden Content"
          title="Reviews"
          desc="Reviews load in the background. Expand to see them — already loaded!"
        >
          <ErrorBoundary fallback={<DataError />}>
            <ProductReviews />
          </ErrorBoundary>
        </Card>
      </div>
    ),
  },
  {
    id: 'forms',
    label: 'Forms',
    content: (
      <div className="card-row">
        <Card
          label="DOM State Preservation"
          title="Filters"
          desc="Expand sections and adjust filters. Switch tabs and come back — state is preserved."
        >
          <FiltersPanel />
        </Card>
        <Card
          label="Reset on Hide"
          title="Newsletter"
          desc="Submit the form, then switch tabs. Form resets when you return."
        >
          <NewsletterForm />
        </Card>
      </div>
    ),
  },
  {
    id: 'side-effects',
    label: 'Side Effects',
    content: (
      <div className="card-row">
        <Card
          label="Effect Cleanup"
          title="Live Timer"
          desc="Timer runs while visible. Switch tabs — it pauses. Come back — it resumes."
        >
          <LiveTimer />
        </Card>
        <Card
          label="Media Cleanup"
          title="Video"
          desc="Play the video, then switch tabs. It pauses automatically, preserving position."
        >
          <VideoPlayer />
        </Card>
      </div>
    ),
  },
]

export default function Page() {
  return (
    <DataProvider productsPromise={getProducts()} reviewsPromise={getReviews()}>
      <ActivityTabs
        tabs={tabs}
        defaultTab="data"
        label="Activity pattern categories"
      />
    </DataProvider>
  )
}
