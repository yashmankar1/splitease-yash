import '@fontsource-variable/dm-sans'
import Header from './components/Header'
import TripBanner from './components/TripBanner'
import GroupSetup from './components/GroupSetup'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import BalanceSummary from './components/BalanceSummary'
import useTrip from './hooks/useTrip'
import { summarize } from './utils/summary'
import './App.css'

export default function App() {
  const { trip, saved, renameTrip, addPerson, removePerson, addExpense, removeExpense } = useTrip()
  const { people, expenses } = trip
  const { total, share, balances } = summarize(people, expenses)
  const ready = people.length >= 2

  return (
    <>
      <Header saved={saved} />
      <main className="wrap py-5 sm:py-8">
        <TripBanner title={trip.title || 'Weekend trip'} total={total} share={share} onRename={renameTrip} />
        <div className="dashboard">
          <GroupSetup people={people} expenses={expenses} ready={ready} onAdd={addPerson} onRemove={removePerson} />
          <ExpenseForm people={people} ready={ready} onAdd={addExpense} />
          <ExpenseList expenses={expenses} onRemove={removeExpense} />
          <BalanceSummary balances={balances} ready={ready} />
        </div>
      </main>
    </>
  )
}
