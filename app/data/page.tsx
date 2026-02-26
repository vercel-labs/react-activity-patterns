import { Suspense } from 'react'
import { ErrorBoundary } from '@/app/components/error-boundary'
import { DataProvider } from '@/app/context'
import { getProducts, getReviews } from '@/app/data'
import { DataViewer } from '@/app/components/data/data-viewer'
import { ProductReviews } from '@/app/components/data/product-reviews'
import { ProductsSkeleton } from '@/app/components/data/products-skeleton'
import { Card } from '@/app/components/card'

function DataError() {
  return <p className="text-muted">Failed to load data.</p>
}

export default function DataPage() {
  return (
    <DataProvider productsPromise={getProducts()} reviewsPromise={getReviews()}>
      <div className="card-row">
        <Card
          label="Tabs & Navigation"
          title="Products"
          desc="Switch views, select items, scroll. State persists across navigations."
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
          desc="Reviews load in the background. Expand to see them, already loaded!"
        >
          <ErrorBoundary fallback={<DataError />}>
            <ProductReviews />
          </ErrorBoundary>
        </Card>
      </div>
    </DataProvider>
  )
}
