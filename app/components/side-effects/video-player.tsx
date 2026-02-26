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
    const video = videoRef.current
    return () => {
      video?.pause()
    }
  }, [])

  return (
    <video
      ref={videoRef}
      controls
      poster="https://yfe1tsprykk0fpj7.public.blob.vercel-storage.com/video-poster.jpg"
      src="https://yfe1tsprykk0fpj7.public.blob.vercel-storage.com/40-public-pages-mini.mp4"
    />
  )
}
