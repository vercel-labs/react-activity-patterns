import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Activity Patterns Demo',
  description: 'Demonstrating React Activity component patterns in Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="app">
          <header className="header">
            <h1>Activity Patterns Demo</h1>
          </header>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  )
}
