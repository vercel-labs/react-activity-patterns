'use client'

import { createContext, useContext, useMemo, use, type ReactNode } from 'react'
import type { Product, Review } from '@/app/data'

type DataContextValue = {
  productsPromise: Promise<Product[]>
  reviewsPromise: Promise<Review[]>
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({
  children,
  productsPromise,
  reviewsPromise,
}: {
  children: ReactNode
  productsPromise: Promise<Product[]>
  reviewsPromise: Promise<Review[]>
}): ReactNode {
  const value = useMemo(
    () => ({ productsPromise, reviewsPromise }),
    [productsPromise, reviewsPromise]
  )

  return <DataContext value={value}>{children}</DataContext>
}

export function useProducts(): Product[] {
  const context = useContext(DataContext)
  if (!context) throw new Error('useProducts must be used within DataProvider')
  return use(context.productsPromise)
}

export function useReviews(): Review[] {
  const context = useContext(DataContext)
  if (!context) throw new Error('useReviews must be used within DataProvider')
  return use(context.reviewsPromise)
}
