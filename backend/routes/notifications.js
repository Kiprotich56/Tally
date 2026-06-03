import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// Get notifications
router.get('/', authenticate, async (req, res) => {
  try {
    const notifications = []
    sendSuccess(res, notifications)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
