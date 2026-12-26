import '@fontsource-variable/dm-sans'
import DashboardLoading from './components/DashboardLoading'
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
  const { trip, loading, pending, error, reload, editing, setEditing, renameTrip, addPerson, removePerson, addExpense, removeExpense } = useTrip()
  const { people, expenses } = trip
  const { total, share, balances } = summarize(people, expenses)
  const ready = people.length >= 2

  return (
    <>
      <Header working={loading || !!pending} error={error}
        status={loading ? 'Loading' : pending || (error ? 'Needs attention' : 'Synced')} />
      <main aria-busy={loading} className="wrap py-5 sm:py-8">
        {error && <div role="alert" className="sticky top-17 z-20 mb-4 rounded-xl bg-rose-950 p-4">{error} <button className="underline" onClick={reload}>{trip.loaded ? 'Refresh data' : 'Retry loading'}</button></div>}
        {loading && !trip.loaded && <DashboardLoading />}
        {trip.loaded && <>
        <TripBanner title={trip.title || 'Weekend trip'} total={total} share={share} onRename={renameTrip} />
        <fieldset disabled={loading || !!pending} aria-busy={!!pending} className="dashboard min-w-0">
          <GroupSetup saving={pending === 'Adding member'} people={people} expenses={expenses} ready={ready} onAdd={addPerson} onRemove={removePerson} />
          <ExpenseForm saving={pending === 'Adding expense' || pending === 'Saving changes'} key={editing?._id ?? "new"} editing={editing} onCancel={() => setEditing(null)} people={people} ready={people.length > 0} onAdd={addExpense} />
          <ExpenseList onEdit={setEditing} expenses={expenses} onRemove={removeExpense} />
          <BalanceSummary balances={balances} ready={ready} />
        </fieldset>
        </>}
      </main>
    </>
  )
}
