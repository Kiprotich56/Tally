import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// Placeholder routes
router.get('/', authenticate, async (req, res) => {
  sendSuccess(res, [])
})

router.post('/', authenticate, async (req, res) => {
  sendSuccess(res, {}, 'Service record created', 201)
})

export default router
