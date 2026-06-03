import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all reports
router.get('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const mockReports = [
      { id: '1', title: 'Monthly Revenue Report', type: 'Finance', description: 'Detailed revenue analysis', createdAt: new Date() },
      { id: '2', title: 'Employee Performance', type: 'HR', description: 'Performance metrics', createdAt: new Date() },
      { id: '3', title: 'Customer Analytics', type: 'Customer', description: 'Customer behavior analysis', createdAt: new Date() }
    ]
    sendSuccess(res, mockReports)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
