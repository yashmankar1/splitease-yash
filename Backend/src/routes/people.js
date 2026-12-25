import { Router } from 'express'
import { Person } from '../models/Person.js'

export const peopleRouter = Router()

// Temporary storage for local development until Atlas is connected.
const people = new Map()

peopleRouter.get('/', (req, res) => {
  res.json([...people.values()])
})

peopleRouter.post('/', (req, res) => {
  const name = req.body?.name
  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Enter a non-empty person name' })
  }

  const person = new Person({ name })
  const key = person.name.toLowerCase()
  if ([...people.values()].some(existing => existing.name.toLowerCase() === key)) {
    return res.status(400).json({ error: 'A person with this name already exists' })
  }

  people.set(person.id, person)
  res.status(201).json(person)
})

peopleRouter.delete('/:id', (req, res) => {
  const { id } = req.params
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return res.status(400).json({ error: 'Invalid person ID' })
  }
  if (!people.delete(id.toLowerCase())) {
    return res.status(404).json({ error: 'Person not found' })
  }
  res.json({ message: 'Person deleted' })
})
