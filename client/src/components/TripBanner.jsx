import { useState } from 'react'
import { Check, Pencil, X, Wallet, UserRound } from 'lucide-react'
import { money } from '../utils/currency'

export default function TripBanner({ title, total, share, onRename }) {
  const [editing, setEditing] = useState(false)

  function rename(event) {
    event.preventDefault()
    const name = event.currentTarget.elements.tripName.value.trim()
    if (name) onRename(name)
    setEditing(false)
  }

  return (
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
  )
}
