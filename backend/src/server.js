require('dotenv').config()

const mongoose = require('mongoose')
const app = require('./app')

async function start() {
  const PORT = process.env.PORT || 5000
  const MONGODB_URI = process.env.MONGODB_URI
  if (!MONGODB_URI) throw new Error('Missing MONGODB_URI in .env')

  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✓ MongoDB connected')
  } catch (err) {
    console.error('✗ MongoDB connection failed:', err.message)
    throw err
  }

  app.listen(PORT, () => {
    console.log(`✓ API listening on http://localhost:${PORT}`)
    console.log(`✓ CORS enabled for origin: ${process.env.CORS_ORIGIN || '*'}`)
    console.log(`✓ Progress endpoint: POST/GET /api/progress`)
  })
}

start().catch((err) => {
  console.error('Server failed to start:', err.message)
  process.exit(1)
})

