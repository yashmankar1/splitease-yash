import { Expense } from './models/Expense.js'
import mongoose from 'mongoose'
import { Person } from './models/Person.js'

export async function connectDatabase() {
  if (!process.env.MONGO_URI) throw new Error('Missing MONGO_URI')
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  await Promise.all([Person.init(), Expense.init()])
  console.log('Connected to MongoDB')
}
