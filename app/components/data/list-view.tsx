'use client'

import { useState } from 'react'
import { useProducts } from '@/app/context'

/**
 * List View - State preservation within tabs
 *
 * Maintains:
 * - Selected item state
 * - Scroll position (via DOM)
 */
export function ListView() {
  const products = useProducts()
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <div className="list-view" role="listbox" aria-label="Products list">
      {products.map((product) => (
        <div
          key={product.id}
          role="option"
          tabIndex={0}
          aria-selected={selectedId === product.id}
          className={`list-item ${selectedId === product.id ? 'selected' : ''}`}
          onClick={() => setSelectedId(product.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setSelectedId(product.id)
            }
          }}
        >
          <strong>{product.name}</strong>
          <div className="list-item-meta">
            {product.category} · ${product.price} · {product.stock} in stock
          </div>
        </div>
      ))}
    </div>
  )
}
