import { Router } from 'express'
import mongoose from 'mongoose'
import { Expense } from '../models/Expense.js'
import { Person } from '../models/Person.js'

export const expensesRouter = Router()

expensesRouter.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ error: 'Invalid expense ID' })
  next()
})

expensesRouter.get('/', async (req, res) => {
  res.json(await Expense.find().sort({ date: -1, _id: -1 }))
})

async function saveExpense(req, res) {
  const { id } = req.params
  const body = req.body ?? {}
  if (!['description', 'amount', 'paidBy', 'date'].some(key => Object.hasOwn(body, key))) {
    return res.status(400).json({ error: 'Provide expense details including a description' })
  }

  const result = await mongoose.connection.transaction(async session => {
    const previous = id ? await Expense.findById(id).session(session) : null
    if (id && !previous) return { status: 404, error: 'Expense not found' }
    const { description, amount, paidBy, date } = { ...previous?.toObject(), ...body }
    if (typeof description !== 'string' || !description.trim()) return { error: 'Description is required' }
    if (!Number.isFinite(amount) || amount <= 0) return { error: 'Amount must be a number above zero' }
    if (typeof paidBy !== 'string' || !paidBy.trim()) return { error: 'Choose a payer' }
    if (body.date !== undefined && (typeof body.date !== 'string' || !Number.isFinite(Date.parse(body.date)))) {
      return { error: 'Enter a valid date' }
    }

    const person = await Person.findOneAndUpdate(
      { name: paidBy.trim() }, { $inc: { expenseRevision: 1 } }, { session },
    )
    if (!person) return { error: 'Unknown person. Add the payer first.' }
    const expense = previous ?? new Expense()
    expense.set({ description, amount, paidBy: person.name, date: date ?? new Date() })
    await expense.save({ session })
    return { expense }
  })
  if (result.error) return res.status(result.status ?? 400).json({ error: result.error })
  res.status(id ? 200 : 201).json(result.expense)
}

expensesRouter.post('/', saveExpense)
expensesRouter.put('/:id', saveExpense)
expensesRouter.delete('/:id', async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id)
  if (!expense) return res.status(404).json({ error: 'Expense not found' })
  res.json({ message: 'Expense deleted' })
})
