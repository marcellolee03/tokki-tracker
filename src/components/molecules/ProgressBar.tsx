import ProgressBarSegment from "../atoms/ProgressBarSegment"

interface ProgressBarProps{
  total: number,
  done: number,
}

export default function ProgressBar({
  total,
  done
}: ProgressBarProps) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: total },
        (_, index) => (
          <ProgressBarSegment
            key={index}
            filled={index < done}
          />
        )
      )}
    </div>
  )
}