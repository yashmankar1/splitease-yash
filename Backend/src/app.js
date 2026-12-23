import express from 'express'

const app = express()
app.disable('x-powered-by')
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: 'Invalid request' })
  }
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

export default app
