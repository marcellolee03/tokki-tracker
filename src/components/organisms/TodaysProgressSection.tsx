import ProgressBar from "../molecules/ProgressBar"

interface TodaysProgressSectionProps {
  totalHabits: number,
  doneHabits: number
}

export default function TodaysProgressSection({
  totalHabits,
  doneHabits
}: TodaysProgressSectionProps) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p lang="ko" className="font-bold text-lg text-ink">
          오늘의 진척
        </p>
  
        <div className="flex text-sm text-muted-text font-medium">
          <p>Today's progress</p>

          <p className="ml-auto">
            <span className="text-ink">{`${doneHabits}`}</span>
            {"  /  "}
            {totalHabits} done
          </p>
        </div>
      </div>
      <ProgressBar
        total={totalHabits}
        done={doneHabits}
      />
    </div>
  )
}
