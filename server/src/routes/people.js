import mongoose from 'mongoose'
import { Expense } from '../models/Expense.js'
import { Router } from 'express'
import { Person } from '../models/Person.js'

export const peopleRouter = Router()

peopleRouter.get('/', async (req, res) => {
  res.json(await Person.find({}))
})

peopleRouter.post('/', async (req, res) => {
  const name = req.body?.name
  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Enter a non-empty person name' })
  }
  try {
    const person = await Person.create({ name: name.trim() })
    res.status(201).json(person)
  } catch (error) {
    if (error.code !== 11000) throw error
    res.status(400).json({ error: 'A person with this name already exists' })
  }
})

peopleRouter.delete('/:id', async (req, res) => {
  const { id } = req.params
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return res.status(400).json({ error: 'Invalid person ID' })
  }
  const person = await mongoose.connection.transaction(async session => {
    const deleted = await Person.findByIdAndDelete(id, { session })
    if (deleted) await Expense.deleteMany({ paidBy: deleted.name }, { session })
    return deleted
  })
  if (!person) return res.status(404).json({ error: 'Person not found' })
  res.json({ message: 'Person deleted' })
})
