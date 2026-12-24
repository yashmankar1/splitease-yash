import { Router } from 'express'
import { summarize } from '../services/summary.js'

export const summaryRouter = Router()

summaryRouter.post('/', (req, res) => {
  const { people, expenses } = req.body ?? {}
  if (!Array.isArray(people) || !people.length ||
      people.some(name => typeof name !== 'string' || !name.trim())) {
    return res.status(400).json({ error: 'Provide a nonempty list of names' })
  }

  const members = new Set(people)
  if (members.size !== people.length) {
    return res.status(400).json({ error: 'Names must be unique' })
  }
  if (!Array.isArray(expenses) || expenses.some(expense =>
    !members.has(expense?.paidBy) ||
    !Number.isSafeInteger(expense.amount) || expense.amount <= 0
  )) {
    return res.status(400).json({ error: 'Each expense needs a group payer and a positive integer amount in paise' })
  }

  const summary = summarize(people, expenses)
  if (!Number.isSafeInteger(summary.total)) {
    return res.status(400).json({ error: 'Expense total is too large' })
  }
  res.json(summary)
})
