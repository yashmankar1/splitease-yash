import { ReceiptText, Trash2 } from 'lucide-react'
import { money } from '../utils/currency'

export default function ExpenseList({ expenses, onRemove }) {
  return (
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
              onClick={() => onRemove(index)}>
              <Trash2 size={17} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
