const SKELETON_ITEM_COUNT = 5

export function ProductsSkeleton() {
  return (
    <div>
      <div className="tabs">
        <button className="tab-btn active" disabled>
          List View
        </button>
        <button className="tab-btn" disabled>
          Table View
        </button>
      </div>
      <div className="list-view" role="listbox" aria-label="Loading products">
        {Array.from({ length: SKELETON_ITEM_COUNT }).map((_, i) => (
          <div key={i} className="list-item">
            <div className="skeleton skeleton-title">&nbsp;</div>
            <div className="skeleton skeleton-meta">&nbsp;</div>
          </div>
        ))}
      </div>
    </div>
  )
}
