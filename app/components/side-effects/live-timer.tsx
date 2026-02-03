'use client'

import { useState, useEffect } from 'react'

/**
 * Live Timer - Effect Cleanup Pattern
 *
 * This component demonstrates how Activity cleans up Effects:
 * - Runs an interval that updates every second
 * - Interval is cleared when Activity hides the component
 * - Interval restarts when component becomes visible again
 *
 * Watch the console to see "Timer started" and "Timer stopped" messages.
 */
export function LiveTimer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    if (!isRunning) return

    console.log('Timer started')
    const id = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    return () => {
      console.log('Timer stopped')
      clearInterval(id)
    }
  }, [isRunning])

  return (
    <div>
      <p className="timer">
        Active for: {Math.floor(seconds / 60)}:
        {String(seconds % 60).padStart(2, '0')}
      </p>
      <button className="timer-btn" onClick={() => setIsRunning((r) => !r)}>
        {isRunning ? 'Pause' : 'Resume'}
      </button>
    </div>
  )
}
