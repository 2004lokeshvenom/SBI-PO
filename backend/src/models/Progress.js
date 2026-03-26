const mongoose = require('mongoose')

const CheckSchema = new mongoose.Schema(
  {
    studied: { type: Boolean, default: false },
    revised: { type: Boolean, default: false },
    mock: { type: Boolean, default: false },
  },
  { _id: false },
)

const ProgressSchema = new mongoose.Schema(
  {
    // Global scope (no login/device). Everyone shares one record.
    scope: { type: String, required: true, unique: true, index: true, default: 'global' },
    // Dynamic keys like: "sch-0-0-0-0" -> { studied, revised, mock }
    checks: {
      type: Map,
      of: CheckSchema,
      default: {},
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Progress', ProgressSchema)

