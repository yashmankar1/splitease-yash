import { Users, Plus } from 'lucide-react'
import MemberList from './MemberList'

export default function GroupSetup({ people, expenses, ready, onAdd, onRemove }) {
  function addPerson(event) {
    event.preventDefault()
    const input = event.currentTarget.elements.member
    const name = input.value.trim()
    if (!name || people.some(p => p.toLowerCase() === name.toLowerCase())) {
      input.setCustomValidity(name ? 'Choose a different name.' : 'Enter a name.')
      input.reportValidity()
      return
    }
    onAdd(name)
    input.value = ''
    input.focus()
  }

  return (
    <section className="members">
      <h2><Users />Group members <small>{people.length} / 6</small></h2>
      {people.length < 6 && (
        <form onSubmit={addPerson} className="flex gap-2">
          <input aria-label="Member name" name="member" placeholder="Enter a name" maxLength={24}
            required onChange={e => e.target.setCustomValidity('')} />
          <button className="secondary"><Plus size={17} /> Add</button>
        </form>
      )}
      {!!people.length && <MemberList people={people} expenses={expenses} onRemove={onRemove} />}
      {!ready && <p className="mt-3">Add {people.length ? 'one more member' : 'at least 2 people'} to start splitting.</p>}
      {!!expenses.length && <p className="mt-3">Member changes affect all expenses. Remove a payer’s expenses before removing them.</p>}
    </section>
  )
}
