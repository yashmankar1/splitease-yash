import '@fontsource-variable/dm-sans'
import {
  Users, Plus, X, HardDrive, Pencil, Check, ReceiptText,
  Trash2, Scale, ArrowRightLeft, CirclePlus, Wallet, UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { summarize } from './summary'
import './App.css'

const storageKey = 'spliteasy.trip.v1'
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2,
})
const money = amount => currency.format(amount / 100)

function loadTrip() {
  try {
    const trip = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(trip?.people) && Array.isArray(trip.expenses)) return trip
  } catch {
    // Storage may be unavailable in private browsing.
  }
  return { people: [], expenses: [] }
}

export default function App() {
  const [trip, setTrip] = useState(loadTrip)
  const [saved, setSaved] = useState(null)
  const { people, expenses } = trip
  const { total, share, balances } = summarize(people, expenses)
  const ready = people.length >= 2

  function saveTrip(nextTrip) {
    setTrip(nextTrip)
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextTrip))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  function addPerson(event) {
    event.preventDefault()
    const input = event.currentTarget.elements.member
    const name = input.value.trim()
    if (!name || people.some(p => p.toLowerCase() === name.toLowerCase())) {
      input.setCustomValidity(name ? 'Choose a different name.' : 'Enter a name.')
      input.reportValidity()
      return
    }
    saveTrip({ ...trip, people: [...people, name] })
    input.value = ''
    input.focus()
  }

  function addExpense(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { description, amount, paidBy } = form.elements
    const expense = {
      description: description.value.trim(),
      amount: Math.round(amount.valueAsNumber * 100),
      paidBy: paidBy.value,
    }
    saveTrip({ ...trip, expenses: [expense, ...expenses] })
    form.reset()
    description.focus()
  }

  const [editing, setEditing] = useState(false)
  const title = trip.title || 'Weekend trip'

  function rename(event) {
    event.preventDefault()
    const name = event.currentTarget.elements.tripName.value.trim()
    if (name) saveTrip({ ...trip, title: name })
    setEditing(false)
  }

  return (
    <>
      <header className="border-b border-line bg-black">
        <div className="wrap flex h-17 items-center justify-between">
          <div className="flex items-center gap-2.5 text-[23px] font-extrabold tracking-tight">
            <img src="/favicon.svg" width="36" alt="" />SplitEasy
          </div>
          <small role="status" className="flex items-center gap-2 text-right">
            <HardDrive size={16} />
            {saved === false ? 'Unable to save changes' : 'Saved locally'}
          </small>
        </div>
      </header>
      <main className="wrap py-5 sm:py-8">
        <div className="banner">
          {editing ? (
            <form onSubmit={rename} className="flex max-w-sm gap-2">
              <input name="tripName" aria-label="Trip name" maxLength={30} defaultValue={title}
                autoFocus onKeyDown={e => { if (e.key === 'Escape') setEditing(false) }} />
              <button className="primary" aria-label="Save name"><Check /></button>
              <button type="button" aria-label="Cancel" onClick={() => setEditing(false)}><X /></button>
            </form>
          ) : (
            <h1 className="flex max-w-md items-center gap-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
              <button className="icon" aria-label="Edit trip name" onClick={() => setEditing(true)}><Pencil size={17} /></button>
            </h1>
          )}
          <dl aria-live="polite" className="mt-6 flex gap-5 sm:gap-10">
            <div><dt><Wallet />Total spent</dt><dd>{money(total)}</dd></div>
            <div className="border-l border-white/20 pl-5 sm:pl-10">
              <dt><UserRound />Per person</dt><dd>{money(share)}</dd>
            </div>
          </dl>
        </div>

        <div className="dashboard">
          <section className="members">
            <h2><Users />Group members <small>{people.length} / 6</small></h2>
            {people.length < 6 && (
              <form onSubmit={addPerson} className="flex gap-2">
                <input aria-label="Member name" name="member" placeholder="Enter a name" maxLength={24}
                  required onChange={e => e.target.setCustomValidity('')} />
                <button className="secondary"><Plus size={17} /> Add</button>
              </form>
            )}
            {!!people.length && <ul className="mt-4 flex flex-wrap gap-2">
              {people.map(name => (
                <li key={name} className="flex max-w-full items-center gap-1 rounded-full bg-accent/15 text-sky-200 px-3 py-1.5 text-sm font-medium">
                  {name}
                  {!expenses.some(e => e.paidBy === name) && (!expenses.length || people.length > 2) &&
                    <button aria-label={'Remove ' + name} className="p-1 hover:text-rose-400"
                      onClick={() => saveTrip({ ...trip, people: people.filter(p => p !== name) })}><X size={14} /></button>}
                </li>
              ))}
            </ul>}
            {!ready && <p className="mt-3">Add {people.length ? 'one more member' : 'at least 2 people'} to start splitting.</p>}
            {!!expenses.length && <p className="mt-3">Member changes affect all expenses. Remove a payer’s expenses before removing them.</p>}
          </section>

          <section className="entry">
            <h2><CirclePlus />Add expense</h2>
            <form onSubmit={addExpense} className="grid grid-cols-2 gap-4">
              <label className="col-span-2">Description
                <input name="description" placeholder="e.g. Dinner at the café" required pattern=".*\S.*" maxLength={100} />
              </label>
              <label className="relative">Amount
                <span className="absolute bottom-3 left-4 text-muted">₹</span>
                <input className="pl-9" name="amount" type="number" inputMode="decimal" min="0.01" max="99999999.99" step="0.01" placeholder="0.00" required />
              </label>
              <label>Paid by
                <select name="paidBy" required disabled={!ready} defaultValue="">
                  <option value="" disabled>Select payer</option>
                  {people.map(name => <option key={name} value={name}>{name}</option>)}
                </select>
              </label>
              <button className="primary col-span-2 mt-1" disabled={!ready}><Plus size={19} />Add expense</button>
            </form>
          </section>

          <section className="history">
            <h2><ReceiptText />Expenses <small>{expenses.length}</small></h2>
            {!expenses.length && <div className="empty"><ReceiptText /><strong>No expenses yet</strong>
              <p>Your first expense will appear here.</p></div>}
            <ul className="rows">
              {expenses.map(({ description, paidBy, amount }, index) => (
                <li key={index}>
                  <ReceiptText className="text-accent" size={20} />
                  <div className="flex-1 font-semibold">{description}<p>Paid by {paidBy}</p></div>
                  <strong>{money(amount)}</strong>
                  <button aria-label={'Delete ' + description} title="Delete expense" className="icon hover:text-rose-400"
                    onClick={() => saveTrip({ ...trip, expenses: expenses.filter((_, i) => i !== index) })}>
                    <Trash2 size={17} />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="balances">
            <h2><Scale />Balances</h2>
            {!ready ? <div className="empty"><ArrowRightLeft /><strong>No balances yet</strong>
              <p>Add members to see who owes what.</p></div> :
              <ul className="rows">
                {balances.map(({ person, paid, balance }) => (
                  <li key={person}>
                    <span className="avatar">{Array.from(person)[0].toUpperCase()}</span>
                    <div className="flex-1 font-semibold">{person}<p>Paid {money(paid)}</p></div>
                    <span className={balance > 0 ? 'text-emerald-400' : balance < 0 ? 'text-rose-400' : 'text-muted'}>
                      {balance > 0 ? 'Gets ' + money(balance) : balance < 0 ? 'Owes ' + money(-balance) : 'Settled'}
                    </span>
                  </li>
                ))}
              </ul>}
          </section>
        </div>
      </main>
    </>
  )
}
