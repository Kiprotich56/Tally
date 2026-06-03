import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Placeholder routes
router.get('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  sendSuccess(res, [])
})

router.post('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  sendSuccess(res, {}, 'Attendance recorded', 201)
})

export default router
