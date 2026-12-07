import TodaysProgressSection from "./components/organisms/TodaysProgressSection"

function App() {

  return (
    <div>
      <TodaysProgressSection
        totalHabits={5}
        doneHabits={3}
      />
    </div>
  )
}

export default App
