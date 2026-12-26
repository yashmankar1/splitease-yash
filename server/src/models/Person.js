import mongoose from 'mongoose'

const personSchema = new mongoose.Schema({
  expenseRevision: { type: Number, select: false },
  name: { type: String, required: true, trim: true },
}, { versionKey: false })

personSchema.index({ name: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } })

export const Person = mongoose.model('Person', personSchema)
