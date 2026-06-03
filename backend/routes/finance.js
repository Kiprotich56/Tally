import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get finance summary
router.get('/summary', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const mockFinance = {
      totalRevenue: 250000,
      totalExpenses: 80000,
      netProfit: 170000,
      profitMargin: 68,
      revenueChart: [
        { date: 'Jan', revenue: 20000 },
        { date: 'Feb', revenue: 25000 },
        { date: 'Mar', revenue: 22000 }
      ],
      expenseBreakdown: [
        { category: 'Salaries', amount: 50000 },
        { category: 'Supplies', amount: 15000 },
        { category: 'Utilities', amount: 10000 },
        { category: 'Rent', amount: 5000 }
      ]
    }
    sendSuccess(res, mockFinance)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
