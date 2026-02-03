'use client'

import { useState } from 'react'
import { useProducts } from '@/app/context'
import type { Product } from '@/app/data'

type SortKey = keyof Pick<Product, 'name' | 'category' | 'price' | 'stock'>
type SortDir = 'asc' | 'desc'

/**
 * Table View - State preservation within tabs
 *
 * Maintains:
 * - Sort column and direction
 * - Scroll position (via DOM)
 */
export function TableView() {
  const products = useProducts()
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const sorted = [...products].sort((a, b) => {
    const aVal = a[sortKey]
    const bVal = b[sortKey]
    const cmp =
      typeof aVal === 'string'
        ? aVal.localeCompare(bVal as string)
        : (aVal as number) - (bVal as number)
    return sortDir === 'asc' ? cmp : -cmp
  })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return null
    return (
      <span className="sort-indicator">{sortDir === 'asc' ? '↑' : '↓'}</span>
    )
  }

  const ariaSort = (key: SortKey): 'ascending' | 'descending' | 'none' => {
    if (sortKey !== key) return 'none'
    return sortDir === 'asc' ? 'ascending' : 'descending'
  }

  return (
    <div className="table-view">
      <table>
        <thead>
          <tr>
            <th scope="col" aria-sort={ariaSort('name')}>
              <button type="button" onClick={() => handleSort('name')}>
                Name{sortIndicator('name')}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('category')}>
              <button type="button" onClick={() => handleSort('category')}>
                Category{sortIndicator('category')}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('price')}>
              <button type="button" onClick={() => handleSort('price')}>
                Price{sortIndicator('price')}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('stock')}>
              <button type="button" onClick={() => handleSort('stock')}>
                Stock{sortIndicator('stock')}
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>${product.price}</td>
              <td>{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
