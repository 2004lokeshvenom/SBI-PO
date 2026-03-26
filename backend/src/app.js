const express = require('express')
const cors = require('cors')

const app = express()

const progressRoutes = require('./routes/progressRoutes')

// 1. CORS first to handle cross-origin requests immediately
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
)

// 2. Logging middleware next
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// 3. Body parser (just one instance)
app.use(express.json({ limit: '1mb' }))

// 4. Routes
app.get('/health', (req, res) => res.json({ ok: true }))
app.use('/api/progress', progressRoutes)

// Make sure you have your app.listen() at the bottom (or export it if server.js handles it)

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('[Error]', err.stack || err.message || err)
  const status = err.statusCode || err.status || 500
  res.status(status).json({ message: err.message || 'Server error' })
})

module.exports = app
