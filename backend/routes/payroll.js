import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Placeholder routes
router.get('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  sendSuccess(res, [])
})

router.post('/calculate', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  sendSuccess(res, {}, 'Payroll calculated', 200)
})

export default router
