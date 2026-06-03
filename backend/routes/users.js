import express from 'express'
import User from '../database/models/User.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// Get all users
router.get('/', authenticate, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    })
    sendSuccess(res, users)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get user by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    })
    if (!user) {
      return sendError(res, 'User not found', 404)
    }
    sendSuccess(res, user)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Update profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId)
    if (!user) {
      return sendError(res, 'User not found', 404)
    }

    const { name, phone } = req.body
    user.name = name || user.name
    user.phone = phone || user.phone
    await user.save()

    sendSuccess(res, { id: user.id, name: user.name, email: user.email, phone: user.phone }, 'Profile updated successfully')
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
