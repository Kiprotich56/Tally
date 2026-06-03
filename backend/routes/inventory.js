import express from 'express'
import Inventory from '../database/models/Inventory.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all inventory items
router.get('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const items = await Inventory.findAll()
    sendSuccess(res, items)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Create inventory item
router.post('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const { name, sku, quantity, reorderLevel, price, supplier } = req.body

    const item = await Inventory.create({
      name,
      sku,
      quantity,
      reorderLevel,
      price,
      supplier
    })

    sendSuccess(res, item, 'Item added successfully', 201)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
