/**
 * Filters Panel - DOM State Preservation Pattern
 *
 * This component demonstrates how Activity preserves DOM-managed state:
 * - <details> open/closed state
 * - <input> values (text, range)
 * - Checkbox checked states
 *
 * Toggle the sidebar to see that all state is preserved when hidden.
 */
export function FiltersPanel() {
  return (
    <div>
      <details>
        <summary>Price Range</summary>
        <div>
          <label>
            Min: $<input type="range" min="0" max="500" defaultValue="0" />
          </label>
          <label>
            Max: $<input type="range" min="0" max="500" defaultValue="500" />
          </label>
        </div>
      </details>

      <details open>
        <summary>Categories</summary>
        <div>
          <input
            type="text"
            placeholder="Search categories..."
            aria-label="Search categories"
          />
          <div className="checkbox-group">
            <label>
              <input type="checkbox" defaultChecked /> Electronics
            </label>
            <label>
              <input type="checkbox" defaultChecked /> Sports
            </label>
            <label>
              <input type="checkbox" /> Home
            </label>
            <label>
              <input type="checkbox" /> Accessories
            </label>
          </div>
        </div>
      </details>

      <details>
        <summary>Stock Status</summary>
        <div>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" defaultChecked /> In Stock
            </label>
            <label>
              <input type="checkbox" /> Low Stock
            </label>
            <label>
              <input type="checkbox" /> Out of Stock
            </label>
          </div>
        </div>
      </details>
    </div>
  )
}
