import express from 'express'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get gallery images
router.get('/', async (req, res) => {
  try {
    const mockGallery = [
      { id: '1', title: 'Haircut 1', url: 'https://images.unsplash.com/photo-1599407268637-0f4fcb009900?w=400&h=400&fit=crop' },
      { id: '2', title: 'Haircut 2', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop' },
      { id: '3', title: 'Haircut 3', url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop' },
      { id: '4', title: 'Haircut 4', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop' }
    ]
    sendSuccess(res, mockGallery)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
