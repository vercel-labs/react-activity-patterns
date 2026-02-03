'use client'

import { useState, useRef, useLayoutEffect, useTransition } from 'react'

/**
 * Newsletter Form - Reset on Hide Pattern
 *
 * This component demonstrates resetting state when Activity hides:
 * - Shows a success message after submission
 * - Resets to the form when the sidebar is hidden and shown again
 * - Uses ref cleanup to reset DOM state (form fields)
 * - Uses useLayoutEffect cleanup to reset React state
 */
export function NewsletterForm() {
  const [didSubmit, setDidSubmit] = useState(false)
  const [isPending, startTransition] = useTransition()
  const shouldResetRef = useRef(false)

  // Reset React state when Activity hides this component
  useLayoutEffect(() => {
    return () => {
      if (shouldResetRef.current) {
        setDidSubmit(false)
        shouldResetRef.current = false
      }
    }
  }, [])

  if (didSubmit) {
    return (
      <div className="newsletter-form">
        <p className="success-message">Thanks for signing up!</p>
        <p className="text-muted">Hide the sidebar to reset this form.</p>
      </div>
    )
  }

  return (
    <form
      className="newsletter-form"
      action={() => {
        startTransition(async () => {
          shouldResetRef.current = true
          setDidSubmit(true)
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 500))
        })
      }}
    >
      <p className="text-muted">Get product updates in your inbox.</p>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        required
        aria-label="Email address"
      />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Signing up...' : 'Subscribe'}
      </button>
    </form>
  )
}
