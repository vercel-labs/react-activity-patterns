import { LiveTimer } from '@/app/components/side-effects/live-timer'
import { VideoPlayer } from '@/app/components/side-effects/video-player'
import { Card } from '@/app/components/card'

export default function SideEffectsPage() {
  return (
    <div className="card-row">
      <Card
        label="Effect Cleanup"
        title="Live Timer"
        desc="Timer runs while visible. Navigate away and it pauses. Come back and it resumes."
      >
        <LiveTimer />
      </Card>
      <Card
        label="Media Cleanup"
        title="Video"
        desc="Play the video, then navigate away. It pauses automatically, preserving position."
      >
        <VideoPlayer />
      </Card>
    </div>
  )
}
