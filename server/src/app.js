import { expensesRouter } from './routes/expenses.js'
import express from 'express'
import { summaryRouter } from './routes/summary.js'
import { peopleRouter } from './routes/people.js'
import { notFound, handleError } from './middleware/errors.js'

const app = express()
app.disable('x-powered-by')
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/summary', summaryRouter)
app.use('/api/people', peopleRouter)
app.use('/api/expenses', expensesRouter)
app.use(notFound)
app.use(handleError)

export default app
