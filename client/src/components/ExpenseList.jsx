import { Pencil, ReceiptText, Trash2 } from 'lucide-react'
import { money } from '../utils/currency'

export default function ExpenseList({ expenses, onRemove, onEdit }) {
  return (
    <section className="history">
      <h2><ReceiptText />Expenses <small>{expenses.length}</small></h2>
      {!expenses.length && <div className="empty"><ReceiptText /><strong>No expenses yet</strong>
        <p>Your first expense will appear here.</p></div>}
      <ul className="rows">
        {expenses.map(expense => {
          const { _id, description, paidBy, amount, date } = expense
          return (
          <li key={_id}>
            <ReceiptText className="text-accent" size={20} />
            <div className="flex-1 font-semibold">{description}<p>Paid by {paidBy} &middot; {new Date(date).toLocaleDateString("en-IN")}</p></div>
            <strong>{money(amount)}</strong>
            <button className="icon" aria-label={"Edit " + description} onClick={() => onEdit(expense)}><Pencil size={17} /></button>
            <button aria-label={'Delete ' + description} title="Delete expense" className="icon hover:text-rose-400"
              onClick={() => onRemove(_id)}>
              <Trash2 size={17} />
            </button>
          </li>
        )})}
      </ul>
    </section>
  )
}
