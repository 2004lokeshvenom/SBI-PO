const Progress = require('../models/Progress')

function sanitizeChecks(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {}

  const out = {}
  for (const [key, val] of Object.entries(input)) {
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue
    out[key] = {
      studied: Boolean(val.studied),
      revised: Boolean(val.revised),
      mock: Boolean(val.mock),
    }
  }
  return out
}

async function getProgress(req, res) {
  try {
    const progress = await Progress.findOne({ scope: 'global' })
    const checks = progress?.checks ? progress.checks.toJSON() : {}
    return res.json({ checks })
  } catch (err) {
    return res.status(500).json({ message: 'Failed to retrieve progress' })
  }
}

async function upsertProgress(req, res) {
  try {
    const checks = sanitizeChecks(req.body?.checks)

    const progress = await Progress.findOneAndUpdate(
      { scope: 'global' },
      { checks, scope: 'global' },
      { new: true, upsert: true, runValidators: true },
    )

    if (!progress) {
      return res.status(500).json({ message: 'Failed to save progress' })
    }

    const savedChecks = progress?.checks ? progress.checks.toJSON() : {}
    return res.json({ checks: savedChecks })
  } catch (err) {
    return res.status(500).json({ message: 'Failed to save progress' })
  }
}

module.exports = { getProgress, upsertProgress }
