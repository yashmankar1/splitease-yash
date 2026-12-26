import { CirclePlus, Plus, LoaderCircle } from 'lucide-react'

export default function ExpenseForm({ saving, people, ready, onAdd, editing, onCancel }) {
  async function addExpense(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { description, amount, paidBy } = form.elements
    const expense = {
      description: description.value.trim(),
      amount: amount.valueAsNumber,
      paidBy: paidBy.value,
    }
    if (!await onAdd(expense) || editing) return
    form.reset()
    description.focus()
  }

  return (
    <section className="entry">
      <h2><CirclePlus />{editing ? 'Save changes' : 'Add expense'}</h2>
      <form onSubmit={addExpense} className="grid grid-cols-2 gap-4">
        <label className="col-span-2">Description
          <input name="description" autoFocus={!!editing} defaultValue={editing?.description} placeholder="e.g. Dinner at the café" required pattern=".*\S.*" maxLength={100} />
        </label>
        <label className="relative">Amount
          <span className="absolute bottom-3 left-4 text-muted">₹</span>
          <input className="pl-9" name="amount" defaultValue={editing && editing.amount / 100} type="number" inputMode="decimal" min="0.01" max="99999999.99" step="0.01" placeholder="0.00" required />
        </label>
        <label>Paid by
          <select name="paidBy" required disabled={!ready} defaultValue={editing?.paidBy ?? ""}>
            <option value="" disabled>Select payer</option>
            {people.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <button className="primary col-span-2 mt-1" disabled={!ready}>
          {saving ? <><LoaderCircle className="motion-safe:animate-spin" size={19} />Saving...</>
            : <><Plus size={19} />{editing ? 'Save changes' : 'Add expense'}</>}
        </button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </form>
    </section>
  )
}
