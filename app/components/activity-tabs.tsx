'use client'

import { Activity, useState, type ReactNode } from 'react'

type Tab = {
  id: string
  label: string
  content: ReactNode
}

type Variant = 'pills' | 'tabs'

const variantStyles: Record<
  Variant,
  { container: string; button: string; active: string }
> = {
  pills: {
    container: 'controls',
    button: 'pill',
    active: 'pill-active',
  },
  tabs: {
    container: 'tabs',
    button: 'tab-btn',
    active: 'active',
  },
}

export function ActivityTabs({
  tabs,
  defaultTab,
  variant = 'pills',
  label,
}: {
  tabs: Tab[]
  defaultTab?: string
  variant?: Variant
  label: string
}) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id)
  const styles = variantStyles[variant]

  return (
    <>
      <div className={styles.container} role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            className={`${styles.button} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <Activity
          key={tab.id}
          mode={activeTab === tab.id ? 'visible' : 'hidden'}
        >
          <div
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
          >
            {tab.content}
          </div>
        </Activity>
      ))}
    </>
  )
}
