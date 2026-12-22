import { Scale, ArrowRightLeft } from 'lucide-react'
import { money } from '../utils/currency'

export default function BalanceSummary({ balances, ready }) {
  return (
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
  )
}
