const router = require('express').Router()

const { getProgress, upsertProgress } = require('../controllers/progressController')

router.get('/', getProgress)
router.post('/', upsertProgress)

module.exports = router

