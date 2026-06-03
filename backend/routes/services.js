import express from 'express'
import Service from '../database/models/Service.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all services
router.get('/', async (req, res) => {
  try {
    const services = await Service.findAll({
      where: { isActive: true }
    })
    sendSuccess(res, services)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get service by ID
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)
    if (!service) {
      return sendError(res, 'Service not found', 404)
    }
    sendSuccess(res, service)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Create service (manager/admin only)
router.post('/', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const { name, description, price, duration, commissionPercentage } = req.body

    if (!name || !price || !duration) {
      return sendError(res, 'Missing required fields', 400)
    }

    const service = await Service.create({
      name,
      description,
      price,
      duration,
      commissionPercentage: commissionPercentage || 20
    })

    sendSuccess(res, service, 'Service created successfully', 201)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Update service
router.put('/:id', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)
    if (!service) {
      return sendError(res, 'Service not found', 404)
    }

    await service.update(req.body)
    sendSuccess(res, service, 'Service updated successfully')
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Delete service
router.delete('/:id', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)
    if (!service) {
      return sendError(res, 'Service not found', 404)
    }

    service.isActive = false
    await service.save()
    sendSuccess(res, null, 'Service deleted successfully')
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
