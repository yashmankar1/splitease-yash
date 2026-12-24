export function summarize(people, expenses) {
  const payments = new Map(people.map(name => [name, 0]))
  let total = 0
  for (const { paidBy, amount } of expenses) {
    payments.set(paidBy, payments.get(paidBy) + amount)
    total += amount
  }

  // Assign leftover paise in group order, matching the frontend.
  const share = total / people.length
  const remainder = total % people.length
  const balances = people.map((person, index) => {
    const paid = payments.get(person)
    const owed = Math.floor(share) + Number(index < remainder)
    return { person, paid, balance: paid - owed }
  })
  return { total, share, balances }
}
