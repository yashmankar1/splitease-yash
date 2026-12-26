import { X } from 'lucide-react'

export default function MemberList({ people, expenses, onRemove }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {people.map(name => (
        <li key={name} className="flex max-w-full items-center gap-1 rounded-full bg-accent/15 text-sky-200 px-3 py-1.5 text-sm font-medium">
          {name}
          
            <button aria-label={'Remove ' + name} className="p-1 hover:text-rose-400"
              onClick={() => {
                if (!expenses.some(e => e.paidBy === name) || window.confirm("Remove " + name + " and all their expenses?")) onRemove(name)
              }}><X size={14} /></button>
        </li>
      ))}
    </ul>
  )
}
