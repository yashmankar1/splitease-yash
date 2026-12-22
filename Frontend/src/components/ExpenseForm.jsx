import { CirclePlus, Plus } from 'lucide-react'

export default function ExpenseForm({ people, ready, onAdd }) {
  function addExpense(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { description, amount, paidBy } = form.elements
    const expense = {
      description: description.value.trim(),
      amount: Math.round(amount.valueAsNumber * 100),
      paidBy: paidBy.value,
    }
    onAdd(expense)
    form.reset()
    description.focus()
  }

  return (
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
  )
}
