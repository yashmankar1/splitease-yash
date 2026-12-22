// Keep amounts in paise. Assign leftover paise in group order.
export function summarize(people, expenses) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const share = people.length ? total / people.length : 0
  const balances = people.map((person, index) => {
    const paid = expenses.reduce((sum, expense) =>
      expense.paidBy === person ? sum + expense.amount : sum, 0)
    const owedShare = Math.floor(share) + Number(index < total % people.length)
    return { person, paid, balance: paid - owedShare }
  })
  return { total, share, balances }
}
