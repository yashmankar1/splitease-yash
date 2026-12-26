import mongoose from 'mongoose'

const expenseSchema = new mongoose.Schema({
  description: { type: String, trim: true, required: true },
  amount: { type: Number, required: true, validate: value => Number.isFinite(value) && value > 0 },
  paidBy: { type: String, required: true, index: true },
  date: { type: Date, default: Date.now, required: true },
}, { versionKey: false })

export const Expense = mongoose.model('Expense', expenseSchema)
