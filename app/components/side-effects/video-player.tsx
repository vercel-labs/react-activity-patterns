'use client'

import { useLayoutEffect, useRef } from 'react'

/**
 * Video Player - Media Cleanup Pattern
 *
 * This component demonstrates pausing media when Activity hides:
 * - Video continues playing normally when visible
 * - When hidden via Activity, video is paused automatically
 * - Playback position is preserved when shown again
 */
export function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Pause video when Activity hides this component
  useLayoutEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause()
      }
    }
  }, [])

  return (
    <video
      ref={videoRef}
      controls
      poster="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=450&fit=crop"
    >
      <source
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm"
        type="video/webm"
      />
      <source
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        type="video/mp4"
      />
      Your browser does not support the video tag.
    </video>
  )
}
