import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get audit logs
router.get('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const logs = []
    sendSuccess(res, logs)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
