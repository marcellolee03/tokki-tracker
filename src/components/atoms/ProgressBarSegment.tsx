interface ProgressBarSegmentProps{
  filled?: boolean
}

export default function ProgressBarSegment({
  filled = false
}: ProgressBarSegmentProps) {
  return (
    <div
      className={`h-2 flex-1 rounded-xs ${filled ? 'bg-ink' : 'bg-line'}`}
    />
  )
}
