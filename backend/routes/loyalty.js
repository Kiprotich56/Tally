import express from 'express'
import Loyalty from '../database/models/Loyalty.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// Get my loyalty points
router.get('/my-points', authenticate, async (req, res) => {
  try {
    let loyalty = await Loyalty.findOne({
      where: { customerId: req.userId }
    })

    if (!loyalty) {
      loyalty = await Loyalty.create({
        customerId: req.userId,
        totalPoints: 0,
        usedPoints: 0,
        tier: 'bronze'
      })
    }

    const availablePoints = loyalty.totalPoints - loyalty.usedPoints
    sendSuccess(res, {
      totalPoints: loyalty.totalPoints,
      usedPoints: loyalty.usedPoints,
      availablePoints,
      tier: loyalty.tier
    })
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
