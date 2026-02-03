import type { ReactNode } from 'react'

export function Card({
  label,
  title,
  desc,
  children,
}: {
  label: string
  title: string
  desc: string
  children: ReactNode
}) {
  return (
    <div className="card">
      <span className="pattern-label">{label}</span>
      <h2>{title}</h2>
      <p className="section-desc">{desc}</p>
      {children}
    </div>
  )
}
