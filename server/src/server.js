import { connectDatabase } from './database.js'
import app from './app.js'

const port = Number(process.env.PORT ?? 5051)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535')
}

try {
  await connectDatabase()
} catch (error) {
  console.error('MongoDB startup failed. Check MONGO_URI and Atlas network access.', error.code ?? error.name)
  process.exit(1)
}

app.listen(port, () => {
  console.log(`SplitEase API listening at http://localhost:${port}/api/health`)
})
