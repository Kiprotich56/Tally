import express from 'express'
import Commission from '../database/models/Commission.js'
import Employee from '../database/models/Employee.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all commissions
router.get('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const commissions = await Commission.findAll({
      include: {
        model: Employee,
        include: { model: User, attributes: ['id', 'name'] }
      }
    })

    const summary = await Commission.findAll({
      attributes: [
        [sequelize.fn('SUM', sequelize.col('commissionAmount')), 'totalCommissions'],
        [sequelize.fn('AVG', sequelize.col('commissionAmount')), 'averageCommission'],
        [sequelize.fn('MAX', sequelize.col('commissionAmount')), 'highestCommission']
      ],
      raw: true
    })

    sendSuccess(res, { commissions, summary: summary[0] })
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get my commissions
router.get('/my-commissions', authenticate, authorize(['employee']), async (req, res) => {
  try {
    const employee = await Employee.findOne({
      where: { userId: req.userId }
    })

    const commissions = await Commission.findAll({
      where: { employeeId: employee.id },
      order: [['month', 'DESC']]
    })

    const thisMonth = new Date().toISOString().substring(0, 7)
    const thisMonthCommission = commissions.find(c => c.month === thisMonth)
    const thisYear = commissions
      .filter(c => c.month.startsWith(new Date().getFullYear()))
      .reduce((sum, c) => sum + parseFloat(c.commissionAmount), 0)

    const totalEarned = commissions.reduce((sum, c) => sum + parseFloat(c.commissionAmount), 0)

    sendSuccess(res, {
      thisMonth: thisMonthCommission?.commissionAmount || 0,
      thisYear,
      totalEarned,
      breakdown: commissions
    })
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
