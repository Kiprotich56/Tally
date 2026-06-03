import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// Placeholder routes
router.post('/process', authenticate, async (req, res) => {
  sendSuccess(res, { paymentId: 'PAY-' + Date.now() }, 'Payment processed', 201)
})

export default router
