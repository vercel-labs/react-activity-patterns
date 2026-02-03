'use client'

import { Activity, Suspense, useState } from 'react'
import { useReviews } from '@/app/context'

/**
 * Product Reviews - Prerendering Hidden Content Pattern
 *
 * This component demonstrates prerendering content while hidden:
 * - Reviews data is fetched immediately (promise passed from server)
 * - While hidden, the data streams at lower priority
 * - When expanded, reviews appear instantly (already loaded)
 */
export function ProductReviews() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div>
      <button
        className="expand-btn"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
      >
        {expanded ? 'Hide Reviews' : 'Show Reviews'}
      </button>

      <Activity mode={expanded ? 'visible' : 'hidden'}>
        <Suspense fallback={<ReviewsSkeleton />}>
          <ReviewsList />
        </Suspense>
      </Activity>
    </div>
  )
}

function ReviewsList() {
  const reviews = useReviews()

  return (
    <div className="reviews-list">
      {reviews.map((review) => (
        <div key={review.id} className="review">
          <div className="review-author">{review.author}</div>
          <div className="review-rating">
            {'★'.repeat(review.rating)}
            {'☆'.repeat(5 - review.rating)}
          </div>
          <p>{review.text}</p>
        </div>
      ))}
    </div>
  )
}

function ReviewsSkeleton() {
  return (
    <div className="reviews-list">
      {[1, 2, 3].map((i) => (
        <div key={i} className="review">
          <div className="skeleton skeleton-sm" />
          <div className="skeleton skeleton-md" />
          <div className="skeleton skeleton-lg" />
          <div className="skeleton skeleton-md" />
        </div>
      ))}
    </div>
  )
}
