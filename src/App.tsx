import ProfileSection from "./components/organisms/ProfileSection"
import TodaysProgressSection from "./components/organisms/TodaysProgressSection"

function App() {
  return (
    <main
      className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-6 px-2 pt-[26px] pb-7
        min-[561px]:grid-cols-3 min-[561px]:px-5 min-[561px]:pt-8
        min-[761px]:px-12 min-[761px]:pt-[50px]"
    >
      <div
        className="border-rule max-[561px]:border-b max-[561px]:pb-6
          min-[561px]:col-span-2 min-[561px]:border-r"
      >
        <ProfileSection />
      </div>
      <TodaysProgressSection totalHabits={5} doneHabits={3} />
    </main>
  )
}

export default App
