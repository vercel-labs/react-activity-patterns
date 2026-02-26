'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/data', label: 'Data' },
  { href: '/forms', label: 'Forms' },
  { href: '/side-effects', label: 'Side Effects' },
]

export function Nav() {
  const pathname = usePathname()

  return (
    <nav className="controls" aria-label="Activity pattern categories">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`pill ${pathname === link.href ? 'pill-active' : ''}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
