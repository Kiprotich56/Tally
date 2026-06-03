import express from 'express'
import User from '../database/models/User.js'
import { generateToken } from '../utils/jwt.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate } from '../middleware/auth.js'
import { validateRequest, loginSchema, registerSchema } from '../middleware/validation.js'

const router = express.Router()

// Register
router.post('/register', validateRequest(registerSchema), async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.validatedData

    const existingUser = await User.findOne({ where: { email } })
    if (existingUser) {
      return sendError(res, 'Email already registered', 400)
    }

    const user = await User.create({
      name,
      email,
      phone,
      password,
      role
    })

    const token = generateToken(user)
    sendSuccess(res, { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token }, 'User registered successfully', 201)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Login
router.post('/login', validateRequest(loginSchema), async (req, res) => {
  try {
    const { email, password } = req.validatedData

    const user = await User.findOne({ where: { email } })
    if (!user) {
      return sendError(res, 'Invalid email or password', 401)
    }

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return sendError(res, 'Invalid email or password', 401)
    }

    user.lastLogin = new Date()
    await user.save()

    const token = generateToken(user)
    sendSuccess(res, { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token }, 'Login successful')
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get current user
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] }
    })
    sendSuccess(res, user)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
